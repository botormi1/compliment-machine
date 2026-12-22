import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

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

function pickCompliment() {
  const index = Math.floor(Math.random() * compliments.length);
  return compliments[index];
}

export default function App() {
  console.log('App is running');

  const [compliment, setCompliment] = useState('Press the button when you need a kind word.');
  const [secondCompliment, setSecondCompliment] = useState('Press the button when you need an extra kind word.');

  function showCompliment() {
    setCompliment(pickCompliment());
    setSecondCompliment(pickCompliment());
  }

  return (
    <View style={styles.container}>
      <Text style={styles.hello}>Hello, M!</Text>
      <Text style={styles.niceWords}>Good to see you.</Text>
      <Text style={styles.compliment}>{compliment}</Text>
      <Text style={styles.compliment}>{secondCompliment}</Text>
      <Button title="Give me a compliment" onPress={showCompliment} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hello: {
    fontSize: 40,
  },
  niceWords: {
    fontSize: 20,
  },
  compliment: {
    fontSize: 24,
    textAlign: 'center',
    margin: 24,
  },
});
