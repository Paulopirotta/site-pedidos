const produtos = [
  {
    id: 1,
    nome: "Baguette",
    valor: 13,
    imagem: "images/baguette.jpg"
  },
  {
    id: 2,
    nome: "Cuca Alemã de Goiabada",
    valor: 35,
    imagem: "images/cuca-goiabada.jpg"
  },
  {
    id: 3,
    nome: "Cuca Alemã de Uva",
    valor: 35,
    imagem: "images/cuca-uva.jpg"
  },
  {
    id: 4,
    nome: "Cuca Alemã de Doce de Leite",
    valor: 35,
    imagem: "images/cuca-doce-de-leite.jpg"
  },
  {
    id: 5,
    nome: "Pão Rústico",
    valor: 35,
    imagem: "images/pao-rustico.jpg"
  },
  {
    id: 6,
    nome: "Cinnamon Rolls (6 unidades)",
    valor: 35,
    imagem: "images/cinnamon-rolls.jpg"
  }
];

const carrinho = [];

const containerProdutos = document.getElementById("produtos");
const containerSacola = document.getElementById("itens-sacola");
const totalElemento = document.getElementById("total");
const sacolaVazia = document.getElementById("sacola-vazia");
const botaoFinalizar = document.getElementById("finalizarPedido");

function formatarPreco(valor) {
  return valor.toFixed(2).replace(".", ",");
}

function renderProdutos() {
  containerProdutos.textContent = "";

  produtos.forEach(function(produto) {
    const card = document.createElement("div");
    card.classList.add("card-produto");

    const imagem = document.createElement("img");
    imagem.src = produto.imagem;
    imagem.alt = produto.nome;

    const info = document.createElement("div");
    info.classList.add("info-produto");

    const nome = document.createElement("h3");
    nome.textContent = produto.nome;

    const preco = document.createElement("p");
    preco.textContent = "R$ " + formatarPreco(produto.valor);

    const botao = document.createElement("button");
    botao.textContent = "Adicionar";
    botao.classList.add("btn-adicionar");

    botao.addEventListener("click", function() {
      adicionarNaSacola(produto.id);
    });

    info.appendChild(nome);
    info.appendChild(preco);
    info.appendChild(botao);

    card.appendChild(imagem);
    card.appendChild(info);

    containerProdutos.appendChild(card);
  });
}

function adicionarNaSacola(idProduto) {
  const itemEncontrado = carrinho.find(function(item) {
    return item.id === idProduto;
  });

  if (itemEncontrado) {
    itemEncontrado.quantidade += 1;
  } else {
    const produto = produtos.find(function(produto) {
      return produto.id === idProduto;
    });

    carrinho.push({
      id: produto.id,
      nome: produto.nome,
      valor: produto.valor,
      quantidade: 1
    });
  }

  renderSacola();
}

function aumentarQuantidade(idProduto) {
  const item = carrinho.find(function(item) {
    return item.id === idProduto;
  });

  if (item) {
    item.quantidade += 1;
    renderSacola();
  }
}

function diminuirQuantidade(idProduto) {
  const item = carrinho.find(function(item) {
    return item.id === idProduto;
  });

  if (item) {
    item.quantidade -= 1;

    if (item.quantidade <= 0) {
      removerItem(idProduto);
    } else {
      renderSacola();
    }
  }
}

function removerItem(idProduto) {
  const indice = carrinho.findIndex(function(item) {
    return item.id === idProduto;
  });

  if (indice !== -1) {
    carrinho.splice(indice, 1);
    renderSacola();
  }
}

function calcularTotal() {
  let total = 0;

  carrinho.forEach(function(item) {
    total += item.valor * item.quantidade;
  });

  return total;
}

function renderSacola() {
  containerSacola.textContent = "";

  if (carrinho.length === 0) {
    sacolaVazia.style.display = "block";
  } else {
    sacolaVazia.style.display = "none";
  }

  carrinho.forEach(function(item) {
    const itemDiv = document.createElement("div");
    itemDiv.classList.add("item-sacola");

    const nome = document.createElement("h4");
    nome.textContent = item.nome;

    const detalhes = document.createElement("p");
    detalhes.textContent =
      "Quantidade: " + item.quantidade + " | Subtotal: R$ " + formatarPreco(item.valor * item.quantidade);

    const controles = document.createElement("div");
    controles.classList.add("controles-item");

    const botaoMais = document.createElement("button");
    botaoMais.textContent = "+";
    botaoMais.classList.add("btn-mais");
    botaoMais.addEventListener("click", function() {
      aumentarQuantidade(item.id);
    });

    const botaoMenos = document.createElement("button");
    botaoMenos.textContent = "-";
    botaoMenos.classList.add("btn-menos");
    botaoMenos.addEventListener("click", function() {
      diminuirQuantidade(item.id);
    });

    const botaoRemover = document.createElement("button");
    botaoRemover.textContent = "Remover";
    botaoRemover.classList.add("btn-remover");
    botaoRemover.addEventListener("click", function() {
      removerItem(item.id);
    });

    controles.appendChild(botaoMais);
    controles.appendChild(botaoMenos);
    controles.appendChild(botaoRemover);

    itemDiv.appendChild(nome);
    itemDiv.appendChild(detalhes);
    itemDiv.appendChild(controles);

    containerSacola.appendChild(itemDiv);
  });

  totalElemento.textContent = formatarPreco(calcularTotal());
}

function finalizarPedido() {
  if (carrinho.length === 0) {
    alert("Adicione pelo menos um item na sacola.");
    return;
  }

  const nome = document.getElementById("nome").value.trim();
  const telefone = document.getElementById("telefone").value.trim();
  const endereco = document.getElementById("endereco").value.trim();

  if (nome === "" || telefone === "" || endereco === "") {
    alert("Preencha nome, telefone e endereço.");
    return;
  }

  let mensagem = "Olá! Gostaria de fazer um pedido:%0A%0A";
  mensagem += "*Nome:* " + nome + "%0A";
  mensagem += "*Telefone:* " + telefone + "%0A";
  mensagem += "*Endereço:* " + endereco + "%0A%0A";
  mensagem += "*Itens do pedido:*%0A";

  carrinho.forEach(function(item) {
    mensagem += "- " + item.nome + " x" + item.quantidade + " = R$ " + formatarPreco(item.valor * item.quantidade) + "%0A";
  });

  mensagem += "%0A*Total:* R$ " + formatarPreco(calcularTotal());

  const numeroWhatsApp = "5543984044202";
  const link = "https://wa.me/" + numeroWhatsApp + "?text=" + mensagem;

  window.open(link, "_blank");
}

botaoFinalizar.addEventListener("click", finalizarPedido);

renderProdutos();
renderSacola();