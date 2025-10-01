<template>
  <header
    class="flex h-20 w-full justify-between border-b-2 border-green-500 px-4"
  >
    <div class="flex items-center">
      <AppLogo class="shrink-0" />
      <div class="flex flex-col">
        <span class="text-xl font-semibold">Skiper Sneakers</span>
        <span class="text-xs text-gray-400">Стиль для движения</span>
      </div>
    </div>
    <div class="flex items-center gap-4 text-sm font-semibold text-gray-400">
      <HeaderCartButton />
      <HeaderFavouritesButton />
      <HeaderProfileButton />
    </div>
  </header>
</template>
