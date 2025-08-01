<template>
  <div>
    <div text-green-600>這個綠色字體是從 app/app.vue 繼承來的</div>
    <NuxtPage v-if="route.meta.layout === false"></NuxtPage>
    <NuxtLayout v-else>
      <template #header>
        <div text-yellow-500>這個黃色字體是從 header插槽的</div>
      </template>

      <template #footer>
        <div text-red-500>這個紅色字體是從 footer 插槽的</div>
      </template>
    </NuxtLayout>
  </div>
</template>
<script setup lang="ts">
const route = useRoute();
</script>
