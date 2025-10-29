<template>
  <div class="race-section" :class="type" :data-testid="`race-${type}`">
    <div class="section-header">
      <div style="display: contents">
        <h3 :data-testid="`${type}-title`">{{ title }}</h3>
      </div>
    </div>
    <div class="table-body" :data-testid="`${type}-body`" v-if="props.shouldShowContent">
      <div
        class="race-round"
        v-for="(round, roundIndex) in items"
        :key="roundIndex"
        :data-testid="`${type}-round`"
      >
        <div class="table-header-wrapper">
          <div class="race-lap" :data-testid="`${type}-round-distance`">
            {{ round.id }}ST Lap - {{ round.distance }}m
          </div>
          <div class="table-header" :data-testid="`${type}-header`">
            <div class="col-pos">Position</div>
            <div class="col-name">Name</div>
          </div>
        </div>
        <slot
          v-for="(item, idx) in round.items"
          :key="`${item}-${idx}`"
          :item="item"
          :index="idx"
        />
      </div>
    </div>
    <div v-else class="no-content-message">
      <p v-if="type === 'program'">Generate program to see race schedule</p>
      <p v-else>Complete races to see results</p>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { RoundData } from '@/types'

interface Props {
  type: 'program' | 'results'
  title: string
  items: RoundData[]
  shouldShowContent: boolean
}

const props = withDefaults(defineProps<Props>(), {
  shouldShowContent: false,
})

defineOptions({
  name: 'RaceInfo',
})
</script>

<style scoped>
.race-section {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  background: var(--bg-secondary);
  overflow-y: auto;
  width: 50%;
}

.section-header {
  position: sticky;
  top: 0;
  z-index: 10;
  margin: 0;
}

.race-lap {
  background-color: var(--color-lightcoral);
  padding: 5px;
  text-align: center;
  font-weight: bold;
}

.race-section.program .section-header h3 {
  margin: 0;
  background: var(--color-info);
  padding: 5px 10px;
}

.race-section.results .section-header h3 {
  margin: 0;
  background: var(--color-success);
  padding: 5px 10px;
}

.table-header-wrapper {
  position: sticky;
  top: 0;
  z-index: 9;
  background: var(--bg-secondary);
}

.race-round {
  display: flex;
  flex-direction: column;
  border-left: 1px solid var(--border-color);
}

.race-round:not(:first-child) {
  margin-top: 0;
}

.table-header {
  background: var(--bg-secondary);
  font-weight: bold;
  border-bottom: 1px solid var(--border-color);
  display: grid;
  grid-template-columns: 2fr 8fr;
  font-size: 12px;
  box-sizing: border-box;
  min-width: 0; /* Позволяет контенту уменьшаться */
}

.col-pos {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  border-right: 1px solid var(--border-color);
  padding: 5px 0;
  min-width: 0;
}

.col-name {
  box-sizing: border-box;
  border-right: 1px solid var(--border-color);
  padding: 5px 0 5px 5px;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.table-body {
  font-size: 12px;
}

/* Mobile adaptation */
@media (max-width: 768px) {
  .race-section {
    width: 50%;
  }

  .table-header {
    font-size: 11px;
    box-sizing: border-box;
  }

  .col-pos {
    font-size: 11px;
    padding: 3px 2px;
    min-width: 30px;
  }

  .col-name {
    font-size: 11px;
    padding: 3px 4px;
  }

  .race-lap {
    font-size: 11px;
    padding: 3px;
  }
}

.no-content-message {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  text-align: center;
  color: var(--text-secondary);
  font-style: italic;
}

.no-content-message p {
  margin: 0;
}

/* Dark theme via prefers-color-scheme */
@media (prefers-color-scheme: dark) {
  .race-section {
    background: var(--bg-secondary);
  }

  .table-header-wrapper {
    background: var(--bg-secondary);
  }

  .table-header {
    background: var(--bg-secondary);
    border-bottom: 1px solid var(--border-color);
  }

  .no-content-message {
    color: var(--text-secondary);
  }
}
</style>
