<template>
  <div class="header" data-testid="header">
    <h2 data-testid="header-title">Horse Racing</h2>
    <div class="controls" data-testid="header-controls">
      <slot name="controls"></slot>
    </div>
  </div>
</template>

<script lang="ts" setup>
defineOptions({
  name: 'AppHeader',
})
</script>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 20px;
  background: var(--bg-tertiary);
  flex-shrink: 0;
}

.header .controls button {
  width: 140px;
  margin-left: 10px;
  padding: 5px 0;
  cursor: pointer;
}

/* Mobile adaptation */
@media (max-width: 768px) {
  .header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .header .controls button {
    width: 100%;
    margin: 0 0 5px 0;
  }
}

/* Dark theme via prefers-color-scheme */
@media (prefers-color-scheme: dark) {
  .header {
    background: var(--bg-tertiary);
  }
}
</style>
