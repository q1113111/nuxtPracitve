<template>
  <div class="mx-auto max-w-md p-8">
    <h1 class="text-primary-500 mb-4 text-3xl font-bold">關於我們</h1>
    <p class="mb-4 text-gray-600">我是about頁面</p>
    <button class="btn">預設按鈕</button>
    <button class="btn btn-primary ml-2">主要按鈕</button>
    <Icon h-24 w-24 text-amber name="hugeicons:ai-chat-02"></Icon>
    <!-- 自訂義ICON -->
    <Icon h-24 w-24 text-amber name="UserIcon"></Icon>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: ['random']
});
</script>
