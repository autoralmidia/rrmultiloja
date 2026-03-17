document.addEventListener('DOMContentLoaded', () => {

    const isLoginPage = window.location.pathname.includes('login.html');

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

    let siteData = null;

    // Default data structure for RR Multiloja in case Firestore is empty
    const defaultData = {
        users: [
            { id: 1, username: 'rrmultiloja', pass: 'rrmultiloja2026' }
        ],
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

    // Main App Initialization
    async function initApp() {
        try {
            const docSnap = await docRef.get();
            if (docSnap.exists) {
                siteData = docSnap.data();
                if (!siteData.users) siteData.users = defaultData.users;
            } else {
                await docRef.set(defaultData);
                siteData = defaultData;
            }
        } catch (error) {
            console.error("Error loading Firebase data:", error);
            // Fallback to localstorage / default if internet issues
            siteData = JSON.parse(localStorage.getItem('rr_website_data')) || defaultData;
        }

        // Wait for data load before continuing logic
        runDashboardLogic();
    }

    initApp();

    function runDashboardLogic() {
        if (isLoginPage) {
            // If already logged in, redirect to dashboard
            if (sessionStorage.getItem('rr_admin_logged') === 'true') {
                window.location.href = 'index.html';
                return;
            }

            const loginForm = document.getElementById('loginForm');
            const loginError = document.getElementById('loginError');

            if (loginForm) {
                loginForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const user = document.getElementById('username').value.trim();
                    const pass = document.getElementById('password').value;

                    // Validate against localstorage users array
                    const validUser = siteData.users.find(u => u.username === user && u.pass === pass);

                    if (validUser) {
                        sessionStorage.setItem('rr_admin_logged', 'true');
                        sessionStorage.setItem('rr_admin_user', validUser.username); // Store who is logged
                        window.location.href = 'index.html';
                    } else {
                        loginError.style.display = 'block';
                        // Shake animation effect
                        loginForm.style.transform = 'translateX(-5px)';
                        setTimeout(() => loginForm.style.transform = 'translateX(5px)', 100);
                        setTimeout(() => loginForm.style.transform = 'translateX(0)', 200);
                    }
                });
            }
            return; // Stop execution for non-login elements
        }

        /* --- DASHBOARD LOGIC --- */

        // Auth Check
        if (sessionStorage.getItem('rr_admin_logged') !== 'true') {
            window.location.href = 'login.html';
            return;
        }

        // Set Welcome User Name
        const topBarUserSpan = document.querySelector('.user-info span');
        if (topBarUserSpan) {
            topBarUserSpan.innerText = sessionStorage.getItem('rr_admin_user') || 'RR Multiloja';
        }

        // Logout
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                sessionStorage.removeItem('rr_admin_logged');
                sessionStorage.removeItem('rr_admin_user');
                window.location.href = 'login.html';
            });
        }

        // Tabs Navigation
        const navItems = document.querySelectorAll('.nav-item');
        const tabContents = document.querySelectorAll('.tab-content');

        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                // Remove active from all
                navItems.forEach(nav => nav.classList.remove('active'));
                tabContents.forEach(tab => tab.classList.remove('active'));

                // Add active to clicked
                item.classList.add('active');
                const targetId = item.getAttribute('data-target');
                document.getElementById(targetId).classList.add('active');
            });
        });

        // --- Data Population & Management ---

        // 1. Textos
        const inputHeroTitle = document.getElementById('inputHeroTitle');
        const inputHeroSubtitle = document.getElementById('inputHeroSubtitle');
        const textsForm = document.getElementById('textsForm');

        if (inputHeroTitle && inputHeroSubtitle) {
            inputHeroTitle.value = siteData.hero.title;
            inputHeroSubtitle.value = siteData.hero.subtitle;
        }

        if (textsForm) {
            textsForm.addEventListener('submit', (e) => {
                e.preventDefault();
                siteData.hero.title = inputHeroTitle.value;
                siteData.hero.subtitle = inputHeroSubtitle.value;
                saveData(siteData);
                alert('Textos atualizados com sucesso!');
            });
        }

        // 2. Imagem Hero
        const inputHeroImage = document.getElementById('inputHeroImage');
        const heroImagePreview = document.getElementById('heroImagePreview');
        const heroImageForm = document.getElementById('heroImageForm');

        if (inputHeroImage && heroImagePreview) {
            inputHeroImage.value = siteData.hero.image;
            // Fix preview path relative to painel folder
            let previewPath = siteData.hero.image;
            if (previewPath.startsWith('img/')) previewPath = '../' + previewPath;
            heroImagePreview.src = previewPath;

            inputHeroImage.addEventListener('input', (e) => {
                let path = e.target.value;
                if (path.startsWith('img/')) path = '../' + path;
                heroImagePreview.src = path;
            });
        }

        if (heroImageForm) {
            heroImageForm.addEventListener('submit', (e) => {
                e.preventDefault();
                siteData.hero.image = inputHeroImage.value;
                saveData(siteData);
                alert('Imagem de capa atualizada com sucesso!');
            });
        }

        // 3. Ofertas
        const offersContainer = document.getElementById('offersListContainer');
        const statOfertasCount = document.getElementById('statOfertasCount');

        function renderOffers() {
            if (!offersContainer) return;

            offersContainer.innerHTML = '';
            statOfertasCount.innerText = `${siteData.ofertas.length} Cadastradas`;

            siteData.ofertas.forEach(offer => {
                let imgPath = offer.image;
                if (imgPath.startsWith('img/')) imgPath = '../' + imgPath;

                const offerEl = document.createElement('div');
                offerEl.className = 'offer-item';
                offerEl.innerHTML = `
                <div class="offer-item-content">
                    <img src="${imgPath}" alt="Thumb" class="offer-thumb">
                    <div class="offer-info">
                        <h4>${offer.title}</h4>
                        <p>${offer.desc}</p>
                    </div>
                </div>
                <div class="offer-actions">
                    <button class="btn-icon btn-edit" onclick="editOffer(${offer.id})" title="Editar"><i class="fas fa-pen"></i></button>
                    <button class="btn-icon btn-delete" onclick="deleteOffer(${offer.id})" title="Remover"><i class="fas fa-trash"></i></button>
                </div>
            `;
                offersContainer.appendChild(offerEl);
            });
        }

        // Initial render
        renderOffers();

        // Modal Offers Logic
        const offerModal = document.getElementById('offerModal');
        const addOfferBtn = document.getElementById('addOfferBtn');
        const closeOfferModal = document.querySelector('.close-offer-modal');
        const offerForm = document.getElementById('offerForm');

        function openModalForEdit(offer = null) {
            if (offer) {
                document.getElementById('offerModalTitle').innerText = 'Editar Oferta';
                document.getElementById('offerId').value = offer.id;
                document.getElementById('offerImage').value = offer.image;
                document.getElementById('offerTitle').value = offer.title;
                document.getElementById('offerDesc').value = offer.desc;
                document.getElementById('offerPrice').value = offer.price;
            } else {
                document.getElementById('offerModalTitle').innerText = 'Nova Oferta';
                offerForm.reset();
                document.getElementById('offerId').value = '';
            }

            offerModal.style.display = 'flex';
            setTimeout(() => offerModal.classList.add('show'), 10);
        }

        if (addOfferBtn) {
            addOfferBtn.addEventListener('click', () => openModalForEdit(null));
        }

        if (closeOfferModal) {
            closeOfferModal.addEventListener('click', () => {
                offerModal.classList.remove('show');
                setTimeout(() => offerModal.style.display = 'none', 300);
            });
        }

        if (offerForm) {
            offerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const id = document.getElementById('offerId').value;

                const newOffer = {
                    id: id ? parseInt(id) : Date.now(), // Generate rough unique ID if new
                    image: document.getElementById('offerImage').value,
                    title: document.getElementById('offerTitle').value,
                    desc: document.getElementById('offerDesc').value,
                    price: document.getElementById('offerPrice').value
                };

                if (id) {
                    // Update existing
                    const index = siteData.ofertas.findIndex(o => o.id === parseInt(id));
                    if (index !== -1) siteData.ofertas[index] = newOffer;
                } else {
                    // Add new
                    siteData.ofertas.push(newOffer);
                }

                saveData(siteData);
                renderOffers();

                offerModal.classList.remove('show');
                setTimeout(() => offerModal.style.display = 'none', 300);
            });
        }

        // Expose functions to global scope for inline onclick handlers
        window.editOffer = function (id) {
            const offer = siteData.ofertas.find(o => o.id === id);
            if (offer) openModalForEdit(offer);
        };

        window.deleteOffer = function (id) {
            if (confirm('Tem certeza que deseja remover esta oferta?')) {
                siteData.ofertas = siteData.ofertas.filter(o => o.id !== id);
                saveData(siteData);
                renderOffers();
            }
        };

        /* --- USERS LOGIC --- */
        const usersContainer = document.getElementById('usersListContainer');
        const userModal = document.getElementById('userModal');
        const addUserBtn = document.getElementById('addUserBtn');
        const closeUserModal = document.querySelector('.close-user-modal');
        const userForm = document.getElementById('userForm');

        function renderUsers() {
            if (!usersContainer) return;
            usersContainer.innerHTML = '';

            siteData.users.forEach(u => {
                const isSelf = u.username === sessionStorage.getItem('rr_admin_user');

                const userEl = document.createElement('div');
                userEl.className = 'offer-item'; // reuse styling class
                userEl.innerHTML = `
                <div class="offer-item-content">
                    <div class="avatar" style="width:50px; height:50px;"><i class="fas fa-user"></i></div>
                    <div class="offer-info">
                        <h4 style="font-size: 1.1rem; margin-bottom: 0;">${u.username} ${isSelf ? ' <span style="font-size:0.8rem; color:var(--primary); font-weight:normal;">(Você)</span>' : ''}</h4>
                        <p>Administrador</p>
                    </div>
                </div>
                <div class="offer-actions">
                    ${siteData.users.length > 1 && !isSelf ? `<button class="btn-icon btn-delete" onclick="deleteUser('${u.username}')" title="Remover Usuário"><i class="fas fa-trash"></i></button>` : ''}
                </div>
            `;
                usersContainer.appendChild(userEl);
            });
        }
        renderUsers();

        if (addUserBtn) {
            addUserBtn.addEventListener('click', () => {
                userForm.reset();
                userModal.style.display = 'flex';
                setTimeout(() => userModal.classList.add('show'), 10);
            });
        }

        if (closeUserModal) {
            closeUserModal.addEventListener('click', () => {
                userModal.classList.remove('show');
                setTimeout(() => userModal.style.display = 'none', 300);
            });
        }

        if (userForm) {
            userForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const rawUser = document.getElementById('newUsername').value.trim();
                const pass = document.getElementById('newUserPassword').value;

                // Remove spaces from username
                const newU = rawUser.replace(/\s+/g, '').toLowerCase();

                if (pass.length < 6) {
                    alert('A senha deve ter pelo menos 6 caracteres.');
                    return;
                }

                if (siteData.users.find(u => u.username === newU)) {
                    alert('Este nome de usuário já existe!');
                    return;
                }

                siteData.users.push({ id: Date.now(), username: newU, pass: pass });
                saveData(siteData);
                renderUsers();

                userModal.classList.remove('show');
                setTimeout(() => userModal.style.display = 'none', 300);
                alert('Usuário cadastrado com sucesso!');
            });
        }

        window.deleteUser = function (username) {
            if (confirm(`Tem certeza que deseja remover o usuário "${username}"?`)) {
                siteData.users = siteData.users.filter(u => u.username !== username);
                saveData(siteData);
                renderUsers();
            }
        };

        function reloadPreview() {
            const iframe = document.getElementById('sitePreview');
            if (iframe) {
                iframe.src = iframe.src;
            }
        }

        // Handle Local Image Upload to Base64
        function handleImageUpload(fileInputId, targetInputId, previewId = null) {
            const fileInput = document.getElementById(fileInputId);
            const targetInput = document.getElementById(targetInputId);
            const previewImg = previewId ? document.getElementById(previewId) : null;

            if (fileInput && targetInput) {
                fileInput.addEventListener('change', function (e) {
                    const file = e.target.files[0];
                    if (file) {
                        // Quick check for excessive size if needed, but modern browsers handle ok
                        const reader = new FileReader();
                        reader.onload = function (event) {
                            const base64String = event.target.result;
                            targetInput.value = base64String;
                            if (previewImg) previewImg.src = base64String;
                        };
                        reader.readAsDataURL(file);
                    }
                });
            }
        }

        // Attach upload handlers
        handleImageUpload('heroImageUpload', 'inputHeroImage', 'heroImagePreview');
        handleImageUpload('offerImageUpload', 'offerImage');

        // Helper function to save
        function saveData(data) {
            // Save to Firebase
            docRef.set(data).then(() => {
                // Also keep local backup
                localStorage.setItem('rr_website_data', JSON.stringify(data));
                reloadPreview();
            }).catch((error) => {
                console.error("Error writing document: ", error);
                alert("Erro ao salvar online. Verifique conexão.");
            });
        }

    } // End of runDashboardLogic

});
