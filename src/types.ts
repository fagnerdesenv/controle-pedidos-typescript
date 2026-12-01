
export type StatusPedido = "pendente" | "pago" | "cancelado";

export interface Pedido {
    id: number;
    cliente: string;
    valor: number;
    status: StatusPedido;
}
