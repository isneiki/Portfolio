<script lang="ts" setup>
interface Props {
  last?: string;
  next?: string;
}

defineProps<Props>();
</script>

<template>
  <div class="relative w-[95vw] max-w-[600px]">
    <NuxtImg src="/book.svg" class="w-full max-w-[600]" />

    <div
      class="absolute inset-0 grid grid-cols-2 py-8 px-9 md:px-12 *:font-hand"
    >
      <div class="flex flex-col gap-2 md:gap-5 p-1 md:p-0 relative">
        <div class="h-[70%]">
          <slot name="left" />
        </div>

        <div v-if="last" class="p-3">
          <NuxtLink :to="last">
            <img
              src="/illustrations/rightArrow.svg"
              class="w-8 md:w-16 -scale-x-100"
            />
          </NuxtLink>
        </div>
      </div>

      <div
        class="flex flex-col gap-2 md:gap-5 p-1 md:p-0 relative ml-5 md:ml-6"
      >
        <div class="h-[70%]">
          <slot name="right" />
        </div>

        <div v-if="next" class="flex self-end justify-end items p-3">
          <NuxtLink :to="next">
            <img src="/illustrations/rightArrow.svg" class="w-8 md:w-16" />
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>
