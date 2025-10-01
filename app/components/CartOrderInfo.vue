<script setup>
import { useCartStore } from "~/store/CartStore";

const cartStore = useCartStore();
</script>

<template>
  <div class="fixed inset-0 flex justify-center bg-black/80 pt-20">
    <div
      class="flex h-fit flex-col items-center justify-center gap-4 rounded-2xl bg-white p-10"
    >
      <img src="/order-success-icon.png" alt="Заказ оформлен" />
      <div>Ваш заказ передан в службу доставки</div>
      <CartButton @click="cartStore.closeOrder">Вернуться назад</CartButton>
    </div>
  </div>
</template>
