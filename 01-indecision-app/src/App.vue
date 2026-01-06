<template>
    <hr>
    <!-- se puede poner cuantas veces como quieras y mantiene su estado-->
    <CounterComponent :value="7"/>
</template>
    

<script lang="ts" setup>
    //Importo el componente y se puede utilizar como etiqueta HTML
    import CounterComponent from './components/Counter/CounterComponent.vue';
</script>