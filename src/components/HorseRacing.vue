<template>
  <div class="horse-racing-app" data-testid="horse-racing-app">
    <!-- Header -->
    <Header>
      <template #controls>
        <button data-testid="generate-new-program-btn" @click="generateRaceSchedule">
          Generate Program
        </button>
        <button
          data-testid="start-race-btn"
          @click="toggleRace"
          v-if="!running && !allRacesFinished"
        >
          Start
        </button>
        <button data-testid="pause-race-btn" @click="toggleRace" v-if="running">Pause</button>
      </template>
    </Header>

    <div class="main" data-testid="main-layout">
      <!-- Left: Horse List -->
      <HorseListTable :horses="horses" />

      <!-- Center: Track -->
      <RaceTracks
        ref="tracksRef"
        :race-schedule="raceSchedule"
        :current-round="currentRound"
        :horse-width="currentHorseWidth"
        :raceStarted="hasRaceSchedule"
      />

      <!-- Right: Program & Results -->
      <div class="race-info" data-testid="race-info">
        <RaceInfo
          type="program"
          title="Program"
          :items="programItems"
          :should-show-content="hasRaceSchedule"
        >
          <template #default="{ item, index }">
            <div class="table-row" data-testid="program-horse">
              <span class="col-pos">{{ index + 1 }}</span>
              <span class="col-name">{{ item }}</span>
            </div>
          </template>
        </RaceInfo>

        <RaceInfo
          type="results"
          title="Results"
          :items="resultsItems"
          :should-show-content="hasResults"
        >
          <template #default="{ item, index }">
            <div class="table-row" data-testid="result-row">
              <span class="col-pos">{{ index + 1 }}</span>
              <span class="col-name">{{ item }}</span>
            </div>
          </template>
        </RaceInfo>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, onUnmounted, computed, reactive, ref } from 'vue'

defineOptions({
  name: 'HorseRacing',
})
import { HorseService } from '@/services/horseService'
import { ScheduleService } from '@/services/scheduleService'
import Header from './Header.vue'
import HorseListTable from './HorseListTable.vue'
import RaceTracks from './RaceTracks.vue'
import RaceInfo from './RaceInfo.vue'

import type { Horse, Round } from '@/types'
import type { GameConfig } from '@/config/gameConfigs'

interface Props {
  config: GameConfig
  horses: Horse[]
}

const props = defineProps<Props>()

const config = computed(() => ({
  TOTAL_HORSES: props.config.totalHorses,
  HORSES_PER_ROUND: props.config.horsesPerRound,
  raceSpeed: props.config.raceSpeed,
  roundsDistances: props.config.roundsDistances,
  horseWidth: props.config.horseWidth,
}))

const running = ref(false)
const currentRound = ref(0)
const finishLine = ref(0)
const tracksRef = ref()

// Use passed horses (reactively update when props change)
const horses = computed(() => props.horses)

const raceSchedule = reactive<Round[]>(
  ScheduleService.generateRaceSchedule(horses.value, props.config),
)

// Animation logic
let animationFrame: number | null = null

// Functions
const generateRaceSchedule = () => {
  try {
    const newSchedule = ScheduleService.populateRaceSchedule(
      raceSchedule,
      horses.value,
      props.config.horsesPerRound,
    )
    raceSchedule.splice(0, raceSchedule.length, ...newSchedule)
    currentRound.value = 0
    running.value = false
    if (animationFrame) {
      cancelAnimationFrame(animationFrame)
      animationFrame = null
    }
  } catch (error) {
    console.error('Error generating race schedule:', error)
  }
}

