<script setup lang="ts">
import { ref } from 'vue';
import Sidebar from '../../componentes/Sidebar.vue';
import dashboard from '../../views/auth/dashboard.vue';
import { RouterView, useRoute} from 'vue-router';

</script>

<template class="overflow-hidden">
    <Sidebar />
    <RouterView/>
</template>
