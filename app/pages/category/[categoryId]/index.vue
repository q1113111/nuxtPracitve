<template>
  <div>匹配到:{{ categoryId }}</div>
</template>

<script setup lang="ts">
const route = useRoute();
const categoryId = route.params.categoryId;
</script>
