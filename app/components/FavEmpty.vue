<template>
  <div class="mt-20 flex flex-col items-center justify-center gap-6">
    <img src="/emoji-2.png" alt="Empty cart" class="w-20" />
    <span class="text-2xl font-semibold">Список избранного пуст</span>
    <span class="text-center text-gray-400">
      Тут будут отображаться товары которые вам понравились.</span
    >
    <NuxtLink to="/">
      <CartButton> Веруться назад</CartButton>
    </NuxtLink>
  </div>
</template>
