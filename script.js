// Quando o documento terminar de carregar, executa tudo dentro deste bloco
document.addEventListener("DOMContentLoaded", () => {
    
    // Seleciona o container onde os cards serão exibidos
    let cardContainer = document.querySelector(".card-container");

    // Campo onde o usuário digita para buscar algo
    let campoBusca = document.querySelector("#campo-busca");

    // Variável que irá guardar os dados carregados do JSON
    let dados = [];

    // Mapeamento para corrigir nomes de tecnologias que não batem com os nomes dos ícones
    const iconNameMap = {
        "c#": "csharp",
        "node.js": "nodejs",
        "vue.js": "vuejs",
        "next.js": "nextjs",
        "spring boot": "spring",
        "aws lambda": "aws",
        "apache kafka": "kafka",
        "tailwind css": "tailwindcss",
        "vue.js": "vuejs"
    };

    // Função que recebe o nome da tecnologia e retorna o nome correto do ícone
    function getIconName(techName) {
        const lowerTechName = techName.toLowerCase();      // transforma em minúsculas
        return iconNameMap[lowerTechName] || lowerTechName.split(' ')[0];
        // Se existir no mapa, usa o nome mapeado
        // Senão, usa a primeira palavra do nome como ícone
    }

    // Função que carrega os dados do arquivo data.json (só carrega uma vez)
    async function carregarDados() {
        if (dados.length === 0) {                          // evita carregamento repetido
            try {
                let resposta = await fetch("data.json");   // busca o arquivo JSON
                if (!resposta.ok) throw new Error(`HTTP error! status: ${resposta.status}`);
                dados = await resposta.json();             // converte para objeto JavaScript
            } catch (error) {
                console.error("Não foi possível carregar os dados:", error);
            }
        }
    }

    // Função que realiza a busca baseada no texto digitado
    async function iniciarBusca() {
        await carregarDados();                             // garante que os dados foram carregados
        
        const termoBusca = campoBusca.value.toLowerCase(); // texto digitado pelo usuário
        
        if (termoBusca === "") {                           // se o campo estiver vazio
            renderizarCards(dados);                        // mostra tudo
            return;
        }

        // Filtra por nome ou por descrição
        const dadosFiltrados = dados.filter(dado =>
            dado.nome.toLowerCase().includes(termoBusca) ||
            (dado.descricao && dado.descricao.toLowerCase().includes(termoBusca))
        );

        renderizarCards(dadosFiltrados);                   // renderiza os resultados filtrados
    }

    // Função para mostrar todos os dados sem filtro
    async function mostrarTodos() {
        await carregarDados();
        renderizarCards(dados);
    }

    // Função que cria os cards na tela
    function renderizarCards(dadosParaRenderizar) {

        cardContainer.innerHTML = "";                       // limpa o conteúdo atual

        // Caso o usuário buscou algo e não encontrou nada
        if (dadosParaRenderizar.length === 0 && campoBusca.value !== "") {
            cardContainer.innerHTML = "<p>Nenhum resultado encontrado.</p>";
            return;
        }

        // Cria um card para cada item do JSON
        for (let dado of dadosParaRenderizar) {

            let article = document.createElement("article");
            article.classList.add("card");                  // adiciona a classe .card

            const iconName = getIconName(dado.nome);        // obtém o nome correto do ícone
            const iconUrl = `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${iconName}/${iconName}-original.svg`;

            // Conteúdo HTML interno do card
            article.innerHTML = `
                <img src="${iconUrl}" alt="Ícone de ${dado.nome}" class="card-icon" onerror="this.style.display='none'">
                <h2>${dado.nome}</h2>
                <p>${dado.data_criacao}</p>
                <p>${dado.descricao || ''}</p>
                <a href="${dado.link || dado.link_oficial || '#'}" target="_blank">Saiba mais</a>
            `;

            cardContainer.appendChild(article);             // adiciona o card na tela
        }
    }

    // Ao clicar no campo de busca, mostra todos os cards
    campoBusca.addEventListener("click", mostrarTodos);
    
    // Quando o formulário for enviado, inicia a busca
    const form = document.querySelector('.search-container');
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();                            // evita recarregar a página
            iniciarBusca();                                // executa a busca
        });
    }

    // Carrega os dados assim que a página abre
    carregarDados();
});
