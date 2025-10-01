<script setup>
import { useCartStore } from "~/store/CartStore";

const cartStore = useCartStore();
</script>

<template>
  <div class="flex flex-col items-center justify-center">
    <CartHeader />
    <CartEmpty v-if="cartStore.cart.length === 0" />
    <CartList
      v-else
      class="mt-10 grid grid-cols-1 gap-8 p-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    />
    <CartTotalPrice v-if="cartStore.cart.length !== 0" />
    <CartButton v-if="cartStore.cart.length" @click="cartStore.createOrder">
      Оформить заказ
    </CartButton>
    <CartOrderInfo v-if="cartStore.isOrderComplete" />
  </div>
</template>
