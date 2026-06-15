<script setup>
import {ref, onMounted, watch, computed} from "vue";
import { useRoute } from 'vue-router';

import StatsBase from "@/components/StatsBase.vue";
import SkillsInfo from "@/components/SkillsInfo.vue";
import api from "@/api";

const route = useRoute();
const name = route.query.name;
const path = route.query.patch;
const champion = ref({})
const stats = computed(() => champion.value.stats || {})
const spells = computed(() => champion.value.spells || [])
const passive = computed(() => champion.value.passive || {
  name: '',
  description: '',
  image: { full: '' }
})

async function fetchStats() {
    try {
      const res = await api.get(
          `/${path}/data/fr_FR/champion/${name}.json`
      )
      champion.value = res.data.data[name]
    } catch (error) {
      console.error('Error fetching champion:', error)
    }
}

onMounted( () => {
   fetchStats()
})

watch(
    () => [route.query.name, route.query.patch],
    ([name, patch]) => {
      if (!name || !patch) return
      fetchStats()
    },
    { immediate: true }
)
</script>

<template>
  <StatsBase :stats="stats" />
  <SkillsInfo :urlSpell="`https://ddragon.leagueoflegends.com/cdn/${path}/img/spell/`"
              :urlPassif="`https://ddragon.leagueoflegends.com/cdn/${path}/img/passive/`"
              :spellsChamp="spells"
              :passive="passive"
  />
</template>

<style scoped>

</style>