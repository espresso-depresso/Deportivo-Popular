<script setup lang="ts">
import { ref } from 'vue';
import axios from 'axios';
import Swal from 'sweetalert2';
import { useRouter } from 'vue-router';

const router = useRouter();
const nombre = ref('');
const apellido = ref('');
const telefono = ref('');
const cedula = ref('');
const email = ref('');
const clave = ref('');

const errores = ref({
    nombre: '',
    apellido: '',
    telefono: '',
    cedula: '',
    email: '',
    clave: ''
});

const limpiar= () => {
    errores.value = { nombre: '', apellido: '', telefono: '', cedula: '', email: '', clave: '' };
};

const agregar = async () => {
    limpiar();
    try {
        const payload = {
        nombre: nombre.value,
        apellido: apellido.value,
        telefono: telefono.value,
        cedula: cedula.value,
        email: email.value,
        clave: clave.value
        };

        await axios.post('http://localhost:3000/api/register', payload);

        Swal.fire('¡Éxito!', 'Usuario registrado correctamente', 'success');
        router.push('/login');
    } catch (error:any) {
        if (axios.isAxiosError(error) && error.response?.status === 400){
            const serverErrors = error.response.data.errores;
            for (const key in serverErrors) {
                if (serverErrors[key]) {
                    errores.value[key as keyof typeof errores.value] = serverErrors[key][0];
                }
            }
        }else{
            console.error(error);
        Swal.fire('Error', 'No se pudo registrar el usuario', 'error');
        }
    }
};


</script>

<template>
<div>
    <section>
        <div class="text-center">
            <h1 class="font-Special text-white p-4 tracking-wide mt-2 mb-2 text-4xl">Sé parte de nuestra cantera</h1>
        </div>
    </section>

    <section class="font-Inter m-2 pr-2 pl-2 pb-5">
        <div class="rounded-2xl bg-black/45 border border-white/20 backdrop-blur-sm justify-between lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="h-full rounded-bl-xl rounded-tl-xl overflow-hidden">
                <img src="../../img/img2.jpg" class="rounded-bl-xl h-fit rounded-tl-xl img-fluid h-full w-full object-cover" alt="imagen">
            </div>

            <div class="font-Inter overflow-hidden p-4">
                <div class="text-white p-2">
                    <label class="text-Inter fw-bolder pb-2 text-sm block">Nombre</label>
                    <input v-model="nombre" type="text" placeholder="Nombre" class="w-full p-2 text-md bg-white/30 border border-white/20 rounded-md focus:outline-none">
                    <span v-if="errores.nombre" class="text-red-400 text-xs block mt-1">{{ errores.nombre }}</span>
                </div>
                
                <div class="text-white p-2">
                    <label class="text-Inter fw-bolder pb-2 text-sm block">Apellido</label>
                    <input type="text" v-model="apellido" placeholder="Apellido" class="w-full p-2 text-md bg-white/30 border border-white/20 rounded-md focus:outline-none">
                    <span v-if="errores.apellido" class="text-red-400 text-xs block mt-1">{{ errores.apellido }}</span>
                </div>

                <div class="text-white p-2">
                    <label class="text-Inter fw-bolder pb-2 text-sm block">Teléfono</label>
                    <input type="text" v-model="telefono" placeholder="Teléfono" class="w-full p-2 text-md bg-white/30 border border-white/20 rounded-md focus:outline-none">
                    <span v-if="errores.telefono" class="text-red-400 text-xs block mt-1">{{ errores.telefono }}</span>
                </div>

                <div class="text-white p-2">
                    <label class="text-Inter fw-bolder pb-2 text-sm block">Cédula</label>
                    <input type="text" v-model="cedula" placeholder="Cédula" class="w-full p-2 text-md bg-white/30 border border-white/20 rounded-md focus:outline-none">
                    <span v-if="errores.cedula" class="text-red-400 text-xs block mt-1">{{ errores.cedula }}</span>
                </div>

                <div class="text-white p-2">
                    <label class="text-Inter fw-bolder pb-2 text-sm block">Email</label>
                    <input type="email" v-model="email" placeholder="Email" class="w-full p-2 text-md bg-white/30 border border-white/20 rounded-md focus:outline-none">
                    <span v-if="errores.email" class="text-red-400 text-xs block mt-1">{{ errores.email }}</span>
                </div>

                <div class="text-white p-2">
                    <label class="text-Inter fw-bolder pb-2 text-sm block">Contraseña</label>
                    <input type="password" v-model="clave" placeholder="Contraseña" class="w-full p-2 text-md bg-white/30 border border-white/20 rounded-md focus:outline-none">
                    <span v-if="errores.clave" class="text-red-400 text-xs block mt-1">{{ errores.clave }}</span>
                </div>

                <div class="text-white p-2">
                    <span class="text-white">¿Ya tienes cuenta? 
                        <RouterLink to="/login" class="text-gold hover:underline">Inicia sesión aquí</RouterLink>
                    </span>
                </div>

                <div class="p-2">
                    <button
                        @click="agregar"
                        type="button"
                        class="tracking-wide w-full p-2 font-Inter font-bold bg-white border border-white/15 text-maroon rounded-md hover:bg-maroon hover:text-white transition duration-200">
                        Registrarse
                    </button>
                </div>
            </div>
        </div>
    </section>
</div>
</template>