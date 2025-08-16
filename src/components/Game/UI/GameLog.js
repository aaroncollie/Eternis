import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

const GameLog = ({ logs = [] }) => {
  const [gameLog, setGameLog] = useState([
    'Welcome to Realm Quest!',
    'Explore the world and find treasures!'
  ]);

  useEffect(() => {
    if (logs.length > 0) {
      setGameLog(prev => [...prev.slice(-3), ...logs]);
    }
  }, [logs]);

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {gameLog.map((log, index) => (
          <Text key={index} style={styles.logText}>
            {log}
          </Text>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#111827',
    height: 80,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  scrollView: {
    flex: 1,
  },
  logText: {
    color: '#10b981',
    fontSize: 12,
    fontFamily: 'monospace',
    marginVertical: 2,
  },
});

export default GameLog;
