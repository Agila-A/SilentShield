import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';

// Toggle Component
function Toggle({ value, onChange }) {
  return (
    <Pressable
      onPress={() => onChange(!value)}
      style={[styles.toggle, value ? styles.toggleActive : styles.toggleInactive]}
    >
      <View style={[styles.toggleThumb, value && styles.toggleThumbActive]} />
    </Pressable>
  );
}

export function SafetyPanelScreen({ onBack, onContacts, onAlert }) {
  const [silentAlert, setSilentAlert] = useState(false);
  const [motionDetection, setMotionDetection] = useState(false);
  const [noiseDetection, setNoiseDetection] = useState(false);
  const [riskScore] = useState(34);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.iconPlaceholder}>🛡️</Text>
          <Text style={styles.title}>SilentShield</Text>
        </View>
        <Text style={styles.subtitle}>Safety panel active</Text>
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Risk Score */}
        <View style={styles.card}>
          <View style={styles.cardRow}>
            <View style={styles.cardLeft}>
              <Text style={styles.iconPlaceholder}>⚠️</Text>
              <Text style={styles.cardLabel}>Risk Score</Text>
            </View>
            <View style={styles.cardRight}>
              <Text style={styles.riskScoreValue}>{riskScore}</Text>
              <Text style={styles.riskScoreMax}>/100</Text>
            </View>
          </View>
        </View>

        {/* Silent Alert */}
        <View style={styles.card}>
          <View style={styles.cardRow}>
            <View style={styles.cardLeft}>
              <Text style={styles.iconPlaceholder}>🔔</Text>
              <View>
                <Text style={styles.cardLabel}>Silent Alert</Text>
                <Text style={styles.cardDescription}>
                  Send alerts without notification
                </Text>
              </View>
            </View>
            <Toggle value={silentAlert} onChange={setSilentAlert} />
          </View>
        </View>

        {/* Motion Detection */}
        <View style={styles.card}>
          <View style={styles.cardRow}>
            <View style={styles.cardLeft}>
              <Text style={styles.iconPlaceholder}>🛡️</Text>
              <View>
                <Text style={styles.cardLabel}>Motion Detection</Text>
                <Text style={styles.cardDescription}>
                  Detect sudden movements
                </Text>
              </View>
            </View>
            <Toggle value={motionDetection} onChange={setMotionDetection} />
          </View>
        </View>

        {/* Noise Detection */}
        <View style={styles.card}>
          <View style={styles.cardRow}>
            <View style={styles.cardLeft}>
              <Text style={styles.iconPlaceholder}>🔊</Text>
              <View>
                <Text style={styles.cardLabel}>Loud Noise Detection</Text>
                <Text style={styles.cardDescription}>
                  Detect shouting or crashes
                </Text>
              </View>
            </View>
            <Toggle value={noiseDetection} onChange={setNoiseDetection} />
          </View>
        </View>

        {/* Trusted Contacts Button */}
        <Pressable
          onPress={onContacts}
          style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
        >
          <View style={styles.cardRow}>
            <View style={styles.cardLeft}>
              <Text style={styles.iconPlaceholder}>👥</Text>
              <Text style={styles.cardLabel}>Trusted Contacts</Text>
            </View>
            <Text style={styles.arrow}>→</Text>
          </View>
        </Pressable>

        {/* Send Alert Button */}
        <Pressable
          onPress={onAlert}
          style={({ pressed }) => [styles.alertButton, pressed && styles.cardPressed]}
        >
          <Text style={styles.iconPlaceholder}>📤</Text>
          <Text style={styles.alertButtonText}>Send Test Alert</Text>
        </Pressable>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Pressable
          onPress={onBack}
          style={({ pressed }) => [styles.exitButton, pressed && styles.cardPressed]}
        >
          <Text style={styles.iconPlaceholder}>←</Text>
          <Text style={styles.exitButtonText}>Exit (Back to Calculator)</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 48,
    paddingBottom: 24,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    color: '#111111',
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  card: {
    backgroundColor: '#F2F2F2',
    borderRadius: 16,
    padding: 24,
    marginBottom: 16,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  cardRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardLabel: {
    fontSize: 16,
    color: '#111111',
    fontWeight: '500',
  },
  cardDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  cardPressed: {
    opacity: 0.7,
  },
  riskScoreValue: {
    fontSize: 28,
    color: '#111111',
    fontWeight: '600',
  },
  riskScoreMax: {
    fontSize: 16,
    color: '#6B7280',
  },
  iconPlaceholder: {
    fontSize: 24,
  },
  arrow: {
    fontSize: 24,
    color: '#D1D5DB',
  },
  toggle: {
    width: 56,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    position: 'relative',
  },
  toggleInactive: {
    backgroundColor: '#D1D5DB',
  },
  toggleActive: {
    backgroundColor: '#3B82F6',
  },
  toggleThumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    position: 'absolute',
    left: 4,
  },
  toggleThumbActive: {
    left: 28,
  },
  alertButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 16,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 16,
  },
  alertButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  footer: {
    padding: 24,
  },
  exitButton: {
    backgroundColor: '#F2F2F2',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  exitButtonText: {
    fontSize: 16,
    color: '#111111',
    fontWeight: '500',
  },
});
