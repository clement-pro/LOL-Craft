<script setup>
import { ref, onMounted, watch } from "vue"
import StatsBase from "@/components/StatsBase.vue";
import api from "@/api";
import { useRoute } from 'vue-router';

const route = useRoute();

const name = route.query.name;
const path = route.query.patch;

const stats = ref({})

async function fetchStats() {
  const res = await api.get(
      `/${path}/data/en_US/champion/${name}.json`
  )

  stats.value = res.data.data[name].stats
  console.log(stats.value)
}

onMounted( () => {
   fetchStats()
})

watch(
    () => [route.query.name, route.query.patch],
    ([name, patch]) => {
      if (!name || !patch) return
      fetchStats(name, patch)
    },
    { immediate: true }
)
</script>

<template>
  <StatsBase :stats="stats" />
</template>

<style scoped>

</style>