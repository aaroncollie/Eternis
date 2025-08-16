# 4X Roguelike Mobile Game

A mobile strategy game combining 4X gameplay (Explore, Expand, Exploit, Exterminate) with roguelike elements, featuring SNES/Zelda-style pixel graphics.

## Features

- 🌍 **5 Unique Biomes**: Forest, Desert, Islands, Mountains, Prairie
- 🎭 **Fantasy Mutations**: Each biome has 5 unique fantasy-themed variations
- 🏰 **Procedural Dungeons**: 10 semi-random POIs per world containing generated dungeons
- ⚔️ **Strategic Combat**: Turn-based battles with RPG progression
- 📱 **Mobile Optimized**: Touch-first controls for iOS and Android

## Project Structure

```
src/
├── components/
│   ├── Game/           # Core game engine and character
│   ├── World/          # World generation and biome systems
│   ├── Dungeon/        # Procedural dungeon generation
│   └── Strategy/       # 4X strategy mechanics
├── data/               # Game data and configurations
├── utils/              # Helper functions and utilities
└── styles/             # Styling and themes
```

## Development

### Prerequisites
- Node.js 16+
- Expo CLI
- React Native development environment

### Installation
```bash
npm install
```

### Running
```bash
# Start development server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run on web
npm run web
```

### Building
```bash
# Build for production
npm run build
```

## Game Design

### Core Loop
1. **Random World**: Game assigns one of 5 biome worlds with unique mutation
2. **Exploration**: Move character around static world map with 10 POIs
3. **Dungeons**: Enter POIs to explore procedurally generated dungeons
4. **Combat**: Engage in turn-based battles with roguelike permadeath
5. **Strategy**: Manage resources, found cities, research technologies

### Biomes & Mutations
- **Forest**: Elvish groves, treant circles, fairy rings, druid sanctuaries, spider lairs
- **Desert**: Ancient pyramids, djinn oases, sandworm nests, crystal caves, mirage cities
- **Islands**: Kraken domains, siren coves, coral gardens, pirate hideouts, storm towers
- **Mountains**: Dwarven mines, dragon hoards, giant halls, crystal caverns, yeti domains
- **Prairie**: Centaur villages, ancient barrows, wind temples, giant gardens, nomad caravans

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details
