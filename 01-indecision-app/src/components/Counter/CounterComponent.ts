import '../../styles/componentStyles.css'
//Esta forma de definir componentes es por si nuestro codigo nos queda muy muy grande
//la forma del fichero CounterComponent.vue es para componentes con poco codigo
import { computed, defineComponent, ref } from 'vue';
import { useCounter } from '@/composables/useCounter';

export default defineComponent({

    //Attributos de componente
    props:{
        value: { type: Number, required: true},
    },


    setup(props){
        const { counter, squareCounter, addOne, lessOne } = useCounter(5);
        return {
            counter,
            squareCounter,
            addOne,
            lessOne,
        }
    }
})
