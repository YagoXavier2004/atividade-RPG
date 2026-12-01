/* ================================================================================
SENAI MINAS GERAIS • CURSO TÉCNICO EM PROGRAMAÇÃO PARA INTERNET
UNIDADE CURRICULAR: DESENVOLVIMENTO FRONT-END
ATIVIDADE PRÁTICA: MOTOR DE COMBATE • PIXELHERO RPG
================================================================================

CONTEXTO DO DESAFIO:
Você faz parte do time de desenvolvimento de um jogo RPG para navegador. 
Sua tarefa é criar o script de combate (combate.js) responsável por calcular 
o dano de um ataque, atualizar a vida do herói, classificar seu estado de saúde 
e validar se ele tem os pré-requisitos para entrar na masmorra final.

--------------------------------------------------------------------------------
PARTE 1: DADOS DO HERÓI E DA BATALHA
--------------------------------------------------------------------------------
Declare as seguintes variáveis com os atributos do herói:
• Nome do herói: "Anya Lâmina da Noite"
• Classe: "LADINO"
• Nível atual: 14
• Vida máxima (HP Máximo): 120
• Vida atual (HP Atual): 85
• Possui amuleto mágico de proteção: true (booleano)
• Chave da masmorra encontrada: true (booleano)

--------------------------------------------------------------------------------
PARTE 2: CÁLCULO DE DANO COM PARÂMETRO PADRÃO
--------------------------------------------------------------------------------
O herói sofreu um golpe de um chefe monstro. Crie a função:
calcularDanoRecebido(poderAtaqueMonstro, defesaHeroi)

Regras de negócio:
1. Se a defesa do herói não for informada na chamada, assuma o valor padrão de 10.
2. O dano efetivo é o poder de ataque do monstro menos a defesa do herói.
3. Se a defesa for maior que o ataque do monstro (resultado negativo ou zero), 
   o golpe é totalmente bloqueado (o dano retornado deve ser zero).
4. A função DEVE retornar o dano efetivo calculado.

Teste da função:
Simule um monstro com ataque 45 contra a defesa padrão do herói (sem passar o segundo argumento). 
Guarde o resultado em uma constante danoSofredo.

--------------------------------------------------------------------------------
PARTE 3: CLASSIFICAÇÃO DO ESTADO VITAL (CONDICIONAIS)
--------------------------------------------------------------------------------
Após sofrer o dano, subtraia o danoSofredo da vida atual do herói (atualize a variável).
Crie a função:
classificarEstadoVital(hpRestante, hpMaximo)

Regras de negócio:
Calcule a porcentagem de vida restante: (hpRestante / hpMaximo)
• Se o HP for menor ou igual a 0: retorna "DERROTADO 💀".
• Se a vida restante for menor que 25% (0.25): retorna "ESTADO CRÍTICO ⚠️".
• Se a vida restante for de 25% a 70%: retorna "FERIDO 🩸".
• Se for superior a 70%: retorna "EM FORMA TOTAL 🛡️".

Teste da função:
Guarde a situação retornada em uma constante chamada statusHeroi.

--------------------------------------------------------------------------------
PARTE 4: VALIDAÇÃO DE ENTRADA NA MASMORRA (OPERADORES LÓGICOS)
--------------------------------------------------------------------------------
Crie uma função:
podeEntrarNaMasmorra(nivel, temChave, temAmuleto, estaVivo)

Regras de negócio:
Para ter o acesso liberado à masmorra, o herói precisa obrigatoriamente:
• Estar vivo (hpRestante > 0)
• E ter a chave da masmorra
• E atingir PELO MENOS UM destes dois requisitos: ter nível igual ou superior a 15 OU possuir o amuleto de proteção.

A função deve retornar true (Acesso Autorizado) ou false (Acesso Negado).

--------------------------------------------------------------------------------
PARTE 5: FICHA DE BATALHA NO CONSOLE (FUNCTION EXPRESSION)
--------------------------------------------------------------------------------
Armazene em uma constante chamada exibirStatusBatalha uma FUNÇÃO ANÔNIMA que receba:
(heroi, classe, nivel, dano, hpAtual, hpMax, status, acessoMasmorra)

A função deve imprimir no console o resumo do combate utilizando Template Literals:

==================================================
           PIXELHERO RPG • STATUS DE COMBATE
==================================================
Herói: Anya Lâmina da Noite | Classe: LADINO (Nv 14)
--------------------------------------------------
Dano Sofrido no Turno:  35 pontos
Vida Restante:          50 / 120 HP
Condição do Herói:      FERIDO 🩸
--------------------------------------------------
Acesso à Masmorra Proibida: LIBERADO ✅
==================================================
*/

const nome = "Anya Lâmina da Noite";
let nivelAtual = 14;
const vidaMaxima = 120;
let vidaAtual = 85;
const possuiAmuleto = true;
const chaveEncontrada = true;


function calcularDanoRecebido(poderAtaqueMonstro, defesaHeroi = 10) {
  const danoEfetivo = poderAtaqueMonstro - defesaHeroi;
  return danoEfetivo <= 0 ? 0 : danoEfetivo;
}

const danoSofrido = calcularDanoRecebido(45);
console.log(`Dano sofrido: ${danoSofrido}`);


function classificarEstadoVital(hpRestante, hpMaximo) {
  if (hpRestante <= 0) {
    return "DERROTADO 💀";
  }

  const porcentagem = hpRestante / hpMaximo;

  if (porcentagem < 0.25) {
    return "ESTADO CRÍTICO ⚠️";
  } else if (porcentagem <= 0.70) {
    return "FERIDO 🩸";
  } else {
    return "EM FORMA TOTAL 🛡️";
  }
}

const statusHeroi = classificarEstadoVital(vidaAtual, vidaMaxima);
console.log(`HP Atual: ${vidaAtual}/${vidaMaxima}`);
console.log(`Status: ${statusHeroi}`); // Saída: FERIDO 🩸


function podeEntrarNaMasmorra(vidaAtual, temChave, nivel, temAmuleto) {
  if (vidaAtual > 0 && temChave && (nivel >= 15 || temAmuleto)) {
    return "Acesso autorizado";
  } else {
    return "Acesso negado";
  }
}

console.log(podeEntrarNaMasmorra(vidaAtual, true, 10, true));

const exibirStatusBatalha = function(heroi, classe, nivel, dano, hpAtual, hpMax, status, acessoMasmorra) {
  console.log(`==================================================
         PIXELHERO RPG • STATUS DE COMBATE
==================================================
heroi: ${nome}       | Classe:LADINO (NV ${nivelAtual})
--------------------------------------------------
Dano sofrido no turno: ${danoSofrido}
Vida restante : ${vidaAtual} / HP ${vidaMaxima}
Condição do heroi ${statusHeroi}
--------------------------------------------------
Acesso a masmorra: ${podeEntrarNaMasmorra(vidaAtual, true, 10, true)}
==================================================`);
}

exibirStatusBatalha();