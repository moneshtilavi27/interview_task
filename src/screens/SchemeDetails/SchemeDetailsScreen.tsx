import { SchemeInfo } from '@/src/components/details/SchemeInfo';
import { SimilarFunds } from '@/src/components/details/SimilarFunds';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Accordion } from '../../components/common/Accordion';
import { AllocationAnalysis } from '../../components/details/AllocationAnalysis';
import { FundManager } from '../../components/details/FundManager';
import { HoldingAnalysis } from '../../components/details/HoldingAnalysis';
import { KeyStats } from '../../components/details/KeyStats';
import { NavGraph } from '../../components/details/NavGraph';
import { ReturnAnalysis } from '../../components/details/ReturnAnalysis';
import { ReturnCalculator } from '../../components/details/ReturnCalculator';
import { Riskometer } from '../../components/details/Riskometer';
import { SchemeHeader } from '../../components/details/SchemeHeader';
import apiResponse from '../../data/scheme_payload.json';

// Define types based on the new JSON structure
// Partial definition to cover what we need
interface SchemePayload {
    scheme_name: string;
    category_name: string;
    sub_category_name: string;
    riskometer_value: string;
    nav_value: number;
    nav_date: string;
    per_day_nav: string;
    per_day_nav_percentage: string;
    nav_json: { nav: number; nav_date: string }[];
    sip_returns: { month: string; percentage: string | number }[];
    lumpsum_return: { month: string; percentage: string | number }[];
    min_investment: number;
    aum_value: string;
    expense_ratio: number;
    exit_load: string;
    mf_sector_details: { sector_name: string; percentage_assets: number }[];
    amc_name: string;
    scheme_description_ai?: string;
    min_sip_amount?: number;
    min_lumpsum_amount?: number;
    latest_nav_date?: string;
    plan_type?: string;
    scheme_objective?: string;
    lock_in_period?: string;
    benchmark_index_name?: string;
    listing_date?: string;
    rta?: string;
    amc_address1?: string;
    amc_address2?: string;
    amc_address3?: string;
    amc_address4?: string;
    amc_address5?: string;
    amc_phone?: string;
}

