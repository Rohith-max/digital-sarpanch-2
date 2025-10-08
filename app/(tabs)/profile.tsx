import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { User, MapPin, Phone, Globe, Bell, Download, WifiOff, Settings, LogOut } from 'lucide-react-native';
import { useState } from 'react';

export default function ProfileScreen() {
  const [offlineMode, setOfflineMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [voiceAlerts, setVoiceAlerts] = useState(true);

  const [profile] = useState({
    name: 'Ramesh Patel',
    phone: '+91 98765 43210',
    role: 'Farmer',
    village: 'Kheda Village',
    district: 'Mehsana',
    state: 'Gujarat',
    language: 'Gujarati',
  });

  const [syncStatus] = useState({
    lastSync: new Date(Date.now() - 3600000),
    pendingActions: 3,
    dataUsage: '12.5 MB',
  });

  const languages = [
    { code: 'hi', name: 'हिंदी (Hindi)' },
    { code: 'en', name: 'English' },
    { code: 'gu', name: 'ગુજરાતી (Gujarati)' },
    { code: 'ta', name: 'தமிழ் (Tamil)' },
    { code: 'te', name: 'తెలుగు (Telugu)' },
    { code: 'bn', name: 'বাংলা (Bengali)' },
    { code: 'mr', name: 'मराठी (Marathi)' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <User size={48} color="#ffffff" />
        </View>
        <Text style={styles.userName}>{profile.name}</Text>
        <Text style={styles.userRole}>{profile.role}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Profile Information</Text>
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Phone size={20} color="#6b7280" />
            <Text style={styles.infoLabel}>Phone</Text>
            <Text style={styles.infoValue}>{profile.phone}</Text>
          </View>
          <View style={styles.infoRow}>
            <MapPin size={20} color="#6b7280" />
            <Text style={styles.infoLabel}>Location</Text>
            <Text style={styles.infoValue}>
              {profile.village}, {profile.district}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Globe size={20} color="#6b7280" />
            <Text style={styles.infoLabel}>Language</Text>
            <Text style={styles.infoValue}>{profile.language}</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Offline Mode</Text>
        <View style={styles.offlineCard}>
          <View style={styles.offlineHeader}>
            <WifiOff size={24} color="#ea580c" />
            <View style={styles.offlineInfo}>
              <Text style={styles.offlineTitle}>Enable Offline Mode</Text>
              <Text style={styles.offlineDescription}>Queue actions when offline, sync when connected</Text>
            </View>
            <Switch
              value={offlineMode}
              onValueChange={setOfflineMode}
              trackColor={{ false: '#d1d5db', true: '#16a34a' }}
              thumbColor={offlineMode ? '#ffffff' : '#f3f4f6'}
            />
          </View>

          {syncStatus.pendingActions > 0 && (
            <View style={styles.syncAlert}>
              <Text style={styles.syncAlertText}>
                {syncStatus.pendingActions} actions pending sync
              </Text>
              <TouchableOpacity style={styles.syncButton}>
                <Download size={16} color="#ffffff" />
                <Text style={styles.syncButtonText}>Sync Now</Text>
              </TouchableOpacity>
            </View>
          )}

          <View style={styles.syncInfo}>
            <View style={styles.syncRow}>
              <Text style={styles.syncLabel}>Last Synced:</Text>
              <Text style={styles.syncValue}>{syncStatus.lastSync.toLocaleTimeString()}</Text>
            </View>
            <View style={styles.syncRow}>
              <Text style={styles.syncLabel}>Data Usage:</Text>
              <Text style={styles.syncValue}>{syncStatus.dataUsage}</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notification Settings</Text>
        <View style={styles.settingsCard}>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Bell size={20} color="#6b7280" />
              <Text style={styles.settingLabel}>Push Notifications</Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '#d1d5db', true: '#16a34a' }}
              thumbColor={notifications ? '#ffffff' : '#f3f4f6'}
            />
          </View>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Phone size={20} color="#6b7280" />
              <Text style={styles.settingLabel}>Voice Alerts (IVR)</Text>
            </View>
            <Switch
              value={voiceAlerts}
              onValueChange={setVoiceAlerts}
              trackColor={{ false: '#d1d5db', true: '#16a34a' }}
              thumbColor={voiceAlerts ? '#ffffff' : '#f3f4f6'}
            />
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Language Preference</Text>
        <View style={styles.languageCard}>
          {languages.map((lang) => (
            <TouchableOpacity
              key={lang.code}
              style={[styles.languageOption, profile.language === lang.name.split(' (')[0] && styles.languageSelected]}>
              <Text
                style={[
                  styles.languageText,
                  profile.language === lang.name.split(' (')[0] && styles.languageTextSelected,
                ]}>
                {lang.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Agent Performance</Text>
        <View style={styles.performanceCard}>
          <View style={styles.performanceRow}>
            <Text style={styles.performanceAgent}>Farm Agent</Text>
            <Text style={styles.performanceValue}>92% accuracy</Text>
          </View>
          <View style={styles.performanceRow}>
            <Text style={styles.performanceAgent}>Education Agent</Text>
            <Text style={styles.performanceValue}>88% accuracy</Text>
          </View>
          <View style={styles.performanceRow}>
            <Text style={styles.performanceAgent}>Welfare Agent</Text>
            <Text style={styles.performanceValue}>95% accuracy</Text>
          </View>
          <View style={styles.performanceRow}>
            <Text style={styles.performanceAgent}>Market Agent</Text>
            <Text style={styles.performanceValue}>90% accuracy</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <TouchableOpacity style={styles.menuButton}>
          <Settings size={20} color="#1f2937" />
          <Text style={styles.menuButtonText}>App Settings</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuButton}>
          <Bell size={20} color="#1f2937" />
          <Text style={styles.menuButtonText}>Alert History</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.menuButton, styles.logoutButton]}>
          <LogOut size={20} color="#dc2626" />
          <Text style={[styles.menuButtonText, styles.logoutText]}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Digital Sarpanch v1.0</Text>
        <Text style={styles.footerSubtext}>AI-Powered Village Governance</Text>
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
    backgroundColor: '#7c3aed',
    padding: 24,
    paddingTop: 60,
    alignItems: 'center',
  },
  avatarContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#8b5cf6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  userRole: {
    fontSize: 14,
    color: '#e9d5ff',
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 12,
  },
  infoCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  infoLabel: {
    fontSize: 14,
    color: '#6b7280',
    marginLeft: 12,
    flex: 1,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1f2937',
  },
  offlineCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  offlineHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  offlineInfo: {
    flex: 1,
    marginLeft: 12,
  },
  offlineTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  offlineDescription: {
    fontSize: 12,
    color: '#6b7280',
  },
  syncAlert: {
    backgroundColor: '#fef3c7',
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  syncAlertText: {
    fontSize: 13,
    color: '#92400e',
    fontWeight: '600',
  },
  syncButton: {
    backgroundColor: '#ea580c',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  syncButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  syncInfo: {
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
    paddingTop: 12,
  },
  syncRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  syncLabel: {
    fontSize: 13,
    color: '#6b7280',
  },
  syncValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1f2937',
  },
  settingsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingLabel: {
    fontSize: 14,
    color: '#1f2937',
    marginLeft: 12,
  },
  languageCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  languageOption: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  languageSelected: {
    backgroundColor: '#f0fdf4',
    borderColor: '#16a34a',
  },
  languageText: {
    fontSize: 14,
    color: '#1f2937',
  },
  languageTextSelected: {
    color: '#16a34a',
    fontWeight: 'bold',
  },
  performanceCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  performanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  performanceAgent: {
    fontSize: 14,
    color: '#1f2937',
  },
  performanceValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#16a34a',
  },
  menuButton: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  menuButtonText: {
    fontSize: 15,
    color: '#1f2937',
    marginLeft: 12,
    fontWeight: '600',
  },
  logoutButton: {
    borderWidth: 1,
    borderColor: '#fecaca',
    backgroundColor: '#fef2f2',
  },
  logoutText: {
    color: '#dc2626',
  },
  footer: {
    alignItems: 'center',
    padding: 24,
  },
  footerText: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '600',
  },
  footerSubtext: {
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 4,
  },
});
