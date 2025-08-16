import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const HUD = ({ player, world }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>⚔️ REALM QUEST ⚔️</Text>
        <Text style={styles.worldName}>{world.config.name}</Text>
        <View style={styles.mutation}>
          <Text style={styles.mutationIcon}>{world.mutation.icon}</Text>
          <Text style={styles.mutationName}>{world.mutation.name}</Text>
        </View>
      </View>
      
      <View style={styles.stats}>
        <View style={styles.statRow}>
          <Text style={styles.health}>❤️ {player.health}/{player.maxHealth}</Text>
          <Text style={styles.level}>⭐ Level {player.level}</Text>
        </View>
        <View style={styles.statRow}>
          <Text style={styles.gold}>🪙 {player.resources.gold}</Text>
          <Text style={styles.mana}>🔮 {player.resources.mana}</Text>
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
  header: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fbbf24',
  },
  worldName: {
    fontSize: 16,
    color: '#ffffff',
  },
  mutation: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  mutationIcon: {
    fontSize: 14,
    marginRight: 4,
  },
  mutationName: {
    fontSize: 12,
    color: '#fbbf24',
  },
  stats: {
    alignItems: 'flex-end',
  },
  statRow: {
    flexDirection: 'row',
    gap: 16,
  },
  health: {
    color: '#ef4444',
    fontSize: 14,
  },
  level: {
    color: '#3b82f6',
    fontSize: 14,
  },
  gold: {
    color: '#fbbf24',
    fontSize: 14,
  },
  mana: {
    color: '#8b5cf6',
    fontSize: 14,
  },
});

export default HUD;
