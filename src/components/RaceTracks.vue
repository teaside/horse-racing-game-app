<template>
  <div
    class="tracks"
    :class="{ tracks_finish_line: raceStarted && currentRound < raceSchedule.length }"
    data-testid="race-track"
  >
    <div v-if="!raceStarted" class="no-race-message" data-testid="no-race-message">
      <p>To start, you need to generate a schedule and press the start button</p>
    </div>
    <template v-else>
      <div
        class="tracks-content"
        v-if="currentRound < raceSchedule.length && raceSchedule[currentRound]"
        data-testid="race-track-content"
      >
        <Track
          v-for="(horse, index) in raceSchedule[currentRound]?.horses || []"
          :key="horse.id"
          :horse="horse"
          :track-number="index + 1"
          :horse-width="horseWidth"
          data-testid="track-horse"
        />
      </div>
      <p class="current-lap" data-testid="current-lap" v-if="currentRound < raceSchedule.length">
        {{ currentRound + 1 }}. Lap - {{ raceSchedule[currentRound]?.distance }}m
      </p>
      <div
        class="race-finished"
        data-testid="race-finished"
        v-if="currentRound >= raceSchedule.length"
      >
        <p>Race finished, check results</p>
      </div>
    </template>
  </div>
</template>

<script lang="ts" setup>
import Track from './Track.vue'
import type { Round } from '@/types'

interface Props {
  raceSchedule: Round[]
  currentRound: number
  horseWidth?: number
  raceStarted?: boolean
}

withDefaults(defineProps<Props>(), {
  raceStarted: false,
})

defineOptions({
  name: 'RaceTrack',
})
</script>

<style scoped>
.tracks {
  /* width: 40%;
  background: var(--bg-light);
  position: relative; */
  position: relative;
  display: grid;
  grid-template-rows: 1fr auto; /* top — flexible, bottom — content-based */
  flex-grow: 1;
}

.no-race-message {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  text-align: center;
  color: var(--text-secondary);
  background: var(--bg-light);
  height: 100%;
}

.no-race-message p {
  margin: 0;
}

.tracks-content {
  /* position: relative;
  overflow-y: auto; */
  overflow-y: auto; /* if many horses — only this part scrolls */
  background: var(--bg-light);
  padding: 8px;
}

.tracks_finish_line::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  right: 40px;
  width: 3px;
  background: red;
  z-index: 10;
  pointer-events: none;
  height: calc(100% - 20px);
}

.tracks_finish_line::before {
  content: 'FINISH';
  position: absolute;
  bottom: 5px;
  right: 20px;
  background: red;
  color: var(--color-white);
  padding: 2px 6px;
  font-size: 10px;
  font-weight: bold;
  border-radius: 3px;
  z-index: 11;
  pointer-events: none;
}

.current-lap {
  height: 20px;
}

.race-finished {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  text-align: center;
  background: var(--color-success);
  color: var(--color-white);
  font-weight: bold;
  font-size: 16px;
  height: 60px;
}

.race-finished p {
  margin: 0;
}

/* Mobile adaptation */
@media (max-width: 768px) {
  .tracks {
    width: 100%;
  }
}

/* Dark theme via prefers-color-scheme */
@media (prefers-color-scheme: dark) {
  .tracks {
    background: var(--bg-tertiary);
    border-color: var(--border-color);
  }

  .no-race-message {
    color: var(--text-secondary);
    background: var(--bg-secondary);
  }

  .tracks::after {
    background: var(--color-danger);
  }

  .tracks_finish_line::before {
    background: var(--color-danger);
    color: var(--color-white);
  }

  .race-finished {
    background: var(--color-success);
    color: var(--text-primary);
  }
}
</style>
