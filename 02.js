class Produto {
    constructor(id, nome, categoria, preco, estoque, disponivel) {
        this.id = id;
        this.nome = nome;
        this.categoria = categoria;
        this.preco = preco;
        this.estoque = estoque;
        this.disponivel = disponivel;
    }
}

let produto1 = new Produto(1, "Mouse", "Eletrônicos", 50, 10, true);
let produto2 = new Produto(2, "Teclado", "Eletrônicos", 120, 5, false);
let produto3 = new Produto(3, "Monitor", "Eletrônicos", 900, 3, true);
let produto4 = new Produto(4, "Headset", "Eletrônicos", 200, 0, false);

console.log("Produtos disponíveis:");
if (produto1.disponivel) console.log(produto1);
if (produto2.disponivel) console.log(produto2);
if (produto3.disponivel) console.log(produto3);
if (produto4.disponivel) console.log(produto4);
