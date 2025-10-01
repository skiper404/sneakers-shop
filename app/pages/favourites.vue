<script setup>
import { useFavStore } from "~/store/FavStore";
import { useModalStore } from "~/store/ModalStore";

const favsStore = useFavStore();
const modalStore = useModalStore();
</script>

<template>
  <div class="flex flex-col items-center justify-center">
    <FavHeader />
    <FavEmpty v-if="favsStore.favs.length === 0" />
    <FavList
      class="mt-10 grid grid-cols-1 gap-8 p-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    />
  </div>
  <Teleport to="body">
    <CatalogItemDetails v-if="modalStore.isOpenModal" />
  </Teleport>
</template>
