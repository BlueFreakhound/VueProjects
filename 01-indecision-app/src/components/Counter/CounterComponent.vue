<template>
    <section>
        <h3> Counter: {{ counter }}</h3>
        <h3> square: {{ squareCounter }}</h3>
        <div>
            <button v-on:click="addOne">+1</button>
            <button v-on:click="lessOne">-1</button>
        </div>
    </section>
</template>
    

<script lang="ts" src="./CounterComponent">
</script>