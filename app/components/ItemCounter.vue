<script setup>
import { useCartStore } from "~/store/CartStore";

const cartStore = useCartStore();

const props = defineProps({ item: Object });

const handleDecClick = (item) => {
  if (props.item.quantity > 1) {
    cartStore.changeQuantity(item, false);
  }
};

const handleIncClick = (item) => {
  if (props.item.quantity < 10) {
    cartStore.changeQuantity(item, true);
  }
};
</script>

<template>
  <div class="ml-auto flex gap-2">
    <button class="w-10 rounded-lg bg-lime-300" @click="handleDecClick(item)">
      -
    </button>
    <span>{{ item.quantity }}</span>
    <button class="w-10 rounded-lg bg-lime-300" @click="handleIncClick(item)">
      +
    </button>
  </div>
</template>
