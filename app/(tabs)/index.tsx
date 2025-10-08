import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { AlertTriangle, CloudRain, TrendingUp, Calendar, Bell } from 'lucide-react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Alert, AgentActivity } from '@/types';

export default function HomeScreen() {
  const router = useRouter();
  const [alerts] = useState<Alert[]>([
    {
      id: '1',
      userId: 'user1',
      agentType: 'farm',
      priority: 'urgent',
      title: 'Heavy Rain Alert',
      message: 'Heavy rainfall expected in next 24 hours. Postpone irrigation scheduled for tomorrow.',
      actionRequired: true,
      isRead: false,
      delivered: true,
      deliveryMethod: 'app',
      metadata: { rainfall: 45, confidence: 0.92 },
      createdAt: new Date(),
    },
    {
      id: '2',
      userId: 'user1',
      agentType: 'education',
      priority: 'high',
      title: 'Student Attendance Alert',
      message: 'Ravi has been absent for 5 consecutive days. Please check on student welfare.',
      actionRequired: true,
      isRead: false,
      delivered: true,
      deliveryMethod: 'app',
      metadata: { studentName: 'Ravi', absenceDays: 5 },
      createdAt: new Date(),
    },
    {
      id: '3',
      userId: 'user1',
      agentType: 'market',
      priority: 'medium',
      title: 'Good Mandi Price',
      message: 'Wheat prices increased by 12% at Mehsana mandi. Consider selling today.',
      actionRequired: false,
      isRead: false,
      delivered: true,
      deliveryMethod: 'app',
      metadata: { commodity: 'wheat', priceIncrease: 12 },
      createdAt: new Date(),
    },
  ]);

  const [activities] = useState<AgentActivity[]>([
    {
      id: '1',
      agentType: 'farm',
      villageId: 'village1',
      actionType: 'prediction',
      description: 'Analyzed weather patterns and soil moisture',
      reasoning: 'Based on satellite data showing soil moisture at 85% and weather forecast predicting 45mm rain in 24hrs, irrigation should be postponed to prevent waterlogging.',
      confidenceScore: 0.92,
      requiresApproval: false,
      approved: true,
      metadata: { soilMoisture: 85, predictedRainfall: 45 },
      createdAt: new Date(),
    },
    {
      id: '2',
      agentType: 'welfare',
      villageId: 'village1',
      actionType: 'auto_draft',
      description: 'Auto-drafted PM-KISAN application for 3 eligible farmers',
      reasoning: 'Identified farmers meeting criteria: landholding <2 hectares, valid Aadhaar, no existing PM-KISAN enrollment.',
      confidenceScore: 0.88,
      requiresApproval: true,
      approved: false,
      metadata: { farmersCount: 3, schemeName: 'PM-KISAN' },
      createdAt: new Date(),
    },
  ]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return '#dc2626';
      case 'high':
        return '#ea580c';
      case 'medium':
        return '#ca8a04';
      default:
        return '#16a34a';
    }
  };

  const getAgentIcon = (agentType: string) => {
    switch (agentType) {
      case 'farm':
        return <CloudRain size={20} color="#16a34a" />;
      case 'education':
        return <Calendar size={20} color="#2563eb" />;
      case 'market':
        return <TrendingUp size={20} color="#7c3aed" />;
      default:
        return <Bell size={20} color="#64748b" />;
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Digital Sarpanch</Text>
        <Text style={styles.headerSubtitle}>AI-Powered Village Governance</Text>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <AlertTriangle size={24} color="#dc2626" />
          <Text style={styles.sectionTitle}>Active Alerts</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{alerts.filter(a => !a.isRead).length}</Text>
          </View>
        </View>

        {alerts.map((alert) => (
          <TouchableOpacity key={alert.id} style={styles.alertCard}>
            <View style={styles.alertHeader}>
              <View style={styles.alertIconContainer}>
                {getAgentIcon(alert.agentType)}
              </View>
              <View style={styles.alertContent}>
                <Text style={styles.alertTitle}>{alert.title}</Text>
                <Text style={styles.alertAgent}>{alert.agentType.toUpperCase()} AGENT</Text>
              </View>
              <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(alert.priority) }]}>
                <Text style={styles.priorityText}>{alert.priority}</Text>
              </View>
            </View>
            <Text style={styles.alertMessage}>{alert.message}</Text>
            {alert.actionRequired && (
              <TouchableOpacity style={styles.actionButton}>
                <Text style={styles.actionButtonText}>Take Action</Text>
              </TouchableOpacity>
            )}
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <TrendingUp size={24} color="#16a34a" />
          <Text style={styles.sectionTitle}>Recent Agent Activities</Text>
        </View>

        {activities.map((activity) => (
          <View key={activity.id} style={styles.activityCard}>
            <View style={styles.activityHeader}>
              <Text style={styles.activityType}>{activity.agentType.toUpperCase()}</Text>
              <View style={styles.confidenceContainer}>
                <Text style={styles.confidenceText}>
                  {Math.round(activity.confidenceScore * 100)}% confidence
                </Text>
              </View>
            </View>
            <Text style={styles.activityDescription}>{activity.description}</Text>
            <View style={styles.reasoningBox}>
              <Text style={styles.reasoningLabel}>AI Reasoning:</Text>
              <Text style={styles.reasoningText}>{activity.reasoning}</Text>
            </View>
            {activity.requiresApproval && !activity.approved && (
              <View style={styles.approvalButtons}>
                <TouchableOpacity style={styles.approveButton}>
                  <Text style={styles.approveButtonText}>Approve</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.rejectButton}>
                  <Text style={styles.rejectButtonText}>Reject</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        ))}
      </View>

      <View style={styles.quickStats}>
        <TouchableOpacity style={styles.statCard}>
          <Text style={styles.statValue}>12</Text>
          <Text style={styles.statLabel}>Active Alerts</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.statCard} onPress={() => router.push('/market')}>
          <Text style={styles.statValue}>₹2,150</Text>
          <Text style={styles.statLabel}>Best Price</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.statCard}>
          <Text style={styles.statValue}>120</Text>
          <Text style={styles.statLabel}>Students</Text>
        </TouchableOpacity>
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
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#dcfce7',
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
    marginLeft: 8,
    flex: 1,
  },
  badge: {
    backgroundColor: '#dc2626',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  alertCard: {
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
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  alertIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0fdf4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  alertContent: {
    flex: 1,
    marginLeft: 12,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 2,
  },
  alertAgent: {
    fontSize: 11,
    color: '#6b7280',
    fontWeight: '600',
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  priorityText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  alertMessage: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
    marginBottom: 12,
  },
  actionButton: {
    backgroundColor: '#16a34a',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  activityCard: {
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
  activityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  activityType: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#16a34a',
  },
  confidenceContainer: {
    backgroundColor: '#f0fdf4',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  confidenceText: {
    fontSize: 11,
    color: '#16a34a',
    fontWeight: '600',
  },
  activityDescription: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 12,
  },
  reasoningBox: {
    backgroundColor: '#f9fafb',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  reasoningLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#6b7280',
    marginBottom: 4,
  },
  reasoningText: {
    fontSize: 13,
    color: '#4b5563',
    lineHeight: 18,
  },
  approvalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  approveButton: {
    flex: 1,
    backgroundColor: '#16a34a',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  approveButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  rejectButton: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#dc2626',
  },
  rejectButtonText: {
    color: '#dc2626',
    fontSize: 14,
    fontWeight: 'bold',
  },
  quickStats: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#16a34a',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
  },
});
