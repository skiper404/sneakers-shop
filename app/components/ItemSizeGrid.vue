<script setup>
import { ref } from "vue";

const props = defineProps({
  sizes: {
    type: Array,
    default: () => [36, 37, 38, 39, 40, 41, 42, 43, 44, 45],
  },
});

const selectedSize = ref(null);

function selectSize(size) {
  selectedSize.value = size;
}
</script>

<template>
  <div class="mt-4">
    <h3 class="mb-2 text-lg font-semibold">Выберите размер</h3>
    <div class="grid grid-cols-5 gap-2 sm:grid-cols-6 md:grid-cols-8">
      <button
        v-for="size in sizes"
        :key="size"
        @click="selectSize(size)"
        :class="[
          'rounded-lg border px-3 py-2 text-center text-sm font-medium transition-colors',
          selectedSize === size
            ? 'border-blue-600 bg-blue-600 text-white'
            : 'border-gray-300 bg-white text-gray-800 hover:bg-gray-100',
        ]"
      >
        {{ size }}
      </button>
    </div>
    <p v-if="selectedSize" class="mt-3 text-sm text-gray-600">
      Выбранный размер: <span class="font-semibold">{{ selectedSize }}</span>
    </p>
  </div>
</template>
