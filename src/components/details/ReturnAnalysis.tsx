import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface ReturnData {
    period: string;
    fund: number;
    benchmark: number;
}

interface ReturnAnalysisProps {
    sipData: ReturnData[];
    lumpsumData: ReturnData[];
}

export const ReturnAnalysis: React.FC<ReturnAnalysisProps> = ({ sipData, lumpsumData }) => {
    const [isSip, setIsSip] = useState(false); // default to Point to Point as per design
    const data = isSip ? sipData : lumpsumData;

    const { maxY, yAxisTicks } = useMemo(() => {
        const maxFund = Math.max(...data.map(d => d.fund), 1);
        // Round up to nearest even number for a clean top value (or higher if needed)
        // Let's cap at 16% as minimum max for visual consistency with design if data is low
        const calculatedMax = Math.max(16, Math.ceil(maxFund / 2) * 2);

        // Generate ticks (e.g., 2%, 4%, 6%, ..., 16%)
        const ticks = [];
        for (let i = 2; i <= calculatedMax; i += Math.max(2, Math.floor(calculatedMax / 5))) {
            ticks.push(i);
        }

        // Ensure the absolute max is the top tick
        if (!ticks.includes(calculatedMax)) {
            ticks.push(calculatedMax);
        }

        return { maxY: ticks[ticks.length - 1], yAxisTicks: ticks.reverse() };
    }, [data]);

    return (
        <View style={styles.container}>
            <View style={styles.toggleContainer}>
                <TouchableOpacity
                    style={[styles.toggleButton, !isSip ? styles.toggleActive : styles.toggleInactive]}
                    onPress={() => setIsSip(false)}
                    activeOpacity={0.8}
                >
                    <Text style={[styles.toggleText, !isSip ? styles.toggleTextActive : styles.toggleTextInactive]}>
                        Point to Point
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.toggleButton, isSip ? styles.toggleActive : styles.toggleInactive]}
                    onPress={() => setIsSip(true)}
                    activeOpacity={0.8}
                >
                    <Text style={[styles.toggleText, isSip ? styles.toggleTextActive : styles.toggleTextInactive]}>
                        SIP Returns
                    </Text>
                </TouchableOpacity>
            </View>

            <View style={styles.chartWrapper}>
                {/* Y Axis */}
                <View style={styles.yAxis}>
                    {yAxisTicks.map(tick => (
                        <Text key={`y-${tick}`} style={styles.yAxisText}>{tick}%</Text>
                    ))}
                </View>

                {/* Bars Area */}
                <View style={styles.barsContainer}>
                    {data.map((item, index) => {
                        // Clamp percentage to [0, 100]
                        const heightPercentage = Math.min(100, Math.max(0, (item.fund / maxY) * 100));
                        return (
                            <View key={`bar-${index}`} style={styles.barColumn}>
                                <View style={styles.barTrack}>
                                    <View style={[styles.barFill, { height: `${heightPercentage}%` }]}>
                                        <Text style={styles.barValueText}>{Math.round(item.fund)}%</Text>
                                    </View>
                                </View>
                                <Text style={styles.xAxisText}>{item.period}</Text>
                            </View>
                        );
                    })}
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingTop: 12,
        paddingBottom: 24,
        paddingHorizontal: 8,
        backgroundColor: '#fff',
    },
    toggleContainer: {
        flexDirection: 'row',
        marginBottom: 32,
        gap: 12,
    },
    toggleButton: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    toggleActive: {
        backgroundColor: '#739E82', // Matching dark green
    },
    toggleInactive: {
        backgroundColor: '#E9EFEA', // Matching light greyish green
    },
    toggleText: {
        fontSize: 15,
        fontWeight: '500',
    },
    toggleTextActive: {
        color: '#fff',
    },
    toggleTextInactive: {
        color: '#739E82',
    },
    chartWrapper: {
        flexDirection: 'row',
        height: 220,
    },
    yAxis: {
        width: 35,
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        paddingBottom: 24, // to make space for X axis labels
    },
    yAxisText: {
        fontSize: 12,
        color: '#9098A3', // Grey axis text
        fontWeight: '400',
    },
    barsContainer: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        paddingLeft: 8,
    },
    barColumn: {
        flex: 1,
        alignItems: 'center',
        height: '100%',
        justifyContent: 'flex-end',
    },
    barTrack: {
        width: 34,
        flex: 1,
        justifyContent: 'flex-end',
        marginBottom: 12,
    },
    barFill: {
        backgroundColor: '#739E82', // The green color on the bars
        width: '100%',
        position: 'absolute',
        bottom: 0,
        // Small border radius if needed on top? From design, looks rectangular so keeping it 0
    },
    barValueText: {
        position: 'absolute',
        top: -22, // Place it above the bar
        width: '100%',
        textAlign: 'center',
        fontSize: 12,
        color: '#9098A3',
        fontWeight: '500',
    },
    xAxisText: {
        fontSize: 12,
        color: '#9098A3',
        fontWeight: '500',
    },
});
