import { ref } from 'vue';
import type { ChatMensaje } from '@/interfaces/chatMessaje.interfaces';
import type { ImageResponse } from '@/interfaces/ImageResponse.interfaces';
import Axios from 'axios';


//Defino la URL de la peticion a la API
const ApiURL = "https://yes-no-wtf.vercel.app/api";

export const IndecisionAPI = Axios.create({
    baseURL: ApiURL
})

export const useChat = () => {
    //definimos un array reactivo de ChatMensaje's para imprimir luego los mensajes desde otro componente
    const mensajes = ref<ChatMensaje[]>([
    // {
    //     id: new Date().getTime(),
    //     mensaje: "hola",
    //     tipo: "enviado",
    // },
    // {
    //     id: new Date().getTime()-1,
    //     mensaje: "hola",
    //     tipo: "recibido",
    //     imagen: "https://yesno.wtf/assets/no/31-cc391a4c0332a4ce5b4d4666f64a7b4a.gif",
    // }
    ]);

    //esto es un evento que se le va a pasar un atributo por la funcion y lo usara de texto para mensaje
    const onMensajeEnviado = (textoMensaje : string) => {
        //Compruebo si nos viene un texto vacio
        if (textoMensaje.length === 0) return;

        AddMenesaje(new Date().getTime(), textoMensaje, "enviado");

        //PETICION EN AXIOS PARA OBTENER UN MENSAJE RECIBIDO EN EL CASO DE QUE NOS ENVIEN UN ?
        if (!textoMensaje.includes('?')) return;


        setTimeout( async() => {
            try {
                const { data } = await getApi();
                AddMenesaje(
                    new Date().getTime(), 
                    formatearTextoRespuesta(data.answer), 
                    "recibido", 
                    data.image
                )
            } catch (error){
                alert(error)
            }
        }, 1000)

    }

    function AddMenesaje(id : number, mensaje : string , tipo : "enviado" | "recibido", imagen : string = ""){
        //me creo un objeto de tipo chatMensaje para pasarselo al array de mensajes
        const newMensaje: ChatMensaje = {
            id: id,
            mensaje: mensaje,
            tipo: tipo,
            imagen: imagen,
        };

        //añado el nuevo mensaje al array reactivo para que se muestra en pantalla
        mensajes.value.push(newMensaje);
    }

    const formatearTextoRespuesta = (mensaje : string) =>{
        switch(mensaje){
            case "yes":
                return "Si.";
            case "no":
                return "No."
            default:
                return "PUEDE?¿?¿?¿"

        }
    }

    const getApi = async() => {
        try {
            return await IndecisionAPI.get<ImageResponse>("");
        } catch (error) {
            throw error;
        }
    }

    return {
        //variables
        mensajes,
        
        //funciones
        onMensajeEnviado,
    }
}