<script setup>
import { useMainStore } from "~/store/MainStore";

const mainStore = useMainStore();
</script>

<template>
  <select
    class="rounded-lg border-2 bg-white px-4 py-2"
    v-model="mainStore.filterQuery"
  >
    <option value="">Все</option>
    <option value="desc">От дорогих к дешевым</option>
    <option value="asc">От дешевых к дорогим</option>
    <option value="men">Мужские</option>
    <option value="woman">Женские</option>
  </select>
</template>
