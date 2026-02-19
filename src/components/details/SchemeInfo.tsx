import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface SchemeInfoProps {
    objective: string;
    expenseRatio: string;
    aum: string;
    lockInPeriod: string;
    benchmark: string;
    exitLoad: string;
    listingDate: string;
    amc: string;
    rta: string;
    contactAddress: string;
    contactTel: string;
}

export const SchemeInfo: React.FC<SchemeInfoProps> = ({
    objective,
    expenseRatio,
    aum,
    lockInPeriod,
    benchmark,
    exitLoad,
    listingDate,
    amc,
    rta,
    contactAddress,
    contactTel,
}) => {
    return (
        <View style={styles.container}>
            {/* Objective */}
            <View style={styles.objectiveContainer}>
                <Text style={styles.objectiveText}>
                    <Text style={styles.boldLabel}>Objective: </Text>
                    {objective}
                </Text>
            </View>

            {/* Two Column Stats */}
            <View style={styles.statsGrid}>
                {/* Row 1 */}
                <View style={styles.statRow}>
                    <View style={styles.statItem}>
                        <View style={styles.iconContainer}>
                            <MaterialCommunityIcons name="chart-donut" size={20} color="#739E82" />
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.label}>Expense Ratio</Text>
                            <Text style={styles.value}>{expenseRatio}</Text>
                        </View>
                    </View>
                    <View style={styles.statItem}>
                        <View style={styles.iconContainer}>
                            <MaterialCommunityIcons name="chart-pie" size={20} color="#739E82" />
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.label}>AUM</Text>
                            <Text style={styles.value}>{aum}</Text>
                        </View>
                    </View>
                </View>

                {/* Row 2 */}
                <View style={styles.statRow}>
                    <View style={styles.statItem}>
                        <View style={styles.iconContainer}>
                            <Ionicons name="lock-closed-outline" size={20} color="#739E82" />
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.label}>Lock-in Period</Text>
                            <Text style={styles.value}>{lockInPeriod}</Text>
                        </View>
                    </View>
                    <View style={styles.statItem}>
                        <View style={styles.iconContainer}>
                            <Ionicons name="checkbox-outline" size={20} color="#739E82" />
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.label}>Benchmark</Text>
                            <Text style={styles.value}>{benchmark}</Text>
                        </View>
                    </View>
                </View>

                {/* Row 3 */}
                <View style={styles.statRow}>
                    <View style={styles.statItem}>
                        <View style={styles.iconContainer}>
                            <MaterialCommunityIcons name="refresh" size={20} color="#739E82" />
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.label}>Exit Load</Text>
                            <View style={styles.valueWithIcon}>
                                <Text style={styles.value}>{exitLoad}</Text>
                                <Ionicons name="information-circle-outline" size={16} color="#4A4A4A" style={styles.infoIcon} />
                            </View>
                        </View>
                    </View>
                    <View style={styles.statItem}>
                        <View style={styles.iconContainer}>
                            <Ionicons name="calendar-outline" size={20} color="#739E82" />
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.label}>Listing Date</Text>
                            <Text style={styles.value}>{listingDate}</Text>
                        </View>
                    </View>
                </View>

                {/* Row 4 */}
                <View style={styles.statRow}>
                    <View style={styles.statItem}>
                        <View style={styles.iconContainer}>
                            <MaterialCommunityIcons name="bank-outline" size={20} color="#739E82" />
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.label}>AMC</Text>
                            <Text style={styles.value}>{amc}</Text>
                        </View>
                    </View>
                    <View style={styles.statItem}>
                        <View style={styles.iconContainer}>
                            <MaterialCommunityIcons name="folder-outline" size={20} color="#739E82" />
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.label}>RTA</Text>
                            <Text style={styles.value}>{rta}</Text>
                        </View>
                    </View>
                </View>
            </View>

            {/* Contact Details */}
            <View style={styles.contactContainer}>
                <View style={styles.contactItem}>
                    <View style={styles.iconContainer}>
                        <MaterialCommunityIcons name="card-account-details-outline" size={20} color="#739E82" />
                    </View>
                    <View style={styles.textContainer}>
                        <Text style={styles.label}>Contact Details</Text>
                        <Text style={styles.addressText}>{contactAddress}</Text>
                        <Text style={styles.telText}>Tel no.: {contactTel}</Text>
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: '#fff',
    },
    objectiveContainer: {
        marginBottom: 24,
    },
    objectiveText: {
        fontSize: 14,
        color: '#4A4A4A',
        lineHeight: 20,
    },
    boldLabel: {
        fontWeight: 'bold',
        color: '#1A1A1A',
    },
    statsGrid: {
        marginBottom: 16,
    },
    statRow: {
        flexDirection: 'row',
        marginBottom: 24,
    },
    statItem: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    iconContainer: {
        width: 32,
        height: 32,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 8,
    },
    textContainer: {
        flex: 1,
    },
    label: {
        fontSize: 14,
        color: '#9098A3',
        marginBottom: 4,
    },
    value: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1A1A1A',
    },
    valueWithIcon: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    infoIcon: {
        marginLeft: 4,
    },
    contactContainer: {
        marginTop: 8,
    },
    contactItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    addressText: {
        fontSize: 14,
        color: '#1A1A1A',
        lineHeight: 20,
        fontWeight: '500',
        marginTop: 2,
    },
    telText: {
        fontSize: 14,
        color: '#1A1A1A',
        marginTop: 4,
        fontWeight: '500',
    },
});
