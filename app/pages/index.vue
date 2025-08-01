<template>
  <div>
    我是INDEX
    <NuxtLink to="/about">About</NuxtLink>
    <div @click="$scrollTo('#elementId')">scroll to element</div>
    <input v-focus type="text" />
    <div v-scroll-to="'#elementId'">scroll to element</div>
    <div @click="scrollToElement">scroll to element</div>
    <div id="elementId" h-screen>this element</div>
  </div>
</template>

<script setup lang="ts">
const scrollToElement = () => {
  useNuxtApp().$scrollTo('#elementId');
};
</script>
