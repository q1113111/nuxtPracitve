export default defineNuxtPlugin(() => {
  addRouteMiddleware('named-test', (to, from) => {
    console.log('Named test middleware applied');
  });
  addRouteMiddleware(
    'global-test',
    (to, from) => {
      console.log('Global test middleware applied');
    },
    { global: true }
  );
});
