<script setup>
import {ref, onMounted, watch, computed} from "vue";
import { useRoute } from 'vue-router';

import StatsBase from "@/components/StatsBase.vue";
import SkillsInfo from "@/components/SkillsInfo.vue";
import api from "@/api";
import SearchItems from "@/components/SearchItems.vue";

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

const allItems = ref({})
const items = computed(() => allItems.value || {});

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

async function fetchItems() {
  try {
    const response = await api.get(
        `${path}/data/en_US/item.json`
    );

    // Convertir les items en tableau avec Object.entries
    let entries = Object.entries(response.data.data);

    // Trier par nom
    entries.sort((a, b) => a[1].name.localeCompare(b[1].name));

    // Filtrer les items selon les critères spécifiés
    let uniqueEntries = entries.filter(
        (item) => item[1]?.from !== undefined
    );

    // Filtrer les items en supprimant les doublons par nom
    uniqueEntries = uniqueEntries.filter((value, index, self) =>
        index === self.findIndex((v) => v[1].name === value[1].name)
    );

    // Convertir les données en un format exploitable pour Vue
    allItems.value = uniqueEntries.map(([id, item]) => ({
      id,
      name: item.name,
      image: item.image.full,
      stats: item.stats,
      description: item.description, // Ajouter la description si nécessaire
    }));

  } catch (error) {
    console.error("Erreur lors de la récupération des items:", error);
  }
}

onMounted( () => {
  fetchStats()
  fetchItems()
})

watch(
    () => [route.query.name, route.query.patch],
    ([name, patch]) => {
      if (!name || !patch) return
      fetchStats()
      fetchItems()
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
  <SearchItems :items="items"
               :urlImgItem="`https://ddragon.leagueoflegends.com/cdn/${path}/img/item/`"

  />
</template>

<style scoped>

</style>