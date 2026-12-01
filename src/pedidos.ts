
import type { Pedido } from "./types.js";

export const pedidos: Pedido[] = [
    {
        id: 1,
        cliente: "Ana Souza",
        valor: 150.90,
        status: "pendente"
    },
    {
        id: 2,
        cliente: "Mariana Costa",
        valor: 320.00,
        status: "pago"
    },
    {
        id: 3,
        cliente: "João Oliveira",
        valor: 89.90,
        status: "cancelado"
    },
    {
        id: 4,
        cliente: "Camila Santos",
        valor: 210.50,
        status: "pago"
    },
    {
        id: 5,
        cliente: "Rafael Lima",
        valor: 75.00,
        status: "pendente"
    }
];
