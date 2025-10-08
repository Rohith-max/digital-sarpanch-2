import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Sprout, Droplets, CloudRain, Bug, TrendingUp, AlertCircle } from 'lucide-react-native';
import { useState } from 'react';

export default function FarmScreen() {
  const [cropHealth] = useState({
    overall: 85,
    status: 'Good',
    lastUpdated: new Date(),
  });

  const [soilMoisture] = useState(68);
  const [irrigation] = useState({
    nextScheduled: new Date(Date.now() + 86400000),
    status: 'On Schedule',
    waterSaved: 2400,
  });

  const [weatherForecast] = useState([
    { day: 'Today', temp: '32°C', rainfall: '15mm', humidity: 75 },
    { day: 'Tomorrow', temp: '30°C', rainfall: '45mm', humidity: 82 },
    { day: 'Day 3', temp: '28°C', rainfall: '25mm', humidity: 78 },
  ]);

  const [recommendations] = useState([
    {
      id: '1',
      title: 'Postpone Irrigation',
      description: 'Heavy rainfall expected tomorrow. Postpone scheduled irrigation to save water and prevent waterlogging.',
      priority: 'high',
      agent: 'Water Agent',
      action: 'Reschedule for Day 4',
      savings: '800L water',
    },
    {
      id: '2',
      title: 'Pest Risk Alert',
      description: 'High humidity levels increase risk of fungal infection. Consider preventive spray.',
      priority: 'medium',
      agent: 'Farm Agent',
      action: 'Apply fungicide',
    },
    {
      id: '3',
      title: 'Optimal Harvest Window',
      description: 'Based on crop maturity and weather patterns, optimal harvest window is in 12-14 days.',
      priority: 'low',
      agent: 'Farm Agent',
      action: 'Plan harvest',
    },
  ]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return '#dc2626';
      case 'medium':
        return '#ea580c';
      default:
        return '#16a34a';
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Sprout size={32} color="#ffffff" />
        <Text style={styles.headerTitle}>Farm Agent</Text>
        <Text style={styles.headerSubtitle}>AI-Powered Crop Management</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Crop Health Overview</Text>
        <View style={styles.healthCard}>
          <View style={styles.healthHeader}>
            <View>
              <Text style={styles.healthValue}>{cropHealth.overall}%</Text>
              <Text style={styles.healthLabel}>Overall Health</Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: '#16a34a' }]}>
              <Text style={styles.statusText}>{cropHealth.status}</Text>
            </View>
          </View>
          <View style={styles.healthMetrics}>
            <View style={styles.metric}>
              <Droplets size={20} color="#3b82f6" />
              <Text style={styles.metricLabel}>Soil Moisture</Text>
              <Text style={styles.metricValue}>{soilMoisture}%</Text>
            </View>
            <View style={styles.metric}>
              <CloudRain size={20} color="#6366f1" />
              <Text style={styles.metricLabel}>Irrigation</Text>
              <Text style={styles.metricValue}>{irrigation.status}</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Weather Forecast</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.weatherScroll}>
          {weatherForecast.map((day, index) => (
            <View key={index} style={styles.weatherCard}>
              <Text style={styles.weatherDay}>{day.day}</Text>
              <CloudRain size={32} color="#3b82f6" style={styles.weatherIcon} />
              <Text style={styles.weatherTemp}>{day.temp}</Text>
              <View style={styles.weatherDetail}>
                <Droplets size={14} color="#6b7280" />
                <Text style={styles.weatherText}>{day.rainfall}</Text>
              </View>
              <Text style={styles.weatherHumidity}>{day.humidity}% humidity</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <View style={styles.irrigationCard}>
          <View style={styles.irrigationHeader}>
            <Droplets size={24} color="#3b82f6" />
            <Text style={styles.irrigationTitle}>Smart Irrigation</Text>
          </View>
          <View style={styles.irrigationDetails}>
            <View style={styles.irrigationRow}>
              <Text style={styles.irrigationLabel}>Next Scheduled:</Text>
              <Text style={styles.irrigationValue}>
                {irrigation.nextScheduled.toLocaleDateString()}
              </Text>
            </View>
            <View style={styles.irrigationRow}>
              <Text style={styles.irrigationLabel}>Water Saved (This Month):</Text>
              <Text style={[styles.irrigationValue, { color: '#16a34a' }]}>
                {irrigation.waterSaved}L
              </Text>
            </View>
          </View>
          <Text style={styles.irrigationNote}>
            AI optimizes irrigation based on soil moisture, weather forecasts, and power availability
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <AlertCircle size={24} color="#ea580c" />
          <Text style={styles.sectionTitle}>AI Recommendations</Text>
        </View>
        {recommendations.map((rec) => (
          <View key={rec.id} style={styles.recommendationCard}>
            <View style={styles.recHeader}>
              <View style={styles.recTitleContainer}>
                <Text style={styles.recTitle}>{rec.title}</Text>
                <Text style={styles.recAgent}>{rec.agent}</Text>
              </View>
              <View style={[styles.priorityDot, { backgroundColor: getPriorityColor(rec.priority) }]} />
            </View>
            <Text style={styles.recDescription}>{rec.description}</Text>
            <View style={styles.recFooter}>
              <View style={styles.recActionContainer}>
                <Text style={styles.recActionLabel}>Recommended Action:</Text>
                <Text style={styles.recAction}>{rec.action}</Text>
              </View>
              {rec.savings && (
                <View style={styles.savingsBadge}>
                  <TrendingUp size={14} color="#16a34a" />
                  <Text style={styles.savingsText}>{rec.savings}</Text>
                </View>
              )}
            </View>
            <TouchableOpacity style={styles.implementButton}>
              <Text style={styles.implementButtonText}>Implement</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.quickActionButton}>
            <Bug size={24} color="#ffffff" />
            <Text style={styles.quickActionText}>Report Pest</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionButton}>
            <CloudRain size={24} color="#ffffff" />
            <Text style={styles.quickActionText}>Weather Alert</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    backgroundColor: '#16a34a',
    padding: 24,
    paddingTop: 60,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: 12,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#dcfce7',
    marginTop: 4,
  },
  section: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
    marginLeft: 8,
  },
  healthCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  healthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  healthValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#16a34a',
  },
  healthLabel: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
  },
  statusBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  statusText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  healthMetrics: {
    flexDirection: 'row',
    gap: 16,
  },
  metric: {
    flex: 1,
    backgroundColor: '#f9fafb',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 8,
    textAlign: 'center',
  },
  metricValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginTop: 4,
  },
  weatherScroll: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  weatherCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    width: 140,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  weatherDay: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 12,
  },
  weatherIcon: {
    marginBottom: 12,
  },
  weatherTemp: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  weatherDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  weatherText: {
    fontSize: 13,
    color: '#6b7280',
  },
  weatherHumidity: {
    fontSize: 11,
    color: '#9ca3af',
  },
  irrigationCard: {
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: '#bfdbfe',
  },
  irrigationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  irrigationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e40af',
    marginLeft: 12,
  },
  irrigationDetails: {
    marginBottom: 12,
  },
  irrigationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  irrigationLabel: {
    fontSize: 14,
    color: '#1e40af',
  },
  irrigationValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1e40af',
  },
  irrigationNote: {
    fontSize: 12,
    color: '#60a5fa',
    fontStyle: 'italic',
  },
  recommendationCard: {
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
  recHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  recTitleContainer: {
    flex: 1,
  },
  recTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  recAgent: {
    fontSize: 11,
    color: '#6b7280',
    fontWeight: '600',
  },
  priorityDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  recDescription: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
    marginBottom: 12,
  },
  recFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  recActionContainer: {
    flex: 1,
  },
  recActionLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 2,
  },
  recAction: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#16a34a',
  },
  savingsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0fdf4',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  savingsText: {
    fontSize: 12,
    color: '#16a34a',
    fontWeight: '600',
  },
  implementButton: {
    backgroundColor: '#16a34a',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  implementButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
  },
  quickActionButton: {
    flex: 1,
    backgroundColor: '#16a34a',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  quickActionText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 8,
  },
});
