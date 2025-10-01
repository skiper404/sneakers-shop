<script setup>
import { useCartStore } from "~/store/CartStore";

const cartStore = useCartStore();
</script>

<template>
  <div class="flex w-full justify-between p-2">
    <span class="text-gray-400">Итого:</span>
    <span class="font-bold">{{ cartStore.totalItemsPrice }} грн.</span>
  </div>
</template>
