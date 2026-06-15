<script setup>
import {defineProps, watch} from 'vue';


const props = defineProps({
  urlSpell: String,
  urlPassif: String,
  spellsChamp: Array,
  passive: Object,
})



watch(() => props.spellsChamp, (newVal) => {
  console.log('spellsChamp update:', newVal)
}, { immediate: true, deep: true })
</script>

<template>
  <div class="skills-card">
    <div class="skills-header">
      <h2>Abilities</h2>
    </div>

    <div class="skills-grid">

      <!-- Passive -->
      <div class="skill passive-skill">
        <div class="skill-icon-wrapper">
          <img
              class="skill-img"
              :src="`${urlPassif}${passive.image.full}`"
              :alt="passive.name"
          >

          <span class="skill-key passive">
            P
          </span>
        </div>

        <div class="skill-content">
          <div class="skill-header">
            <h3>{{ passive.name }}</h3>
          </div>

          <p
              class="skill-description"
              v-html="passive.description"
          />
        </div>
      </div>

      <!-- Spells -->
      <div
          v-for="(spell, index) in spellsChamp"
          :key="spell.id"
          class="skill"
      >
        <div class="skill-icon-wrapper">
          <img
              class="skill-img"
              :src="`${urlSpell}${spell.id}.png`"
              :alt="spell.name"
          >

          <span class="skill-key">
            {{ ['Q', 'W', 'E', 'R'][index] }}
          </span>
        </div>

        <div class="skill-content">
          <div class="skill-header">
            <h3>{{ spell.name }}</h3>
          </div>

          <p
              class="skill-description"
              v-html="spell.description"
          />
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
.skills-card {
  width: 100%;
  padding: 24px;
  border-radius: 18px;
  background: rgba(26, 29, 36, 0.92);
  border: 1px solid rgba(68, 95, 165, 0.25);
  backdrop-filter: blur(8px);
  box-shadow:
      0 10px 35px rgba(0, 0, 0, 0.35),
      inset 0 1px 0 rgba(255, 255, 255, 0.03);
}

.skills-header {
  display: flex;
  flex-direction: column;
  margin-bottom: 28px;
}

.skills-header h2 {
  margin: 0;
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: 1px;
  color: #F5F5F5;
}

.skills-subtitle {
  margin-top: 6px;
  font-size: 0.9rem;
  color: rgba(245, 245, 245, 0.55);
}

.skills-grid {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.skill {
  display: flex;
  align-items: flex-start;
  gap: 18px;
  padding: 18px;
  border-radius: 16px;
  background:
      linear-gradient(
          135deg,
          rgba(68, 95, 165, 0.12),
          rgba(59, 48, 88, 0.18)
      );
  border: 1px solid rgba(255, 255, 255, 0.05);
  transition:
      transform 0.2s ease,
      border-color 0.2s ease,
      background 0.2s ease;
}

.skill:hover {
  transform: translateY(-2px);
  border-color: rgba(0, 255, 240, 0.35);
  background:
      linear-gradient(
          135deg,
          rgba(68, 95, 165, 0.18),
          rgba(59, 48, 88, 0.28)
      );
}

.passive-skill {
  border-color: rgba(219, 195, 120, 0.28);
}

.skill-icon-wrapper {
  position: relative;
  flex-shrink: 0;
}

.skill-img {
  width: 72px;
  height: 72px;
  border-radius: 14px;
  object-fit: cover;
  border: 2px solid rgba(219, 195, 120, 0.4);
  background: #1A1D24;
  box-shadow:
      0 0 18px rgba(0, 0, 0, 0.35);
}

.skill-key {
  position: absolute;
  bottom: -8px;
  right: -8px;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 28px;
  height: 28px;

  border-radius: 50%;
  background: #445FA5;
  border: 2px solid #1A1D24;

  color: #F5F5F5;
  font-size: 0.8rem;
  font-weight: 700;

  box-shadow:
      0 0 12px rgba(68, 95, 165, 0.45);
}

.skill-key.passive {
  background: #DBC378;
  color: #1A1D24;
}

.skill-content {
  flex: 1;
  min-width: 0;
}

.skill-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.skill-header h3 {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
  color: #F5F5F5;
}

.skill-description {
  margin: 0;
  color: rgba(245, 245, 245, 0.78);
  font-size: 0.95rem;
  line-height: 1.7;
}

.skill-description :deep(attention),
.skill-description :deep(scaleLevel) {
  color: #00FFF0;
  font-weight: 600;
}

.skill-description :deep(stats) {
  color: #DBC378;
  font-weight: 600;
}

/* ===== MEDIA QUERIES ===== */

/* Petits écrans (mobile) */
@media (max-width: 480px) {
  .skills-card {
    padding: 18px;
    width: 100%;
  }

  .skill {
    flex-direction: column;
  }

  .skill-img {
    width: 64px;
    height: 64px;
  }

  .skill-header {
    margin-top: 8px;
  }


}

/* Tablettes */
@media (min-width: 481px) and (max-width: 768px) {
  .skills-card {
    padding: 18px;
  }

  .skill {
    flex-direction: column;
  }

  .skill-img {
    width: 64px;
    height: 64px;
  }

  .skill-header {
    margin-top: 8px;
  }
}
</style>