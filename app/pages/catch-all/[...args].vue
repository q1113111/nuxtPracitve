<template>
  <div>{{ args }}</div>
</template>

<script setup lang="ts">
const route = useRoute();
const args = route.params.args;
</script>
