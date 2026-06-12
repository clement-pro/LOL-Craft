<script setup>
import {defineProps, onMounted} from 'vue';


const props = defineProps({
  urlSpell: String,
  urlPassif: String,
  spellsChamp: Array,
  passive: Object,
})

onMounted(() => {
  console.log('Spells loaded:', props.spellsChamp)
})
</script>

<template>
  <div class="skills-card">
    <h2>Skills</h2>
    <div class="skills-grid">
      <div class="skill">
        <img class="skill-img" :src="urlPassif + passive.image.full">
        <span class="skill-ingo">{{passive.description}}</span>
      </div>

      <div class="skill">
        <img class="skill-img" :src="urlSpell + spellsChamp[0].id +'.png'">
        <span class="skill-ingo"></span>
      </div>

      <div class="skill">
        <img class="skill-img" :src="urlSpell + spellsChamp[1].id +'.png'">
        <span class="skill-ingo"></span>
      </div>

      <div class="skill">
        <img class="skill-img" :src="urlSpell + spellsChamp[2].id +'.png'">
        <span class="skill-ingo"></span>
      </div>

      <div class="skill">
        <img class="skill-img" :src="urlSpell + spellsChamp[3].id +'.png'">
        <span class="skill-ingo"></span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.skill {
  display: flex;
  gap: 10px;
}

.skill-img {
  width: 64px;
  height: 64px;
  border-radius: 4px;
}
</style>