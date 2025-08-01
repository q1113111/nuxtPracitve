export default defineNuxtRouteMiddleware((to, from) => {
  if (Math.random() > 3) {
    return navigateTo('/middleWare');
  }
  console.log(['Random Middleware Triggered', to, from]);
});
