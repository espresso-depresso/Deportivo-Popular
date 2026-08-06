<script setup lang="ts">
import { ref , onMounted} from 'vue';
import axios from 'axios';

interface Usuario {
    idUser: number;
    nombre: string;
    apellido: string;
    email: string;
    clave: string;
    rol: number;
    telefono: string;
}

const usuarios = ref<Usuario[]>([]);
const nombre=ref('');
const apellido=ref('');
const telefono=ref('');
const email=ref('');
const clave=ref('');

const obtener=async()=>{
    try{
        const res=await axios.get('http://localhost:3000/api/register');
        usuarios.value=res.data;
    } catch (error){
        console.error('error al obtener datos: ',error);
    }

};

const agregar=async()=>{
    if(!nombre.value||!email.value||!clave.value) return;
    try{
        await axios.post('http://localhost:3000/api/register', { 
        nombre: nombre.value,
        apellido: apellido.value,
        email:email.value,
        clave:clave.value,
        telefono:telefono.value
    });
        nombre.value = '';
        apellido.value = '';
        telefono.value = '';
        email.value = '';
        clave.value = '';
        await obtener();
    }catch (error){
        console.error('error al registrar datos: ',error);
    }

};

onMounted(obtener);
</script>

<template>

<div class="">
    <section>
        <div class="text-center">
            <h1 class="font-Special text-white p-4 tracking-wide mt-2 mb-2 text-4xl">Se parte de nuestra cantera</h1>
        </div>
    </section>

    <section class="m-2 p-2">
        <div class="rounded-2xl bg-black/45 border border-white/20 backdrop-blur-sm justify-between lg:col-span-2 grid grid-cols-2 gap-4">
            <div class="h-full rounded-bl-xl rounded-tl-xl overflow-hidden">
                <img src="../../img/img2.jpg" class="rounded-bl-xl h-fit rounded-tl-xl img-fluid h-full w-full object-cover" alt="imagen">
            </div>

            <div class="font-Inter overflow-hidden">
                <div class="text-white justify-content-around p-2">
                    <h1 class="text-Inter fw-bolder pb-2 text-sm">Nombre</h1>
                    <input v-model="nombre" type="text"  placeholder="Nombre" class="w-full text-md bg-white/30 border border-white/20 rounded-md">
                </div>
                
                <div class="text-white justify-content-around p-2">
                    <h1 class="text-Inter fw-bolder pb-2 text-sm">Apellido</h1>
                    <input type="text" v-model="apellido" placeholder="Apellido" class="w-full text-md bg-white/30 border border-white/20 rounded-md">
                </div>

                <div class="text-white justify-content-around p-2">
                    <h1 class="text-Inter fw-bolder pb-2 text-sm">Telefono</h1>
                    <input type="text" v-model="telefono"  placeholder="Telefono" class="w-full text-md bg-white/30 border border-white/20 rounded-md">
                </div>

                <div class="text-white justify-content-around p-2">
                    <h1 class="text-Inter fw-bolder pb-2 text-sm">Email</h1>
                    <input type="email" v-model="email" placeholder="Email" class="w-full text-md bg-white/30 border border-white/20 rounded-md">
                </div>

                <div class="text-white justify-content-around p-2">
                    <h1 class="text-Inter fw-bolder pb-2 text-sm">Contraseña</h1>
                    <input type="password" v-model="clave" placeholder="Contraseña" class="w-full text-md bg-white/30 border border-white/20 rounded-md">
                </div>
                <div class="text-white justify-content-center p-2">
                    <span class="text-white">Ya tienes cuenta? <RouterLink to="/login" class="text-gold hover:underline">Inicia sesión aquí</RouterLink></span>
                </div>
                <div class="justify-content-center p-1">
                    <button
                        @click="agregar"
                        type="button"
                        class=" tracking-wide m-2 p-1 w-lg font-Inter font-bold bg-white border border-white/15 text-maroon backdrop-blur-sm rounded-md hover:bg-maroon hover:text-white transition delay-100 duration-200">
                        Registrarse
                    </button>
                </div>
            </div>
        </div>
    </section>
</div>

</template>