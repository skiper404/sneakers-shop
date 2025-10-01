<template>
  <div class="flex min-h-screen justify-center bg-yellow-50">
    <div class="flex w-full flex-col rounded-2xl bg-white shadow-xl sm:m-10">
      <AppHeader />
      <div class="m-10 h-full">
        <Transition
          enter-active-class="transition transform duration-300"
          enter-from-class="translate-x-full opacity-0"
          enter-to-class="translate-x-0 opacity-100"
          leave-active-class="transition transform duration-300"
          leave-from-class="translate-x-0 opacity-100"
          leave-to-class="-translate-x-full opacity-0"
        >
          <NuxtPage :key="$route.path" />
        </Transition>
      </div>
    </div>
  </div>
</template>
