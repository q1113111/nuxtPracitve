<template>
  <div>
    <div class="text-3xl text-red-500" flex="~ items-center">{{ userId }}</div>
    <ClientOnly>
      <BaseButton></BaseButton>
      <template #fallback>
        <div>Loading...</div>
      </template>
    </ClientOnly>
    <input v-model="checked" type="checkbox" />
    <LazyBaseButtonTest v-if="checked" />
    <JustClient></JustClient>
    <ClientAndServer></ClientAndServer>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const userId = route.params.id;
definePageMeta({
  layout: 'custom-layout'
});

const checked = ref(false);
</script>
