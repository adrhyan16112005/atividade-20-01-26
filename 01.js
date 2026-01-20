class Aluno {
    constructor(nome, idade, matricula, curso, ativo) {
        this.nome = nome;
        this.idade = idade;
        this.matricula = matricula;
        this.curso = curso;
        this.ativo = ativo;
    }
}

let aluno1 = new Aluno("Ana", 17, "A001", "Informática", true);
let aluno2 = new Aluno("João", 18, "A002", "Informática", true);
let aluno3 = new Aluno("Maria", 16, "A003", "Informática", true);

console.log(aluno1);
console.log(aluno2);
console.log(aluno3);


aluno2.ativo = false;
console.log("Aluno com status alterado:");
console.log(aluno2);
