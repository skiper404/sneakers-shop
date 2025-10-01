<script setup>
import { useMainStore } from "~/store/MainStore";

const mainStore = useMainStore();
</script>

<template>
  <div class="flex items-center rounded-lg border-2 p-1">
    <Icon
      name="heroicons:magnifying-glass-16-solid"
      class="size-5 text-gray-300"
    />
    <input
      type="text"
      class="p-1 outline-none"
      placeholder="Search..."
      v-model="mainStore.searchQuery"
    />
  </div>
</template>
