import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export interface HoldingItem {
    name: string;
    value: number;
    percentage: number;
}

interface HoldingAnalysisProps {
    data: HoldingItem[];
}

export const HoldingAnalysis: React.FC<HoldingAnalysisProps> = ({ data }) => {
    return (
        <View style={styles.container}>
            {/* Table Header */}
            <View style={styles.headerRow}>
                <View style={styles.leftColumn}>
                    <Text style={styles.headerText}>Security name</Text>
                </View>
                <View style={styles.valueColumn}>
                    <Text style={styles.headerText}>Value (Mn)</Text>
                </View>
                <View style={styles.percentageColumn}>
                    <Text style={styles.headerText}>Holding %</Text>
                </View>
            </View>

            {/* Table Rows */}
            <View style={styles.rowsContainer}>
                {data.map((item, index) => (
                    <View key={index} style={styles.row}>
                        <View style={styles.leftColumn}>
                            <Text style={styles.nameText}>{item.name}</Text>
                        </View>
                        {/* Vertical Divider */}
                        <View style={styles.divider} />
                        <View style={styles.valueColumn}>
                            <Text style={styles.valueText}>₹{item.value}</Text>
                        </View>
                        <View style={styles.percentageColumn}>
                            <Text style={styles.percentageText}>{item.percentage}</Text>
                        </View>
                    </View>
                ))}
            </View>

            {/* Footer Button */}
            <TouchableOpacity style={styles.footerButton} activeOpacity={0.7}>
                <Text style={styles.footerButtonText}>View all Holdings</Text>
                <Ionicons name="chevron-down" size={16} color="#739E82" style={styles.footerIcon} />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        borderRadius: 8,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#F0F0F0', // Outline around the whole table/component to match image base
    },
    headerRow: {
        flexDirection: 'row',
        paddingVertical: 16,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    headerText: {
        fontSize: 13,
        color: '#9098A3',
        fontWeight: '500',
    },
    rowsContainer: {
        // Keeps the border layout intact
    },
    row: {
        flexDirection: 'row',
        paddingVertical: 16,
        paddingHorizontal: 16,
        alignItems: 'center',
    },
    leftColumn: {
        flex: 2.2, // Gives the name column more space
        paddingRight: 16,
    },
    divider: {
        width: 1,
        height: '100%',
        backgroundColor: '#F0F0F0', // Faint grey line separating columns
    },
    valueColumn: {
        flex: 1,
        alignItems: 'center',
    },
    percentageColumn: {
        flex: 1,
        alignItems: 'center',
    },
    nameText: {
        fontSize: 14,
        color: '#1A1A1A',
        fontWeight: '500',
    },
    valueText: {
        fontSize: 14,
        color: '#4A4A4A',
        fontWeight: '500',
    },
    percentageText: {
        fontSize: 14,
        color: '#4A4A4A',
        fontWeight: '500',
    },
    footerButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        borderTopWidth: 1,
        borderTopColor: '#F0F0F0',
        backgroundColor: '#fff', // Or slightly off-white if desired
    },
    footerButtonText: {
        fontSize: 13,
        fontWeight: '500',
        color: '#739E82', // Match the green theme
        marginRight: 4,
    },
    footerIcon: {
        marginTop: 2,
    }
});
