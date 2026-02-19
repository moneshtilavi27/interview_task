import { Image } from 'expo-image';
import React, { useState } from 'react';
import { Dimensions, NativeScrollEvent, NativeSyntheticEvent, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH * 0.7; // Width of the card

export interface SimilarFund {
    name: string;
    category: string;
    subCategory: string;
    rating: number;
    logo?: string;
}

interface SimilarFundsProps {
    funds: SimilarFund[];
}

export const SimilarFunds: React.FC<SimilarFundsProps> = ({ funds }) => {
    const [activeIndex, setActiveIndex] = useState(0);

    const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        const contentOffset = event.nativeEvent.contentOffset.x;
        const index = Math.round(contentOffset / CARD_WIDTH);
        setActiveIndex(index);
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.sectionTitle}>Funds in this category</Text>
                <TouchableOpacity>
                    <Text style={styles.viewAll}>VIEW ALL</Text>
                </TouchableOpacity>
            </View>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
                snapToInterval={CARD_WIDTH + 16} // card width + margin
                decelerationRate="fast"
                onScroll={handleScroll}
                scrollEventThrottle={16}
            >
                {funds.map((fund, index) => (
                    <View key={index} style={styles.card}>
                        <View style={styles.logoContainer}>
                            {fund.logo ? (
                                <Image source={{ uri: fund.logo }} style={styles.logo} />
                            ) : (
                                <View style={[styles.logoPlaceholder, { backgroundColor: '#F0F0F0' }]}>
                                    <Text style={styles.logoText}>{fund.name.substring(0, 2)}</Text>
                                </View>
                            )}
                        </View>
                        <Text style={styles.fundName} numberOfLines={2}>{fund.name}</Text>
                        <Text style={styles.categoryInfo}>
                            {fund.category} • {fund.subCategory} • {fund.rating} ★
                        </Text>
                    </View>
                ))}
            </ScrollView>

            <View style={styles.pagination}>
                {funds.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.dot,
                            activeIndex === index ? styles.activeDot : styles.inactiveDot
                        ]}
                    />
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        paddingVertical: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#2C3E50',
    },
    viewAll: {
        fontSize: 14,
        fontWeight: '600',
        color: '#739E82',
    },
    scrollContent: {
        paddingHorizontal: 16,
        paddingBottom: 20,
    },
    card: {
        width: CARD_WIDTH,
        backgroundColor: '#FFF5F5', // Very light pinkish tint from design
        borderRadius: 20,
        padding: 16,
        marginRight: 16,
        borderWidth: 1,
        borderColor: '#FFEBEB',
    },
    logoContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#F0F0F0',
    },
    logo: {
        width: 32,
        height: 32,
        resizeMode: 'contain',
    },
    logoPlaceholder: {
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#666',
    },
    fundName: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1A1A1A',
        marginBottom: 8,
    },
    categoryInfo: {
        fontSize: 14,
        color: '#4A4A4A',
        fontWeight: '400',
    },
    pagination: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 8,
    },
    dot: {
        height: 4,
        borderRadius: 2,
        marginHorizontal: 3,
    },
    activeDot: {
        width: 16,
        backgroundColor: '#739E82',
    },
    inactiveDot: {
        width: 6,
        backgroundColor: '#D1E0D7',
    },
});
