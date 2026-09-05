<script setup lang="ts">
import { ref } from 'vue';
import { RouterLink } from 'vue-router';

const isMenuOpen = ref(false);

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
};

</script>

<template>
  <header class="sticky top-0 z-50">

    <nav class=" bg-white p-2 ">
    
      <div class="relative flex h-16 items-center justify-between mx-auto max-w-5xl">

        <div class="flex items-center gap-1"> 
          <img 
            src="../img/logo.png" 
            alt="logo" 
            class="h-16 w-auto mix-blend-multiply"
          >
          <h1 class="text-maroon text-2xl font-Special leading-none">
          <RouterLink to="/">
            Deportivo Popular</RouterLink>
          </h1>
        </div>
        <div class="absolute inset-y-0 right-0 flex items-center sm:hidden">
          <button @click="toggleMenu" type="button"  class="relative inline-flex items-center justify-center rounded-md p-2 text-maroon hover:bg-gold/50 focus:outline-2 focus:outline-offset-2 focus:outline-gold/60">
          <span class="sr-only">Open main menu</span>
          <svg v-if="!isMenuOpen" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" class="size-7">
            <path d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg >

          <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="size-6">
            <path d="M6 18 18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round" />
          </svg>

          </button>
        </div>


          <div class="hidden sm:block"> 
          <ul class="flex space-x-4">
            
          <li>
            
            <RouterLink to="/" class="gruop flex mt-3 text-ember px-3 py-2 rounded-lg transition-all duration-300 
            hover:backdrop-blur-xl hover:bg-gold/50 font-Inter font-bold
            hover:shadow-lg hover:scale-105">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6 mr-1.5">
  <path stroke-linecap="round" stroke-linejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
</svg>


            Inicio</RouterLink></li>


          <li><RouterLink to="/contactos" class="gruop flex mt-3 text-ember px-4 py-2 rounded-lg transition-all duration-300 
            hover:backdrop-blur-xl hover:bg-gold/50  font-Inter font-bold
            hover:shadow-lg hover:scale-105">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" 
            class="size-6 mr-1.5">
  <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
</svg>
            
            Contactos</RouterLink></li>

          <li><RouterLink to="/club" class="gruop flex mt-3 text-ember px-4 py-2 rounded-lg transition-all duration-300 
            hover:backdrop-blur-xl hover:bg-gold/50 font-Inter font-bold
            hover:shadow-lg hover:scale-105">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6 mr-1.5">
  <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 0 0 3.75-.615A2.993 2.993 0 0 0 9.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 0 0 2.25 1.016c.896 0 1.7-.393 2.25-1.015a3.001 3.001 0 0 0 3.75.614m-16.5 0a3.004 3.004 0 0 1-.621-4.72l1.189-1.19A1.5 1.5 0 0 1 5.378 3h13.243a1.5 1.5 0 0 1 1.06.44l1.19 1.189a3 3 0 0 1-.621 4.72M6.75 18h3.75a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75H6.75a.75.75 0 0 0-.75.75v3.75c0 .414.336.75.75.75Z" />
</svg>

            Club</RouterLink></li>

            
          <li><RouterLink to="/categorias" class="gruop flex mt-3 text-ember px-4 py-2 rounded-lg transition-all duration-300 
            hover:backdrop-blur-xl hover:to-transparent hover:bg-gold/50 font-bold
            hover:shadow-lg hover:scale-105">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6 mr-1.5">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 0 1-.75.75H9a.75.75 0 0 1-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184" />
</svg>
            Categorias</RouterLink></li>

            <li>
              <RouterLink to="/login"   class="gruop flex mt-3 text-ember px-4 py-2 rounded-lg transition-all duration-300 
            hover:backdrop-blur-xl hover:to-transparent hover:bg-gold/50 font-bold
            hover:shadow-lg hover:scale-105">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
            </svg></RouterLink>
            </li>
        </ul>
        </div>



      </div>
  <el-disclosure  v-show="isMenuOpen" id="mobile-menu"  class="block sm:hidden mt-2 bg-cherry rounded-lg">
    <div class="space-y-1 px-2 pt-2 pb-3">
      <router-link to="/" class="block rounded-md px-3 py-2 text-base font-medium font-Inter text-ember hover:bg-gold/50  hover:text-maroon">Inicio</router-link>
      <router-link to="/contactos" class="block rounded-md px-3 py-2 text-base font-medium font-Inter text-ember hover:bg-gold/50  hover:text-maroon">Contactos</router-link>
      <router-link to="/club" class="block rounded-md px-3 py-2 text-base font-medium font-Inter text-ember hover:bg-gold/50  hover:text-maroon">Club</router-link>
      <router-link to="/categorias" class="block rounded-md px-3 py-2 text-base font-medium font-Inter text-ember hover:bg-gold/50  hover:text-maroon">Categorias</router-link>
      <router-link to="/login" class="block rounded-md px-3 py-2 text-base font-medium font-Inter text-ember hover:bg-gold/50  hover:text-maroon"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
            </svg></router-link>
    </div>
  </el-disclosure>


      
    </nav>
  </header>
</template>

<style scoped></style>
