import { BIOMES } from '../../data/biomes';
import { POI_TYPES } from '../../data/pois';

class BiomeGenerator {
  static generateRandomWorld() {
    const biomeKeys = Object.keys(BIOMES);
    const selectedBiome = biomeKeys[Math.floor(Math.random() * biomeKeys.length)];
    const biomeConfig = BIOMES[selectedBiome];
    
    // Select random mutation
    const mutation = biomeConfig.mutations[
      Math.floor(Math.random() * biomeConfig.mutations.length)
    ];
    
    // Generate POIs
    const pois = this.generatePOIs();
    
    return {
      biome: selectedBiome,
      config: biomeConfig,
      mutation,
      pois,
      width: 20,
      height: 15
    };
  }
  
  static generatePOIs() {
    const pois = [];
    const usedPositions = new Set();
    
    for (let i = 0; i < 10; i++) {
      let x, y, posKey;
      do {
        x = Math.floor(Math.random() * 16) + 2;
        y = Math.floor(Math.random() * 11) + 2;
        posKey = `${x},${y}`;
      } while (usedPositions.has(posKey) || (x === 10 && y === 7));
      
      usedPositions.add(posKey);
      const poiType = POI_TYPES[Math.floor(Math.random() * POI_TYPES.length)];
      
      pois.push({
        id: i,
        x, y,
        ...poiType,
        difficulty: Math.floor(Math.random() * 5) + 1
      });
    }
    
    return pois;
  }
}

export default BiomeGenerator;
