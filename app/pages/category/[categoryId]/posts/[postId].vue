<template>
  <div>
    <div>文章ID: {{ postId }}</div>
    <div>分類ID: {{ categoryId }}</div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const { categoryId, postId } = route.params;
</script>
