class Filme {
    constructor(titulo, genero, anoLancamento, duracao, classificacao, disponivel) {
        this.titulo = titulo;
        this.genero = genero;
        this.anoLancamento = anoLancamento;
        this.duracao = duracao;
        this.classificacao = classificacao;
        this.disponivel = disponivel;
    }
}

let filme1 = new Filme("Filme A", "Ação", 2018, 120, "14+", true);
let filme2 = new Filme("Filme B", "Drama", 2012, 110, "12+", false);
let filme3 = new Filme("Filme C", "Comédia", 2020, 100, "Livre", true);

console.log("Filmes lançados após 2015:");
if (filme1.anoLancamento > 2015) console.log(filme1);
if (filme2.anoLancamento > 2015) console.log(filme2);
if (filme3.anoLancamento > 2015) console.log(filme3);
