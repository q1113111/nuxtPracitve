<template>
  <div>
    <div text-sky-500>這個藍色字體是從 app/layouts/default.vue 繼承來的</div>
    <slot name="header"></slot>
    <slot><NuxtPage></NuxtPage></slot>
    <slot name="footer"></slot>
  </div>
</template>

<script setup lang="ts"></script>
