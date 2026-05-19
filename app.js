// 1. CLASSE: Estrutura genérica do herói da aventura
class Heroi {
    // Construtor para inicializar as propriedades/variáveis do objeto
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo.toLowerCase(); // Padroniza para evitar erros de digitação
    }

    // 2. MÉTODO/FUNÇÃO: Realiza a ação de ataque baseada no tipo do herói
    atacar() {
        let ataque = "";

        // 3. ESTRUTURA DE DECISÃO: Define o ataque com base no tipo
        switch (this.tipo) {
            case "mago":
                ataque = "usou magia";
                break;
            case "guerreiro":
                ataque = "usou espada";
                break;
            case "monge":
                ataque = "usou artes marciais";
                break;
            case "ninja":
                ataque = "usou shuriken";
                break;
            default:
                ataque = "um ataque desconhecido";
        }

        // 4. SAÍDA: Retorna ou exibe a string exatamente no formato solicitado
        console.log(`o ${this.tipo} atacou usando ${ataque}`);
    }
}

// 5. VARIÁVEIS & ESTRUTURA DE DADOS: Lista (Array) de objetos para o teste
const guildaDeHerois = [
    new Heroi("Gandalf", 2019, "mago"),
    new Heroi("Aragorn", 87, "guerreiro"),
    new Heroi("Lee Sin", 35, "monge"),
    new Heroi("Naruto", 17, "ninja")
];

console.log("--- INÍCIO DA BATALHA ---");

// 6. LAÇO DE REPETIÇÃO: Percorre todos os heróis criados automaticamente
for (let i = 0; i < guildaDeHerois.length; i++) {
    // OPERADOR DE ATRIBUIÇÃO: Captura o herói da iteração atual
    let heroiAtual = guildaDeHerois[i];
    
    // CHAMADA DO MÉTODO: Executa a ação de ataque de cada objeto
    heroiAtual.atacar();
}

console.log("--- FIM DA BATALHA ---");