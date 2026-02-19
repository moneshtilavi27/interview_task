import React, { useMemo, useState } from 'react';
import { Dimensions, PanResponder, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SLIDER_WIDTH = SCREEN_WIDTH - 64; // Horizontal padding in accordions typically 16+16

interface ReturnCalculatorProps {
    sipReturns?: { month: string; percentage: string | number }[];
    lumpsumReturns?: { month: string; percentage: string | number }[];
}

export const ReturnCalculator: React.FC<ReturnCalculatorProps> = ({ sipReturns = [], lumpsumReturns = [] }) => {
    const [isMonthly, setIsMonthly] = useState(true);
    const [amount, setAmount] = useState(5000);
    const [duration, setDuration] = useState('1Y');

    const amountStep = 500;
    const maxAmount = 50000;
    const minAmount = 500;

    const panResponder = useMemo(() => PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderMove: (_, gestureState) => {
            const ratio = Math.max(0, Math.min(1, gestureState.moveX / SCREEN_WIDTH));
            const newAmount = Math.round((ratio * (maxAmount - minAmount) + minAmount) / amountStep) * amountStep;
            setAmount(Math.min(maxAmount, Math.max(minAmount, newAmount)));
        }
    }), []);

    const durations = ['1M', '3M', '6M', '1Y', '3Y', '5Y'];

    const currentReturnPercentage = useMemo(() => {
        const returnsList = isMonthly ? sipReturns : lumpsumReturns;
        const found = returnsList.find(r => r.month === duration);
        return found ? parseFloat(found.percentage.toString()) : 12; // Default 12% if not found
    }, [isMonthly, duration, sipReturns, lumpsumReturns]);

    const calculateValues = useMemo(() => {
        const rate = currentReturnPercentage / 100;
        let totalInvested = 0;
        let finalValue = 0;

        // Parse duration years
        let years = 1;
        if (duration.includes('M')) years = parseInt(duration) / 12;
        else years = parseInt(duration);

        if (isMonthly) {
            const months = Math.floor(years * 12);
            totalInvested = amount * months;
            const monthlyRate = rate / 12;
            if (monthlyRate === 0) finalValue = totalInvested;
            else finalValue = amount * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
        } else {
            totalInvested = amount;
            finalValue = amount * Math.pow(1 + rate, years);
        }

        return {
            total: totalInvested,
            final: finalValue,
            percentage: currentReturnPercentage
        };
    }, [isMonthly, amount, duration, currentReturnPercentage]);

    return (
        <View style={styles.container}>
            {/* Toggle Switch */}
            <View style={styles.toggleContainer}>
                <TouchableOpacity
                    style={[styles.toggleButton, isMonthly && styles.toggleActive]}
                    onPress={() => setIsMonthly(true)}
                >
                    <Text style={[styles.toggleText, isMonthly && styles.toggleTextActive]}>Monthly SIP</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.toggleButton, !isMonthly && styles.toggleActive]}
                    onPress={() => setIsMonthly(false)}
                >
                    <Text style={[styles.toggleText, !isMonthly && styles.toggleTextActive]}>One Time</Text>
                </TouchableOpacity>
            </View>

            {/* Amount Selection */}
            <View style={styles.amountHeader}>
                <Text style={styles.sectionLabel}>{isMonthly ? 'Monthly SIP Amount' : 'One Time Amount'}</Text>
                <View style={styles.amountBadge}>
                    <Text style={styles.amountBadgeText}>₹{amount}</Text>
                </View>
            </View>

            {/* Custom Slider */}
            <View style={styles.sliderContainer}>
                <View style={styles.sliderTrack} />
                <View style={[styles.sliderProgress, { width: `${(amount / maxAmount) * 100}%` }]} />
                <View
                    {...panResponder.panHandlers}
                    style={[styles.sliderThumb, { left: `${(amount / maxAmount) * 100}%` }]}
                />
            </View>

            {/* Duration Selection */}
            <Text style={styles.sectionLabel}>Select Duration</Text>
            <View style={styles.pillContainer}>
                {durations.map(d => (
                    <TouchableOpacity
                        key={d}
                        style={[styles.pill, duration === d && styles.pillActive]}
                        onPress={() => setDuration(d)}
                    >
                        <Text style={[styles.pillText, duration === d && styles.pillTextActive]}>{d}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Results Shaded Area */}
            <View style={styles.resultsArea}>
                <Text style={styles.totalInvestedText}>
                    Total Investment <Text style={styles.boldText}>₹{calculateValues.total.toLocaleString('en-IN')}</Text>
                </Text>
                <Text style={styles.valuationText}>
                    Would have become <Text style={styles.greenText}>₹{Math.round(calculateValues.final).toLocaleString('en-IN')} (+{calculateValues.percentage}%)</Text>
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        paddingVertical: 8,
    },
    toggleContainer: {
        flexDirection: 'row',
        backgroundColor: '#F0F3F1',
        borderRadius: 30,
        padding: 4,
        marginBottom: 24,
    },
    toggleButton: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        borderRadius: 26,
    },
    toggleActive: {
        backgroundColor: '#739E82',
    },
    toggleText: {
        fontSize: 16,
        color: '#4A4A4A',
        fontWeight: '500',
    },
    toggleTextActive: {
        color: '#fff',
    },
    amountHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    sectionLabel: {
        fontSize: 16,
        color: '#1A1A1A',
        fontWeight: '500',
        marginBottom: 12,
    },
    amountBadge: {
        backgroundColor: '#739E82',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
    },
    amountBadgeText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },
    sliderContainer: {
        height: 40,
        justifyContent: 'center',
        marginBottom: 24,
    },
    sliderTrack: {
        height: 4,
        backgroundColor: '#E6E9EF',
        borderRadius: 2,
    },
    sliderProgress: {
        height: 4,
        backgroundColor: '#739E82',
        borderRadius: 2,
        position: 'absolute',
    },
    sliderThumb: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: '#fff',
        position: 'absolute',
        marginTop: -12,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    pillContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    pill: {
        paddingVertical: 10,
        paddingHorizontal: 14,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#E6E9EF',
        minWidth: 50,
        alignItems: 'center',
    },
    pillActive: {
        backgroundColor: '#739E82',
        borderColor: '#739E82',
    },
    pillText: {
        color: '#1A1A1A',
        fontSize: 14,
        fontWeight: '500',
    },
    pillTextActive: {
        color: '#fff',
    },
    resultsArea: {
        backgroundColor: '#F5F7FA',
        padding: 24,
        borderRadius: 16,
        alignItems: 'center',
    },
    totalInvestedText: {
        fontSize: 18,
        color: '#1A1A1A',
        marginBottom: 12,
    },
    valuationText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1A1A1A',
    },
    boldText: {
        fontWeight: '700',
    },
    greenText: {
        color: '#739E82',
        fontWeight: '700',
    },
    disclaimer: {
        fontSize: 11,
        color: '#9098A3',
        textAlign: 'center',
        marginTop: 16,
    }
});
