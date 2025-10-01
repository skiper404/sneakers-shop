<script setup>
import { useCartStore } from "~/store/CartStore";
import { useModalStore } from "~/store/ModalStore";

const modalStore = useModalStore();
const cartStore = useCartStore();

const item = computed(() => modalStore.modalData);

const handleClick = (item) => {
  cartStore.addToCart(item);
  modalStore.closeModal();
};
</script>

<template>
  <div class="fixed inset-0 z-10 flex h-full justify-center bg-black/80 p-4">
    <div
      class="relative m-10 flex justify-center overflow-auto rounded-xl bg-white p-10 sm:w-4/6"
    >
      <button @click="modalStore.closeModal">
        <Icon
          name="heroicons:x-mark-16-solid"
          class="absolute right-4 top-4 size-10 hover:text-gray-500"
        />
      </button>
      <div class="flex flex-col gap-4">
        <img
          :src="item.img.src"
          :alt="item.img.alt"
          class="mx-auto w-[400px]"
        />
        <span class="text-2xl">{{ item.title }}</span>
        <span class="flex gap-2">
          <span class="text-lg font-semibold text-gray-400"> Цена: </span>
          <b class="text-xl font-light tracking-tight">
            {{ item.price }} грн.
          </b>
        </span>
        <ItemSizeGrid :sizes="[36, 37, 38, 39, 40, 41, 42, 43]" />
        <button
          class="mx-auto mt-auto flex w-fit items-center gap-2 rounded-2xl bg-lime-500 px-8 py-4 font-semibold text-gray-50 transition hover:bg-lime-400"
          @click="handleClick(item)"
        >
          В корзину
        </button>
      </div>
    </div>
  </div>
</template>
