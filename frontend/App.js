import React, { useEffect, useState } from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';

import { SignupScreen } from './components/SignupScreen';
import { CalculatorScreen } from './components/CalculatorScreen';
import { SafetyPanelScreen } from './components/SafetyPanelScreen';
import { TrustedContactsScreen } from './components/TrustedContactsScreen';
import { AlertConfirmationScreen } from './components/AlertConfirmationScreen';

export default function App() {
  const [hasAccount, setHasAccount] = useState(false);
  const [loading, setLoading] = useState(true);
  const [currentScreen, setCurrentScreen] = useState('calculator');

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setHasAccount(!!user);
      setLoading(false);
    });
    return unsub;
  }, []);

  if (loading) return null;

  // 🔐 If user not signed up yet → show signup once
  if (!hasAccount) {
    return <SignupScreen onDone={() => setHasAccount(true)} />;
  }

  // ✅ After signup → your original app flow
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {currentScreen === 'calculator' && (
          <CalculatorScreen onUnlock={() => setCurrentScreen('safety')} />
        )}

        {currentScreen === 'safety' && (
          <SafetyPanelScreen
            onBack={() => setCurrentScreen('calculator')}
            onContacts={() => setCurrentScreen('contacts')}
            onAlert={() => setCurrentScreen('alert')}
          />
        )}

        {currentScreen === 'contacts' && (
          <TrustedContactsScreen onBack={() => setCurrentScreen('safety')} />
        )}

        {currentScreen === 'alert' && (
          <AlertConfirmationScreen onBack={() => setCurrentScreen('calculator')} />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { flex: 1 },
});
