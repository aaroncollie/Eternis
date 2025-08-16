import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';

const WorldMap = ({ world, player, onTilePress }) => {
  if (!world) return null;

  const renderTile = (x, y) => {
    const isPlayer = x === player.x && y === player.y;
    const poi = world.pois.find(p => p.x === x && p.y === y);
    
    return (
      <TouchableOpacity
        key={`${x}-${y}`}
        style={[
          styles.tile,
          { backgroundColor: world.config.tileColor },
          poi && { backgroundColor: poi.color },
          isPlayer && styles.playerTile
        ]}
        onPress={() => onTilePress && onTilePress(x, y)}
      >
        {/* POI icons rendered here if not player */}
        {poi && !isPlayer && (
          <Text style={styles.poiIcon}>{poi.icon}</Text>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: world.config.bgColor }]}>
      <View style={styles.grid}>
        {Array.from({ length: world.width * world.height }).map((_, i) => {
          const x = i % world.width;
          const y = Math.floor(i / world.width);
          return renderTile(x, y);
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 640, // 20 tiles * 32px
    height: 480, // 15 tiles * 32px
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    borderRadius: 8,
    borderWidth: 4,
    borderColor: '#fbbf24',
  },
  tile: {
    width: 32,
    height: 32,
    borderWidth: 0.5,
    borderColor: 'rgba(0, 0, 0, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playerTile: {
    borderWidth: 2,
    borderColor: '#fbbf24',
  },
  poiIcon: {
    fontSize: 16,
  },
});

export default WorldMap;
