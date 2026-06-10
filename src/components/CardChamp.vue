<script setup>
import { defineProps } from 'vue'

const props = defineProps(['url_splashart','champ','info'])

</script>

<template>
  <div class="card">
    <div class="img-wrapper">
      <img :src="props.url_splashart" :alt="'Image of ' + props.champ">
    </div>

    <div class="wrapper">
      <h2>{{ props.champ }}</h2>

      <div class="tooltip">
        <div class="arrow"></div>

        <div class="title">Stats</div>

        <div v-for="(value, key) in props.info" :key="key" class="stat">
          <div class="label">{{ key }}</div>

          <div class="bar">
            <div class="fill" :style="{ width: value * 10 + '%' }"></div>
          </div>

          <div class="value">{{ value }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card {
  width: 250px;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 10px 20px rgba(0,0,0,0.6);
  display: flex;
  flex-direction: column;
}

.img-wrapper {
  height: 400px;
  overflow: hidden;
}

.img-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

h2 {
  background: white;
  margin: 0;
  padding: 10px;
}
.wrapper {
  position: relative;
  display: inline-block;
}

/* Tooltip principal */
.tooltip {
  position: absolute;
  bottom: calc(100% + 10px);
  left: 50%;
  transform: translateX(-50%) scale(0.95);

  width: 230px;
  padding: 12px;

  background: linear-gradient(
      180deg,
      rgba(20, 20, 25, 0.98),
      rgba(10, 10, 12, 0.98)
  );

  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;

  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.7);

  opacity: 0;
  visibility: hidden;
  transition: all 0.18s ease;

  z-index: 1000;
}

/* Hover */
.wrapper:hover .tooltip {
  opacity: 1;
  visibility: visible;
  transform: translateX(-50%) scale(1);
}

/* Flèche style Riot */
.arrow {
  position: absolute;
  bottom: -6px;
  left: 50%;
  transform: translateX(-50%) rotate(45deg);

  width: 12px;
  height: 12px;

  background: rgba(10, 10, 12, 0.98);
  border-right: 1px solid rgba(255, 255, 255, 0.08);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

/* Titre */
.title {
  font-size: 11px;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: #e6e6e6;
  margin-bottom: 10px;
}

/* Stat ligne */
.stat {
  display: grid;
  grid-template-columns: 70px 1fr 20px;
  align-items: center;
  gap: 6px;
  margin-bottom: 6px;
}

.label {
  font-size: 11px;
  color: #9aa0a6;
  text-transform: capitalize;
}

/* Bar */
.bar {
  height: 5px;
  background: #151515;
  border-radius: 3px;
  overflow: hidden;
}

.fill {
  height: 100%;
  background: linear-gradient(90deg, #00fff0, #3b3058);
  width: 0%;
  transition: width 0.25s ease;
}

/* valeur */
.value {
  font-size: 11px;
  color: #ffffff;
  text-align: right;
}
</style>