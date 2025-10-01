<script setup>
import { useModalStore } from "~/store/ModalStore";

const modalStore = useModalStore();
</script>

<template>
  <div>
    <AppCatalogHeader />
    <AppCatalog />
  </div>

  <Teleport to="body">
    <CatalogItemDetails v-if="modalStore.isOpenModal" />
  </Teleport>
</template>
