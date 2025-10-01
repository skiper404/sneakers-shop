<script setup>
import { useCartStore } from "~/store/CartStore";

const cartStore = useCartStore();
</script>

<template>
  <ul v-auto-animate>
    <CartItem v-for="item in cartStore.groupedByQuantityItems" :item="item" />
  </ul>
</template>
