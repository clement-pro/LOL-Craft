<script setup>
import { defineProps, ref, watch } from 'vue'

const props = defineProps(['champions'])

const loading = ref(false)
const items = ref([])
const search = ref(null)
const select = ref(null)

// recommended to use debounce here
watch(search, val => {
  if (!val) {
    setTimeout(() => items.value = [], 300)
  } else {
    val !== select.value && querySelections(val)
  }
})

function querySelections (v) {
  loading.value = true
  setTimeout(() => {
    if (v !== search.value) {
      return // drop responce, avoid race condition
    }
    items.value = Object.keys(props.champions).filter(e => {
      return (e || '').toLowerCase().indexOf((v || '').toLowerCase()) > -1
    })
    loading.value = false
  }, 500)
}
</script>

<template>
  <v-toolbar >
    <v-toolbar-title>Search champion</v-toolbar-title>

    <v-autocomplete
        v-model="select"
        v-model:search="search"
        :items="items"
        :loading="loading"
        autocomplete="off"
        class="mx-4"
        density="comfortable"
        label="Champion "
        placeholder="Start typing..."
        style="max-width: 300px; background-color: #121212;"
        hide-details
        hide-no-data
    ></v-autocomplete>

    <v-btn icon="mdi-dots-vertical"></v-btn>
  </v-toolbar>
</template>

<style scoped>

</style>