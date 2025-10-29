# 🏇 Horse Racing Game

Interactive horse racing simulation game built with Vue 3 and TypeScript, where horses compete in multiple rounds with different distances.

## 🎮 About the Game

**Horse Racing Game** is a web application for horse racing simulation where:

- Horses are automatically generated with unique names and characteristics
- Multiple rounds are conducted with different distances
- Each horse's speed depends on its physical condition (`speedCondition`)
- Results are displayed in real-time
- Responsive design is supported for mobile devices

## 🏆 Victory Rules

1. **Finish Line**: A horse finishes when it reaches the end of the track
2. **Places**: Places are assigned in order of finishing
3. **Multiple Rounds**: The game consists of several rounds with different distances
4. **Speed**: Each horse has a random physical condition (1-100) that affects speed

## ⚡ What Speed Means

- **`raceSpeed`** - base movement speed for all horses (pixels per frame)
- **`speedCondition`** - individual horse characteristic (1-100)
- **Final Speed** = `(raceSpeed + speedCondition/10) / 2`

The higher the `speedCondition`, the faster the horse. This creates realistic competition between participants.

## ⚙️ Game Configuration

### Available Configurations

```typescript
// Standard game
defaultConfig: {
  totalHorses: 20,        // Total number of horses
  horsesPerRound: 10,     // Horses in each round
  roundsDistances: [1200, 1400, 1600, 1800, 2000, 2200], // Distances in pixels
  raceSpeed: 5,           // Base speed
  horseWidth: { desktop: 120, mobile: 100 } // Horse size
}

// Quick race
quickRaceConfig: {
  totalHorses: 12,
  horsesPerRound: 6,
  roundsDistances: [1000, 1200, 1400],
  raceSpeed: 8,
  horseWidth: { desktop: 100, mobile: 80 }
}

// Championship
championshipConfig: {
  totalHorses: 30,
  horsesPerRound: 12,
  roundsDistances: [1200, 1400, 1600, 1800, 2000, 2200, 2400],
  raceSpeed: 4,
  horseWidth: { desktop: 120, mobile: 100 }
}

// Sprint
sprintConfig: {
  totalHorses: 15,
  horsesPerRound: 8,
  roundsDistances: [600, 800, 1000, 1200],
  raceSpeed: 10,
  horseWidth: { desktop: 110, mobile: 90 }
}

// Extreme mode
extremeConfig: {
  totalHorses: 50,
  horsesPerRound: 15,
  roundsDistances: [1600, 1800, 2000, 2200, 2400, 2600, 2800],
  raceSpeed: 3,
  horseWidth: { desktop: 130, mobile: 110 }
}
```

### Using Configuration

```typescript
import { ConfigService } from '@/services/configService'

// Get standard configuration
const config = ConfigService.getConfig('default')

// Create custom configuration
const customConfig = ConfigService.createCustomConfig({
  totalHorses: 25,
  raceSpeed: 7,
})
```

## 🚀 Project Setup

### Requirements

- Node.js ^20.19.0 || >=22.12.0
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## 🧪 Testing

### Unit Tests (Vitest)

```bash
npm run test:unit
```

### E2E Tests (Playwright)

```bash
npm run test:e2e
```

### All Tests

```bash
npm run thest:all
```

### Other Commands

```bash
npm run lint          # Linting
npm run format        # Formatting
npm run type-check    # Type checking
```

## 🏗️ Architecture

### Main Components

- **`HorseRacing.vue`** - Main game component
- **`HorseListTable.vue`** - Table with horse information
- **`RaceTracks.vue`** - Track visualization
- **`Track.vue`** - Individual track
- **`RaceInfo.vue`** - Program and results information

### Services

- **`HorseService`** - Horse logic
- **`ScheduleService`** - Race schedule management
- **`ConfigService`** - Configuration management

### Types

- **`Horse`** - Horse interface
- **`Round`** - Round interface
- **`GameConfig`** - Game configuration

## 🎨 Styling

The project uses CSS variables for theming:

- Light and dark theme support
- Responsive design
- CSS variables in `src/styles/variables.css`

## 🔧 Improvement Opportunities

### 1. Internationalization (i18n)

```typescript
// Add language support
import { createI18n } from 'vue-i18n'

const i18n = createI18n({
  locale: 'en',
  messages: {
    ru: { game: { start: 'Старт', pause: 'Пауза' } },
    en: { game: { start: 'Start', pause: 'Pause' } },
  },
})
```

### 2. Accessibility (WCAG 2.1)

- Add ARIA attributes
- Keyboard navigation support
- Semantic markup
- Color contrast

### 3. Reusable Components

```vue
<!-- Create universal table component -->
<DataTable :columns="columns" :data="data" :sortable="true" :filterable="true" />
```

### 4. Design System

```typescript
// Create design system
export const designTokens = {
  colors: { primary: '#007bff', secondary: '#6c757d' },
  spacing: { xs: '4px', sm: '8px', md: '16px' },
  typography: { h1: '2rem', h2: '1.5rem' },
}
```

## 📄 License

MIT License
