import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Character = ({ x, y, isMoving = false }) => {
  return (
    <View style={[
      styles.character,
      {
        left: x * 32,
        top: y * 32,
        transform: [{ scale: isMoving ? 1.1 : 1.0 }]
      }
    ]}>
      <Text style={styles.sprite}>👑</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  character: {
    position: 'absolute',
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  sprite: {
    fontSize: 24,
    textShadowColor: 'rgba(255, 255, 0, 0.8)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
});

export default Character;
