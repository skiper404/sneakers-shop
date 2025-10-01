<script setup>
import { useMainStore } from "~/store/MainStore";
import { useModalStore } from "~/store/ModalStore";

const mainStore = useMainStore();
const modalStore = useModalStore();
</script>

<template>
  <CatalogNotFoundItems
    v-if="mainStore.searchedAndFilteredSneakers.length === 0"
    class="mt-10"
  />
  <ul
    v-auto-animate
    class="mt-10 grid grid-cols-1 gap-8 p-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
  >
    <CatalogItem
      v-for="item in mainStore.searchedAndFilteredSneakers"
      :item="item"
      :key="item.id"
      @click="modalStore.openModal(item)"
    />
  </ul>
</template>
