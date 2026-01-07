import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export function CalculatorScreen({ onUnlock }) {
  const [display, setDisplay] = useState('0');
  const [secretCode, setSecretCode] = useState('');

  const handleButtonPress = (value) => {
    // Secret code: 911911
    const newSecretCode = secretCode + value;
    setSecretCode(newSecretCode);

    if (newSecretCode === '911911') {
      onUnlock();
      setSecretCode('');
      return;
    }

    if (newSecretCode.length > 6) {
      setSecretCode('');
    }

    // Normal calculator logic
    if (value === 'AC') {
      setDisplay('0');
    } else if (value === '=') {
      try {
        const result = eval(display.replace('×', '*').replace('÷', '/'));
        setDisplay(String(result));
      } catch {
        setDisplay('Error');
      }
    } else {
      setDisplay((prev) => (prev === '0' ? value : prev + value));
    }
  };

  const buttons = [
    ['AC', '÷', '×', '–'],
    ['7', '8', '9', '+'],
    ['4', '5', '6', '–'],
    ['1', '2', '3', '+'],
    ['0', '.', '=', ''],
  ];

  return (
    <View style={styles.container}>
      {/* Display Area */}
      <View style={styles.displayContainer}>
        <Text style={styles.displayText}>{display}</Text>
      </View>

      {/* Button Grid */}
      <View style={styles.buttonGrid}>
        {buttons.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.buttonRow}>
            {row.map((btn, colIndex) => {
              if (btn === '') return <View key={colIndex} style={styles.buttonSpacer} />;

              const isOperator = ['÷', '×', '–', '+', '='].includes(btn);
              const isAC = btn === 'AC';

              return (
                <Pressable
                  key={colIndex}
                  onPress={() => handleButtonPress(btn)}
                  style={({ pressed }) => [
                    styles.button,
                    isAC && styles.buttonAC,
                    isOperator && styles.buttonOperator,
                    !isAC && !isOperator && styles.buttonNumber,
                    pressed && styles.buttonPressed,
                  ]}
                >
                  <Text
                    style={[
                      styles.buttonText,
                      (isOperator || isAC) && styles.buttonTextWhite,
                    ]}
                  >
                    {btn}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  displayContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    paddingHorizontal: 24,
    paddingVertical: 24,
    backgroundColor: '#FFFFFF',
  },
  displayText: {
    fontSize: 48,
    color: '#111111',
    fontWeight: '300',
  },
  buttonGrid: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  button: {
    flex: 1,
    height: 80,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonSpacer: {
    flex: 1,
  },
  buttonNumber: {
    backgroundColor: '#F2F2F2',
  },
  buttonOperator: {
    backgroundColor: '#3B82F6',
  },
  buttonAC: {
    backgroundColor: '#EF4444',
  },
  buttonPressed: {
    opacity: 0.7,
  },
  buttonText: {
    fontSize: 24,
    color: '#111111',
    fontWeight: '400',
  },
  buttonTextWhite: {
    color: '#FFFFFF',
  },
});
