import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface AnalyticsItem {
    type: string;
    title: string;
    value: string;
    description: string;
}

interface KeyStatsProps {
    stats: AnalyticsItem[];
}

const IconRenderer = ({ type }: { type: string }) => {
    switch (type) {
        case 'beta':
            return <Text style={styles.iconText}>β</Text>;
        case 'stdDev':
            return <Ionicons name="analytics-outline" size={20} color="#739E82" />;
        case 'sharpe':
            return <Text style={styles.iconText}>%</Text>;
        case 'alpha':
            return <Text style={styles.iconText}>α</Text>;
        case 'sortino':
        case 'stdDev2':
            return <Ionicons name="trending-up-outline" size={20} color="#739E82" />;
        case 'downCapture':
            return <Ionicons name="arrow-down-circle-outline" size={22} color="#739E82" />;
        case 'upCapture':
            return <Ionicons name="arrow-up-circle-outline" size={22} color="#739E82" />;
        case 'infoRatio':
            return <Ionicons name="alert-circle-outline" size={22} color="#739E82" />;
        default:
            return <Ionicons name="information-circle-outline" size={20} color="#739E82" />;
    }
};

export const KeyStats: React.FC<KeyStatsProps> = ({ stats }) => {
    return (
        <View style={styles.container}>
            <View style={styles.list}>
                {stats.map((stat, index) => (
                    <View key={index} style={styles.listItem}>
                        <View style={styles.iconBox}>
                            <IconRenderer type={stat.type} />
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.titleRow}>
                                <Text style={styles.title}>{stat.title}</Text>
                                {stat.value ? <Text style={styles.value}>: {stat.value}</Text> : null}
                            </Text>
                            <Text style={styles.description}>{stat.description}</Text>
                        </View>
                    </View>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingTop: 16,
        paddingBottom: 8,
        paddingHorizontal: 16,
        backgroundColor: '#fff',
    },
    list: {
        width: '100%',
    },
    listItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 24,
    },
    iconBox: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#E9EFEA',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    iconText: {
        fontSize: 22,
        color: '#739E82',
        fontWeight: '300',
    },
    textContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    titleRow: {
        marginBottom: 4,
    },
    title: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1A1A1A',
    },
    value: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1A1A1A',
    },
    description: {
        fontSize: 13,
        color: '#4A4A4A',
        lineHeight: 18,
    },
});
