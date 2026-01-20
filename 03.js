class Funcionario {
    constructor(id, nome, cargo, salario, departamento, ativo) {
        this.id = id;
        this.nome = nome;
        this.cargo = cargo;
        this.salario = salario;
        this.departamento = departamento;
        this.ativo = ativo;
    }
}

let f1 = new Funcionario(1, "adrhyan", "Auxiliar", 1800, "TI", true);
let f2 = new Funcionario(2, "Fernanda", "Analista", 3000, "TI", true);
let f3 = new Funcionario(3, "Pedro", "Gerente", 5000, "RH", false);
let f4 = new Funcionario(4, "Julia", "Assistente", 2000, "RH", true);
let f5 = new Funcionario(5, "Lucas", "Estagiário", 1200, "TI", true);

f1.salario = 2000;
f5.salario = 1500;

console.log("Funcionários ativos:");
if (f1.ativo) console.log(f1);
if (f2.ativo) console.log(f2);
if (f3.ativo) console.log(f3);
if (f4.ativo) console.log(f4);
if (f5.ativo) console.log(f5);
