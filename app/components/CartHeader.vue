<script setup>
import { useCartStore } from "~/store/CartStore";

const cartStore = useCartStore();
</script>

<template>
  <div class="flex w-full items-center gap-2">
    <NuxtLink to="/">
      <Icon name="heroicons:arrow-left-16-solid" class="size-8" />
    </NuxtLink>
    <h1 class="text-2xl font-bold">Корзина</h1>
  </div>
</template>
