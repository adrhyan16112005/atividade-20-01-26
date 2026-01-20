class Pedido {
    constructor(numeroPedido, cliente, valorTotal, formaPagamento, status, dataPedido) {
        this.numeroPedido = numeroPedido;
        this.cliente = cliente;
        this.valorTotal = valorTotal;
        this.formaPagamento = formaPagamento;
        this.status = status;
        this.dataPedido = dataPedido;
    }
}

let pedido1 = new Pedido(1, "Ana", 150, "Pix", "concluído", "10/01/2026");
let pedido2 = new Pedido(2, "João", 200, "Cartão", "em andamento", "11/01/2026");
let pedido3 = new Pedido(3, "Maria", 300, "Boleto", "concluído", "12/01/2026");
let pedido4 = new Pedido(4, "Lucas", 100, "Pix", "cancelado", "13/01/2026");


pedido2.status = "concluído";
pedido4.status = "concluído";

console.log("Pedidos concluídos:");
if (pedido1.status === "concluído") console.log(pedido1);
if (pedido2.status === "concluído") console.log(pedido2);
if (pedido3.status === "concluído") console.log(pedido3);
if (pedido4.status === "concluído") console.log(pedido4);
