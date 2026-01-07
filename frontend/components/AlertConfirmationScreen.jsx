import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export function AlertConfirmationScreen({ onBack }) {
  const currentTime = new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <View style={styles.container}>
      {/* Success Icon */}
      <View style={styles.iconContainer}>
        <Text style={styles.successIcon}>✓</Text>
      </View>

      {/* Title */}
      <Text style={styles.title}>Silent Alert Triggered</Text>

      {/* Description */}
      <Text style={styles.description}>
        Your alert has been sent silently to all trusted contacts. They will
        receive your location and a notification.
      </Text>

      {/* Alert Details */}
      <View style={styles.detailsCard}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Time sent</Text>
          <Text style={styles.detailValue}>{currentTime}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Contacts notified</Text>
          <Text style={styles.detailValue}>3 people</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Status</Text>
          <Text style={styles.detailValueBlue}>Delivered</Text>
        </View>
      </View>

      {/* Back Button */}
      <Pressable
        onPress={onBack}
        style={({ pressed }) => [
          styles.backButton,
          pressed && styles.backButtonPressed,
        ]}
      >
        <Text style={styles.backIcon}>←</Text>
        <Text style={styles.backButtonText}>Back to Calculator</Text>
      </Pressable>

      {/* Demo Note */}
      <Text style={styles.demoNote}>
        Demo mode only – In real use, this screen would not appear
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  iconContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  successIcon: {
    fontSize: 48,
    color: '#3B82F6',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 28,
    color: '#111111',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
    maxWidth: 320,
    marginBottom: 48,
  },
  detailsCard: {
    width: '100%',
    backgroundColor: '#F2F2F2',
    borderRadius: 16,
    padding: 24,
    marginBottom: 32,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 16,
    color: '#6B7280',
  },
  detailValue: {
    fontSize: 16,
    color: '#111111',
    fontWeight: '500',
  },
  detailValueBlue: {
    fontSize: 16,
    color: '#3B82F6',
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 16,
  },
  backButton: {
    width: '100%',
    backgroundColor: '#3B82F6',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  backButtonPressed: {
    opacity: 0.7,
  },
  backIcon: {
    fontSize: 20,
    color: '#FFFFFF',
  },
  backButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  demoNote: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
    marginTop: 24,
  },
});
