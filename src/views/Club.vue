<script setup lang="ts">
import { ref } from 'vue';


</script>

<template>
  <main class="overflow-x-hidden p-4 sm:p-8 min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center">
    <div class="max-w-5xl w-full mx-auto space-y-20 my-10">
      
      <section class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        <div class="space-y-6 order-2 md:order-1">
          <div class="space-y-2">
            <span class="text-xs font-semibold uppercase tracking-widest text-white font-Inter bg-gold/30 px-3 py-1 rounded-full">
              Desde 1999
            </span>
            <h1 class="text-3xl sm:text-4xl font-bold font-Special tracking-wide leading-tight">
              Club Deportivo Popular
            </h1>
            <p class="text-white font-medium text-sm sm:text-base font-Inter italic">
              "Firmes en la cancha, de rodillas ante Dios"
            </p>
          </div>
          
          <p class="text-gray-300 font-Inter leading-relaxed text-base sm:text-lg">
            El Club Deportivo Popular (conocido como <strong class="text-white font-semibold">Deportivo La Popular</strong>) es una destacada escuela de fútbol base ubicada en la parroquia Domitila Flores, en San Francisco, estado Zulia. Actualmente es una referencia indiscutible en la formación de talentos del fútbol venezolano.
          </p>

          <div class="space-y-3 pt-2">
            <h3 class="text-lg font-semibold font-Inter text-white border-b border-white/50 pb-1">Hitos y Logros Clave</h3>
            <ul class="space-y-2 text-sm sm:text-base text-gray-400 font-Inter">
              <li class="flex items-start gap-2">
                <span class="text-white mt-1">✓</span>
                <span class="text-white"><strong >Orígenes:</strong> Comenzó con apenas dos categorías bajo la Asociación de Fútbol del Zulia.</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-white mt-1">✓</span>
                <span class="text-white"><strong >Actualidad:</strong> Alberga a más de 200 futbolistas activos, desde las categorías menores (Sub-7 y Sub-8) hasta divisiones superiores.</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-white mt-1">✓</span>
                <span class="text-white"><strong >Torneos:</strong> Compite activamente a nivel local y nacional, destacando en la Liga Nacional y la Liga CONMEBOL Evolución.</span>
              </li>
            </ul>
          </div>
        </div>

        <div class="order-1 md:order-2 group relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl aspect-4/3 bg-slate-800">
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent z-10"></div>
          <img 
           src="../img/img1.jpg" 
            alt="Entrenamiento Deportivo La Popular" 
            class="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      </section>


      <section class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        <div class="group relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl aspect-[4/3] bg-slate-800">
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent z-10"></div>
          <img 
            src="../img/img4.jpg" 
            alt="Talentos del Fútbol Venezolano" 
            class="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        <div class="space-y-6">
          <div class="space-y-2">
            <span class="text-xs font-semibold uppercase tracking-widest text-white font-Inter  bg-gold/30 px-3 py-1 rounded-full">
              Semillero de Cracks
            </span>
            <h2 class="text-3xl font-bold font-Special tracking-wide">
              Talentos Destacados
            </h2>
          </div>

          <p class="text-gray-300 font-Inter leading-relaxed text-base sm:text-lg">
            De sus canteras han surgido múltiples atletas de alto rendimiento que han trascendido con éxito al fútbol profesional venezolano (<strong class="text-white font-semibold">Liga FUTVE</strong>) y a las distintas categorías de las selecciones nacionales.
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 font-Inter">
            <div class="p-3 rounded-xl bg-maroon/40 border border-white/20 flex flex-col justify-center">
              <span class="text-white font-semibold text-base">Caroline León</span>
              <span class="text-xs text-amber-300">Selección Femenina de Venezuela</span>
            </div>
            <div class="p-3 rounded-xl bg-maroon/40 border border-white/20 flex flex-col justify-center">
              <span class="text-white font-semibold text-base">Heiderber Ramírez</span>
              <span class="text-xs text-amber-300">"Coquito" - Club Deportivo Táchira</span>
            </div>
            <div class="p-3 rounded-xl bg-maroon/40 border border-white/20 flex flex-col justify-center">
              <span class="text-white font-semibold text-base">Jhon Mejía</span>
              <span class="text-xs text-amber-300">Cantera Profesional</span>
            </div>
            <div class="p-3 rounded-xl bg-maroon/40 border border-white/20 flex flex-col justify-center">
              <span class="text-white font-semibold text-base">Alfredo Urdaneta</span>
              <span class="text-xs text-amber-300">Cantera Profesional</span>
            </div>
          </div>

          <div class="pt-4">
            <a 
              href="#" 
              class="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 font-Inter text-sm font-medium transition-all duration-300 hover:opacity-95 hover:shadow-[0_0_20px_rgba(219,39,119,0.3)] group"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" class="viewBox-0 0 16 16">
                <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.444-.048-3.298c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.017 1.442h.018c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334"/>
              </svg>
              <span>Deportivo La Popular en Instagram</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-4 h-4 transition-transform group-hover:translate-x-1">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
          </div>
        </div>

      </section>

    </div>
  </main>
  
</template>