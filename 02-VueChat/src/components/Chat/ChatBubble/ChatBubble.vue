<template>
    <!-- START: EJEMPLO MENSAJE ENVIADO -->

    <div v-if="tipo === 'enviado'" class="flex justify-end">
        <div class="bg-blue-200 text-black p-2 rounded-lg max-w-xs">
            {{ mensaje }}
        </div>
    </div>
    <!-- END: EJEMPLO MENSAJE ENVIADO -->

    <!-- START: EJEMPLO MENSAJE RECIBIDO -->
    <div v-else class="flex">
        <div class="bg-gray-300 text-black p-2 rounded-lg max-w-xs">
            <span class="capitalize">{{ mensaje }}</span>
            <img v-if="imagen" :src="imagen" alt="YesNoImagen" class="w-52 h-52 object-cover rounded-md">
        </div>
    </div>
    <!-- END: EJEMPLO MENSAJE RECIBIDO -->
</template>

<script setup lang="ts">
    //Me defino lo que nos va a llegar por atributos desde otro componente
    interface Mensaje{
        mensaje: string,
        tipo: "enviado" | "recibido",
        imagen? : string
    }

    //aqui digo que nuestro componente va a tener de atributos la clase que hemos definido
    defineProps<Mensaje>();
</script>