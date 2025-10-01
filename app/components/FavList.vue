<script setup>
import { useFavStore } from "~/store/FavStore";
import { useModalStore } from "~/store/ModalStore";

const favStore = useFavStore();

const modalStore = useModalStore();
</script>

<template>
  <ul v-auto-animate>
    <FavItem
      v-for="item in favStore.favs"
      :key="item.id"
      :item="item"
      @click="modalStore.openModal(item)"
    />
  </ul>
</template>
