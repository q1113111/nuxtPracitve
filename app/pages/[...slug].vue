<template>
  <div class="flex min-h-screen items-center justify-center">
    <div class="p-8 text-center">
      <h1 class="mb-4 text-4xl font-bold text-red-500">404</h1>
      <p class="mb-6 text-gray-600">頁面未找到</p>
      <NuxtLink to="/" class="btn btn-primary">回首頁</NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
// 只設定狀態碼，不拋出錯誤
useHead({
  title: '404 - 頁面未找到'
});

// 在伺服器端設定狀態碼
if (import.meta.server) {
  const event = useRequestEvent();
  if (event) {
    event.node.res.statusCode = 404;
  }
}
</script>
