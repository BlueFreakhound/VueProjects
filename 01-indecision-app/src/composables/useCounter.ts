import { computed, ref } from 'vue';

//pongo toda la logica del counter en el composable para usarla donde quiera
export const useCounter = (paramCounter:number) => {
    const counter = ref(paramCounter); //counter va a ser el valor que le pasemos por parametro al llamar al componente
    const squareCounter = computed(() => counter.value * counter.value);

    //añadir uno a counter
    const addOne = () => {
        counter.value += 1;
    }
    //quitar uno a counter
    const lessOne = () => {
        counter.value -= 1;
    }

    return {
        counter,
        squareCounter,
        addOne,
        lessOne,
    }
}