import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Heart, CheckCircle, Clock, FileText, TrendingUp, ExternalLink } from 'lucide-react-native';
import { useState } from 'react';

export default function WelfareScreen() {
  const [schemes] = useState([
    {
      id: '1',
      name: 'PM-KISAN',
      category: 'agriculture',
      benefit: '₹6,000/year in 3 installments',
      eligibility: 'Farmers with landholding <2 hectares',
      status: 'auto_drafted',
      applicants: 12,
      eligible: 18,
      description: 'Income support to all landholding farmers',
    },
    {
      id: '2',
      name: 'Ayushman Bharat',
      category: 'health',
      benefit: '₹5 lakh health cover',
      eligibility: 'Below poverty line families',
      status: 'available',
      applicants: 8,
      eligible: 25,
      description: 'Free health insurance coverage',
    },
    {
      id: '3',
      name: 'PM Awas Yojana',
      category: 'housing',
      benefit: '₹1.2 lakh subsidy',
      eligibility: 'Families without pucca house',
      status: 'available',
      applicants: 5,
      eligible: 15,
      description: 'Housing for all rural households',
    },
    {
      id: '4',
      name: 'Ujjwala Scheme',
      category: 'energy',
      benefit: 'Free LPG connection',
      eligibility: 'BPL women',
      status: 'auto_drafted',
      applicants: 7,
      eligible: 22,
      description: 'Clean cooking fuel for women',
    },
  ]);

  const [applications] = useState([
    {
      id: '1',
      schemeName: 'PM-KISAN',
      applicantName: 'Ramesh Patel',
      status: 'submitted',
      submittedDate: '2 days ago',
      autoDrafted: true,
    },
    {
      id: '2',
      schemeName: 'PM-KISAN',
      applicantName: 'Suresh Kumar',
      status: 'draft',
      draftDate: '1 hour ago',
      autoDrafted: true,
    },
    {
      id: '3',
      schemeName: 'Ayushman Bharat',
      applicantName: 'Meena Devi',
      status: 'approved',
      approvedDate: '5 days ago',
      autoDrafted: false,
    },
  ]);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'agriculture':
        return '#16a34a';
      case 'health':
        return '#dc2626';
      case 'housing':
        return '#7c3aed';
      case 'energy':
        return '#ea580c';
      default:
        return '#6b7280';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return '#16a34a';
      case 'submitted':
        return '#2563eb';
      case 'draft':
        return '#ea580c';
      default:
        return '#6b7280';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle size={16} color="#16a34a" />;
      case 'submitted':
        return <Clock size={16} color="#2563eb" />;
      case 'draft':
        return <FileText size={16} color="#ea580c" />;
      default:
        return null;
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Heart size={32} color="#ffffff" />
        <Text style={styles.headerTitle}>Welfare Agent</Text>
        <Text style={styles.headerSubtitle}>AI-Powered Scheme Management</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>32</Text>
          <Text style={styles.statLabel}>Eligible Families</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>12</Text>
          <Text style={styles.statLabel}>Auto-Drafted</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>8</Text>
          <Text style={styles.statLabel}>Approved</Text>
        </View>
      </View>

      <View style={styles.aiActionCard}>
        <View style={styles.aiActionHeader}>
          <TrendingUp size={24} color="#16a34a" />
          <Text style={styles.aiActionTitle}>AI Action Completed</Text>
        </View>
        <Text style={styles.aiActionText}>
          Automatically analyzed 45 household profiles and identified 18 families eligible for PM-KISAN. Draft
          applications prepared for 12 farmers, pending review.
        </Text>
        <TouchableOpacity style={styles.reviewButton}>
          <Text style={styles.reviewButtonText}>Review Applications</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Available Schemes</Text>

        {schemes.map((scheme) => (
          <View key={scheme.id} style={styles.schemeCard}>
            <View style={styles.schemeHeader}>
              <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(scheme.category) }]}>
                <Text style={styles.categoryText}>{scheme.category}</Text>
              </View>
              {scheme.status === 'auto_drafted' && (
                <View style={styles.autoDraftBadge}>
                  <Text style={styles.autoDraftText}>Auto-Drafted</Text>
                </View>
              )}
            </View>

            <Text style={styles.schemeName}>{scheme.name}</Text>
            <Text style={styles.schemeDescription}>{scheme.description}</Text>

            <View style={styles.benefitBox}>
              <Text style={styles.benefitLabel}>Benefit:</Text>
              <Text style={styles.benefitValue}>{scheme.benefit}</Text>
            </View>

            <View style={styles.eligibilityBox}>
              <Text style={styles.eligibilityLabel}>Eligibility:</Text>
              <Text style={styles.eligibilityText}>{scheme.eligibility}</Text>
            </View>

            <View style={styles.schemeStats}>
              <View style={styles.schemeStat}>
                <Text style={styles.schemeStatValue}>{scheme.eligible}</Text>
                <Text style={styles.schemeStatLabel}>Eligible</Text>
              </View>
              <View style={styles.schemeStat}>
                <Text style={styles.schemeStatValue}>{scheme.applicants}</Text>
                <Text style={styles.schemeStatLabel}>Applicants</Text>
              </View>
              <View style={styles.schemeStat}>
                <Text style={[styles.schemeStatValue, { color: '#16a34a' }]}>
                  {Math.round((scheme.applicants / scheme.eligible) * 100)}%
                </Text>
                <Text style={styles.schemeStatLabel}>Coverage</Text>
              </View>
            </View>

            <View style={styles.schemeActions}>
              <TouchableOpacity style={styles.matchButton}>
                <Text style={styles.matchButtonText}>Find Eligible</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.detailsButton}>
                <Text style={styles.detailsButtonText}>Details</Text>
                <ExternalLink size={14} color="#7c3aed" />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Applications</Text>

        {applications.map((app) => (
          <View key={app.id} style={styles.applicationCard}>
            <View style={styles.applicationHeader}>
              <View style={styles.applicationInfo}>
                <Text style={styles.applicationScheme}>{app.schemeName}</Text>
                <Text style={styles.applicationName}>{app.applicantName}</Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(app.status)}20` }]}>
                {getStatusIcon(app.status)}
                <Text style={[styles.statusText, { color: getStatusColor(app.status) }]}>
                  {app.status.toUpperCase()}
                </Text>
              </View>
            </View>

            {app.autoDrafted && (
              <View style={styles.autoTag}>
                <Text style={styles.autoTagText}>🤖 Auto-drafted by AI</Text>
              </View>
            )}

            <View style={styles.applicationFooter}>
              <Text style={styles.applicationDate}>
                {app.status === 'submitted'
                  ? `Submitted ${app.submittedDate}`
                  : app.status === 'draft'
                    ? `Drafted ${app.draftDate}`
                    : `Approved ${app.approvedDate}`}
              </Text>
              <TouchableOpacity>
                <Text style={styles.viewLink}>View</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <View style={styles.insightCard}>
          <Text style={styles.insightTitle}>Welfare Impact Analysis</Text>
          <View style={styles.insightRow}>
            <Text style={styles.insightLabel}>Total Benefits Secured:</Text>
            <Text style={styles.insightValue}>₹4.2 lakhs</Text>
          </View>
          <View style={styles.insightRow}>
            <Text style={styles.insightLabel}>Families Benefited:</Text>
            <Text style={styles.insightValue}>28 families</Text>
          </View>
          <View style={styles.insightRow}>
            <Text style={styles.insightLabel}>Application Success Rate:</Text>
            <Text style={styles.insightValue}>87%</Text>
          </View>
          <Text style={styles.insightNote}>
            AI-drafted applications have 23% higher approval rate compared to manual submissions
          </Text>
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
    backgroundColor: '#dc2626',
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
    color: '#fecaca',
    marginTop: 4,
  },
  statsContainer: {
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
    color: '#dc2626',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: '#6b7280',
    textAlign: 'center',
  },
  aiActionCard: {
    margin: 16,
    backgroundColor: '#dcfce7',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#16a34a',
  },
  aiActionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  aiActionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#15803d',
    marginLeft: 8,
  },
  aiActionText: {
    fontSize: 14,
    color: '#166534',
    lineHeight: 20,
    marginBottom: 12,
  },
  reviewButton: {
    backgroundColor: '#16a34a',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  reviewButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
  },
  schemeCard: {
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
  schemeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  categoryBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  categoryText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  autoDraftBadge: {
    backgroundColor: '#fef3c7',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  autoDraftText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#92400e',
  },
  schemeName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 6,
  },
  schemeDescription: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 12,
  },
  benefitBox: {
    backgroundColor: '#dcfce7',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  benefitLabel: {
    fontSize: 12,
    color: '#166534',
    marginBottom: 4,
  },
  benefitValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#15803d',
  },
  eligibilityBox: {
    backgroundColor: '#f9fafb',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  eligibilityLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 4,
  },
  eligibilityText: {
    fontSize: 13,
    color: '#1f2937',
  },
  schemeStats: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 16,
  },
  schemeStat: {
    flex: 1,
    alignItems: 'center',
  },
  schemeStatValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  schemeStatLabel: {
    fontSize: 11,
    color: '#6b7280',
  },
  schemeActions: {
    flexDirection: 'row',
    gap: 12,
  },
  matchButton: {
    flex: 1,
    backgroundColor: '#dc2626',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  matchButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  detailsButton: {
    flex: 1,
    backgroundColor: '#f5f3ff',
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: '#7c3aed',
  },
  detailsButtonText: {
    color: '#7c3aed',
    fontSize: 14,
    fontWeight: 'bold',
  },
  applicationCard: {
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
  applicationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  applicationInfo: {
    flex: 1,
  },
  applicationScheme: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  applicationName: {
    fontSize: 13,
    color: '#6b7280',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 4,
  },
  statusText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  autoTag: {
    backgroundColor: '#f0fdf4',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  autoTagText: {
    fontSize: 12,
    color: '#16a34a',
    fontWeight: '600',
  },
  applicationFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  applicationDate: {
    fontSize: 12,
    color: '#9ca3af',
  },
  viewLink: {
    fontSize: 13,
    color: '#7c3aed',
    fontWeight: 'bold',
  },
  insightCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  insightTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
  },
  insightRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  insightLabel: {
    fontSize: 14,
    color: '#6b7280',
  },
  insightValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#dc2626',
  },
  insightNote: {
    fontSize: 12,
    color: '#16a34a',
    fontStyle: 'italic',
    marginTop: 8,
    backgroundColor: '#f0fdf4',
    padding: 10,
    borderRadius: 6,
  },
});
