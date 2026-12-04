// 1.dados das matérias (os 3 cards do projeto)
const materias = [
  {
    id: 1,
    titulo: "O que fazer em Ouro Preto em 1 dia?",
    categoria: "Cidades Históricas",
    imagem: "  ",
    resumo: "Uma introdução sobre a cidade e sugestões de pontos turísticos para um roteiro de um dia.",
    texto: "Patrimônio Cultural da Humanidade, Ouro Preto encanta por suas ladeiras de pedra, casarões coloniais e igrejas barrocas.",
    dicas: [
      "Visite a Praça Tiradentes e o Museu da Inconfidência.",
      "Conheça a Igreja de São Francisco de Assis e a Feirinha de Pedra-Sabão.",
      "Use calçados confortáveis para caminhar pelas ladeiras."
    ]
  },
  {
    id: 2,
    titulo: "Quais os melhores restaurantes em Tiradentes?",
    categoria: "Gastronomia",
    imagem: " ",
    resumo: "Sugestões de restaurantes para pessoas que desejam conhecer a culinária local.",
    texto: "Tiradentes é um dos maiores polos gastronômicos de Minas Gerais, unindo fogão a lenha e ingredientes regionais.",
    dicas: [
      "Experimente frango com quiabo e tutu à mineira no Largo das Forras.",
      "Conheça os bistrôs próximos à Rua Direita.",
      "Prove o pão de queijo recheado e os doces caseiros."
    ]
  },
  {
    id: 3,
    titulo: "5 cachoeiras para conhecer em Minas Gerais",
    categoria: "Natureza e Aventura",
    imagem: "     ",
    resumo: "Sugestões de cachoeiras, informações sobre as experiências e orientações para visitação.",
    texto: "De Capitólio à Serra do Cipó, Minas Gerais possui quedas d'água para trilhas leves em família ou aventuras.",
    dicas: [
      "Cachoeira do Tabuleiro (Conceição do Mato Dentro).",
      "Cachoeira Véu da Noiva e Cachoeira Grande (Serra do Cipó).",
      "Lagoa Azul (Capitólio) e Casca D'Anta (Serra da Canastra)."
    ]
  }
];

// 2. para guardar o filtro atual
let categoriaSelecionada = "Todas";
let textoPesquisado = "";

// 3. cards dentro da tag <main id="cards">
function mostrarCards() {
  cards.innerHTML = "";

  for (const materia of materias) {
    //  se o card combina com a categoria clicada
    const mesmaCategoria = 
      categoriaSelecionada === "Todas" || 
      materia.categoria === categoriaSelecionada || 
      (categoriaSelecionada === "Roteiros" && materia.id === 1);

    // se o card combina com o texto digitado na busca
    const mesmoTexto = (materia.titulo + materia.resumo)
      .toLowerCase()
      .includes(textoPesquisado.toLowerCase());

    // se passar nos dois filtros
    if (mesmaCategoria && mesmoTexto) {
      cards.innerHTML += `
        <article class="card">
          <img src="${materia.imagem}" alt="${materia.titulo}">
          <div class="card-info">
            <span class="tag">${materia.categoria}</span>
            <h2>${materia.titulo}</h2>
            <p>${materia.resumo}</p>
            <button onclick="abrirModal(${materia.id})">Ler matéria completa</button>
          </div>
        </article>
      `;
    }
  }

  // caso nenhum card seja encontrado
  if (cards.innerHTML === "") {
    cards.innerHTML = "<p>Nenhuma matéria encontrada.</p>";
  }
}

// 4. funcao que abre a janela <dialog id="modal"> com a matéria completa
function abrirModal(id) {
  const materia = materias.find(item => item.id === id);

  modalImg.src = materia.imagem;
  modalCat.textContent = materia.categoria;
  modalTitulo.textContent = materia.titulo;
  modalTexto.textContent = materia.texto;
  modalDicas.innerHTML = materia.dicas.map(dica => `<li>${dica}</li>`).join("");

  modal.showModal();
}

// 5.  para fechar o modal
fecharModal.onclick = () => {
  modal.close();
};

// 6. pesquisa ao digitar no <input id="busca">
busca.oninput = () => {
  textoPesquisado = busca.value;
  mostrarCards();
};

// 7. clique nos botoes de categoria dentro do <nav>
for (const botao of document.querySelectorAll("nav button")) {
  botao.onclick = () => {
    document.querySelector("nav button.active").classList.remove("active");
    botao.classList.add("active");
    categoriaSelecionada = botao.textContent;
    mostrarCards();
  };
}

// 8. visualizar todos os cards
mostrarCards();