<script setup>
import { useFavStore } from "~/store/FavStore";

const favStore = useFavStore();

const props = defineProps({ item: Object });
</script>

<template>
  <li
    class="relative flex flex-col gap-2 rounded-xl p-4 transition hover:shadow-xl"
  >
    <button @click.stop="favStore.removeFromFavs(item)">
      <Icon
        name="heroicons:x-mark-16-solid"
        class="absolute right-4 top-4 size-10 hover:text-gray-500"
      />
    </button>
    <img :src="item.img.src" :alt="item.img.alt" class="mx-auto" />
    <span class="text-sm">{{ item.title }}</span>
    <span class="flex flex-col">
      <span class="text-xs font-semibold text-gray-400"> Цена: </span>
      <b class="text-sm tracking-tight"> {{ item.price }} грн. </b>
    </span>
  </li>
</template>
