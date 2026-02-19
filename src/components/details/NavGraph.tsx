import { Canvas, Circle, Line, LinearGradient, Path, Skia, vec } from "@shopify/react-native-skia";
import React, { useMemo, useState } from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Gesture, GestureDetector, GestureHandlerRootView } from "react-native-gesture-handler";
import Animated, { runOnJS, useAnimatedStyle, useDerivedValue, useSharedValue } from "react-native-reanimated";

interface GraphDataPoint {
    date: string;
    value: number;
}

interface NavGraphProps {
    data: GraphDataPoint[];
    currentNav: number | undefined;
    currentDate: string;
    returns: { period: string; percentage: number | string }[];
    minOneTimeAmount: number | string;
    minSipAmount: number | string;
}

const GRAPH_HEIGHT = 180;
const GRAPH_WIDTH = Dimensions.get('window').width - 32;
const PADDING_VERTICAL = 20;

const TIME_FILTERS = ['1M', '3M', '6M', '1Y', '3Y', '5Y', 'All'];

export const NavGraph: React.FC<NavGraphProps> = ({
    data, currentNav, currentDate, returns, minOneTimeAmount, minSipAmount
}) => {
    const [selectedPeriod, setSelectedPeriod] = useState('1M');

    // For tooltip strings controlled by JS when gesture ends or updates
    const [activeDispNav, setActiveDispNav] = useState(currentNav?.toString() || "");
    const [activeDispDate, setActiveDispDate] = useState(currentDate || "");

    const currentReturn = useMemo(() => {
        const found = returns?.find(r => r.period === selectedPeriod);
        if (found) {
            return `${found.percentage}%`;
        }
        return 'N/A';
    }, [returns, selectedPeriod]);

    const filteredData = data;

    const { path, gradientPath, points } = useMemo(() => {
        if (!filteredData || filteredData.length === 0) return { path: Skia.Path.Make(), gradientPath: Skia.Path.Make(), minVal: 0, maxVal: 0, points: [] };

        const min = Math.min(...filteredData.map(d => d.value));
        const max = Math.max(...filteredData.map(d => d.value));
        const range = max - min || 1;

        const pathBuilder = Skia.Path.Make();
        const gradientPathBuilder = Skia.Path.Make();

        gradientPathBuilder.moveTo(0, GRAPH_HEIGHT);

        let pointArr: { x: number, y: number, value: number, date: string }[] = [];

        filteredData.forEach((point, index) => {
            const x = (index / (filteredData.length - 1)) * GRAPH_WIDTH;
            const y = GRAPH_HEIGHT - ((point.value - min) / range) * (GRAPH_HEIGHT - 2 * PADDING_VERTICAL) - PADDING_VERTICAL - 10;

            pointArr.push({ x, y, value: point.value, date: point.date });

            if (index === 0) {
                pathBuilder.moveTo(x, y);
                gradientPathBuilder.lineTo(x, y);
            } else {
                const prevX = ((index - 1) / (filteredData.length - 1)) * GRAPH_WIDTH;
                const prevPoint = filteredData[index - 1];
                const prevY = GRAPH_HEIGHT - ((prevPoint.value - min) / range) * (GRAPH_HEIGHT - 2 * PADDING_VERTICAL) - PADDING_VERTICAL - 10;

                const cp1x = prevX + (x - prevX) / 2;
                const cp1y = prevY;
                const cp2x = prevX + (x - prevX) / 2;
                const cp2y = y;

                pathBuilder.cubicTo(cp1x, cp1y, cp2x, cp2y, x, y);
                gradientPathBuilder.cubicTo(cp1x, cp1y, cp2x, cp2y, x, y);
            }
        });

        gradientPathBuilder.lineTo(GRAPH_WIDTH, GRAPH_HEIGHT);
        gradientPathBuilder.lineTo(0, GRAPH_HEIGHT);
        gradientPathBuilder.close();

        return { path: pathBuilder, gradientPath: gradientPathBuilder, points: pointArr };
    }, [filteredData]);

    // Graph Interaction Logic
    const isActive = useSharedValue(false);
    // Start at end of graph
    const activeX = useSharedValue(GRAPH_WIDTH);

    // Derived Y coordinate on the path for a given X
    const activeY = useDerivedValue(() => {
        if (points.length === 0) return 0;

        const x = activeX.value;
        // Find the adjacent points
        let p1 = points[0];
        let p2 = points[points.length - 1];

        for (let i = 0; i < points.length - 1; i++) {
            if (activeX.value >= points[i].x && activeX.value <= points[i + 1].x) {
                p1 = points[i];
                p2 = points[i + 1];
                break;
            }
        }

        if (p1 === p2) return p1.y;

        // Linear interpolation for Y (a close enough approximation for the UI dot, since real curve is bezier)
        const progress = (x - p1.x) / (p2.x - p1.x);
        return p1.y + progress * (p2.y - p1.y);
    });

    const updateDisplayData = (xPos: number) => {
        if (points.length === 0) return;

        // Find nearest point
        let nearest = points[0];
        let minDist = Infinity;

        for (let i = 0; i < points.length; i++) {
            const dist = Math.abs(xPos - points[i].x);
            if (dist < minDist) {
                minDist = dist;
                nearest = points[i];
            }
        }

        setActiveDispNav(nearest.value.toString());

        // Format date strictly matching the previous format if possible
        let fDate = nearest.date;
        try {
            if (nearest.date && nearest.date.includes('-')) {
                fDate = new Date(nearest.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' }).replace(' ', " '");
            }
        } catch (e) { }
        setActiveDispDate(fDate);
    };

    const pan = Gesture.Pan()
        .onBegin((e) => {
            isActive.value = true;
            activeX.value = Math.max(0, Math.min(e.x, GRAPH_WIDTH));
            runOnJS(updateDisplayData)(activeX.value);
        })
        .onChange((e) => {
            activeX.value = Math.max(0, Math.min(e.x, GRAPH_WIDTH));
            runOnJS(updateDisplayData)(activeX.value);
        })
        .onEnd(() => {
            // Optional: snap back to end or leave it where it is.
            // isActive.value = false;
        });

    const animatedTooltipStyle = useAnimatedStyle(() => {
        // Clamp tooltip position to not bleed off edge
        const tWidth = 100; // estimated width
        let leftOffset = activeX.value - (tWidth / 2);
        if (leftOffset < 0) leftOffset = 0;
        if (leftOffset + tWidth > GRAPH_WIDTH) leftOffset = GRAPH_WIDTH - tWidth;

        return {
            opacity: isActive.value ? 1 : (activeX.value === GRAPH_WIDTH ? 1 : 0),
            transform: [
                { translateX: leftOffset },
                { translateY: activeY.value - 50 } // Float above the dot
            ],
            position: 'absolute',
            zIndex: 10,
        };
    });

    if (!data || data.length === 0) {
        return <View style={styles.wrapper}><Text>No Data Available</Text></View>;
    }

    return (
        <GestureHandlerRootView style={styles.wrapper}>
            <View style={styles.cardContainer}>
                {/* Header Section */}
                <View style={styles.header}>
                    <Text style={styles.returnLabel}>Return</Text>
                    <View style={styles.returnRow}>
                        <Text style={styles.returnValue}>{currentReturn}</Text>
                        <Text style={styles.returnPeriod}>{selectedPeriod} return</Text>
                    </View>
                </View>

                {/* Graph Area */}
                <View style={styles.graphContainer}>
                    <GestureDetector gesture={pan}>
                        <View style={styles.flexBox}>
                            <Canvas style={{ width: GRAPH_WIDTH, height: GRAPH_HEIGHT }}>
                                <Path path={gradientPath}>
                                    <LinearGradient
                                        start={vec(0, 0)}
                                        end={vec(0, GRAPH_HEIGHT)}
                                        colors={["rgba(115, 158, 130, 0.4)", "rgba(115, 158, 130, 0.0)"]}
                                    />
                                </Path>

                                <Path
                                    path={path}
                                    style="stroke"
                                    strokeWidth={2}
                                    color="#739E82"
                                    strokeCap="round"
                                    strokeJoin="round"
                                />

                                {/* Using Skia components for dynamic line and dot tied to Reanimated Shared Values */}
                                <Line
                                    p1={useDerivedValue(() => vec(activeX.value, activeY.value))}
                                    p2={useDerivedValue(() => vec(activeX.value, GRAPH_HEIGHT))}
                                    color="#739E82"
                                    strokeWidth={1}
                                />

                                <Circle
                                    cx={activeX}
                                    cy={activeY}
                                    r={4}
                                    color="#739E82"
                                />
                                <Circle
                                    cx={activeX}
                                    cy={activeY}
                                    r={6}
                                    color="transparent"
                                    strokeWidth={2}
                                    style="stroke"
                                />
                            </Canvas>

                            <Animated.View style={[styles.tooltipContent, animatedTooltipStyle]}>
                                <View style={styles.tooltipDotRow}>
                                    <View style={styles.tooltipColorDot} />
                                    <Text style={styles.tooltipNavValue}>NAV:₹{activeDispNav}</Text>
                                </View>
                                <Text style={styles.tooltipDate}>{activeDispDate}</Text>
                            </Animated.View>
                        </View>
                    </GestureDetector>
                </View>

                {/* Filters */}
                <View style={styles.filtersContainer}>
                    {TIME_FILTERS.map(period => (
                        <TouchableOpacity
                            key={period}
                            style={[
                                styles.filterPill,
                                selectedPeriod === period && styles.filterPillActive
                            ]}
                            onPress={() => setSelectedPeriod(period)}
                        >
                            <Text style={[
                                styles.filterText,
                                selectedPeriod === period && styles.filterTextActive
                            ]}>{period}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Footer section inside main card */}
                <View style={styles.footerInfo}>
                    <View>
                        <Text style={styles.footerLabel}>Min One Time Amount</Text>
                        <Text style={styles.footerValue}>₹ {minOneTimeAmount}</Text>
                    </View>
                    <View style={styles.footerRight}>
                        <Text style={styles.footerLabel}>Min SIP Amount</Text>
                        <Text style={styles.footerValue}>₹ {minSipAmount}<Text style={styles.footerValueSuffix}>/day</Text></Text>
                    </View>
                </View>
            </View>

            {/* Overlay Action Buttons */}
            <View style={styles.actionsOverlay}>
                <TouchableOpacity style={styles.oneTimeButton}>
                    <Text style={styles.oneTimeText}>One Time</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.sipButton}>
                    <Text style={styles.sipText}>Start SIP</Text>
                </TouchableOpacity>
            </View>
        </GestureHandlerRootView>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        marginBottom: 24,
        marginHorizontal: 16,
    },
    cardContainer: {
        backgroundColor: '#fff',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#E8E8FF',
        paddingBottom: 24,
        overflow: 'visible',
    },
    flexBox: {
        flex: 1
    },
    header: {
        padding: 16,
        paddingBottom: 8,
    },
    returnLabel: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1A1A1A',
        marginBottom: 8,
    },
    returnRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 8,
    },
    returnValue: {
        fontSize: 22,
        fontWeight: '700',
        color: '#739E82',
    },
    returnPeriod: {
        fontSize: 14,
        color: '#9098A3',
        fontWeight: '500',
    },
    graphContainer: {
        height: GRAPH_HEIGHT,
        width: GRAPH_WIDTH,
        position: 'relative',
    },
    tooltipContent: {
        backgroundColor: '#F8F9FF',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    tooltipDotRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 4,
    },
    tooltipColorDot: {
        width: 8,
        height: 8,
        backgroundColor: '#739E82',
    },
    tooltipNavValue: {
        fontSize: 13,
        fontWeight: '500',
        color: '#1A1A1A',
    },
    tooltipDate: {
        fontSize: 12,
        color: '#9098A3',
        textAlign: 'center',
    },
    filtersContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        marginTop: 12,
        marginBottom: 64, // Extra space for overlapping buttons
    },
    filterPill: {
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#E8E8FF',
    },
    filterPillActive: {
        backgroundColor: '#739E82',
        borderColor: '#739E82',
    },
    filterText: {
        fontSize: 13,
        color: '#9098A3',
        fontWeight: '500',
    },
    filterTextActive: {
        color: '#fff',
        fontWeight: '600',
    },
    actionsOverlay: {
        position: 'absolute',
        bottom: 70, // Overlap correctly between filters and footer
        left: -8,
        right: -8,
        flexDirection: 'row',
        gap: 12,
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 8,
        borderWidth: 1,
        borderColor: '#F0F0F0',
    },
    oneTimeButton: {
        flex: 1,
        backgroundColor: '#DDE8E1',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
    },
    oneTimeText: {
        color: '#739E82',
        fontWeight: '500',
        fontSize: 15,
    },
    sipButton: {
        flex: 1,
        backgroundColor: '#739E82',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
    },
    sipText: {
        color: '#fff',
        fontWeight: '500',
        fontSize: 15,
    },
    footerInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingTop: 8,
    },
    footerLabel: {
        fontSize: 13,
        color: '#9098A3',
        fontWeight: '500',
        marginBottom: 6,
    },
    footerValue: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1A1A1A',
    },
    footerValueSuffix: {
        fontSize: 14,
        fontWeight: '500',
    },
    footerRight: {
        alignItems: 'flex-start',
    }
});
