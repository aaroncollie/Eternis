import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import WorldMap from '../World/WorldMap';
import Character from './Character';
import HUD from './UI/HUD';
import Controls from './UI/Controls';
import GameLog from './UI/GameLog';
import BiomeGenerator from '../World/BiomeGenerator';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const GameEngine = () => {
  const [gameState, setGameState] = useState('playing');
  const [currentWorld, setCurrentWorld] = useState(null);
  const [player, setPlayer] = useState({
    x: 10,
    y: 7,
    health: 100,
    maxHealth: 100,
    level: 1,
    experience: 0,
    resources: { gold: 100, mana: 50, food: 75, materials: 25 }
  });
  
  // Initialize game with random world
  useEffect(() => {
    const world = BiomeGenerator.generateRandomWorld();
    setCurrentWorld(world);
  }, []);

  const movePlayer = (dx, dy) => {
    if (!currentWorld) return;
    
    const newX = Math.max(0, Math.min(19, player.x + dx));
    const newY = Math.max(0, Math.min(14, player.y + dy));
    
    if (newX !== player.x || newY !== player.y) {
      setPlayer(prev => ({ ...prev, x: newX, y: newY }));
    }
  };

  if (!currentWorld) {
    return <View style={styles.loading} />;
  }

  return (
    <View style={styles.container}>
      <HUD player={player} world={currentWorld} />
      <WorldMap world={currentWorld} player={player} />
      <Character x={player.x} y={player.y} />
      <Controls onMove={movePlayer} />
      <GameLog />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  loading: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
});

export default GameEngine;
