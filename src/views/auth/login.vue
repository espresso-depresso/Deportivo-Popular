<script setup lang="ts">
import { ref } from 'vue';
import axios from 'axios';
import Swal from 'sweetalert2';
import { useRouter } from 'vue-router';

const email=ref('');
const clave=ref('');


const router = useRouter();
const buscar=async()=>{
    if(!email.value||!clave.value)return;
    try{
        await axios.post('http://localhost:3000/api/login', {
        email:email.value,
        clave:clave.value});
        email.value = '';
        clave.value = '';  
        await Swal.fire({
            icon: 'success',
            title: 'Inicio exitoso',
            text: 'Se ha Iniciado correctamente',
            confirmButtonText: 'Aceptar'
        });
        router.push('/dashboard')
    }catch (error){
        Swal.fire({
            icon: 'error',
            title: 'Error en el inicio de sesión',
            text: 'Usuario o contraseña incorrectos',
            confirmButtonText: 'Aceptar'
        });
    }

};



</script>

<template>

<div class="">
    <section>
        <div class="text-center">
            <h1 class="font-Special text-white p-4 tracking-wide mt-2 mb-2 text-4xl">Se parte de nuestra cantera</h1>
        </div>
    </section>

    <section class="font-Inter m-2 pr-2 pl-2 pb-5">
        <div class="rounded-2xl bg-black/45 border border-white/20 backdrop-blur-sm justify-between lg:col-span-2 grid grid-cols-2 gap-4">
            <div class="rounded-bl-xl rounded-tl-xl overflow-hidden">
                <img src="../../img/img2.jpg" class="rounded-bl-xl rounded-tl-xl img-fluid h-full w-full object-cover" alt="imagen">
            </div>
            <div class="overflow-hidden">
                <div class="text-white justify-content-around p-2">
                    <h1 class="text-Inter fw-bolder pb-2 text-sm">Email</h1>
                    <input type="email" v-model="email" placeholder="Email" class="w-full text-md bg-white/30 border border-white/20 rounded-md">
                </div>

                <div class="text-white justify-content-around p-2">
                    <h1 class="text-Inter fw-bolder pb-2 text-sm">Contraseña</h1>
                    <input type="password" v-model="clave" placeholder="Contraseña" class="w-full text-md bg-white/30 border border-white/20 rounded-md">
                </div>

                <div class="text-white justify-content-center p-2">
                    <span class="text-white">Aun no tienes cuenta? <RouterLink to="/register" class="text-gold hover:underline">Registrate aquí</RouterLink></span>
                </div>
                
                <div class="justify-content-center p-1">
                    <button
                    @click="buscar"
                        type="button"
                        class="tracking-wide m-2 p-1 w-lg font-Inter font-bold bg-white border border-white/15 text-maroon backdrop-blur-sm rounded-md hover:bg-maroon hover:text-white transition delay-100 duration-200">
                        Iniciar sesión
                    </button>
                </div>
            </div>
            </div>
    </section>
</div>

</template>