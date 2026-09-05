<script setup lang="ts">
import { ref } from 'vue';
import Header from './componentes/Header.vue';
import Footer from './componentes/Footer.vue';
import { RouterView, useRoute} from 'vue-router';

const route = useRoute();

const checkAndClearExpiredToken= async() => {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        
        if (Date.now() >= payload.exp * 1000) {
        localStorage.removeItem('token');
        console.log('Token expired and removed from localStorage.');
        }
    } catch (error) {
        localStorage.removeItem('token');
    }
}

checkAndClearExpiredToken();

</script>

<template class="min-vh-100">
  <Header/>

  <main >
    <RouterView/>
  </main>
<Footer v-if="!route.meta.hideFooter"/>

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
