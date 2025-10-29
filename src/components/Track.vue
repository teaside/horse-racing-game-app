<template>
  <div class="track">
    <div class="track-number">{{ trackNumber }}</div>
    <div class="track-area">
      <div
        class="horse"
        :style="{
          transform: `translateX(${horse.position}px)`,
          width: `${horseWidth || 120}px`,
        }"
      >
        <span class="horse-name">🐎 {{ horse.name }}</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { HorseTrack } from '@/types'

interface Props {
  horse: HorseTrack
  trackNumber: number
  horseWidth?: number
}

defineProps<Props>()

defineOptions({
  name: 'RaceTrackPart',
})
</script>

<style scoped>
.track {
  display: flex;
  align-items: center;
  height: 45px;
  border-bottom: 1px dashed var(--text-muted);
}

.track-number {
  width: 30px;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-success);
  color: var(--color-white);
  font-weight: bold;
  margin-right: 5px;
  flex-shrink: 0;
  transform: rotate(-90deg);
}

.track-area {
  flex: 1;
  position: relative;
  height: 30px;
  display: flex;
  align-items: center;
}

.horse {
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--gradient-horse-1);
  color: var(--color-white);
  border-radius: 20px;
  padding: 6px 12px;
  box-shadow: 0 4px 15px rgba(255, 107, 107, 0.3);
  transition: all 0.2s ease-out;
  border: 2px solid rgba(255, 255, 255, 0.3);
  position: relative;
  overflow: hidden;
}

.horse::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
  transform: rotate(45deg);
  transition: all 0.3s ease;
  opacity: 0;
}

.horse:hover::before {
  opacity: 1;
  animation: shimmer 1.5s ease-in-out;
}

@keyframes shimmer {
  0% {
    transform: translateX(-100%) translateY(-100%) rotate(45deg);
  }
  100% {
    transform: translateX(100%) translateY(100%) rotate(45deg);
  }
}

.horse-name {
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: center;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

/* Mobile adaptation */
@media (max-width: 768px) {
  .track {
    height: 40px;
  }

  .track-area {
    height: 25px;
  }

  .horse {
    height: 25px;
    padding: 4px 6px;
  }

  .horse-name {
    font-size: 11px;
  }
}

/* Dark theme via prefers-color-scheme */
@media (prefers-color-scheme: dark) {
  .track {
    border-bottom: 1px dashed var(--border-color);
  }

  .track-number {
    background: var(--color-success);
  }

  .horse {
    background: var(--gradient-horse-2);
    color: var(--color-white);
    box-shadow: 0 4px 15px rgba(231, 76, 60, 0.4);
    border: 2px solid rgba(255, 255, 255, 0.2);
  }
}
</style>
