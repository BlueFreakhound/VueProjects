<script setup lang="ts">
import MessagesComponent from '@/components/Chat/Mensajes/messagesComponent.vue';
import ChatBoxComponent from '@/components/Chat/ChatBox/chatBoxComponent.vue';
import HeaderChatComponent from '@/components/Chat/Header/headerChatComponent.vue';
import { useChat } from '@/composables/useChat';
const { mensajes, onMensajeEnviado } = useChat();
</script>


<template>
  <div class="bg-gray-100 h-screen flex flex-col max-w-lg mx-auto">
    <!-- START : HEADER CHAT COMPONENT -->
    <HeaderChatComponent/>
    <!-- END : HEADER CHAT COMPONENT -->

    <!-- START : CHAT COMPONENT -->
    <MessagesComponent :mensajes="mensajes"/>
    <!-- END : CHAT COMPONENT -->

    <!-- START : CHAT BOX COMPONENT-->
    <ChatBoxComponent @sendMensaje="onMensajeEnviado"/>
    <!-- END : CHAT BOX COMPONENT-->
  </div>
</template>