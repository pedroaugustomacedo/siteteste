document.addEventListener('DOMContentLoaded', () => {
    // 1. Ocultar Loading Screen
    const loadingScreen = document.getElementById('loading-screen');
    const animationDuration = 2800; // Tempo até o final da animação de preenchimento

    setTimeout(() => {
        // 1. Inicia a transição de saída (0.6s no seu CSS)
        loadingScreen.style.opacity = '0';
        loadingScreen.style.visibility = 'hidden';
        document.body.style.overflow = 'auto'; // Habilita o scroll

        // 2. Remove o elemento completamente após a transição de saída terminar
        const fadeOutDuration = 600; // 0.6s da sua transição CSS

        setTimeout(() => {
            // Verifica se o elemento ainda existe antes de tentar remover
            if (loadingScreen) {
                loadingScreen.remove();
                // Alternativamente, se precisar do espaço: loadingScreen.style.display = 'none';
            }
        }, fadeOutDuration);

    }, animationDuration);
    // 2. Ano Atual no Rodapé
    document.getElementById('current-year').textContent = new Date().getFullYear();
    // 3. Header Fixo com Transição de Cor
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        // 4. Voltar ao Topo
        const backToTopBtn = document.getElementById('back-to-top');
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
        // 5. Scroll Reveal
        checkScrollReveal();
    });
    // 6. Carrinho de Compras Lateral
    const cartIcon = document.getElementById('cart-icon');
    const cartSidebar = document.getElementById('cart-sidebar');
    const closeCartBtn = document.getElementById('close-cart');

    cartIcon.addEventListener('click', () => {
        cartSidebar.classList.add('open');
    });

    closeCartBtn.addEventListener('click', () => {
        cartSidebar.classList.remove('open');
    });
    // 7. Funcionalidade Scroll Reveal (Animação de Entrada)
    const revealElements = document.querySelectorAll('.reveal');

    function checkScrollReveal() {
        const triggerBottom = window.innerHeight * 0.85;

        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            if (elTop < triggerBottom) {
                el.classList.add('visible');
            } else {
                // Opcional: remover a classe ao rolar para cima
                // el.classList.remove('visible'); 
            }
        });
    }
    // Executa no carregamento
    checkScrollReveal();
    // 9. Funcionalidade Voltar ao Topo
    document.getElementById('back-to-top').addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    // RE-IMPLEMENTADO: 9.1 Smooth Scroll para links do menu
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth' // Scroll Lento e Suave
                });
            }
        });
    });
    // --------------------------------------
    // 10. Dados de Produtos (Mock)
    // --------------------------------------
    const productsData = [
        {
            id: 1,
            name: "Oia Laranja Solar",
            description: "Nosso suco de laranja pura, espremido na hora com laranjas Bahia e Pêra...",
            image: "https://i.ibb.co/gL21KhT7/suco-laranja.png",
            sizes: [
                { volume: "300ml", price: 9.90, image: "https://i.ibb.co/0VCFbB8g/suco-laranja-300ml.png" },
                { volume: "500ml", price: 12.90, image: "https://i.ibb.co/r2QQ6rhw/suco-laranja-500ml.png" },
                { volume: "700ml", price: 16.90, image: "https://i.ibb.co/fYsJssbR/suco-laranja-700ml.png" }
            ],
            ingredients: "Laranja Pêra, Laranja Bahia.",
            rating: "⭐⭐⭐⭐⭐"
        },
        {
            id: 2,
            name: "Oia Maracujá Tropical",
            description: "A união perfeita de frutas tropicais: maracujá calmante e manga doce e suculenta...",
            image: "https://i.ibb.co/k6V54CjL/suco-maracuja.png",
            sizes: [
                { volume: "300ml", price: 11.90, image: "https://i.ibb.co/fzC8h53J/suco-maracuja-300ml.png" },
                { volume: "500ml", price: 14.90, image: "https://i.ibb.co/jPKRJfsL/suco-maracuja-500ml.png" },
                { volume: "700ml", price: 18.90, image: "https://i.ibb.co/XxMfGPqV/suco-maracuja-700ml.png" }
            ],
            ingredients: "Maracujá, Manga.",
            rating: "⭐⭐⭐⭐"
        },
        {
            id: 3,
            name: "Oia Detox Verde",
            description: "O detox que funciona. Uma combinação poderosa de couve, limão e um toque de gengibre. Limpa, refresca e acelera o seu metabolismo. Perfeito para um pós-treino ou início de dia.",
            image: "https://i.ibb.co/mY8HQ6Z/suco-detox.png",
            sizes: [
                { volume: "300ml", price: 11.90, image: "https://i.ibb.co/0VXKvcwv/suco-detox-300ml.png" },
                { volume: "500ml", price: 14.90, image: "https://i.ibb.co/BHcfYkPS/suco-detox-500ml.png" },
                { volume: "700ml", price: 18.90, image: "https://i.ibb.co/hTB9SpX/suco-detox-700ml.png" }
            ],
            ingredients: "Couve, Limão, Gengibre, Água de Coco.",
            rating: "⭐⭐⭐⭐⭐"
        },
        {
            id: 4,
            name: "Oia Frutas Vermelhas",
            description: "Doce e vibrante, este suco é uma bomba de antioxidantes com morango, amora e framboesa. Um sabor complexo e delicioso que cuida da sua saúde de dentro para fora.",
            image: "https://i.ibb.co/270pZtfW/suco-frutas.png",
            sizes: [
                { volume: "300ml", price: 11.90, image: "https://i.ibb.co/0V9TcQNX/suco-frutas-300ml.png" },
                { volume: "500ml", price: 14.90, image: "https://i.ibb.co/4Z363scF/suco-frutas-500ml.png" },
                { volume: "700ml", price: 18.90, image: "https://i.ibb.co/5hfz5VM5/suco-frutas-700ml.png" }
            ],
            ingredients: "Morango, Amora, Framboesa.",
            rating: "⭐⭐⭐⭐"
        }
    ];
    // --------------------------------------
    // 11. Modal de Produto (Lógica de Tamanho e Preço)
    // --------------------------------------
    const productModal = document.getElementById('product-modal');
    const productDetailsButtons = document.querySelectorAll('.btn-details');
    const sizeSelector = document.getElementById('modal-product-size');
    const modalProductPrice = document.getElementById('modal-product-price');
    // NOVO: Pegar o elemento da imagem do modal
    const modalProductImage = document.getElementById('modal-product-image');
    // Função para atualizar o preço E a imagem no modal ao trocar o tamanho
    const updateModalPrice = () => {
        const selectedOption = sizeSelector.options[sizeSelector.selectedIndex];

        if (selectedOption) {
            // 1. Atualiza o Preço
            const price = parseFloat(selectedOption.getAttribute('data-price'));
            modalProductPrice.textContent = `R$ ${price.toFixed(2).replace('.', ',')}`;
            // 2. NOVO: Atualiza a Imagem
            const imageUrl = selectedOption.getAttribute('data-image');
            if (modalProductImage && imageUrl) {
                modalProductImage.src = imageUrl;
            }
        }
    };
    // Função para abrir o modal de detalhes
    const openProductModal = (productId) => {
        const product = productsData.find(p => p.id == productId);
        if (!product) return;
        // Preencher o conteúdo estático do modal
        // Removido: document.getElementById('modal-product-image').src = product.image; (Será definido abaixo)
        document.getElementById('modal-product-title').textContent = product.name;
        document.getElementById('modal-product-description').textContent = product.description;
        document.getElementById('modal-product-ingredients').textContent = product.ingredients;
        document.getElementById('modal-product-rating').textContent = product.rating;
        // Preencher o seletor de tamanho com os preços (Data-price E Data-image são essenciais)
        sizeSelector.innerHTML = product.sizes.map(size =>
            // ADICIONADO: data-image="${size.image || product.image}"
            // O || product.image garante que se faltar a imagem específica do volume, a imagem padrão será usada.
            `<option value="${size.volume}" data-price="${size.price}" data-image="${size.image || product.image}"> 
            ${size.volume} - R$ ${size.price.toFixed(2).replace('.', ',')} 
        </option>`
        ).join('');
        // Adicionar listener de mudança de tamanho
        sizeSelector.onchange = updateModalPrice;
        // Chamar uma vez para definir o preço E A IMAGEM inicial (tamanho padrão será o primeiro)
        updateModalPrice();
        // Configurar o botão "Adicionar" do modal
        document.getElementById('btn-add-to-cart-modal').setAttribute('data-product-id', productId);
        document.getElementById('modal-product-qty').value = 1; // Resetar quantidade

        productModal.classList.add('open');
        document.body.style.overflow = 'hidden'; // Evita scroll do fundo
    };
    // Event Listeners para botões "Detalhes"
    productDetailsButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const productCard = e.target.closest('.product-card');
            if (!productCard) return;
            const productId = productCard.querySelector('.btn-add-cart').getAttribute('data-product-id');
            openProductModal(productId);
        });
    });
    // Fechar o modal
    const closeModals = () => {
        productModal.classList.remove('open');
        document.body.style.overflow = 'auto';
    };

    document.querySelectorAll('[data-close-modal]').forEach(btn => {
        btn.addEventListener('click', closeModals);
    });
    // Fechar ao clicar no overlay
    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) {
            closeModals();
        }
    });
    // --------------------------------------
    // 12. Funcionalidade de Carrinho de Compras
    // --------------------------------------
    let cart = JSON.parse(localStorage.getItem('oiaCart')) || [];
    const cartCountEl = document.querySelector('.cart-count');
    const cartListEl = document.querySelector('.cart-items-list');
    const cartSubtotalEl = document.getElementById('cart-subtotal');
    const whatsappBtn = document.querySelector('.btn-whatsapp');
    // Função para atualizar a quantidade
    const updateQuantity = (cartItemId, change) => {
        const item = cart.find(i => i.cartItemId == cartItemId);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                removeFromCart(cartItemId);
            } else {
                updateCartUI();
            }
        }
    };
    // Função para remover um item completamente
    const removeFromCart = (cartItemId) => {
        cart = cart.filter(item => item.cartItemId != cartItemId);
        updateCartUI();
    };
    // Função principal para adicionar ao carrinho (usa volume)
    const addToCart = (productId, quantity = 1, selectedVolume = '500ml') => {
        const productToAdd = productsData.find(p => p.id == productId);
        if (!productToAdd) return alert('Produto não encontrado!');
        // Determinar o preço
        const sizeInfo = productToAdd.sizes.find(s => s.volume === selectedVolume);
        if (!sizeInfo) return alert('Tamanho inválido selecionado!');

        const price = sizeInfo.price;
        const volume = sizeInfo.volume;
        // Criar um ID único para o item no carrinho (Produto ID + Tamanho)
        const cartItemId = `${productId}-${selectedVolume}`;

        const existingItem = cart.find(item => item.cartItemId === cartItemId);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({
                cartItemId: cartItemId, // ID para rastrear produto+tamanho no carrinho
                id: productToAdd.id,
                name: `${productToAdd.name} (${volume})`, // Nome com o volume
                price: price,
                image: productToAdd.image,
                quantity: quantity
            });
        }

        updateCartUI();
        document.getElementById('cart-sidebar').classList.add('open');
    };
    // Função para salvar e atualizar a interface (Com melhorias UX)
    const updateCartUI = () => {
        // 1. Atualizar Contador
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountEl.textContent = totalItems;
        // 2. Renderizar Itens na Sidebar
        if (cart.length === 0) {
            cartListEl.innerHTML = '<p>Seu carrinho está vazio.</p>';
            whatsappBtn.disabled = true;
            whatsappBtn.textContent = 'Adicione itens ao Carrinho';
            whatsappBtn.style.opacity = 0.7;
            whatsappBtn.style.cursor = 'not-allowed';
        } else {
            // Usando ícone de lixeira (Font Awesome) para melhor UX
            cartListEl.innerHTML = cart.map(item => `
                <div class="cart-item" data-id="${item.cartItemId}">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="item-info">
                        <h4>${item.name}</h4>
                        <p class="item-price">R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}</p>
                    </div>
                    <div class="item-quantity">
                        <button class="qty-btn remove-one" data-id="${item.cartItemId}">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn add-one" data-id="${item.cartItemId}">+</button>
                    </div>
                    <button class="item-remove" data-id="${item.cartItemId}"><i class="fas fa-trash-alt"></i></button>
                </div>
            `).join('');

            // Adicionar Event Listeners para botões de quantidade e remoção APÓS a renderização
            cartListEl.querySelectorAll('.remove-one').forEach(btn => btn.addEventListener('click', (e) => updateQuantity(e.target.dataset.id, -1)));
            cartListEl.querySelectorAll('.add-one').forEach(btn => btn.addEventListener('click', (e) => updateQuantity(e.target.dataset.id, 1)));
            // Usando currentTarget para garantir o ID correto ao clicar no ícone ou botão
            cartListEl.querySelectorAll('.item-remove').forEach(btn => btn.addEventListener('click', (e) => removeFromCart(e.currentTarget.dataset.id)));
            // Habilita o botão do WhatsApp
            whatsappBtn.disabled = false;
            whatsappBtn.textContent = 'Finalizar Pedido via WhatsApp';
            whatsappBtn.style.opacity = 1;
            whatsappBtn.style.cursor = 'pointer';
        }
        // 3. Calcular e Atualizar Subtotal
        const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        cartSubtotalEl.textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
        // 4. Salvar no LocalStorage
        localStorage.setItem('oiaCart', JSON.stringify(cart));
    };
    // RE-IMPLEMENTADO: 13. Funcionalidade de Finalizar Pedido via WhatsApp
    const formatWhatsAppMessage = () => {
        if (cart.length === 0) {
            return "Olá! Gostaria de fazer um pedido, mas meu carrinho está vazio. Poderia me ajudar?";
        }

        const itemsList = cart.map(item => {
            const totalItem = (item.price * item.quantity).toFixed(2).replace('.', ',');
            return `- ${item.name} | Qtd: ${item.quantity} | Total: R$ ${totalItem}`;
        }).join('\n');

        const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2).replace('.', ',');

        let message = `*Olá, Oia o suco! Meu pedido é o seguinte:*\n\n`;
        message += `${itemsList}\n\n`;
        message += `*Subtotal do Pedido: R$ ${subtotal}*\n\n`;
        message += `Por favor, me ajude a finalizar a compra e combinar o pagamento/entrega. Obrigado!`;

        return message;
    };

    whatsappBtn.addEventListener('click', () => {
        if (cart.length === 0) return;

        const message = formatWhatsAppMessage();
        // ⚠️ SUBSTITUA ESTE NÚMERO PELO NÚMERO REAL DO SEU WHATSAPP
        const whatsappNumber = '5534996916061';
        const encodedMessage = encodeURIComponent(message);

        window.open(`https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedMessage}`, '_blank');
        // Opcional: Esvaziar carrinho após iniciar o pedido
        // cart = [];
        // updateCartUI();
    });
    // Event Listeners para os botões "Adicionar" dos cards (padrão 300ml)
    document.querySelectorAll('.btn-add-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.productId);
            addToCart(productId, 1, '300ml');
        });
    });

    // Event Listener para o botão "Adicionar" do Modal
    document.getElementById('btn-add-to-cart-modal').addEventListener('click', (e) => {
        const productId = parseInt(e.target.dataset.productId);
        const quantity = parseInt(document.getElementById('modal-product-qty').value);
        const selectedVolume = document.getElementById('modal-product-size').value;
        if (quantity > 0 && selectedVolume) {
            addToCart(productId, quantity, selectedVolume);
            closeModals();
        } else {
            alert('A quantidade ou o tamanho devem ser válidos.');
        }
    });
    // Inicializar o carrinho ao carregar a página
    updateCartUI();

    const parallaxImage = document.getElementById('hero-parallax-image');
    if (parallaxImage) {
        window.addEventListener('scroll', () => {
            // Calcula o quão longe o usuário rolou
            const scrolled = window.scrollY;
            // Move o fundo lentamente na direção oposta (Parallax)
            // O valor 0.1 define a velocidade.
            const movement = scrolled * 0.1;
            // Move a imagem para cima, dando a impressão de que está mais lenta
            // Lembre-se que no CSS a imagem começa no top -10% (por isso, + movement)
            parallaxImage.style.transform = `translateY(${movement}px)`;
        });
    }

    const accordionItems = document.querySelectorAll('.accordion-item');
    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        const content = item.querySelector('.accordion-content');

        header.addEventListener('click', () => {
            const isExpanded = header.getAttribute('aria-expanded') === 'true';

            // Fecha todos os outros (mantendo apenas um aberto por vez)
            accordionItems.forEach(otherItem => {
                const otherHeader = otherItem.querySelector('.accordion-header');
                const otherContent = otherItem.querySelector('.accordion-content');

                if (otherItem !== item && otherHeader.getAttribute('aria-expanded') === 'true') {
                    otherHeader.setAttribute('aria-expanded', 'false');
                    otherContent.setAttribute('aria-hidden', 'true');
                    otherContent.style.maxHeight = null; // Reseta a altura
                    otherItem.classList.remove('active');
                }
            });
            // Abre ou Fecha o item clicado
            if (isExpanded) {
                // Fechar
                header.setAttribute('aria-expanded', 'false');
                content.setAttribute('aria-hidden', 'true');
                content.style.maxHeight = null;
                item.classList.remove('active');
            } else {
                // Abrir
                header.setAttribute('aria-expanded', 'true');
                content.setAttribute('aria-hidden', 'false');
                item.classList.add('active');
                // Define a altura para que a transição de CSS funcione suavemente.
                // Usa a altura real do conteúdo interno.
                const innerContent = content.querySelector('.accordion-inner-content');
                content.style.maxHeight = innerContent.scrollHeight + 40 + "px"; // +40px para compensar o padding
            }
        });
    });

    const openLegalModal = (key) => {
        const modalId = key === 'privacy' ? 'privacy-modal' : (key === 'terms' ? 'terms-modal' : null);
        if (!modalId) return;
        const modal = document.getElementById(modalId);
        if (!modal) return;
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
        modal.setAttribute('aria-hidden', 'false');
    };
    // Fecha qualquer modal overlay que tenha a classe .modal-overlay usando dataset
    const closeModal = (modalEl) => {
        if (!modalEl) return;
        modalEl.classList.remove('open');
        document.body.style.overflow = 'auto';
        modalEl.setAttribute('aria-hidden', 'true');
    };
    // Delegation: botões do rodapé (links) que possuem data-open-modal
    document.querySelectorAll('[data-open-modal]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const key = link.getAttribute('data-open-modal'); // 'privacy' ou 'terms'
            openLegalModal(key);
        });
    });
    // Garante que os botões com data-close-modal fechem seu modal pai
    document.querySelectorAll('[data-close-modal]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modalEl = e.target.closest('.modal-overlay');
            closeModal(modalEl);
        });
    });
    // Fecha ao clicar no overlay (fora do .modal-content) — reaproveita pattern do productModal
    document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal);
            }
        });
    });
    // ===== Banner de Cookies =====
    const cookieBanner = document.getElementById('cookie-banner');
    const acceptCookiesBtn = document.getElementById('accept-cookies');
    const COOKIE_CONSENT_KEY = 'oiaCookiesAccepted'; 

    if (cookieBanner && acceptCookiesBtn) {
        const consentGiven = localStorage.getItem(COOKIE_CONSENT_KEY);

        if (consentGiven === 'true') {
            cookieBanner.classList.add('hide');
        } else {
            cookieBanner.classList.remove('hide');
        }

        acceptCookiesBtn.addEventListener('click', () => {
            localStorage.setItem(COOKIE_CONSENT_KEY, 'true');
            cookieBanner.classList.add('hide');
        });
    }
});