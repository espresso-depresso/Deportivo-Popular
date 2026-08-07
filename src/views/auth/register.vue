<script setup lang="ts">
import { ref , onMounted} from 'vue';
import axios from 'axios';
import {z} from 'zod';

interface Usuario {
    idUser: number;
    nombre: string;
    apellido: string;
    email: string;
    clave: string;
    rol: number;
    telefono: string;
}
const schema = z.object({
    nombre: z.string().min(3, { message: "El nombre es requerido" }),
    apellido: z.string().min(3, { message: "El apellido es requerido" }),
    email: z.string().email({ message: "El correo electrónico no es válido" }),
    clave: z.string().min(6, { message: "La contraseña debe tener al menos 6 caracteres" }),
    telefono: z.string().min(10, { message: "El teléfono debe tener al menos 10 dígitos" })
});

const usuarios = ref<Usuario[]>([]);
const nombre=ref('');
const apellido=ref('');
const telefono=ref('');
const email=ref('');
const clave=ref('');

const errores = ref<Record<string, string>>({});
const obtener=async()=>{
    try{
        const res=await axios.get('http://localhost:3000/api/register');
        usuarios.value=res.data;
    } catch (error){
        console.error('error al obtener datos: ',error);
    }

};

const agregar=async()=>{
        errores.value = {};

    const resultado=schema.safeParse({
        nombre: nombre.value,
        apellido: apellido.value,
        email:email.value,
        clave:clave.value,
        telefono:telefono.value
    });
    if(!resultado.success){
        resultado.error.issues.forEach((issue)=>{
            const campo= issue.path[0] as string;
            errores.value[campo]=issue.message;
        }); return;
    }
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

    <section class=" font-Inter m-2 pr-2 pl-2 pb-5">
        <div class="rounded-2xl bg-black/45 border border-white/20 backdrop-blur-sm justify-between lg:col-span-2 grid grid-cols-2 gap-4">
            <div class="h-full rounded-bl-xl rounded-tl-xl overflow-hidden">
                <img src="../../img/img2.jpg" class="rounded-bl-xl h-fit rounded-tl-xl img-fluid h-full w-full object-cover" alt="imagen">
            </div>

            <div class="font-Inter overflow-hidden">
                <div class="text-white justify-content-around p-2">
                    <h1 class="text-Inter fw-bolder pb-2 text-sm">Nombre</h1>
                    <input v-model="nombre" type="text"  placeholder="Nombre" class="w-full text-md bg-white/30 border border-white/20 rounded-md">
                    <span v-if="errores.nombre" class="text-red-500 text-xs block mt-1">{{ errores.nombre }}</span>
                </div>
                
                <div class="text-white justify-content-around p-2">
                    <h1 class="text-Inter fw-bolder pb-2 text-sm">Apellido</h1>
                    <input type="text" v-model="apellido" placeholder="Apellido" class="w-full text-md bg-white/30 border border-white/20 rounded-md">
                    <span v-if="errores.apellido" class="text-red-500 text-xs block mt-1">{{ errores.apellido }}</span>
                </div>

                <div class="text-white justify-content-around p-2">
                    <h1 class="text-Inter fw-bolder pb-2 text-sm">Telefono</h1>
                    <input type="text" v-model="telefono"  placeholder="Telefono" class="w-full text-md bg-white/30 border border-white/20 rounded-md">
                    <span v-if="errores.telefono" class="text-red-500 text-xs block mt-1">{{ errores.telefono }}</span>
                </div>

                <div class="text-white justify-content-around p-2">
                    <h1 class="text-Inter fw-bolder pb-2 text-sm">Email</h1>
                    <input type="email" v-model="email" placeholder="Email" class="w-full text-md bg-white/30 border border-white/20 rounded-md">
                    <span v-if="errores.email" class="text-red-500 text-xs block mt-1">{{ errores.email }}</span>
                </div>

                <div class="text-white justify-content-around p-2">
                    <h1 class="text-Inter fw-bolder pb-2 text-sm">Contraseña</h1>
                    <input type="password" v-model="clave" placeholder="Contraseña" class="w-full text-md bg-white/30 border border-white/20 rounded-md">
                    <span v-if="errores.clave" class="text-red-500 text-xs block mt-1">{{ errores.clave }}</span>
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