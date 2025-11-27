// Arquivo: js/carrinho.js
// Lógica do carrinho de compras com persistência de dados (localStorage)

// Seleção de elementos (Podem ser 'null' na página index.html)
const listaCarrinho = document.getElementById('lista-carrinho');
const totalCarrinho = document.getElementById('total-carrinho');
const btnFinalizar = document.getElementById('btn-finalizar');

// 🌟 NOVO: Seleção do elemento Total Geral
const totalGeralElement = document.getElementById('total-geral'); 
const TAXA_ENTREGA = 5.00; // 🌟 NOVO: Constante da taxa de entrega

// Botões de adição (Devem existir na página index.html)
const botoesAdicionar = document.querySelectorAll('.btn-adicionar');

let carrinho = []; 

// ----------------------------------------------------
// 1. PERSISTÊNCIA: Carregar e Salvar com LocalStorage
// ----------------------------------------------------

function carregarCarrinho() {
    const carrinhoSalvo = localStorage.getItem('carrinhoSoftPop');
    if (carrinhoSalvo) {
        carrinho = JSON.parse(carrinhoSalvo);
    } else {
        carrinho = [];
    }
}

function salvarCarrinho() {
    localStorage.setItem('carrinhoSoftPop', JSON.stringify(carrinho));
}


// ----------------------------------------------------
// 2. FUNÇÕES DE LÓGICA E UI
// ----------------------------------------------------

function calcularTotal() {
    // Calcula o subtotal dos produtos
    return carrinho.reduce((total, item) => total + item.preco * item.quantidade, 0);
}

// 🌟 NOVO: Função para calcular o Total Geral
function calcularTotalGeral() {
    const subtotal = calcularTotal();
    return subtotal + TAXA_ENTREGA;
}


function atualizarCarrinhoUI() {
    // ⚠️ CRÍTICO: Só executa se os elementos da UI do carrinho existirem
    if (!listaCarrinho || !totalCarrinho) {
        return; 
    }
    
    listaCarrinho.innerHTML = ''; 
    
    if (carrinho.length === 0) {
        listaCarrinho.innerHTML = '<li>Adicione um doce para começar seu pedido!</li>';
        if (btnFinalizar) {
            btnFinalizar.disabled = true;
        }
    } else {
        carrinho.forEach(item => {
            const li = document.createElement('li');
            const precoFormatado = (item.preco * item.quantidade).toFixed(2).replace('.', ',');
            
            // Exibição dos pedidos
            li.innerHTML = `
                <span class="item-nome">${item.nome}</span> 
                <span class="item-detalhes">
                    (${item.quantidade}x) - 
                    <span class="item-subtotal">R$ ${precoFormatado}</span>
                </span>`;
            listaCarrinho.appendChild(li);
        });
        if (btnFinalizar) {
            btnFinalizar.disabled = false;
        }
    }

    // 💰 ATUALIZAÇÃO DOS TOTAIS
    const total = calcularTotal();
    totalCarrinho.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;

    // 🌟 NOVO: Atualiza o Total Geral
    if (totalGeralElement) { 
        const totalGeral = calcularTotalGeral();
        totalGeralElement.textContent = `R$ ${totalGeral.toFixed(2).replace('.', ',')}`;
    }
}


function adicionarAoCarrinho(produto, preco) {
    const itemExistente = carrinho.find(item => item.nome === produto);
    
    if (itemExistente) {
        itemExistente.quantidade += 1;
    } else {
        carrinho.push({
            nome: produto,
            preco: parseFloat(preco),
            quantidade: 1
        });
    }

    salvarCarrinho(); 
    atualizarCarrinhoUI(); 
    
    if (!listaCarrinho) {
        alert(`${produto} adicionado ao carrinho!`);
    }
}


// ----------------------------------------------------
// 3. LISTENERS 
// ----------------------------------------------------

// Adiciona Listeners aos botões "Adicionar"
botoesAdicionar.forEach(botao => {
    botao.addEventListener('click', () => {
        const produto = botao.getAttribute('data-produto');
        const preco = botao.getAttribute('data-preco');
        adicionarAoCarrinho(produto, preco);
    });
});

// Listener para o botão "Finalizar Pedido"
if (btnFinalizar) {
    btnFinalizar.addEventListener('click', () => {
        if (carrinho.length > 0) {
            const totalGeral = calcularTotalGeral(); // Usa o total geral para o alerta
            
            alert(`🎉 PEDIDO CONFIRMADO (Soft Pop Delivery Simulado) 🎉\n\nTotal do Pedido: R$ ${totalGeral.toFixed(2).replace('.', ',')}\n\nObrigado por escolher a Soft Pop! Seus doces já estão a caminho!`);
            
            carrinho = [];
            salvarCarrinho(); 
            atualizarCarrinhoUI();
        }
    });
}


// ----------------------------------------------------
// 4. INICIALIZAÇÃO DO SCRIPT
// ----------------------------------------------------
carregarCarrinho(); 
atualizarCarrinhoUI();