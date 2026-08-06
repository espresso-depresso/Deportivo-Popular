<script setup lang="ts">
import { ref } from 'vue';
import Header from './componentes/Header.vue';
import Footer from './componentes/Footer.vue';

import Principal from './views/Principal.vue';
import { RouterView } from 'vue-router';
</script>

<template>
  <Header/>

  <main >
    <RouterView/>
  </main>
<Footer/>

</template>

<style scoped>
main {
background: linear-gradient(
    180deg, 
    #800000 0%, 
    #AA581C 50%, 
    #800000 100%
  );
  background-size: 100% 200%;
  animation: sweepDown 20s linear infinite;
}

@keyframes sweepDown {
  0% { background-position: 0% 0%; }
  /*50% { background-position: 0% 100%; }*/
  100% { background-position: 0% 200%; }
}
</style>
