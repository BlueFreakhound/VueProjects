import '../../styles/componentStyles.css'
//Esta forma de definir componentes es por si nuestro codigo nos queda muy muy grande
//la forma del fichero CounterComponent.vue es para componentes con poco codigo
import { computed, defineComponent, ref } from 'vue';
export default defineComponent({

    //Attributos de componente
    props:{
        value: { type: Number, required: true},
    },


    setup(props){
        const counter = ref(props.value); //counter va a ser el valor que le pasemos por parametro al llamar al componente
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
})
