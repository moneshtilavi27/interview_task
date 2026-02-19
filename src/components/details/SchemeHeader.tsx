import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface SchemeHeaderProps {
    name: string;
    tags: string[];
    riskLevel: string;
    nav: string;
    navDate: string;
    dayChange: string;
    dayChangePercentage: string;
    aum?: string;
}

export const SchemeHeader: React.FC<SchemeHeaderProps> = ({
    name,
    tags,
    nav,
    navDate,
    dayChange,
    dayChangePercentage,
}) => {
    const { t } = useTranslation();
    const [bookmarked, setBookmarked] = React.useState(false);

    const renderStars = (rating: number) => {
        return (
            <View style={styles.starsContainer}>
                {[1, 2, 3, 4, 5].map((star) => (
                    <Ionicons
                        key={star}
                        name={star <= rating ? "star" : "star-outline"}
                        size={18}
                        color="#6C9D81"
                        style={{ marginRight: 2 }}
                    />
                ))}
            </View>
        );
    };

    // Split NAV for stylistic rendering
    const navParts = nav.split('.');
    const navInteger = navParts[0];
    const navDecimal = navParts[1] ? `.${navParts[1]}` : '';

    return (
        <View style={styles.container}>
            {/* Top Row: Pills & Bookmark */}
            <View style={styles.topRow}>
                <View style={styles.pillsContainer}>
                    {tags.map((tag, index) => (
                        <View key={index} style={styles.pill}>
                            <Text style={styles.pillText}>{tag}</Text>
                        </View>
                    ))}
                </View>
                <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => setBookmarked(!bookmarked)}
                >
                    <Ionicons
                        name={bookmarked ? "bookmark" : "bookmark-outline"}
                        size={26}
                        color="#6C9D81"
                    />
                </TouchableOpacity>
            </View>

            {/* Identity Section */}
            <View style={styles.identitySection}>
                <View style={styles.logoContainer}>
                    <View style={styles.logoCircle}>
                        <MaterialCommunityIcons name="turtle" size={32} color="#2E7D32" />
                    </View>
                    {/* <Text style={styles.logoText}>PPFAS</Text> */}
                </View>
                <View style={styles.nameContainer}>
                    <Text style={styles.schemeName} numberOfLines={2}>{name}</Text>
                    <View style={styles.badge}>
                        <Ionicons name="flash" size={12} color="#fff" />
                        <Text style={styles.badgeText}>RESILIENT</Text>
                    </View>
                </View>
            </View>

            {/* Data Grid: 2 columns, 3 rows */}
            <View style={styles.dataGrid}>
                {/* Row 1 */}
                <View style={styles.gridItem}>
                    <Text style={styles.statLabel}>NAV : {navDate}</Text>
                    <View style={styles.navRow}>
                        <Text style={styles.navValueMain}>₹{navInteger}</Text>
                        <Text style={styles.navValueSub}>{navDecimal}</Text>
                        <View style={styles.changeBadge}>
                            <Ionicons name="caret-up" size={10} color="#2E7D32" />
                            <Text style={styles.changeText}> ₹{dayChange.replace(/[+₹ ]/g, '')} (+{dayChangePercentage}%)</Text>
                        </View>
                    </View>
                </View>
                <View style={styles.gridItem}>
                    <Text style={styles.statLabel}>AUM</Text>
                    <Text style={styles.statValue}>₹1,26,285 Cr.</Text>
                </View>

                {/* Row 2 */}
                <View style={styles.gridItem}>
                    <Text style={styles.statLabel}>1 Yr Return</Text>
                    <Text style={styles.statValue}>12.32%</Text>
                </View>
                <View style={styles.gridItem}>
                    <Text style={styles.statLabel}>Benchmark Index</Text>
                    <Text style={styles.statValue}>S&P BSE PSU TR INR</Text>
                </View>

                {/* Row 3 */}
                <View style={styles.gridItem}>
                    <Text style={styles.statLabel}>1 Yr Benchmark Return</Text>
                    <Text style={styles.statValue}>10.12%</Text>
                </View>
                <View style={styles.gridItem}>
                    <Text style={styles.statLabel}>Value Research Rating</Text>
                    {renderStars(5)}
                </View>
            </View>

            {/* Quote Block */}
            <View style={{}}>
                <Text style={styles.quoteText}>
                    “A value-driven flexicap fund with global diversification that has consistently beaten its category average over long-term horizons, offering strong risk-adjusted returns.”
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#EBF4F0', // Matched light green tint
        marginHorizontal: 16,
        borderRadius: 28,
        padding: 24,
        elevation: 6,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
    },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    pillsContainer: {
        flexDirection: 'row',
    },
    pill: {
        borderWidth: 1,
        borderColor: '#B0BEC5',
        borderRadius: 20,
        paddingHorizontal: 12,
        paddingVertical: 5,
        marginRight: 8,
        backgroundColor: '#fff',
    },
    pillText: {
        fontSize: 12,
        color: '#455A64',
        fontWeight: '500',
    },
    identitySection: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 28,
    },
    logoContainer: {
        alignItems: 'center',
        marginRight: 16,
    },
    logoCircle: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#EEEEEE',
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoText: {
        fontSize: 10,
        fontWeight: 'bold',
        marginTop: 4,
        color: '#424242',
    },
    nameContainer: {
        flex: 1,
    },
    schemeName: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 8,
        lineHeight: 28,
    },
    badge: {
        backgroundColor: '#1E56B1',
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 14,
    },
    badgeText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '800',
        marginLeft: 4,
        fontStyle: 'italic',
        letterSpacing: 0.5,
    },
    dataGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 12,
    },
    gridItem: {
        width: '50%',
        marginBottom: 24,
    },
    statLabel: {
        fontSize: 13,
        color: '#78909C',
        marginBottom: 6,
        fontWeight: '400',
    },
    statValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#212121',
    },
    navRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    navValueMain: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#212121',
    },
    navValueSub: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#212121',
        marginRight: 6,
    },
    changeBadge: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    changeText: {
        fontSize: 12,
        color: '#2E7D32',
        fontWeight: '600',
    },
    starsContainer: {
        flexDirection: 'row',
        marginTop: 4,
    },
    quoteText: {
        fontSize: 14,
        color: '#263238',
        lineHeight: 20,
        fontStyle: 'italic',
        textAlign: 'left',
        fontWeight: '400',
    },
});
