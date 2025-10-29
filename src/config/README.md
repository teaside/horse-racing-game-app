# Game Configurations

This file contains configurations for different horse racing game modes.

## Available Configurations

### 1. `defaultConfig` - Standard Game

- **Number of horses:** 20
- **Horses per round:** 10
- **Rounds:** 6 (1200, 1400, 1600, 1800, 2000, 2200 m)
- **Race speed:** 5
- **Horse width:** desktop: 120px, mobile: 100px

### 2. `quickRaceConfig` - Quick Race

- **Number of horses:** 12
- **Horses per round:** 6
- **Rounds:** 3 (1000, 1200, 1400 m)
- **Race speed:** 8
- **Horse width:** desktop: 100px, mobile: 80px

### 3. `championshipConfig` - Championship

- **Number of horses:** 30
- **Horses per round:** 12
- **Rounds:** 7 (1200, 1400, 1600, 1800, 2000, 2200, 2400 m)
- **Race speed:** 4
- **Horse width:** desktop: 120px, mobile: 100px

### 4. `sprintConfig` - Sprint

- **Number of horses:** 15
- **Horses per round:** 8
- **Rounds:** 4 (600, 800, 1000, 1200 m)
- **Race speed:** 10
- **Horse width:** desktop: 110px, mobile: 90px

### 5. `extremeConfig` - Extreme

- **Number of horses:** 50
- **Horses per round:** 15
- **Rounds:** 7 (1600, 1800, 2000, 2200, 2400, 2600, 2800 m)
- **Race speed:** 3
- **Horse width:** desktop: 130px, mobile: 110px

## Usage

### Option 1: Using a ready-made configuration

```vue
<script setup lang="ts">
import HorseRacing from './components/HorseRacing.vue'
import { quickRaceConfig } from './config/gameConfigs'
</script>

<template>
  <HorseRacing v-bind="quickRaceConfig" />
</template>
```

### Option 2: Passing parameters directly

```vue
<template>
  <HorseRacing
    :totalHorses="12"
    :horsesPerRound="6"
    :roundsDistances="[1000, 1200, 1400]"
    :raceSpeed="8"
    :horseWidth="{ desktop: 100, mobile: 80 }"
  />
</template>
```

### Option 3: Creating your own configuration

```typescript
// In gameConfigs.ts
export const myCustomConfig: GameConfig = {
  totalHorses: 25,
  horsesPerRound: 8,
  roundsDistances: [800, 1000, 1200, 1400],
  raceSpeed: 6,
  horseWidth: {
    desktop: 115,
    mobile: 95,
  },
}
```

## HorseRacing Component Parameters

All parameters are optional and have default values.

| Parameter         | Type                                | Default                              | Description                          |
| ----------------- | ----------------------------------- | ------------------------------------ | ------------------------------------ |
| `totalHorses`     | `number`                            | 20                                   | Total number of horses               |
| `horsesPerRound`  | `number`                            | 10                                   | Number of horses in each round       |
| `roundsDistances` | `number[]`                          | [1200, 1400, 1600, 1800, 2000, 2200] | Array of round distances (in meters) |
| `raceSpeed`       | `number`                            | 5                                    | Speed of horse movement              |
| `horseWidth`      | `{desktop: number, mobile: number}` | {desktop: 120, mobile: 100}          | Horse width on the track in pixels   |

## Notes

- Number of unique horse names is limited to 100 combinations
- `horsesPerRound` should not exceed `totalHorses`
- The higher the `raceSpeed`, the faster the horses move
- Horse width affects display on mobile devices
