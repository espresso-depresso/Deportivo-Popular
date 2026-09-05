<script setup lang="ts">
import { ref } from 'vue';

const activeAccordion = ref<number | null>(null);


const categorias = ref([
  { nombre: 'Iniciación (Sub-7 / Sub-8)', desc: 'Primeros pasos en el fútbol, coordinación motriz y juegos recreativos.' },
  { nombre: 'Desarrollo (Sub-10 / Sub-12)', desc: 'Fundamentos técnicos, control del balón, pases y posicionamiento.' },
  { nombre: 'Competitividad (Sub-14 / Sub-16)', desc: 'Táctica de juego, preparación física y alta competencia regional.' },
  { nombre: 'Élite (Sub-18 / Divisiones Superiores)', desc: 'Proyección profesional, vitrina deportiva y torneos nacionales.' }
]);
</script>

<template>
  
  <main class="overflow-x-hidden min-h-screen bg-[#1B1717] text-white font-Inter">


    <section class="relative w-full h-[550px] md:h-[620px] overflow-hidden rounded-b-3xl shadow-2xl">

      <div class="absolute inset-0 bg-gradient-to-r from-[#1B1717]/95 via-[#1B1717]/60 to-transparent z-10"></div>
      <img src="../img/img4.jpg" alt="Estadio Deportivo Popular" class="absolute inset-0 w-full h-full object-cover object-center transform scale-100 transition-transform duration-10000 hover:scale-105">
      

      <div class="absolute z-20 left-4 sm:left-12 md:left-20 top-1/2 -translate-y-1/2 max-w-xl md:max-w-2xl space-y-6 px-4">
        <h1 class="tracking-tight text-5xl sm:text-7xl font-bold font-Special leading-none drop-shadow-lg">
          <span class="text-white">LA PASIÓN</span> <br>
          <span class="text-[#efb71e]">POR EL DEPORTE</span> <br>
          <span class="text-[#d31100]">VIVE AQUÍ</span>
        </h1>
        <p class="text-gray-300 leading-relaxed text-lg sm:text-xl md:text-2xl font-light max-w-lg border-l-4 border-[#efb71e] pl-4">
          Bienvenidos al portal oficial del <span class="text-white font-semibold">Deportivo Popular</span>. Un club dedicado a forjar el futuro del fútbol base con disciplina, fe y talento.
        </p>
        <div class="pt-2">

            <RouterLink to="/club" class="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#d31100] text-white font-bold transition-all duration-300 hover:bg-[#880d0d] hover:shadow-[0_0_25px_rgba(211,17,0,0.4)] hover:-translate-y-0.5">
            Explorar el Club
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-5 h-5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3" />
            </svg></RouterLink>
        </div>
      </div>
    </section>


    <div class="max-w-6xl mx-auto px-4 sm:px-8 py-16 space-y-24">



      <section class="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <div class="p-6 rounded-2xl bg-maroon/50 border border-white/20 backdrop-blur-sm text-center space-y-1">
          <p class="text-3xl sm:text-4xl font-bold text-[#efb71e] font-Special">+200</p>
          <p class="text-xs sm:text-sm text-white uppercase tracking-widest font-medium">Futbolistas Activos</p>
        </div>
        <div class="p-6 rounded-2xl bg-maroon/50 border border-white/20 backdrop-blur-sm text-center space-y-1">
          <p class="text-3xl sm:text-4xl font-bold text-[#d31100] font-Special">1999</p>
          <p class="text-xs sm:text-sm text-white uppercase tracking-widest font-medium">Año de Fundación</p>
        </div>
        <div class="p-6 rounded-2xl bg-maroon/50 border border-white/20 backdrop-blur-sm text-center space-y-1">
          <p class="text-xl sm:text-2xl font-bold text-white font-Special">CONMEBOL</p>
          <p class="text-xs sm:text-sm text-white uppercase tracking-widest font-medium">Liga Evolución</p>
        </div>
        <div class="p-6 rounded-2xl bg-maroon/50 border border-white/20 backdrop-blur-sm text-center space-y-1">
          <p class="text-3xl sm:text-4xl font-bold text-[#efb71e] font-Special">100%</p>
          <p class="text-xs sm:text-sm text-white uppercase tracking-widest font-medium">Labor Social</p>
        </div>
      </section>


      <section id="nuestro-club" class="space-y-8">
        <div class="text-center space-y-2">
          <span class="text-xs font-semibold uppercase tracking-widest text-[#efb71e] bg-[#efb71e]/10 px-3 py-1 rounded-full">Instalaciones y Cantera</span>
          <h2 class="text-4xl sm:text-5xl font-bold font-Special tracking-wide">NUESTRO CLUB</h2>
          <p class="text-xl text-white font-light max-w-xl mx-auto">Formando campeones íntegros en cada categoría y disciplina de juego.</p>
        </div>


        <div class="flex flex-col md:flex-row gap-3 h-[600px] md:h-[450px] w-full group overflow-hidden rounded-2xl shadow-2xl border border-white/10">
          <div 
            class="flex-1 overflow-hidden relative transition-all duration-500 ease-in-out hover:flex-[3] cursor-pointer group/item"
            @mouseenter="activeAccordion = 1" @mouseleave="activeAccordion = null"
          >
            <img src="../img/img1.jpg" alt="Entrenamiento" class="w-full h-full object-cover transform transition-transform duration-500 group-hover/item:scale-105">
            <div class="absolute inset-0 bg-gradient-to-t from-[#1B1717] via-[#1B1717]/20 to-transparent flex items-end p-6">
              <h3 class="text-xl font-bold font-Special tracking-wide text-white drop-shadow-md">Disciplina Técnica</h3>
            </div>
          </div>
          
          <div 
            class="flex-1 overflow-hidden relative transition-all duration-500 ease-in-out hover:flex-[3] cursor-pointer group/item"
            @mouseenter="activeAccordion = 2" @mouseleave="activeAccordion = null"
          >
            <img src="../img/img2.jpg" alt="Competencia" class="w-full h-full object-cover transform transition-transform duration-500 group-hover/item:scale-105">
            <div class="absolute inset-0 bg-gradient-to-t from-[#1B1717] via-[#1B1717]/20 to-transparent flex items-end p-6">
              <h3 class="text-xl font-bold font-Special tracking-wide text-white drop-shadow-md">Pasión Competitiva</h3>
            </div>
          </div>
          
          <div 
            class="flex-1 overflow-hidden relative transition-all duration-500 ease-in-out hover:flex-[3] cursor-pointer group/item"
            @mouseenter="activeAccordion = 3" @mouseleave="activeAccordion = null"
          >
            <img src="../img/img3.jpg" alt="Equipo" class="w-full h-full object-cover transform transition-transform duration-500 group-hover/item:scale-105">
            <div class="absolute inset-0 bg-gradient-to-t from-[#1B1717] via-[#1B1717]/20 to-transparent flex items-end p-6">
              <h3 class="text-xl font-bold font-Special tracking-wide text-white drop-shadow-md">Trabajo en Equipo</h3>
            </div>
          </div>
        </div>
      </section>


      <section class="space-y-10">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div class="space-y-2">
            <span class="text-xs font-semibold uppercase tracking-widest text-[#efb71e] bg-[#efb71e]/10 px-3 py-1 rounded-full">Rutas de Crecimiento</span>
            <h2 class="text-3xl sm:text-4xl font-bold font-Special tracking-wide">ETAPAS DE FORMACIÓN</h2>
          </div>
          <p class="text-white max-w-md text-sm sm:text-base">
            Estructuramos nuestros entrenamientos según la edad y capacidad evolutiva de cada atleta del municipio San Francisco.
          </p>
        </div>

       
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="(cat, idx) in categorias" 
            :key="idx" 
            class="p-6 rounded-2xl bg-maroon/50 border border-white/20 backdrop-blur-sm space-y-4 transition-all duration-300 hover:-translate-y-2 hover:bg-maroon/10 hover:border-[#880d0d]"
          >
            <div class="w-10 h-10 rounded-xl bg-[#d31100]/10 border border-[#d31100]/20 flex items-center justify-center text-gold font-bold font-Special text-lg">
              0{{ idx + 1 }}
            </div>
            <div class="space-y-2">
              <h4 class="font-bold text-base sm:text-lg text-white font-Inter tracking-wide">{{ cat.nombre }}</h4>
              <p class="text-xs sm:text-sm text-white leading-relaxed font-light">{{ cat.desc }}</p>
            </div>
          </div>
        </div>
      </section>

 
      <section class="rounded-3xl bg-gradient-to-br from-[#630000]/40 via-[#1B1717] to-[#1B1717] border border-[#880d0d]/30 p-8 md:p-12 shadow-2xl relative overflow-hidden">
        <div class="absolute top-0 right-0 w-64 h-64 bg-[#d31100]/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div class="max-w-3xl space-y-6 relative z-10">
          <h3 class="text-2xl sm:text-3xl font-bold font-Special text-[#efb71e]">NUESTRA FILOSOFÍA DE JUEGO</h3>
          <blockquote class="text-xl sm:text-2xl font-light italic text-white font-Inter leading-relaxed">
            "No solo buscamos ganar campeonatos en las ligas del Zulia o a nivel nacional; nos enfocamos en sembrar valores, disciplina y labor social. Queremos que cada joven sea un ejemplo tanto dentro como fuera de la cancha."
          </blockquote>
          <div class="flex items-center gap-3 pt-2">
            <div class="h-1 w-12 bg-[#d31100] rounded-full"></div>
            <p class="text-xs uppercase tracking-widest font-semibold text-white">Deportivo La Popular</p>
          </div>
        </div>
      </section>

    </div>
  </main>
</template>

<style scoped>
.transition-transform {
  transition-duration: 20s;
}
</style>