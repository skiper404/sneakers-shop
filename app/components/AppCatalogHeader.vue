<script setup></script>

<template>
  <div class="flex flex-col items-center justify-between gap-2 lg:flex-row">
    <h1 class="text-2xl font-bold">Все кроссовки</h1>
    <div
      class="flex flex-col gap-4 sm:flex-row md:w-full md:justify-evenly lg:w-fit"
    >
      <AppFilters />
      <AppSearch />
    </div>
  </div>
</template>
