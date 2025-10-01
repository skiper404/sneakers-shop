<template>
  <div class="mt-20 flex flex-col items-center justify-center gap-6">
    <img src="/package-icon.png" alt="Empty cart" class="w-32" />
    <span class="text-2xl font-semibold">Корзина пустая</span>
    <span class="text-center text-gray-400">
      Добавьте хотя бы одну пару кроссовок что бы сделать заказ.</span
    >
    <NuxtLink to="/">
      <CartButton>
        <Icon name="heroicons:arrow-left-16-solid" class="size-6" />
        <span>Вернуться назад</span>
      </CartButton>
    </NuxtLink>
  </div>
</template>
