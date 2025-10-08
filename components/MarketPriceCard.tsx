import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { TrendingUp, TrendingDown, MapPin } from 'lucide-react-native';

interface MarketPriceCardProps {
  mandi: string;
  commodity: string;
  price: number;
  unit: string;
  change: number;
  distance: string;
  lastUpdated: string;
  onPress?: () => void;
}

export default function MarketPriceCard({
  mandi,
  commodity,
  price,
  unit,
  change,
  distance,
  lastUpdated,
  onPress,
}: MarketPriceCardProps) {
  const isPositive = change >= 0;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.header}>
        <View style={styles.commodityContainer}>
          <Text style={styles.commodity}>{commodity}</Text>
          <View style={styles.locationContainer}>
            <MapPin size={14} color="#6b7280" />
            <Text style={styles.location}>{mandi}</Text>
          </View>
        </View>
        <View style={[styles.changeBadge, { backgroundColor: isPositive ? '#dcfce7' : '#fee2e2' }]}>
          {isPositive ? <TrendingUp size={16} color="#16a34a" /> : <TrendingDown size={16} color="#dc2626" />}
          <Text style={[styles.changeText, { color: isPositive ? '#16a34a' : '#dc2626' }]}>
            {isPositive ? '+' : ''}
            {change}%
          </Text>
        </View>
      </View>

      <View style={styles.priceContainer}>
        <Text style={styles.priceSymbol}>₹</Text>
        <Text style={styles.price}>{price}</Text>
        <Text style={styles.unit}>/{unit}</Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.distance}>{distance} away</Text>
        <Text style={styles.updated}>Updated {lastUpdated}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  commodityContainer: {
    flex: 1,
  },
  commodity: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  location: {
    fontSize: 13,
    color: '#6b7280',
  },
  changeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  changeText: {
    fontSize: 13,
    fontWeight: 'bold',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 12,
  },
  priceSymbol: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#7c3aed',
  },
  price: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#7c3aed',
  },
  unit: {
    fontSize: 16,
    color: '#6b7280',
    marginLeft: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  distance: {
    fontSize: 12,
    color: '#6b7280',
  },
  updated: {
    fontSize: 12,
    color: '#9ca3af',
  },
});
