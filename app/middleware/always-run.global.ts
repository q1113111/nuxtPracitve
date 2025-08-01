export default defineNuxtRouteMiddleware((to, from) => {
  console.log(['Always Run Middleware Triggered', to, from]);
});
