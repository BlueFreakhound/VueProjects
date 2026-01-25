<script setup lang="ts">
import type { ChatMensaje } from '@/interfaces/chatMessaje.interfaces';
import ChatBubble from '../ChatBubble/ChatBubble.vue';
import { ref, watch } from 'vue';

//Me defino lo que nos va a llegar por atributos desde otro componente
interface Atributos{
  mensajes: ChatMensaje[],
}

//aqui digo que nuestro componente va a tener de atributos la clase que hemos definido
const { mensajes } = defineProps<Atributos>();

const chatRef = ref<HTMLDivElement | null>(null);

watch(() => mensajes, () => {
  setTimeout(() => {
    chatRef.value?.scrollTo({
      top: chatRef.value.scrollHeight,
      behavior: 'smooth',
    });
  }, 100);
});

</script>

<template>
  <div ref="chatRef" class="flex-1 overflow-y-auto p-4">
    <div class="flex flex-col space-y-2">
      <!-- Recorremos el array que nos venga de mensajes para mostrarlo, ademas le pasamos los atributos necesarios para mostrar en el chat bubble-->
      <ChatBubble v-for="mensaje in mensajes" :key="mensaje.id" v-bind="mensaje"/>
      <!--OJO, PODEMOS PASAR LOS ATRIBUTOS ASI, PERO QUE EL V-BIND TAMBIEN VA :tipo="mensaje.tipo" :mensaje="mensaje.mensaje" :imagen="mensaje.imagen"-->
    </div>
  </div>
</template>