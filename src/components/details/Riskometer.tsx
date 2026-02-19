import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface RiskometerProps {
    riskLevel: string;
}

const RISK_CONFIG = [
    { label: "Low", color: "#739E82" },
    { label: "Low to Moderate", color: "#99D14C" },
    { label: "Moderate", color: "#FFD700" },
    { label: "Moderately High", color: "#FF8C1A" },
    { label: "Very High", color: "#FF4060" },
];

export const Riskometer: React.FC<RiskometerProps> = ({ riskLevel }) => {
    // Determine current risk configuration
    const normalizedRisk = riskLevel?.toLowerCase() === 'high' ? 'very high' : riskLevel?.toLowerCase();
    const currentRisk = RISK_CONFIG.find(r => r.label.toLowerCase() === normalizedRisk) || RISK_CONFIG[4];

    return (
        <View style={styles.container}>
            {/* Risk Scale */}
            <View style={styles.scaleWrapper}>
                <View style={styles.barContainer}>
                    {RISK_CONFIG.map((config, index) => (
                        <View
                            key={index}
                            style={[
                                styles.segment,
                                { backgroundColor: config.color },
                                index === 0 && styles.firstSegment,
                                index === RISK_CONFIG.length - 1 && styles.lastSegment
                            ]}
                        />
                    ))}
                </View>

                {/* Labels */}
                <View style={styles.labelRow}>
                    {RISK_CONFIG.map((config, index) => (
                        <View key={index} style={styles.labelContainer}>
                            <Text style={styles.labelText}>{config.label}</Text>
                        </View>
                    ))}
                </View>
            </View>

            {/* Disclaimer */}
            <View style={styles.disclaimerContainer}>
                <Text style={styles.disclaimerText}>
                    Investors must understand that their investment{"\n"}will be at
                </Text>

                {/* Risk Badge */}
                <View style={[styles.badge, { backgroundColor: currentRisk.color }]}>
                    <Text style={styles.badgeText}>{currentRisk.label} Risk</Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        paddingVertical: 16,
        paddingHorizontal: 12,
    },
    scaleWrapper: {
        marginBottom: 32,
    },
    barContainer: {
        flexDirection: 'row',
        height: 10,
        marginBottom: 8,
    },
    segment: {
        flex: 1,
        height: '100%',
        marginHorizontal: 1,
    },
    firstSegment: {
        borderTopLeftRadius: 2,
        borderBottomLeftRadius: 2,
        marginLeft: 0,
    },
    lastSegment: {
        borderTopRightRadius: 2,
        borderBottomRightRadius: 2,
        marginRight: 0,
    },
    labelRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    labelContainer: {
        flex: 1,
        alignItems: 'center',
    },
    labelText: {
        fontSize: 11,
        color: '#1A1A1A',
        textAlign: 'center',
        fontWeight: '400',
    },
    disclaimerContainer: {
        alignItems: 'center',
    },
    disclaimerText: {
        fontSize: 14,
        color: '#4A4A4A',
        textAlign: 'center',
        lineHeight: 20,
        marginBottom: 16,
        fontWeight: '400',
    },
    badge: {
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 12,
        minWidth: 160,
        alignItems: 'center',
    },
    badgeText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});
