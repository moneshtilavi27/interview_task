import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export interface Manager {
    name: string;
    tenure: string;
}

interface FundManagerProps {
    managers: Manager[];
}

const getInitials = (name: string) => {
    return name
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
};

export const FundManager: React.FC<FundManagerProps> = ({ managers }) => {
    return (
        <View style={styles.container}>
            {managers.map((manager, index) => (
                <View key={index} style={styles.managerItem}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>{getInitials(manager.name)}</Text>
                    </View>
                    <View style={styles.info}>
                        <Text style={styles.name}>{manager.name},</Text>
                        <Text style={styles.tenure}>{manager.tenure}</Text>
                    </View>
                </View>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        backgroundColor: '#fff',
    },
    managerItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#82A3F0', // Light blue/purple from design
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    avatarText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    info: {
        flex: 1,
    },
    name: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1A1A1A', // Darker text for name
    },
    tenure: {
        fontSize: 13,
        color: '#9098A3', // Grey text for tenure
        marginTop: 4,
    },
});
