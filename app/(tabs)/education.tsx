import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { GraduationCap, AlertTriangle, TrendingUp, Award, Phone, ChevronRight } from 'lucide-react-native';
import { useState } from 'react';

export default function EducationScreen() {
  const [students] = useState([
    {
      id: '1',
      name: 'Ravi Kumar',
      age: 14,
      grade: '8th',
      attendanceRate: 45,
      riskLevel: 'high',
      lastAttendance: '5 days ago',
      alert: 'Absent for 5 consecutive days',
    },
    {
      id: '2',
      name: 'Priya Patel',
      age: 12,
      grade: '7th',
      attendanceRate: 78,
      riskLevel: 'medium',
      lastAttendance: 'Yesterday',
      alert: 'Attendance declining',
    },
    {
      id: '3',
      name: 'Amit Singh',
      age: 15,
      grade: '9th',
      attendanceRate: 92,
      riskLevel: 'low',
      lastAttendance: 'Today',
      alert: null,
    },
  ]);

  const [scholarships] = useState([
    {
      id: '1',
      name: 'PM Scholarship Scheme',
      amount: '₹25,000/year',
      eligibility: 'Class 10+, Family income < ₹6 lakh',
      deadline: '15 days left',
      matchedStudents: 2,
      status: 'auto_drafted',
    },
    {
      id: '2',
      name: 'National Merit Scholarship',
      amount: '₹12,000/year',
      eligibility: 'Merit-based, 80%+ marks',
      deadline: '30 days left',
      matchedStudents: 1,
      status: 'available',
    },
    {
      id: '3',
      name: 'Minority Welfare Scholarship',
      amount: '₹20,000/year',
      eligibility: 'Minority community students',
      deadline: '45 days left',
      matchedStudents: 3,
      status: 'available',
    },
  ]);

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'high':
        return '#dc2626';
      case 'medium':
        return '#ea580c';
      default:
        return '#16a34a';
    }
  };

  const getRiskBgColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'high':
        return '#fef2f2';
      case 'medium':
        return '#fff7ed';
      default:
        return '#f0fdf4';
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <GraduationCap size={32} color="#ffffff" />
        <Text style={styles.headerTitle}>Education Agent</Text>
        <Text style={styles.headerSubtitle}>AI-Powered Student Monitoring</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>3</Text>
          <Text style={styles.statLabel}>At-Risk Students</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>82%</Text>
          <Text style={styles.statLabel}>Avg. Attendance</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>6</Text>
          <Text style={styles.statLabel}>Scholarships</Text>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <AlertTriangle size={24} color="#dc2626" />
          <Text style={styles.sectionTitle}>Student Alerts</Text>
        </View>

        {students
          .filter((s) => s.riskLevel !== 'low')
          .map((student) => (
            <View key={student.id} style={[styles.studentCard, { borderLeftColor: getRiskColor(student.riskLevel) }]}>
              <View style={styles.studentHeader}>
                <View style={styles.studentInfo}>
                  <Text style={styles.studentName}>{student.name}</Text>
                  <Text style={styles.studentDetails}>
                    {student.grade} • Age {student.age}
                  </Text>
                </View>
                <View style={[styles.riskBadge, { backgroundColor: getRiskBgColor(student.riskLevel) }]}>
                  <Text style={[styles.riskText, { color: getRiskColor(student.riskLevel) }]}>
                    {student.riskLevel.toUpperCase()}
                  </Text>
                </View>
              </View>

              <View style={styles.attendanceBar}>
                <View style={styles.attendanceBarBg}>
                  <View
                    style={[
                      styles.attendanceBarFill,
                      {
                        width: `${student.attendanceRate}%`,
                        backgroundColor: getRiskColor(student.riskLevel),
                      },
                    ]}
                  />
                </View>
                <Text style={styles.attendanceText}>{student.attendanceRate}% attendance</Text>
              </View>

              {student.alert && (
                <View style={styles.alertBox}>
                  <AlertTriangle size={16} color="#dc2626" />
                  <Text style={styles.alertText}>{student.alert}</Text>
                </View>
              )}

              <View style={styles.lastAttendance}>
                <Text style={styles.lastAttendanceLabel}>Last attended:</Text>
                <Text style={styles.lastAttendanceValue}>{student.lastAttendance}</Text>
              </View>

              <View style={styles.actionButtons}>
                <TouchableOpacity style={styles.callButton}>
                  <Phone size={16} color="#ffffff" />
                  <Text style={styles.callButtonText}>Call Parent</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.viewButton}>
                  <Text style={styles.viewButtonText}>View Details</Text>
                  <ChevronRight size={16} color="#16a34a" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Award size={24} color="#7c3aed" />
          <Text style={styles.sectionTitle}>Scholarship Opportunities</Text>
        </View>

        {scholarships.map((scholarship) => (
          <View key={scholarship.id} style={styles.scholarshipCard}>
            <View style={styles.scholarshipHeader}>
              <View style={styles.scholarshipIcon}>
                <Award size={24} color="#7c3aed" />
              </View>
              <View style={styles.scholarshipInfo}>
                <Text style={styles.scholarshipName}>{scholarship.name}</Text>
                <Text style={styles.scholarshipAmount}>{scholarship.amount}</Text>
              </View>
              {scholarship.status === 'auto_drafted' && (
                <View style={styles.autoDraftedBadge}>
                  <Text style={styles.autoDraftedText}>Auto-Drafted</Text>
                </View>
              )}
            </View>

            <View style={styles.scholarshipDetails}>
              <Text style={styles.scholarshipLabel}>Eligibility:</Text>
              <Text style={styles.scholarshipValue}>{scholarship.eligibility}</Text>
            </View>

            <View style={styles.scholarshipFooter}>
              <View style={styles.deadlineContainer}>
                <Text style={styles.deadlineText}>{scholarship.deadline}</Text>
              </View>
              <View style={styles.matchedContainer}>
                <TrendingUp size={16} color="#16a34a" />
                <Text style={styles.matchedText}>{scholarship.matchedStudents} students matched</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.applyButton}>
              <Text style={styles.applyButtonText}>
                {scholarship.status === 'auto_drafted' ? 'Review Application' : 'Apply Now'}
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <View style={styles.aiInsightCard}>
          <Text style={styles.aiInsightTitle}>AI Insight</Text>
          <Text style={styles.aiInsightText}>
            Dropout risk increased by 15% this month. Primary factors: financial constraints (40%), distance to school
            (30%), and family obligations (30%). Recommend immediate intervention for 2 high-risk students.
          </Text>
          <TouchableOpacity style={styles.actionPlanButton}>
            <Text style={styles.actionPlanText}>View Action Plan</Text>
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
    backgroundColor: '#2563eb',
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
    color: '#dbeafe',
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
    color: '#2563eb',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: '#6b7280',
    textAlign: 'center',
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
  },
  studentCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  studentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  studentInfo: {
    flex: 1,
  },
  studentName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  studentDetails: {
    fontSize: 13,
    color: '#6b7280',
  },
  riskBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  riskText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  attendanceBar: {
    marginBottom: 12,
  },
  attendanceBarBg: {
    height: 8,
    backgroundColor: '#f3f4f6',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 6,
  },
  attendanceBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  attendanceText: {
    fontSize: 13,
    color: '#6b7280',
  },
  alertBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fef2f2',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
    gap: 8,
  },
  alertText: {
    flex: 1,
    fontSize: 13,
    color: '#dc2626',
    fontWeight: '600',
  },
  lastAttendance: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  lastAttendanceLabel: {
    fontSize: 13,
    color: '#6b7280',
    marginRight: 6,
  },
  lastAttendanceValue: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  callButton: {
    flex: 1,
    backgroundColor: '#dc2626',
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  callButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  viewButton: {
    flex: 1,
    backgroundColor: '#f0fdf4',
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: '#16a34a',
  },
  viewButtonText: {
    color: '#16a34a',
    fontSize: 14,
    fontWeight: 'bold',
  },
  scholarshipCard: {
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
  scholarshipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  scholarshipIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#f5f3ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scholarshipInfo: {
    flex: 1,
    marginLeft: 12,
  },
  scholarshipName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  scholarshipAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#7c3aed',
  },
  autoDraftedBadge: {
    backgroundColor: '#dcfce7',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  autoDraftedText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#16a34a',
  },
  scholarshipDetails: {
    backgroundColor: '#f9fafb',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  scholarshipLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 4,
  },
  scholarshipValue: {
    fontSize: 13,
    color: '#1f2937',
  },
  scholarshipFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  deadlineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deadlineText: {
    fontSize: 13,
    color: '#ea580c',
    fontWeight: '600',
  },
  matchedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  matchedText: {
    fontSize: 12,
    color: '#16a34a',
    fontWeight: '600',
  },
  applyButton: {
    backgroundColor: '#7c3aed',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  applyButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  aiInsightCard: {
    backgroundColor: '#fef3c7',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#fbbf24',
  },
  aiInsightTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#92400e',
    marginBottom: 8,
  },
  aiInsightText: {
    fontSize: 14,
    color: '#78350f',
    lineHeight: 20,
    marginBottom: 12,
  },
  actionPlanButton: {
    backgroundColor: '#92400e',
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
  },
  actionPlanText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: 'bold',
  },
});
