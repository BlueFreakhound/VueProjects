export interface ChatMensaje{
        id: number,
        mensaje: string,
        tipo: "enviado" | "recibido",
        imagen? : string
}