<script setup>
import {defineProps, watch, computed, ref} from 'vue';

const props = defineProps({
  items: Object,
  urlImgItem: String,
})

watch(() => props.items, (newVal) => {
  console.log('Item update:', newVal)
}, { immediate: true, deep: true })

const itemSearch = ref('')
const listItems = computed(() => {
  const query = itemSearch.value.toLowerCase();
  return Object.values(props.items).filter((item) =>
      item.name.toLowerCase().includes(query)
  );
});

</script>

<template>
<div class="search-container">
  <div class="search-bar">
    <h3>Search item</h3>
    <input v-model="itemSearch" type="text" placeholder="Name of item">
  </div>
  <div v-if="listItems.length" class="items-grid">
    <ul v-if="listItems.length <= 5">
      <li v-for="item in listItems" :key="item.id">
        <!-- <p>{{ item.id }}</p> -->
        <!-- Afficher le nom de l'item -->
        <p>{{ item.name }}</p>
        <!-- Afficher l'image de l'item -->
        <img :src="`${urlImgItem}${item.id}.png`" :alt="item.name" />
      </li>
    </ul>
  </div>
  <p v-else>Aucun item trouvé.</p>
</div>

</template>

<style scoped>
.search-container {
  width: 100%;
  padding: 24px;
  border-radius: 18px;

  background: rgba(26, 29, 36, 0.92);
  border: 1px solid rgba(68, 95, 165, 0.25);

  backdrop-filter: blur(8px);
  box-shadow:
      0 10px 35px rgba(0, 0, 0, 0.35),
      inset 0 1px 0 rgba(255, 255, 255, 0.03);

  color: #F5F5F5;
}

.search-bar {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 18px;
}

.search-bar h3 {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 600;
  letter-spacing: 1px;
  color: #F5F5F5;
}

.search-bar input {
  width: 100%;
  padding: 12px 14px;

  border-radius: 12px;
  border: 1px solid rgba(68, 95, 165, 0.35);

  background: rgba(10, 20, 40, 0.6);
  color: #F5F5F5;

  outline: none;

  transition:
      border-color 0.2s ease,
      box-shadow 0.2s ease,
      transform 0.2s ease;
}

.search-bar input::placeholder {
  color: rgba(245, 245, 245, 0.4);
}

.search-bar input:focus {
  border-color: #00FFF0;
  box-shadow: 0 0 0 3px rgba(0, 255, 240, 0.15);
  transform: translateY(-1px);
}

.items-grid {
  margin-top: 12px;
}

.items-grid ul {
  list-style: none;
  padding: 0;
  margin: 0;

  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 12px;
}

.items-grid li {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 120px;
  padding: 14px;
  border-radius: 14px;

  background: linear-gradient(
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

.items-grid li:hover {
  transform: translateY(-2px);
  border-color: rgba(219, 195, 120, 0.35);
  background: linear-gradient(
      135deg,
      rgba(68, 95, 165, 0.18),
      rgba(59, 48, 88, 0.25)
  );
}

.items-grid li p {
  margin: 0 0 10px 0;
  font-size: 0.9rem;
  text-align: center;
  color: rgba(245, 245, 245, 0.85);
}

.items-grid img {
  width: 100%;
  height: auto;
  object-fit: cover;

  border-radius: 10%;
  border: 2px solid rgba(219, 195, 120, 0.35);

  background: #1A1D24;

  box-shadow: 0 0 12px rgba(0, 0, 0, 0.35);
  transition: transform 0.2s ease;
}

.items-grid li:hover img {
  transform: scale(1.05);
}

/* Empty state */
.search-container > p {
  margin-top: 12px;
  color: rgba(245, 245, 245, 0.5);
  font-style: italic;
}

/* Responsive */
@media (max-width: 768px) {
  .search-container {
    padding: 18px;
  }

  .items-grid ul {
    grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
  }
}
</style>