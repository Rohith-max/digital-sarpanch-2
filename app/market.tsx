import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { ArrowLeft, TrendingUp, Filter, RefreshCw } from 'lucide-react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import MarketPriceCard from '@/components/MarketPriceCard';

export default function MarketScreen() {
  const router = useRouter();
  const [selectedCommodity, setSelectedCommodity] = useState('All');

  const [marketData] = useState([
    {
      id: '1',
      mandi: 'Mehsana Mandi',
      commodity: 'Wheat',
      price: 2150,
      unit: 'quintal',
      change: 12,
      distance: '15 km',
      lastUpdated: '2 hours ago',
    },
    {
      id: '2',
      mandi: 'Ahmedabad APMC',
      commodity: 'Wheat',
      price: 2080,
      unit: 'quintal',
      change: 8,
      distance: '45 km',
      lastUpdated: '3 hours ago',
    },
    {
      id: '3',
      mandi: 'Visnagar Mandi',
      commodity: 'Rice',
      price: 3200,
      unit: 'quintal',
      change: -5,
      distance: '25 km',
      lastUpdated: '1 hour ago',
    },
    {
      id: '4',
      mandi: 'Mehsana Mandi',
      commodity: 'Cotton',
      price: 6500,
      unit: 'quintal',
      change: 15,
      distance: '15 km',
      lastUpdated: '4 hours ago',
    },
    {
      id: '5',
      mandi: 'Patan Mandi',
      commodity: 'Groundnut',
      price: 5800,
      unit: 'quintal',
      change: 3,
      distance: '32 km',
      lastUpdated: '2 hours ago',
    },
  ]);

  const commodities = ['All', 'Wheat', 'Rice', 'Cotton', 'Groundnut'];

  const [aiRecommendation] = useState({
    commodity: 'Wheat',
    mandi: 'Mehsana Mandi',
    reason: 'Highest price with 12% increase in last 24 hours. Optimal time to sell.',
    savings: '₹8,400 extra per 100 quintal',
  });

  const filteredData =
    selectedCommodity === 'All' ? marketData : marketData.filter((item) => item.commodity === selectedCommodity);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="#ffffff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Market Prices</Text>
        <TouchableOpacity style={styles.refreshButton}>
          <RefreshCw size={20} color="#ffffff" />
        </TouchableOpacity>
      </View>

      <ScrollView>
        <View style={styles.aiCard}>
          <View style={styles.aiHeader}>
            <TrendingUp size={24} color="#16a34a" />
            <Text style={styles.aiTitle}>AI Recommendation</Text>
          </View>
          <Text style={styles.aiText}>
            Best market for <Text style={styles.aiBold}>{aiRecommendation.commodity}</Text>:{' '}
            <Text style={styles.aiBold}>{aiRecommendation.mandi}</Text>
          </Text>
          <Text style={styles.aiReason}>{aiRecommendation.reason}</Text>
          <View style={styles.savingsBadge}>
            <TrendingUp size={16} color="#16a34a" />
            <Text style={styles.savingsText}>{aiRecommendation.savings}</Text>
          </View>
        </View>

        <View style={styles.filtersContainer}>
          <View style={styles.filterHeader}>
            <Filter size={20} color="#1f2937" />
            <Text style={styles.filterTitle}>Filter by Commodity</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
            {commodities.map((commodity) => (
              <TouchableOpacity
                key={commodity}
                style={[styles.filterChip, selectedCommodity === commodity && styles.filterChipActive]}
                onPress={() => setSelectedCommodity(commodity)}>
                <Text
                  style={[styles.filterChipText, selectedCommodity === commodity && styles.filterChipTextActive]}>
                  {commodity}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Market Prices ({filteredData.length} {filteredData.length === 1 ? 'result' : 'results'})
          </Text>
          {filteredData.map((item) => (
            <MarketPriceCard
              key={item.id}
              mandi={item.mandi}
              commodity={item.commodity}
              price={item.price}
              unit={item.unit}
              change={item.change}
              distance={item.distance}
              lastUpdated={item.lastUpdated}
            />
          ))}
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Market Intelligence</Text>
          <Text style={styles.infoText}>
            Prices are updated every 2 hours from government AGMARKNET data. AI analyzes trends, weather, and
            demand to recommend optimal selling times.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    backgroundColor: '#7c3aed',
    padding: 16,
    paddingTop: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    flex: 1,
    textAlign: 'center',
  },
  refreshButton: {
    padding: 8,
  },
  aiCard: {
    margin: 16,
    backgroundColor: '#dcfce7',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#16a34a',
  },
  aiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  aiTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#15803d',
    marginLeft: 8,
  },
  aiText: {
    fontSize: 14,
    color: '#166534',
    marginBottom: 8,
    lineHeight: 20,
  },
  aiBold: {
    fontWeight: 'bold',
    color: '#14532d',
  },
  aiReason: {
    fontSize: 13,
    color: '#166534',
    marginBottom: 12,
    lineHeight: 18,
  },
  savingsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0fdf4',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    alignSelf: 'flex-start',
    gap: 6,
  },
  savingsText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#16a34a',
  },
  filtersContainer: {
    padding: 16,
    paddingBottom: 0,
  },
  filterHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  filterTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1f2937',
    marginLeft: 8,
  },
  filterScroll: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  filterChip: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  filterChipActive: {
    backgroundColor: '#7c3aed',
    borderColor: '#7c3aed',
  },
  filterChipText: {
    fontSize: 14,
    color: '#1f2937',
    fontWeight: '600',
  },
  filterChipTextActive: {
    color: '#ffffff',
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
  },
  infoBox: {
    margin: 16,
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#bfdbfe',
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    color: '#1e40af',
    lineHeight: 18,
  },
});