export default function SchemeDetailsScreen() {
    const { t } = useTranslation();
    const router = useRouter();
    const [data, setData] = useState<SchemePayload | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate API call and extraction
        setTimeout(() => {
            if (apiResponse.success === "1" && apiResponse.result && apiResponse.result.length > 0) {
                const scheme = apiResponse.result[0].mf_schemes[0];
                setData(scheme as any); // Type assertion for simplicity with large JSON
            }
            setLoading(false);
        }, 500);
    }, []);

    if (loading) {
        return (
            <SafeAreaView style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#2E7D32" />
            </SafeAreaView>
        );
    }

    if (!data) {
        return (
            <SafeAreaView style={styles.loadingContainer}>
                <Text>Error loading data</Text>
            </SafeAreaView>
        );
    }

    // Map new data to component props

    // Graph Data
    const graphData = data.nav_json ? data.nav_json.map(item => ({
        date: item.nav_date,
        value: item.nav
    })) : [];

    // Returns
    const sipReturns = data.sip_returns ? data.sip_returns.map(item => ({
        period: item.month,
        fund: typeof item.percentage === 'string' ? parseFloat(item.percentage) : item.percentage,
        benchmark: 0 // Not in JSON, assume 0 or handle in component
    })) : [];

    const lumpsumReturns = data.lumpsum_return ? data.lumpsum_return.map(item => ({
        period: item.month,
        fund: typeof item.percentage === 'string' ? parseFloat(item.percentage) : item.percentage,
        benchmark: 0
    })) : [];

    // Stats (Analytics)
    const analyticsData = [
        { type: 'beta', title: 'Beta', value: '0.85', description: 'Slightly less volatile than the market' },
        { type: 'stdDev', title: 'Std. Deviation', value: '12%', description: 'Moderate volatility compared to peers' },
        { type: 'sharpe', title: 'Sharpe Ratio', value: '0.9 - 1.0', description: 'Strong risk-adjusted returns' },
        { type: 'alpha', title: 'Alpha', value: '', description: 'Reflects how much a fund has outperformed its benchmark.' },
        { type: 'sortino', title: 'Sortino Ratio', value: '1.2 - 1.4', description: 'Good downside protection with strong return profile' },
        { type: 'downCapture', title: 'Down Capture', value: '70-75%', description: 'Falls less than the market in downturns' },
        { type: 'stdDev2', title: 'Std. Deviation', value: '0.5', description: 'Very low volatility, indicating highly stable and consistent performance.' },
        { type: 'upCapture', title: 'Up Capture', value: '95-100%', description: 'Captures almost all upside of the market.' },
        { type: 'infoRatio', title: 'Information Ratio', value: '0.5 - 0.7', description: 'Reasonably consistent in generating alpha over benchmark.' },
    ];

    // Allocation
    const allocation = data.mf_sector_details ? data.mf_sector_details.map(item => ({
        sector: item.sector_name,
        percentage: item.percentage_assets
    })) : [];

    // Holdings (Mocked from Screenshot for UI exactly before API integration)
    const holdingsData = [
        { name: 'National Aluminium Co', value: 98, percentage: 3.3 },
        { name: 'Kalyan Jewellers India', value: 98, percentage: 5.3 },
        { name: 'Tata Communications', value: 97, percentage: 4.3 },
        { name: 'Hindustan Unilever', value: 95, percentage: 4.3 },
        { name: 'Adani Green Energy', value: 96, percentage: 1.3 },
        { name: 'TVS Motor Company', value: 98, percentage: 1.3 },
    ];

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            {/* Background Header - Fixed at top */}
            <View style={styles.headerBackground}>
                <SafeAreaView edges={['top']}>
                    <View style={styles.topNavBar}>
                        <TouchableOpacity onPress={() => router.back()} style={styles.navButton}>
                            <Ionicons name="chevron-back" size={28} color="#fff" />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>Scheme Details</Text>
                        <View style={styles.navActions}>
                            <TouchableOpacity
                                style={styles.navButton}
                                onPress={() => console.log('Search pressed')}
                            >
                                <Ionicons name="search" size={24} color="#fff" />
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.navButton, { marginLeft: 12 }]}
                                onPress={() => console.log('Cart pressed')}
                            >
                                <Ionicons name="cart-outline" size={24} color="#fff" />
                                <View style={styles.cartBadge}>
                                    <Text style={styles.cartBadgeText}>3</Text>
                                </View>
                            </TouchableOpacity>
                        </View>
                    </View>
                </SafeAreaView>
            </View>
            <View style={styles.scrollContainer}>
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.scrollContent}
                    stickyHeaderIndices={[]}
                >
                    {/* Overlapping Card */}
                    <View style={styles.overlapContainer}>
                        <SchemeHeader
                            name={data.scheme_name}
                            tags={[data.category_name, data.sub_category_name, data.plan_type || 'Growth'].filter(Boolean)}
                            riskLevel={data.riskometer_value}
                            nav={data.nav_value?.toString()}
                            navDate={data.latest_nav_date ? new Date(data.latest_nav_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' }) : "N/A"}
                            dayChange={`+ ₹${data.per_day_nav || '0.00'}`}
                            dayChangePercentage={data.per_day_nav_percentage || '0.00'}
                            aum={data.aum_value}
                        />
                    </View>

                    <NavGraph
                        data={graphData}
                        currentNav={data.nav_value}
                        currentDate={data.latest_nav_date ? new Date(data.latest_nav_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' }).replace(' ', " '") : "N/A"}
                        returns={lumpsumReturns.map(r => ({ period: r.period, percentage: r.fund }))}
                        minOneTimeAmount={data.min_lumpsum_amount || data.min_investment || 5000}
                        minSipAmount={data.min_sip_amount || 100}
                    />

                    {/* Return Analysis Accordion */}
                    <Accordion title={t('scheme_details.return_analysis')} initiallyExpanded={true}>
                        <ReturnAnalysis
                            sipData={sipReturns}
                            lumpsumData={lumpsumReturns}
                        />
                    </Accordion>

                    {/* Analytics Accordion */}
                    <Accordion title="Analytics">
                        <KeyStats stats={analyticsData} />
                    </Accordion>

                    {/* Allocation Analysis Accordion */}
                    <Accordion title={t('scheme_details.allocation_analysis')}>
                        <AllocationAnalysis data={allocation} />
                    </Accordion>

                    {/* Holding Analysis Accordion */}
                    <Accordion title="Holding Analysis">
                        <HoldingAnalysis data={holdingsData} />
                    </Accordion>

                    {/* Riskometer Accordion */}
                    <Accordion title="Riskometer" initiallyExpanded={true}>
                        <Riskometer riskLevel={data.riskometer_value} />
                    </Accordion>

                    {/* Scheme Info Accordion */}
                    <Accordion title="Scheme Info">
                        <SchemeInfo
                            objective={data.scheme_objective || "To generate long-term capital growth from an actively managed portfolio primarily of equity and Equity Related Securities."}
                            expenseRatio={`${data.expense_ratio}% (inclusive of GST)`}
                            aum={data.aum_value}
                            lockInPeriod={data.lock_in_period ? `${parseInt(data.lock_in_period) / 365} Years` : "Nil"}
                            benchmark={data.benchmark_index_name || "NIFTY 500 TRI"}
                            exitLoad={data.exit_load || "Applicable"}
                            listingDate={data.listing_date ? new Date(data.listing_date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : "1 Jan, 2022"}
                            amc={data.amc_name}
                            rta={data.rta || "CAMS"}
                            contactAddress={`${data.amc_address1 || ''} ${data.amc_address2 || ''} ${data.amc_address3 || ''} ${data.amc_address4 || ''} ${data.amc_address5 || ''}`.trim()}
                            contactTel={data.amc_phone || "022-61406555"}
                        />
                    </Accordion>

                    {/* Fund Manager Accordion */}
                    <Accordion title={t('scheme_details.fund_manager')}>
                        <FundManager
                            managers={[
                                { name: 'Rajeev Thakkar', tenure: 'Sept 2017 - Present | 7 years' },
                                { name: 'Rajeev Thakkar', tenure: 'Sept 2017 - Present | 7 years' },
                                { name: 'Rajeev Thakkar', tenure: 'Sept 2017 - Present | 7 years' },
                                { name: 'Rajeev Thakkar', tenure: 'Sept 2017 - Present | 7 years' },
                            ]}
                        />
                    </Accordion>


                    {/* Return Calculator */}
                    <Accordion title={t('scheme_details.calculate_returns')}>
                        <ReturnCalculator
                            sipReturns={data.sip_returns}
                            lumpsumReturns={data.lumpsum_return}
                        />
                    </Accordion>

                    {/* Similar Funds */}
                    <SimilarFunds
                        funds={[
                            {
                                name: 'Nippon India Multi Cap...',
                                category: 'Equity',
                                subCategory: 'Multi Cap',
                                rating: 5,
                                logo: 'https://companieslogo.com/img/orig/NIPPONLIFE.T-4d9c7923.png?t=1633512211'
                            },
                            {
                                name: 'HSBC Value Fund',
                                category: 'Equity',
                                subCategory: 'Value',
                                rating: 4,
                                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/HSBC_logo_%282018%29.svg/1200px-HSBC_logo_%282018%29.svg.png'
                            },
                            {
                                name: 'Tata Digital India Fund',
                                category: 'Equity',
                                subCategory: 'Sectoral',
                                rating: 5,
                                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Tata_logo.svg/1024px-Tata_logo.svg.png'
                            },
                            {
                                name: 'ICICI Prudential Bluechip',
                                category: 'Equity',
                                subCategory: 'Large Cap',
                                rating: 4,
                                logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/1/12/ICICI_Prudential_Mutual_Fund_logo.svg/1200px-ICICI_Prudential_Mutual_Fund_logo.svg.png'
                            }
                        ]}
                    />

                </ScrollView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    scrollContainer: {
        flex: 1,
        marginTop: 130,
        // paddingBottom: 130,
    },
    headerBackground: {
        backgroundColor: '#6C9D81',
        height: 350, // Height to cover the top area including status bar
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 0,
    },
    topNavBar: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        justifyContent: 'space-between',
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: '500',
        color: '#fff',
        letterSpacing: 0.5,
    },
    navActions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    navButton: {
        padding: 4,
    },
    cartBadge: {
        position: 'absolute',
        top: -4,
        right: -4,
        backgroundColor: '#fff',
        borderRadius: 8,
        minWidth: 16,
        height: 16,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1.5,
        borderColor: '#6C9D81',
    },
    cartBadgeText: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#6C9D81',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    scrollContent: {
        // paddingTop: 100, // Starts below the nav bar, allowing cards to overlap
        paddingBottom: 40,
    },
    overlapContainer: {
        marginTop: 0, // Card sits on the background
        marginBottom: 16,
        zIndex: 2,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        marginHorizontal: 16,
        marginBottom: 16,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#E0E0E0',
    }
});