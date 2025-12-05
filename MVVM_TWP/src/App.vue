<template>
  <main
    class="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900">
    <MyHeader />
    
    <RouterView />

    <MyFooter />
  </main>



</template>

<script setup>
import MyHeader from './components/MyHeader.vue';
import MyFooter from './components/MyFooter.vue';

</script>


<style scoped></style>




