<template>
  <div class="horse-list" data-testid="horse-list-table">
    <h3 data-testid="horse-list-title">Horse List ({{ horses.length }})</h3>
    <div
      class="horse-table"
      data-testid="horse-table"
      role="table"
      aria-label="Horse list with names, conditions and colors"
    >
      <div class="table-header" data-testid="horse-list-header" role="rowgroup">
        <div class="table-row" role="row">
          <div class="col-name" data-testid="name-column" role="columnheader" scope="col">Name</div>
          <div class="col-condition" data-testid="condition-column" role="columnheader" scope="col">
            Condition
          </div>
          <div class="col-color" data-testid="color-column" role="columnheader" scope="col">
            Color
          </div>
        </div>
      </div>
      <div class="table-body" data-testid="horse-list-body" role="rowgroup">
        <div
          v-for="horse in horses"
          :key="horse.id"
          class="table-row"
          data-testid="horse-row"
          role="row"
        >
          <div class="col-name" data-testid="horse-name" role="cell">{{ horse.name }}</div>
          <div class="col-condition" data-testid="horse-condition" role="cell">
            {{ horse.speedCondition }}
          </div>
          <div class="col-color" data-testid="horse-color" role="cell">{{ horse.color }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { Horse } from '@/types'

interface Props {
  horses: Horse[]
}

defineProps<Props>()

defineOptions({
  name: 'HorseListTable',
})
</script>

<style scoped>
.horse-list {
  display: flex;
  flex-direction: column;
  width: 20%;
  background: var(--bg-secondary);
  overflow: hidden;
  color: var(--text-primary);
}

.horse-list h3 {
  background: var(--color-warning);
  padding: 5px 10px;
}

.horse-table {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  border: 1px solid var(--border-color);
  font-size: 12px;
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
}

/* Custom scrollbar */
.horse-table::-webkit-scrollbar {
  width: 6px;
}

.horse-table::-webkit-scrollbar-track {
  background: var(--bg-tertiary);
}

.horse-table::-webkit-scrollbar-thumb {
  background: var(--bg-light);
  border-radius: 3px;
}

.horse-table::-webkit-scrollbar-thumb:hover {
  background: var(--text-muted);
}

.table-header {
  display: contents;
  position: sticky;
  top: 0;
  z-index: 10;
}

.table-header .table-row {
  font-weight: bold;
}

.table-header .col-name,
.table-header .col-condition,
.table-header .col-color {
  position: sticky;
  top: 0;
  background: var(--bg-tertiary);
  z-index: 10;
  color: var(--text-primary);
}

.table-body {
  display: contents;
}

.table-row {
  display: contents;
}

.table-row:hover > * {
  background: var(--bg-secondary);
}

.col-name,
.col-condition,
.col-color {
  padding: 4px 6px;
  border: 1px solid var(--border-color);
  border-top: none;
  border-left: none;
  display: flex;
  align-items: center;
  color: var(--text-primary);
}

.col-name:last-child,
.col-condition:last-child,
.col-color:last-child {
  border-right: 1px solid var(--border-color);
}

.col-condition,
.col-color {
  text-align: center;
  justify-content: center;
}

.col-color {
  text-transform: capitalize;
}

/* Mobile adaptation */
@media (max-width: 768px) {
  .horse-list {
    width: 100%;
    flex: none;
    max-height: 250px; /* Уменьшено для лучшего UX */
  }

  .horse-table {
    font-size: 11px; /* Уменьшенный шрифт для мобильных */
  }

  .col-name,
  .col-condition,
  .col-color {
    padding: 3px 4px; /* Уменьшенные отступы */
  }
}
</style>
