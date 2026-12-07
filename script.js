/* =========================================
   LIMBERMAQ - SCRIPT.JS
   Autor: Velho Lobo (30+ anos)
   Vanilla JS · Zero dependências · Modular
   ========================================= */

(function () {
    'use strict';

    /* =========================================
       1. CATÁLOGO DE PRODUTOS
       ========================================= */
    const PRODUTOS = [
        {
            id: 1,
            nome: 'Motosserra STIHL MS 250',
            categoria: 'motosserra',
            descricao: 'Motosserra profissional 45,4cc, ideal para corte de madeira e poda pesada.',
            preco: 1899.90,
            icone: 'fa-tree'
        },
        {
            id: 2,
            nome: 'Motosserra Husqvarna 450',
            categoria: 'motosserra',
            descricao: 'Motosserra 50,2cc com sistema Smart Start, partida fácil e baixa vibração.',
            preco: 2349.00,
            icone: 'fa-tree'
        },
        {
            id: 3,
            nome: 'Motosserra de Sabre 18"',
            categoria: 'motosserra',
            descricao: 'Sabre de 18 polegadas em aço temperado, alta durabilidade para uso intenso.',
            preco: 289.90,
            icone: 'fa-ruler-horizontal'
        },
        {
            id: 4,
            nome: 'Motor Estacionário 6.5HP',
            categoria: 'motor',
            descricao: 'Motor a gasolina 4 tempos, 196cc, eixo 19mm. Para roçadeiras e bombas.',
            preco: 1099.00,
            icone: 'fa-gear'
        },
        {
            id: 5,
            nome: 'Motor Elétrico Trifásico 3CV',
            categoria: 'motor',
            descricao: 'Motor WEG trifásico 3CV, 2 polos, carcaça de alumínio, IP55.',
            preco: 1420.00,
            icone: 'fa-bolt'
        },
        {
            id: 6,
            nome: 'Motor Monofásico 1.5CV',
            categoria: 'motor',
            descricao: 'Motor elétrico monofásico 1.5CV para bombas, compressores e esteiras.',
            preco: 890.00,
            icone: 'fa-bolt'
        },
        {
            id: 7,
            nome: 'Furadeira de Impacto 750W',
            categoria: 'ferramenta',
            descricao: 'Furadeira profissional 750W com mandril 13mm e função reversível.',
            preco: 379.90,
            icone: 'fa-screwdriver-wrench'
        },
        {
            id: 8,
            nome: 'Esmerilhadeira Angular 4.1/2"',
            categoria: 'ferramenta',
            descricao: 'Esmerilhadeira 850W, 11.000 RPM, para corte e desbaste de metais.',
            preco: 449.00,
            icone: 'fa-toolbox'
        },
        {
            id: 9,
            nome: 'Serra Circular 7.1/4" 1400W',
            categoria: 'ferramenta',
            descricao: 'Serra circular profissional com guia a laser e disco de 7.1/4".',
            preco: 629.00,
            icone: 'fa-ruler-combined'
        },
        {
            id: 10,
            nome: 'Roçadeira a Gasolina 43cc',
            categoria: 'ferramenta',
            descricao: 'Roçadeira 43cc com cabeçote de nylon e lâmina, ideal para terrenos grandes.',
            preco: 1349.00,
            icone: 'fa-leaf'
        },
        {
            id: 11,
            nome: 'Compressor de Ar 100L',
            categoria: 'motor',
            descricao: 'Compressor 100 litros, 2HP, 8 BAR, para pintura e ferramentas pneumáticas.',
            preco: 1890.00,
            icone: 'fa-wind'
        },
        {
            id: 12,
            nome: 'Kit Chaves de Precisão 45 peças',
            categoria: 'ferramenta',
            descricao: 'Kit completo de chaves em aço cromo-vanádio, com maleta organizadora.',
            preco: 159.90,
            icone: 'fa-wrench'
        }
    ];

    /* =========================================
       2. ESTADO DO CARRINHO (persistido)
       ========================================= */
    const CART_KEY = 'limbermaq_cart_v1';
    let carrinho = [];

    const carregarCarrinho = () => {
        try {
            const salvo = localStorage.getItem(CART_KEY);
            carrinho = salvo ? JSON.parse(salvo) : [];
        } catch (e) {
            carrinho = [];
        }
    };

    const salvarCarrinho = () => {
        try {
            localStorage.setItem(CART_KEY, JSON.stringify(carrinho));
        } catch (e) {
            console.warn('Não foi possível salvar o carrinho:', e);
        }
    };

    /* =========================================
       3. FORMATADORES
       ========================================= */
    const formatarPreco = (valor) =>
        valor.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    /* =========================================
       4. RENDERIZAÇÃO DE PRODUTOS
       ========================================= */
    const gridProdutos = document.getElementById('produtosGrid');

    const renderizarProdutos = (filtro = 'todos') => {
        if (!gridProdutos) return;

        const lista = filtro === 'todos'
            ? PRODUTOS
            : PRODUTOS.filter(p => p.categoria === filtro);

        gridProdutos.innerHTML = lista.map(prod => `
            <article class="produto-card" data-id="${prod.id}">
                <div class="produto-imagem">
                    <i class="fa-solid ${prod.icone}"></i>
                </div>
                <div class="produto-info">
                    <span class="produto-categoria">${prod.categoria}</span>
                    <h3 class="produto-nome">${prod.nome}</h3>
                    <p class="produto-desc">${prod.descricao}</p>
                    <div class="produto-preco">
                        R$ ${formatarPreco(prod.preco)}
                        <small>ou consulte condições</small>
                    </div>
                    <button class="btn-comprar" data-add="${prod.id}">
                        <i class="fa-solid fa-cart-plus"></i> Adicionar ao Orçamento
                    </button>
                </div>
            </article>
        `).join('');
    };

    /* =========================================
       5. FILTROS DE CATEGORIA
       ========================================= */
    const iniciarFiltros = () => {
        const botoes = document.querySelectorAll('.filtro-btn');
        if (!botoes.length) return;

        botoes.forEach(btn => {
            btn.addEventListener('click', () => {
                botoes.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderizarProdutos(btn.dataset.filter);
            });
        });
    };

    /* =========================================
       6. LÓGICA DO CARRINHO
       ========================================= */
    const buscarProduto = (id) => PRODUTOS.find(p => p.id === Number(id));

    const adicionarAoCarrinho = (id) => {
        const produto = buscarProduto(id);
        if (!produto) return;

        const existente = carrinho.find(item => item.id === produto.id);
        if (existente) {
            existente.quantidade += 1;
        } else {
            carrinho.push({ ...produto, quantidade: 1 });
        }

        salvarCarrinho();
        atualizarCarrinhoUI();
        abrirModal();
        animarContadorCarrinho();
    };

    const removerDoCarrinho = (id) => {
        carrinho = carrinho.filter(item => item.id !== Number(id));
        salvarCarrinho();
        atualizarCarrinhoUI();
    };

    const calcularTotal = () =>
        carrinho.reduce((acc, item) => acc + (item.preco * item.quantidade), 0);

    const atualizarCarrinhoUI = () => {
        const cartCount = document.getElementById('cartCount');
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');

        if (cartCount) {
            const totalItens = carrinho.reduce((acc, i) => acc + i.quantidade, 0);
            cartCount.textContent = totalItens;
        }

        if (!cartItems) return;

        if (carrinho.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Seu carrinho está vazio.</p>';
        } else {
            cartItems.innerHTML = carrinho.map(item => `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <strong>${item.nome}</strong>
                        <small>${item.quantidade}x — R$ ${formatarPreco(item.preco)}</small>
                    </div>
                    <button class="cart-item-remove" data-remove="${item.id}" aria-label="Remover">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            `).join('');
        }

        if (cartTotal) cartTotal.textContent = formatarPreco(calcularTotal());
    };

    const animarContadorCarrinho = () => {
        const btn = document.getElementById('cartBtn');
        if (!btn) return;
        btn.style.transform = 'scale(1.25)';
        setTimeout(() => { btn.style.transform = 'scale(1)'; }, 250);
    };

    /* =========================================
       7. MODAL DO CARRINHO
       ========================================= */
    const modal = document.getElementById('cartModal');
    const closeModal = document.getElementById('closeModal');
    const cartBtn = document.getElementById('cartBtn');

    const abrirModal = () => {
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    };

    const fecharModal = () => {
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    };

    /* =========================================
       8. FINALIZAR VIA WHATSAPP
       ========================================= */
    const finalizarOrcamento = () => {
        if (carrinho.length === 0) {
            alert('Seu carrinho está vazio. Adicione produtos antes de solicitar orçamento.');
            return;
        }

        const telefone = '555130573101'; // (51) 3057-3101
        let mensagem = 'Olá, Limbermaq! Gostaria de solicitar um orçamento:\n\n';
        carrinho.forEach(item => {
            mensagem += `• ${item.quantidade}x ${item.nome} — R$ ${formatarPreco(item.preco)}\n`;
        });
        mensagem += `\n*Total estimado:* R$ ${formatarPreco(calcularTotal())}`;
        mensagem += '\n\nAguardo retorno, obrigado!';

        const url = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;
        window.open(url, '_blank');
    };

    /* =========================================
       9. HEADER SCROLL + MENU MOBILE
       ========================================= */
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    const iniciarHeaderScroll = () => {
        if (!header) return;
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    };

    const iniciarMenuMobile = () => {
        if (!menuToggle || !navMenu) return;

        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });

        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            });
        });
    };

    /* =========================================
       10. DELEGAÇÃO DE EVENTOS
       ========================================= */
    const iniciarDelegacaoEventos = () => {
        // Adicionar ao carrinho
        document.addEventListener('click', (e) => {
            const addBtn = e.target.closest('[data-add]');
            if (addBtn) {
                adicionarAoCarrinho(addBtn.dataset.add);
                return;
            }

            const removeBtn = e.target.closest('[data-remove]');
            if (removeBtn) {
                removerDoCarrinho(removeBtn.dataset.remove);
                return;
            }
        });

        if (cartBtn) cartBtn.addEventListener('click', abrirModal);
        if (closeModal) closeModal.addEventListener('click', fecharModal);

        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) fecharModal();
            });
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') fecharModal();
        });

        const finalizarBtn = document.getElementById('finalizarBtn');
        if (finalizarBtn) finalizarBtn.addEventListener('click', finalizarOrcamento);
    };

    /* =========================================
       11. INICIALIZAÇÃO
       ========================================= */
    document.addEventListener('DOMContentLoaded', () => {
        carregarCarrinho();
        renderizarProdutos();
        iniciarFiltros();
        atualizarCarrinhoUI();
        iniciarHeaderScroll();
        iniciarMenuMobile();
        iniciarDelegacaoEventos();

        console.log('%c🔧 LIMBERMAQ', 'color:#FF6B00;font-size:20px;font-weight:900;');
        console.log('%cSite carregado com sucesso.', 'color:#0A2540;font-size:12px;');
    });

})();
