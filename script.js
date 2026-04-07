   let arsenal = [];
   
   let materiaisBasicos = ["Ferro", "Madeira", "Couro"];
   let materiaisMagicos = ["Pó de Fada", "Cristal de Fogo"];
   let estoqueCompleto = [...materiaisBasicos, ...materiaisMagicos];
   console.log(estoqueCompleto);
   
   // ARROW FUNCTION: Uma função de soma escrita em 1 única linha! 
   const somarDano = (danoBase, buff) => danoBase + buff;
   const somarNome = (nomeBase, nomeNovo) =>  nomeBase + nomeNovo;
   
   let espadaBase = {
    nome:"Espada de Ferro",
    dano: 15,
    durabilidade: 100
   };

   function forjarArma() {
   let tipoEscolhido = document.getElementById('encantamento').value;
   let buffSelecionado = catalogoDeBuffs[tipoEscolhido];
   
   // SPREAD OPERATOR (...): Ele pega os pedaços da espada antiga, 
   // os pedaços do buff mágico, e cria uma arma NOVA sem estragar a original.
   let espadaEvoluida = {
    ...espadaBase,
    ...buffSelecionado,
    nome: somarNome ("Espada ", buffSelecionado.nomeAdicional), // Sobrescreve o nome antigo
    danoTotal: somarDano(espadaBase.dano, buffSelecionado.danoExtra)
   };
   espadaEvoluida.push(arsenal);

   exibirResultado(espadaEvoluida);
}

function exibirResultado(arma) {
    // DESTRUCTURING: Arranca os dados de dentro do objeto e vira variáveis soltas!
    const {nome, danoTotal, elemento, durabilidade} = arma;
    
    let div= document.getElementById('resultado');
    div.innerHTML = `

    <h3>Item: ${nome}</h3>
    <p>Dano Máximo: ${danoTotal}</p>
    <p>Elemento Especial: ${elemento}</p>
    <p>Durabilidade: ${durabilidade}</p>`;
}
 let catalogoDeBuffs = {
    fogo: {elemento:"Fogo", danoExtra: 10, nomeAdicional: "Flamejante"},
    gelo: {elemento: "Gelo", danoExtra: 8, nomeAdicional: "Glacial"},
    raio: {elemento: "Raio", danoExtra: 15, nomeAdicional: "Trovejante"}
 };
