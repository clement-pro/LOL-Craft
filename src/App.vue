<template>
    <SearchBar :champions="champions" />
    <div id="card">
      <CardChamp v-for="(champion, name) in champions" :key="champion"
                 :url_loading="`https://ddragon.leagueoflegends.com/cdn/img/champion/loading/${name}_0.jpg`"
                 :url_splashart="`https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${name}_0.jpg`"
                 :champ="name" :info="champion.info"
      />
    </div>
</template>

<script setup>

import CardChamp from "@/components/CardChamp.vue";
import SearchBar   from "@/components/SearchBar.vue";
import {onMounted, ref} from "vue";
import api from "@/api";
import axios from "axios";

const champions = ref([])

onMounted(async () => {
  const version = await axios.get('https://ddragon.leagueoflegends.com/api/versions.json')
  const path = version.data
  const res = await api.get(`/${path['0']}/data/en_US/champion.json`)
  champions.value = res.data.data
  console.log('Liste de champ : ' + champions.value)
})

</script>

<style>
body{
  font-family: Arial, sans-serif;
  line-height: 1.6;
  background-color: #121212;
  color: #e0e0e0;
  padding: 20px;
}
#card{
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 20px;
  justify-items: center;

}
</style>
