import { useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';

const compliments = [
  'You can be proud of yourself today.',
  "You don't have to earn rest, kindness or love.",
  'Look at you, learning something new. That takes heart.',
  'Going slowly still counts as going.',
  'You ask good questions. Never stop.',
  "You don't have to do everything at once.",
  'The world is warmer with you in it.',
  'Be as gentle with yourself today as you would be with a good friend.',
  'Please show yourself love today.',
];

export default function App() {
  const [compliment, setCompliment] = useState('Press the button when you need a kind word.');
  const [scale] = useState(() => new Animated.Value(1));

  function showCompliment() {
    const otherCompliments = compliments.filter((item) => item !== compliment)

    // when only one compliment exists, keep showing it
    if (otherCompliments.length === 0) return;
    
    const index = Math.floor(Math.random() * otherCompliments.length);
    setCompliment(otherCompliments[index]);
    scale.setValue(0.9);
    Animated.spring(scale, { toValue: 1, friction: 4, useNativeDriver: false }).start();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.hello}>Hello, M!</Text>
      <Text style={styles.niceWords}>Good to see you.</Text>
      <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
        <Text style={styles.compliment}>{compliment}</Text>
      </Animated.View>
      <Pressable style={styles.button} onPress={showCompliment} accessibilityRole="button">
        <Text style={styles.buttonText}>Give me a compliment</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FCE8ED',
    padding: 24,
  },
  hello: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#5A2A3A',
  },
  niceWords: {
    fontSize: 20,
    color: '#5A2A3A',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    marginVertical: 32,
    width: '100%',
    maxWidth: 480,
    minHeight: 160,
    justifyContent: 'center',
  },
  compliment: {
    fontSize: 24,
    textAlign: 'center',
    color: '#5A2A3A',
  },
  button: {
    backgroundColor: '#F4B6C6',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 999,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#5A2A3A',
  },
});
