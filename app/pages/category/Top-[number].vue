<template>
  <div>
    <p>top-{{ number }}</p>
    <p>count:{{ count }}</p>
    <p>count2:{{ count2 }}</p>
    <button @click="increment">Increment</button>
    <button @click="increment2">Increment2</button>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const { number } = route.params;

const { count, increment } = useCount();
const { count: count2, increment: increment2 } = useCount2();

definePageMeta({
  layout: false
});
</script>
