<script setup lang="ts">
import HorseRacingView from './views/HorseRacingView.vue'

// You can use different configurations or create your own
// For example:
// import { defaultConfig, quickRaceConfig, championshipConfig, sprintConfig, extremeConfig } from './config/gameConfigs'

// Default usage (base configuration)
</script>

<template>
  <!-- Default base configuration -->
  <HorseRacingView />

  <!--
    Examples of using other configurations (commented out):

    1. Quick race:
    <HorseRacing
      :totalHorses="12"
      :horsesPerRound="6"
      :roundsDistances="[1000, 1200, 1400]"
      :raceSpeed="8"
      :horseWidth="{ desktop: 100, mobile: 80 }"
    />

    2. Championship:
    <HorseRacing
      :totalHorses="30"
      :horsesPerRound="12"
      :roundsDistances="[1200, 1400, 1600, 1800, 2000, 2200, 2400]"
      :raceSpeed="4"
      :horseWidth="{ desktop: 120, mobile: 100 }"
    />

    3. Sprint:
    <HorseRacing
      :totalHorses="15"
      :horsesPerRound="8"
      :roundsDistances="[600, 800, 1000, 1200]"
      :raceSpeed="10"
      :horseWidth="{ desktop: 110, mobile: 90 }"
    />

    4. Or use imported configuration:
    <HorseRacing
      v-bind="quickRaceConfig"
    />
  -->
</template>

<style>
/* --- RESET --- */
*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font: inherit;
  line-height: normal;
  vertical-align: baseline;
  border: none;
  outline: none;
}

html,
body,
#app {
  width: 100%;
  height: 100%;
  font-family: sans-serif;
  background: var(--bg-primary);
  color: var(--text-primary);
  padding: 0;
  margin: 0;
}

ul,
ol {
  list-style: none;
}

table {
  border-collapse: collapse;
  border-spacing: 0;
}

a,
button {
  background: none;
  text-decoration: none;
  color: var(--text-primary);
  cursor: pointer;
}

input,
textarea,
select {
  font: inherit;
}

img,
svg {
  display: block;
  max-width: 100%;
  height: auto;
}
</style>
