<script setup>
import { useCartStore } from "~/store/CartStore";

const cartStore = useCartStore();
</script>

<template>
  <NuxtLink to="cart">
    <span class="flex cursor-pointer gap-1 transition hover:text-gray-500">
      <Icon name="heroicons:shopping-cart" class="size-6" />
      <span class="hidden sm:inline-block"
        >{{ cartStore.totalItemsPrice }} грн.</span
      >
    </span>
  </NuxtLink>
</template>
