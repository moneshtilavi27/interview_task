import { Canvas, Path, Skia } from "@shopify/react-native-skia";
import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface AllocationItem {
    sector: string;
    percentage: number;
}

interface AllocationAnalysisProps {
    data: AllocationItem[];
}

// Map the first 6 items to these exact colors from the design
const DESIGN_COLORS = ['#739E82', '#3478F6', '#C58AF9', '#F49141', '#FFB37C', '#F6416C'];

const CHART_SIZE = 140;
const CENTER = CHART_SIZE / 2;
const RADIUS = 55; // Slightly smaller to allow thick stroke
const STROKE_WIDTH = 20; // Thick donut ring

export const AllocationAnalysis: React.FC<AllocationAnalysisProps> = ({ data }) => {
    const [activeTab, setActiveTab] = useState('Sector');

    // Take top 5 and group the rest into "Others" to match the 6 colors perfectly if needed, 
    // or just use what is passed, applying colors sequentially.
    const processedData = useMemo(() => {
        if (!data || data.length === 0) return [];
        // Optional: you could slice and aggregate here, but we will just map what's passed for now.
        // Assuming the passed data matches the 6 items in the design ("Technology", "Services", etc)
        // Ensure total percentage represents a full circle for the paths
        const total = data.reduce((acc, item) => acc + item.percentage, 0);
        return data.map((item, index) => ({
            ...item,
            // Normalize percentage to 360 degrees
            sweepAngle: (item.percentage / total) * 360,
            color: DESIGN_COLORS[index % DESIGN_COLORS.length]
        }));
    }, [data]);

    const chartPaths = useMemo(() => {
        let startAngle = -90; // Start from top
        return processedData.map((item) => {
            const path = Skia.Path.Make();
            path.addArc(
                { x: CENTER - RADIUS, y: CENTER - RADIUS, width: RADIUS * 2, height: RADIUS * 2 },
                startAngle,
                item.sweepAngle
            );
            startAngle += item.sweepAngle;
            return { path, color: item.color };
        });
    }, [processedData]);

    return (
        <View style={styles.container}>
            {/* Tabs */}
            <View style={styles.tabContainer}>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'Asset Class' && styles.activeTab]}
                    onPress={() => setActiveTab('Asset Class')}
                    activeOpacity={0.8}
                >
                    <Text style={[styles.tabText, activeTab === 'Asset Class' && styles.activeTabText]}>
                        Asset Class
                    </Text>
                    {activeTab === 'Asset Class' && <View style={styles.activeIndicator} />}
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'Sector' && styles.activeTab]}
                    onPress={() => setActiveTab('Sector')}
                    activeOpacity={0.8}
                >
                    <Text style={[styles.tabText, activeTab === 'Sector' && styles.activeTabText]}>
                        Sector
                    </Text>
                    {activeTab === 'Sector' && <View style={styles.activeIndicator} />}
                </TouchableOpacity>
            </View>

            {/* Content Area */}
            <View style={styles.contentSection}>
                {/* Donut Chart */}
                <View style={styles.chartWrapper}>
                    <Canvas style={{ width: CHART_SIZE, height: CHART_SIZE }}>
                        {chartPaths.map((slice, index) => (
                            <Path
                                key={index}
                                path={slice.path}
                                color={slice.color}
                                style="stroke"
                                strokeWidth={STROKE_WIDTH}
                                strokeCap="butt"
                            />
                        ))}
                    </Canvas>
                </View>

                {/* Legend List */}
                <View style={styles.legendWrapper}>
                    {processedData.map((item, index) => (
                        <View key={index} style={styles.legendRow}>
                            <View style={[styles.legendDot, { backgroundColor: item.color }]} />
                            <Text style={styles.legendPercentage}>{item.percentage.toFixed(2)}%</Text>
                            <Text style={styles.legendName} numberOfLines={1}>{item.sector}</Text>
                        </View>
                    ))}
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        paddingBottom: 24,
    },
    tabContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
        marginBottom: 32,
    },
    tab: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 16,
        position: 'relative',
    },
    activeTab: {
        // Active tab container styles if needed
    },
    tabText: {
        fontSize: 15,
        fontWeight: '500',
        color: '#1A1A1A',
    },
    activeTabText: {
        color: '#739E82', // Matching green for active text
    },
    activeIndicator: {
        position: 'absolute',
        bottom: -1, // Overlap the borderBottom of container
        left: 0,
        right: 0,
        height: 2,
        backgroundColor: '#739E82',
    },
    contentSection: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 8,
    },
    chartWrapper: {
        width: CHART_SIZE,
        height: CHART_SIZE,
        justifyContent: 'center',
        alignItems: 'center',
    },
    legendWrapper: {
        flex: 1,
        marginLeft: 24,
        justifyContent: 'center',
    },
    legendRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16, // Spacing between items
    },
    legendDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        marginRight: 10,
    },
    legendPercentage: {
        fontSize: 13,
        fontWeight: '500',
        color: '#1A1A1A',
        width: 50, // Fixed width to align the sector names perfectly
    },
    legendName: {
        fontSize: 13,
        fontWeight: '500',
        color: '#1A1A1A',
        flex: 1,
    }
});
