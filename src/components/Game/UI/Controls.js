import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

const Controls = ({ onMove }) => {
  return (
    <View style={styles.container}>
      <View style={styles.instructions}>
        <Text style={styles.instructionText}>Tap to move character</Text>
        <Text style={styles.instructionText}>Find POIs to enter dungeons!</Text>
      </View>
      
      <View style={styles.dpad}>
        <View style={styles.dpadRow}>
          <View style={styles.empty} />
          <TouchableOpacity 
            style={styles.button}
            onPress={() => onMove(0, -1)}
          >
            <Text style={styles.buttonText}>↑</Text>
          </TouchableOpacity>
          <View style={styles.empty} />
        </View>
        
        <View style={styles.dpadRow}>
          <TouchableOpacity 
            style={styles.button}
            onPress={() => onMove(-1, 0)}
          >
            <Text style={styles.buttonText}>←</Text>
          </TouchableOpacity>
          <View style={styles.center}>
            <Text style={styles.centerText}>👑</Text>
          </View>
          <TouchableOpacity 
            style={styles.button}
            onPress={() => onMove(1, 0)}
          >
            <Text style={styles.buttonText}>→</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.dpadRow}>
          <View style={styles.empty} />
          <TouchableOpacity 
            style={styles.button}
            onPress={() => onMove(0, 1)}
          >
            <Text style={styles.buttonText}>↓</Text>
          </TouchableOpacity>
          <View style={styles.empty} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  instructions: {
    flex: 1,
  },
  instructionText: {
    color: '#fbbf24',
    fontSize: 12,
    fontWeight: 'bold',
  },
  dpad: {
    gap: 4,
  },
  dpadRow: {
    flexDirection: 'row',
    gap: 4,
  },
  button: {
    backgroundColor: '#374151',
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  center: {
    backgroundColor: '#1f2937',
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  centerText: {
    fontSize: 18,
  },
  empty: {
    width: 48,
    height: 48,
  },
});

export default Controls;