const moveHorses = () => {
  if (!running.value || currentRound.value >= raceSchedule.length) return

  const round = raceSchedule[currentRound.value]
  if (!round) return

  // Update horse positions
  round.horses.forEach((h) => {
    if (!h.finished) {
      const updatedHorse = HorseService.updateHorsePosition(h, config.value.raceSpeed)
      const finishedHorse = HorseService.checkHorseFinish(updatedHorse, finishLine.value)
      Object.assign(h, finishedHorse)
    }
  })

  if (round.horses.every((h) => h.finished)) {
    // Assign places to horses
    round.results = HorseService.assignPlaces([...round.horses]).map((h) => h.name)

    // Move to next round
    currentRound.value++

    // If there is next round, reset horse state
    if (currentRound.value < raceSchedule.length) {
      const nextRound = raceSchedule[currentRound.value]
      if (nextRound) {
        const resetHorses = HorseService.resetHorsesForRace(nextRound.horses)
        nextRound.horses.splice(0, nextRound.horses.length, ...resetHorses)
      }
    } else {
      // All races finished - stop race and reset button state
      running.value = false
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
        animationFrame = null
      }
    }
  }

  animationFrame = requestAnimationFrame(moveHorses)
}

const toggleRace = () => {
  running.value = !running.value
  if (running.value) {
    animationFrame = requestAnimationFrame(moveHorses)
  }
}

const initializeFinishLine = () => {
  try {
    const tracksElement = document.querySelector('.tracks')
    if (tracksElement) {
      // Use the same horse width as in the Track component
      finishLine.value = tracksElement.clientWidth - currentHorseWidth.value
    } else {
      finishLine.value = 800 // Default width
    }
  } catch (error) {
    console.error('Error initializing finish line:', error)
    finishLine.value = 800 // Default width
  }
}

const cleanup = () => {
  if (animationFrame) {
    cancelAnimationFrame(animationFrame)
    animationFrame = null
  }
}

const programItems = computed(() => {
  return raceSchedule.map(({ horses, ...rest }) => ({
    ...rest,
    items: horses.map((h) => h.name),
  }))
})

const resultsItems = computed(() => {
  return raceSchedule.map(({ results, ...rest }) => ({ ...rest, items: results }))
})

const currentHorseWidth = computed(() => {
  const isMobile = window.innerWidth <= 768
  return isMobile ? config.value.horseWidth.mobile : config.value.horseWidth.desktop
})

const hasRaceSchedule = computed(() => {
  return ScheduleService.hasRaceSchedule(raceSchedule)
})

const hasResults = computed(() => {
  return ScheduleService.hasResults(raceSchedule)
})

const allRacesFinished = computed(() => {
  return ScheduleService.allRacesFinished(raceSchedule, currentRound.value)
})

onMounted(() => {
  initializeFinishLine()
})

onUnmounted(() => {
  cleanup()
})
</script>

<style scoped>
.horse-racing-app {
  display: flex;
  flex-direction: column;
  height: 100vh;
  font-family: sans-serif;
  background: var(--bg-primary);
  color: var(--text-primary);
}

/* Main layout */
.main {
  display: flex;
  gap: 10px;
  flex: 1;
  padding: 10px;
  overflow: hidden;
}

/* Program & Results */
.race-info {
  width: 35%;
  display: flex;
  flex-direction: row;
}

/* Mobile adaptation */
@media (max-width: 768px) {
  .horse-racing-app {
    height: unset;
    min-height: 100vh; /* Обеспечить минимальную высоту */
  }

  .main {
    flex-direction: column;
    gap: 8px; /* Уменьшенный gap для мобильных */
    padding: 8px; /* Уменьшенные отступы */
  }

  .race-info {
    width: 100%;
    flex-direction: row; /* Вертикальное расположение на мобильных */
    gap: 8px;
  }
}

/* Table styles moved to utilities.css */

/* Button styles - using CSS variables */
button {
  padding: var(--spacing-sm) var(--spacing-md);
  margin: 0 var(--spacing-sm);
  border: 2px solid var(--color-primary);
  border-radius: var(--border-radius);
  background-color: var(--color-primary);
  color: var(--color-white);
  font-size: var(--font-size-md);
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  min-width: 100px;
}

button:hover {
  background-color: var(--color-primary-hover);
  border-color: var(--color-primary-hover);
  transform: translateY(-1px);
  box-shadow: 0 2px 4px rgba(0, 123, 255, 0.3);
}

button:active {
  transform: translateY(0);
  box-shadow: 0 1px 2px rgba(0, 123, 255, 0.3);
}

button:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.25);
}

/* Dark theme handled by CSS variables in variables.css */
</style>
