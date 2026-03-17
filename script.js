document.addEventListener('DOMContentLoaded', () => {

    // Transparent to solid Header effect on scroll
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Scroll Reveal Animation Initialization
    // Requires elements to have the 'reveal' class
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;

            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };

    // Trigger once on load to show elements initially in viewport
    revealOnScroll();

    // Add event listener for scroll
    window.addEventListener('scroll', revealOnScroll);

    // Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Check if it's a real anchor link and not just a void link
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Modal Logic
    const modal = document.getElementById('contatoModal');
    const openBtns = document.querySelectorAll('.open-contato-modal');
    const closeBtn = document.querySelector('.close-modal');

    if (modal && openBtns && closeBtn) {
        // Open Modal
        openBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                modal.style.display = 'flex';
                // Slight delay to ensure display: flex applies before opacity transition
                setTimeout(() => {
                    modal.classList.add('show');
                }, 10);
                document.body.style.overflow = 'hidden'; // Prevent background scrolling
            });
        });

        // Close Modal
        const closeModal = () => {
            modal.classList.remove('show');
            document.body.style.overflow = '';

            // Wait for transition to finish before hiding display
            setTimeout(() => {
                if (!modal.classList.contains('show')) {
                    modal.style.display = 'none';
                }
            }, 300);
        };

        closeBtn.addEventListener('click', closeModal);

        // Close when clicking outside of modal content
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // Simple mobile menu toggle alert (placeholder for full implementation if needed)
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            alert('Menu mobile em desenvolvimento!');
        });
    }

    // Default data structure for RR Multiloja in case Firestore is empty
    const defaultData = {
        hero: {
            title: 'Sua Obra Merece o <span>Melhor</span>',
            subtitle: 'Materiais elétricos, hidráulicos, iluminação e ferramentas de alta qualidade para profissionais e consumidores exigentes em Cianorte.',
            image: 'img/bg.jpg'
        },
        ofertas: [
            { id: 1, image: 'img/1.png', title: 'Furadeira Bosch', desc: 'FURADEIRA IMP GSB 450 RE 450W 127V + 3 BROCAS BOSCH', price: 'De R$ 347,00 por<br><strong>5X de R$ 69,40</strong><br>ou R$ 347,00 à vista' },
            { id: 2, image: 'img/2.png', title: 'Esmerilhadeira Vonder', desc: 'ESMERILHADEIRA 4.1/2" 750W 127V', price: 'De R$ 510,30 por<br><strong>7X de R$ 72,90</strong><br>ou R$ 510,30 à vista' },
            { id: 3, image: 'img/3.jpg', title: 'Furadeira de Impacto', desc: 'FURADEIRA DE IMPACTO 1/2 - FIV550N - 550W VONDER', price: 'De R$ 449,40 por<br><strong>6X de R$ 74,90</strong><br>ou R$ 449,40 à vista' },
            { id: 4, image: 'img/4.png', title: 'Caixa de Ferramentas', desc: 'CAIXA DE FERRAMENTAS 05 GAVETAS 50X19X20 VONDER', price: 'Por Apenas<br><strong>3X de R$ 45,30</strong><br>ou R$ 135,90 à vista' },
            { id: 5, image: 'img/5.png', title: 'Ducha Eletrônica', desc: 'DUCHA ELETRONICA ND 220V 7700W ZAGONEL', price: 'Por Apenas<br><strong>R$ 127,92</strong><br>à vista' },
            { id: 6, image: 'img/6.png', title: 'Chuveiro Lorenzetti', desc: 'CHUV. ACQUA DUO ELETR. 220V 7800W PR/FSC', price: 'Por Apenas<br><strong>10X de R$ 87,90</strong><br>ou R$ 739,90 à vista' }
        ]
    };

    // --- FIREBASE SETUP ---
    const firebaseConfig = {
        apiKey: "AIzaSyD-FafIDIz2T6V5uZDLyhgLPKXLd7VmtDE",
        authDomain: "landing-rr.firebaseapp.com",
        projectId: "landing-rr",
        storageBucket: "landing-rr.firebasestorage.app",
        messagingSenderId: "210797487805",
        appId: "1:210797487805:web:eab255525f5932b3d579d4",
        measurementId: "G-K3FBZJRVFN"
    };

    firebase.initializeApp(firebaseConfig);
    const db = firebase.firestore();
    const docRef = db.collection("website_data").doc("main_config");

    // --- Dynamic Content Loader ---
    async function loadDynamicContent() {
        let siteData;
        try {
            const docSnap = await docRef.get();
            if (docSnap.exists) {
                siteData = docSnap.data();
            } else {
                siteData = defaultData;
            }
        } catch (error) {
            console.error("Error loading Firebase data:", error);
            siteData = JSON.parse(localStorage.getItem('rr_website_data')) || defaultData;
        }

        // Update Hero
        const dynHeroSection = document.getElementById('dyn-hero-section');
        const dynHeroTitle = document.getElementById('dyn-hero-title');
        const dynHeroSubtitle = document.getElementById('dyn-hero-subtitle');

        if (dynHeroSection && siteData.hero.image) {
            dynHeroSection.style.backgroundImage = `url('${siteData.hero.image}')`;
        }
        if (dynHeroTitle && siteData.hero.title) {
            dynHeroTitle.innerHTML = siteData.hero.title;
        }
        if (dynHeroSubtitle && siteData.hero.subtitle) {
            dynHeroSubtitle.innerHTML = siteData.hero.subtitle;
        }

        // Update Ofertas
        const ofertasSlider = document.getElementById('ofertas-slider');
        if (ofertasSlider && siteData.ofertas) {
            ofertasSlider.innerHTML = ''; // clear default injected by html if any

            siteData.ofertas.forEach(oferta => {
                const cardHtml = `
                    <div class="slider-card bg-cover-card">
                        <img src="${oferta.image}" alt="${oferta.title}" class="card-bg-img">
                        <div class="card-overlay"></div>
                        <div class="card-content">
                            <h3>${oferta.title}</h3>
                            <p class="desc">${oferta.desc}</p>
                            <p class="price">${oferta.price}</p>
                            <a href="#" class="btn-primary open-contato-modal">Comprar</a>
                        </div>
                    </div>
                `;
                ofertasSlider.insertAdjacentHTML('beforeend', cardHtml);
            });
        }

        // After dynamic content is loaded, initialize interactions
        initSliderAndModals();
    }

    // Call async loader
    loadDynamicContent();

    function initSliderAndModals() {

        // Reattach modal opening logic to dynamically generated 'Comprar' buttons
        const attachDynamicModalEvents = () => {
            const modal = document.getElementById('contatoModal');
            const dynamicOpenBtns = document.querySelectorAll('#ofertas-slider .open-contato-modal');
            if (modal && dynamicOpenBtns.length > 0) {
                dynamicOpenBtns.forEach(btn => {
                    // remove to prevent double triggering if needed, though simple setup usually fine
                    btn.addEventListener('click', (e) => {
                        e.preventDefault();
                        modal.style.display = 'flex';
                        setTimeout(() => {
                            modal.classList.add('show');
                        }, 10);
                        document.body.style.overflow = 'hidden';
                    });
                });
            }
        };
        attachDynamicModalEvents();


        // --- Slider Logic ---
        const sliderTrack = document.getElementById('ofertas-slider');
        const prevBtn = document.querySelector('.prev-btn');
        const nextBtn = document.querySelector('.next-btn');

        if (sliderTrack && prevBtn && nextBtn) {
            let currentIndex = 0;

            function updateSliderPosition() {
                const cards = sliderTrack.querySelectorAll('.slider-card');
                if (cards.length === 0) return;

                const cardWidth = cards[0].offsetWidth;
                const gap = parseInt(window.getComputedStyle(sliderTrack).gap) || 20;
                const moveAmount = cardWidth + gap;

                sliderTrack.style.transform = `translateX(-${currentIndex * moveAmount}px)`;
            }

            nextBtn.addEventListener('click', () => {
                const cards = sliderTrack.querySelectorAll('.slider-card');
                const containerWidth = sliderTrack.parentElement.offsetWidth;
                const cardWidth = cards[0].offsetWidth;
                const gap = parseInt(window.getComputedStyle(sliderTrack).gap) || 20;

                const visibleCards = Math.floor(containerWidth / (cardWidth + gap)) || 1;
                const maxIndex = cards.length - visibleCards;

                if (currentIndex < maxIndex) {
                    currentIndex++;
                    updateSliderPosition();
                } else {
                    currentIndex = 0; // loop back
                    updateSliderPosition();
                }
            });

            prevBtn.addEventListener('click', () => {
                const cards = sliderTrack.querySelectorAll('.slider-card');
                if (currentIndex > 0) {
                    currentIndex--;
                    updateSliderPosition();
                } else {
                    const containerWidth = sliderTrack.parentElement.offsetWidth;
                    const cardWidth = cards[0].offsetWidth;
                    const gap = parseInt(window.getComputedStyle(sliderTrack).gap) || 20;

                    const visibleCards = Math.floor(containerWidth / (cardWidth + gap)) || 1;
                    currentIndex = Math.max(0, cards.length - visibleCards);
                    updateSliderPosition(); // loop to end
                }
            });

            window.addEventListener('resize', () => {
                // Re-evaluate index on screen resize
                currentIndex = 0;
                updateSliderPosition();
            });

            // initial position update
            updateSliderPosition();
        }

        // --- Review Modal & Star Rating Logic ---
        const reviewModal = document.getElementById('reviewModal');
        const openReviewBtn = document.getElementById('openReviewBtn');
        const closeReviewModalBtn = document.querySelector('.close-review-modal');

        if (reviewModal && openReviewBtn && closeReviewModalBtn) {

            const closeReviewModal = () => {
                reviewModal.classList.remove('show');
                document.body.style.overflow = '';
                setTimeout(() => {
                    if (!reviewModal.classList.contains('show')) {
                        reviewModal.style.display = 'none';
                    }
                }, 300);
            };

            openReviewBtn.addEventListener('click', (e) => {
                e.preventDefault();
                reviewModal.style.display = 'flex';
                setTimeout(() => {
                    reviewModal.classList.add('show');
                }, 10);
                document.body.style.overflow = 'hidden';
            });

            closeReviewModalBtn.addEventListener('click', closeReviewModal);

            window.addEventListener('click', (e) => {
                if (e.target === reviewModal) {
                    closeReviewModal();
                }
            });

            // Star Rating Logic
            const stars = document.querySelectorAll('.star-rating i');
            const ratingInput = document.getElementById('ratingValue');

            stars.forEach(star => {
                star.addEventListener('mouseover', function () {
                    const hoverValue = this.getAttribute('data-rating');
                    stars.forEach(s => {
                        s.classList.remove('hover');
                        if (s.getAttribute('data-rating') <= hoverValue) {
                            s.classList.add('hover');
                        }
                    });
                });

                star.addEventListener('mouseout', function () {
                    stars.forEach(s => s.classList.remove('hover'));
                });

                star.addEventListener('click', function () {
                    const ratingValue = this.getAttribute('data-rating');
                    ratingInput.value = ratingValue;
                    stars.forEach(s => {
                        s.classList.remove('active', 'fas', 'far'); // Reset
                        if (s.getAttribute('data-rating') <= ratingValue) {
                            s.classList.add('active', 'fas'); // Fill star
                        } else {
                            s.classList.add('far'); // Empty star (if you use FontAwesome solid/regular)
                            // Note: Because we start with solid stars, we just rely on the 'active' class color change for simplicity.
                        }
                    });
                });
            });

            // Form Submit Logic
            const reviewForm = document.getElementById('reviewForm');
            if (reviewForm) {
                reviewForm.addEventListener('submit', (e) => {
                    e.preventDefault();

                    // Validate if stars were selected
                    if (ratingInput.value === "0") {
                        alert("Por favor, selecione uma nota nas estrelinhas!");
                        return;
                    }

                    // In a real app, send data to server here.
                    alert('Obrigado pela sua avaliação! Sua opinião foi enviada com sucesso.');
                    reviewForm.reset();
                    stars.forEach(s => s.classList.remove('active', 'hover'));
                    ratingInput.value = "0";
                    closeReviewModal();
                });
            }
        }

        // --- Parceiro Modal Logic ---
        const parceiroModal = document.getElementById('parceiroModal');
        const openParceiroBtns = document.querySelectorAll('.open-parceiro-modal');
        const closeParceiroModalBtn = document.querySelector('.close-parceiro-modal');

        if (parceiroModal && openParceiroBtns.length > 0 && closeParceiroModalBtn) {

            const closeParceiroModal = () => {
                parceiroModal.classList.remove('show');
                document.body.style.overflow = '';
                setTimeout(() => {
                    if (!parceiroModal.classList.contains('show')) {
                        parceiroModal.style.display = 'none';
                    }
                }, 300);
            };

            openParceiroBtns.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    parceiroModal.style.display = 'flex';
                    setTimeout(() => {
                        parceiroModal.classList.add('show');
                    }, 10);
                    document.body.style.overflow = 'hidden';
                });
            });

            closeParceiroModalBtn.addEventListener('click', closeParceiroModal);

            window.addEventListener('click', (e) => {
                if (e.target === parceiroModal) {
                    closeParceiroModal();
                }
            });

            // Form Submit Logic
            const parceiroForm = document.getElementById('parceiroForm');
            if (parceiroForm) {
                parceiroForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    alert('Pré-cadastro continuado com sucesso!');
                    parceiroForm.reset();
                    closeParceiroModal();
                });
            }
        }
    } // End of initSliderAndModals wrapper

});
