<script setup>
import { useFavStore } from "~/store/FavStore";

const props = defineProps({ item: Object });

const favStore = useFavStore();
const iconAnimate = ref(false);

const handleClick = (item) => {
  let timer;
  iconAnimate.value = true;
  favStore.addToFavs(item);
  timer = setTimeout(() => {
    iconAnimate.value = false;
  }, 500);
  timer = null;
};
</script>

<template>
  <li
    class="relative flex flex-col gap-2 rounded-xl border p-4 transition hover:-translate-y-2 hover:shadow-xl"
  >
    <button class="absolute">
      <Icon
        @click.stop="handleClick(item)"
        name="heroicons:heart"
        :class="[
          'size-10 text-red-400 transition hover:text-green-500',
          iconAnimate ? 'animate-ping' : '',
        ]"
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
