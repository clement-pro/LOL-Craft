<script setup>
import { defineProps } from 'vue';

defineProps(['stats']);

</script>

<template>
  <div class="stats-card">
    <h2>Stats de base</h2>

    <div class="stats-grid">
      <div class="stat">
        <span class="label">PV</span>
        <span class="value">{{ stats.hp }} (+{{ stats.hpperlevel }} / niveau)</span>
      </div>

      <div class="stat">
        <span class="label">Vitesse de déplacement</span>
        <span class="value">{{ stats.movespeed }}</span>
      </div>

      <div class="stat">
        <span class="label">Armure</span>
        <span class="value">{{ stats.armor }} (+{{ stats.armorperlevel }} / niveau)</span>
      </div>

      <div class="stat">
        <span class="label">Résistance magique</span>
        <span class="value">{{ stats.spellblock }} (+{{ stats.spellblockperlevel }} / niveau)</span>
      </div>

      <div class="stat">
        <span class="label">Attaque de base</span>
        <span class="value">{{ stats.attackdamage }} (+{{ stats.attackdamageperlevel }} / niveau)</span>
      </div>

      <div class="stat">
        <span class="label">Vitesse d'attaque</span>
        <span class="value">{{ stats.attackspeed}}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.stats-card {
  background: #1e1e1e;
  padding: 20px;
  border-radius: 12px;
  color: white;
  width: 100%;
  max-width: 500px;
}

.stats-card h2 {
  margin-bottom: 16px;
  font-size: 20px;
}

.stats-grid {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.stat {
  display: flex;
  justify-content: space-between;
  padding: 8px 10px;
  background: #2a2a2a;
  border-radius: 8px;
}

.label {
  color: #aaa;
}

.value {
  font-weight: 600;
  color: white;
}
</style>