// Selecionando os elementos da página
const botao = document.getElementById('btn-acao');
const resultadoDiv = document.getElementById('resultado');
const textoResultado = document.getElementById('texto-resultado');

// Lista de fatos sustentáveis para exibir aleatoriamente
const fatosSustentaveis = [
    "A agricultura de precisão pode reduzir o uso de defensivos químicos em até 30%!",
    "Plantar árvores ao redor da lavoura protege o solo contra a erosão e atrai polinizadores.",
    "A irrigação gota a gota economiza mais de 50% de água em comparação com métodos tradicionais.",
    "A rotação de culturas mantém o solo fértil sem a necessidade excessiva de fertilizantes artificiais."
];

// Função que roda ao clicar no botão
botao.addEventListener('click', () => {
    // Escolhe um fato aleatório da lista
    const indiceAleatorio = Math.floor(Math.random() * fatosSustentaveis.length);
    const fatoEscolhido = fatosSustentaveis[indiceAleatorio];
    
    // Atualiza o texto e mostra o bloco de resultado
    textoResultado.textContent = fatoEscolhido;
    resultadoDiv.style.display = 'block'; 
    
    // Pequeno efeito de animação no botão
    botao.style.transform = 'scale(0.95)';
    setTimeout(() => botao.style.transform = 'scale(1)', 100);
});