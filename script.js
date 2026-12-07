/* ==========================================================================
   MIO BAGS - E-COMMERCE JS LOGIC
   ========================================================================== */

/* ==========================================================================
   MIO CUSTOM PREMIUM POPUPS & TOAST SYSTEM
   ========================================================================== */
function injectCustomPopupStyles() {
    const styleId = 'custom-popup-styles';
    if (document.getElementById(styleId)) return;

    const style = document.createElement('style');
    style.id = styleId;
    style.innerHTML = `
        /* Custom Toast Styles */
        .mio-toast-container {
            position: fixed;
            top: 24px;
            right: 24px;
            z-index: 999999;
            display: flex;
            flex-direction: column;
            gap: 12px;
            pointer-events: none;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        }
        .mio-toast {
            min-width: 300px;
            max-width: 400px;
            padding: 16px 20px;
            border-radius: 16px;
            background: rgba(255, 255, 255, 0.85);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(0, 0, 0, 0.08);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
            color: #1d1d1f;
            font-size: 14px;
            line-height: 1.4;
            display: flex;
            align-items: center;
            gap: 12px;
            pointer-events: auto;
            animation: mio-toast-slide-in 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            transition: all 0.3s ease;
        }
        .mio-toast.fade-out {
            opacity: 0;
            transform: translateY(-10px) scale(0.95);
        }
        .mio-toast-icon {
            flex-shrink: 0;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
        }
        .mio-toast-success .mio-toast-icon {
            background: rgba(48, 209, 88, 0.15);
            color: #30d158;
        }
        .mio-toast-error .mio-toast-icon {
            background: rgba(255, 69, 58, 0.15);
            color: #ff453a;
        }
        .mio-toast-info .mio-toast-icon {
            background: rgba(10, 132, 255, 0.15);
            color: #0a84ff;
        }

        /* Custom Confirm Modal Styles */
        .mio-confirm-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.4);
            backdrop-filter: blur(15px);
            -webkit-backdrop-filter: blur(15px);
            z-index: 999998;
            display: flex;
            justify-content: center;
            align-items: center;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1);
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        }
        .mio-confirm-overlay.active {
            opacity: 1;
            pointer-events: auto;
        }
        .mio-confirm-card {
            background: #ffffff;
            border: 1px solid rgba(0, 0, 0, 0.08);
            border-radius: 24px;
            width: 90%;
            max-width: 440px;
            padding: 28px;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
            transform: scale(0.9) translateY(10px);
            transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
            color: #1d1d1f;
        }
        .mio-confirm-overlay.active .mio-confirm-card {
            transform: scale(1) translateY(0);
        }
        .mio-confirm-title {
            font-size: 18px;
            font-weight: 700;
            color: inherit;
            margin: 0 0 12px 0;
        }
        .mio-confirm-message {
            font-size: 14px;
            color: inherit;
            opacity: 0.7;
            line-height: 1.5;
            margin: 0 0 24px 0;
        }
        .mio-confirm-buttons {
            display: flex;
            justify-content: flex-end;
            gap: 12px;
        }
        .mio-confirm-btn {
            padding: 12px 20px;
            border-radius: 12px;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            border: none;
            transition: all 0.2s ease;
        }
        .mio-confirm-btn-cancel {
            background: rgba(0, 0, 0, 0.05);
            color: inherit;
            border: 1px solid rgba(0, 0, 0, 0.08);
        }
        .mio-confirm-btn-cancel:hover {
            background: rgba(0, 0, 0, 0.08);
        }
        .mio-confirm-btn-confirm {
            background: #ff453a;
            color: #fff;
        }
        .mio-confirm-btn-confirm:hover {
            background: #ff6961;
        }

        @keyframes mio-toast-slide-in {
            from {
                opacity: 0;
                transform: translateX(50px) scale(0.95);
            }
            to {
                opacity: 1;
                transform: translateX(0) scale(1);
            }
        }

        /* Search Suggestions Dropdown Styling */
        .search-suggestions-dropdown {
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(0, 0, 0, 0.08);
            border-radius: 16px;
            margin-top: 10px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
            max-height: 480px;
            overflow-y: auto;
            z-index: 10000;
            display: none;
            flex-direction: column;
            padding: 16px 0;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            text-align: left;
        }
        .search-suggestions-dropdown.active {
            display: flex;
        }
        .suggestions-section {
            padding: 0 16px;
            margin-bottom: 12px;
        }
        .suggestions-section:last-child {
            margin-bottom: 0;
        }
        .suggestions-header {
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            color: #86868b;
            letter-spacing: 0.05em;
            margin-bottom: 8px;
            padding-left: 4px;
        }
        .suggestion-item {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 8px;
            border-radius: 10px;
            cursor: pointer;
            transition: all 0.2s ease;
            text-decoration: none;
            color: inherit;
        }
        .suggestion-item:hover {
            background: rgba(0, 0, 0, 0.04);
        }
        .suggestion-thumb {
            width: 48px !important;
            height: 48px !important;
            max-width: 48px !important;
            max-height: 48px !important;
            border-radius: 8px !important;
            object-fit: cover !important;
            background: #f5f5f7 !important;
            flex-shrink: 0 !important;
        }
        .suggestion-info {
            flex-grow: 1;
            min-width: 0;
        }
        .suggestion-name {
            font-size: 13.5px;
            font-weight: 600;
            color: #1d1d1f;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .suggestion-meta {
            font-size: 11px;
            color: #86868b;
            margin-top: 2px;
        }
        .suggestion-price {
            font-size: 13px;
            font-weight: 700;
            color: #ff5533;
            flex-shrink: 0;
        }

        /* Search Results Overlay Modal Styling */
        .search-results-modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.4);
            backdrop-filter: blur(25px);
            -webkit-backdrop-filter: blur(25px);
            z-index: 999990;
            display: flex;
            justify-content: center;
            align-items: center;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }
        .search-results-modal-overlay.active {
            opacity: 1;
            visibility: visible;
        }
        .search-results-card {
            background: rgba(255, 255, 255, 0.9);
            border: 1px solid rgba(0, 0, 0, 0.08);
            border-radius: 28px;
            width: 90%;
            max-width: 920px;
            max-height: 80vh;
            display: flex;
            flex-direction: column;
            overflow: hidden;
            padding: 24px;
            box-shadow: 0 30px 70px rgba(0, 0, 0, 0.25);
            transform: scale(0.95) translateY(10px);
            transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .search-results-modal-overlay.active .search-results-card {
            transform: scale(1) translateY(0);
        }
        .search-results-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 20px;
            border-bottom: 1px solid rgba(0, 0, 0, 0.05);
            padding-bottom: 16px;
        }
        .search-results-title {
            font-size: 22px;
            font-weight: 750;
            color: #1d1d1f;
            margin: 0 0 4px 0;
            letter-spacing: -0.02em;
        }
        .search-results-count {
            font-size: 13px;
            color: #86868b;
            font-weight: 500;
        }
        .search-results-close-btn {
            background: rgba(0, 0, 0, 0.05);
            border: none;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #1d1d1f;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .search-results-close-btn:hover {
            background: rgba(0, 0, 0, 0.1);
            transform: scale(1.05);
        }
        .search-results-body {
            overflow-y: auto;
            flex-grow: 1;
            padding-right: 4px;
        }
        
        /* Compact Product Cards Grid */
        .search-results-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
            gap: 20px;
            padding: 4px;
        }
        .compact-product-card {
            background: #ffffff;
            border: 1px solid rgba(0, 0, 0, 0.04);
            border-radius: 18px;
            padding: 12px;
            display: flex;
            flex-direction: column;
            gap: 10px;
            cursor: pointer;
            transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.01);
        }
        .compact-product-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 12px 24px rgba(0, 0, 0, 0.06);
            border-color: rgba(0, 0, 0, 0.08);
        }
        .compact-product-image {
            width: 100%;
            height: 140px;
            object-fit: cover;
            border-radius: 12px;
            background: #f5f5f7;
            transition: transform 0.3s ease;
        }
        .compact-product-card:hover .compact-product-image {
            transform: scale(1.03);
        }
        .compact-product-info {
            display: flex;
            flex-direction: column;
            flex-grow: 1;
        }
        .compact-product-category {
            font-size: 10.5px;
            text-transform: uppercase;
            font-weight: 700;
            color: #86868b;
            letter-spacing: 0.05em;
            margin-bottom: 4px;
        }
        .compact-product-name {
            font-size: 13px;
            font-weight: 600;
            color: #1d1d1f;
            line-height: 1.4;
            height: 36px;
            overflow: hidden;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
        }
        .compact-product-price {
            font-size: 14px;
            font-weight: 700;
            color: #ff5533;
        }
        .compact-product-view-btn {
            background: rgba(0, 0, 0, 0.03);
            border: 1px solid rgba(0, 0, 0, 0.05);
            padding: 6px 12px;
            border-radius: 10px;
            font-size: 11px;
            font-weight: 600;
            color: #1d1d1f;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .compact-product-card:hover .compact-product-view-btn {
            background: #1d1d1f;
            color: #ffffff;
            border-color: #1d1d1f;
        }
    `;
    document.head.appendChild(style);
}

function showToast(message, type = 'success') {
    injectCustomPopupStyles();

    let container = document.querySelector('.mio-toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'mio-toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `mio-toast mio-toast-${type}`;
    
    let iconSvg = '';
    if (type === 'success') {
        iconSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    } else if (type === 'error') {
        iconSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
    } else {
        iconSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;
    }

    toast.innerHTML = `
        <div class="mio-toast-icon">${iconSvg}</div>
        <div class="mio-toast-message">${message}</div>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => {
            toast.remove();
            if (container.children.length === 0) {
                container.remove();
            }
        }, 300);
    }, 3500);
}

function showConfirm(message, title = 'Onay Gerekli') {
    return new Promise((resolve) => {
        injectCustomPopupStyles();

        const overlay = document.createElement('div');
        overlay.className = 'mio-confirm-overlay';
        overlay.innerHTML = `
            <div class="mio-confirm-card">
                <h4 class="mio-confirm-title">${title}</h4>
                <p class="mio-confirm-message">${message}</p>
                <div class="mio-confirm-buttons">
                    <button class="mio-confirm-btn mio-confirm-btn-cancel" id="mio-confirm-btn-no">İptal</button>
                    <button class="mio-confirm-btn mio-confirm-btn-confirm" id="mio-confirm-btn-yes">Evet, Devam Et</button>
                </div>
            </div>
        `;

        document.body.appendChild(overlay);
        
        overlay.offsetHeight;
        overlay.classList.add('active');

        const btnYes = overlay.querySelector('#mio-confirm-btn-yes');
        const btnNo = overlay.querySelector('#mio-confirm-btn-no');

        function cleanUp(result) {
            overlay.classList.remove('active');
            setTimeout(() => {
                overlay.remove();
                resolve(result);
            }, 300);
        }

        btnYes.addEventListener('click', () => cleanUp(true));
        btnNo.addEventListener('click', () => cleanUp(false));
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) cleanUp(false);
        });
    });
}

function maskName(fullName) {
    if (!fullName) return 'Gizli Kullanıcı';
    const parts = fullName.trim().split(/\s+/);
    if (parts.length === 1) return parts[0];
    const firstName = parts.slice(0, -1).join(' ');
    const lastName = parts[parts.length - 1];
    return `${firstName} ${lastName.charAt(0).toUpperCase()}.`;
}

function showSearchResultsModal(query) {
    injectCustomPopupStyles(); // ensure CSS is loaded
    
    // Close suggestions dropdown
    const suggestionsDropdown = document.getElementById('search-suggestions');
    if (suggestionsDropdown) suggestionsDropdown.classList.remove('active');

    // Close navbar search overlay
    const searchOverlay = document.getElementById('search-overlay');
    if (searchOverlay) searchOverlay.classList.remove('active');

    // Create modal element if not exists
    let modal = document.getElementById('search-results-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'search-results-modal';
        modal.className = 'search-results-modal-overlay';
        document.body.appendChild(modal);
    }

    const cleanQuery = query.toLowerCase().trim();
    const matches = appState.products.filter(p => 
        p.name.toLowerCase().includes(cleanQuery) || 
        p.category.toLowerCase().includes(cleanQuery) ||
        (p.description && p.description.toLowerCase().includes(cleanQuery))
    );

    let html = `
        <div class="search-results-card">
            <header class="search-results-header">
                <div>
                    <h3 class="search-results-title">"${query}" için Arama Sonuçları</h3>
                    <span class="search-results-count">${matches.length} ürün bulundu</span>
                </div>
                <button class="search-results-close-btn" id="search-results-close-btn" aria-label="Kapat">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
            </header>
            <div class="search-results-body">
    `;

    if (matches.length === 0) {
        html += `
            <div style="padding: 60px 20px; text-align: center; color: #86868b;">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin-bottom: 16px; opacity: 0.5;"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                <div style="font-size: 16px; font-weight: 600; color: #1d1d1f; margin-bottom: 6px;">Eşleşen Ürün Bulunamadı</div>
                <p style="font-size: 13px; margin: 0;">Lütfen farklı anahtar kelimeler kullanarak tekrar deneyin.</p>
            </div>
        `;
    } else {
        html += `<div class="search-results-grid">`;
        matches.forEach(p => {
            const priceFormatted = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', minimumFractionDigits: 0 }).format(p.price);
            html += `
                <div class="compact-product-card" data-id="${p.id}">
                    <div style="position: relative; overflow: hidden; border-radius: 12px;">
                        <img class="compact-product-image" src="${p.image}" alt="${p.name}">
                    </div>
                    <div class="compact-product-info">
                        <div class="compact-product-category">${p.category}</div>
                        <div class="compact-product-name">${p.name}</div>
                        <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 6px;">
                            <div class="compact-product-price">${priceFormatted}</div>
                            <button class="compact-product-view-btn">İncele</button>
                        </div>
                    </div>
                </div>
            `;
        });
        html += `</div>`;
    }

    html += `
            </div>
        </div>
    `;

    modal.innerHTML = html;
    
    // Trigger reflow
    modal.offsetHeight;
    modal.classList.add('active');

    // Bind event listeners
    const closeBtn = modal.querySelector('#search-results-close-btn');
    const closeHandler = () => {
        modal.classList.remove('active');
    };
    closeBtn.addEventListener('click', closeHandler);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeHandler();
    });

    // Product card click listeners
    modal.querySelectorAll('.compact-product-card').forEach(card => {
        card.addEventListener('click', () => {
            const pId = card.getAttribute('data-id');
            const product = appState.products.find(p => p.id === pId);
            if (product) {
                closeHandler();
                setTimeout(() => {
                    openProductDetailModal(product);
                }, 300);
            }
        });
    });
}

// Local Storage Mock Database for Demo/Offline Mode when the backend server is unreachable
function handleMockApi(endpoint, options) {
    console.warn(`[Mio Demo Mode] Intercepted API call to ${endpoint}`);
    const method = (options.method || 'GET').toUpperCase();
    const body = options.body ? JSON.parse(options.body) : null;

    // Helper to get/set localStorage collections
    const getStorage = (key) => JSON.parse(localStorage.getItem(`mio_mock_${key}`)) || [];
    const setStorage = (key, data) => localStorage.setItem(`mio_mock_${key}`, JSON.stringify(data));

    // Initialize mock users if not present
    if (!localStorage.getItem('mio_mock_users')) {
        setStorage('users', [
            { id: 1, username: 'demo', email: 'demo@miostore.com', password: 'demo' },
            { id: 2, username: 'admin', email: 'admin@miostore.com', password: 'mio' }
        ]);
    }

    // Parse clean endpoint path and queries
    const cleanEndpoint = endpoint.split('?')[0];
    const urlQuery = endpoint.split('?')[1] || '';
    const queryParams = new URLSearchParams(urlQuery);

    // 1. Auth: Login
    if (cleanEndpoint === '/auth/login' && method === 'POST') {
        const users = getStorage('users');
        const user = users.find(u => u.email === body.email && u.password === body.password);
        if (user) {
            return { user: { id: user.id, username: user.username, email: user.email } };
        } else {
            throw new Error("E-posta veya şifre hatalı! (Demo hesap: demo@miostore.com şifre: demo)");
        }
    }

    // 2. Auth: Register
    if (cleanEndpoint === '/auth/register' && method === 'POST') {
        const users = getStorage('users');
        if (users.some(u => u.email === body.email)) {
            throw new Error("Bu e-posta adresi zaten kayıtlı!");
        }
        const newUser = {
            id: users.length + 1,
            username: body.username,
            email: body.email,
            password: body.password
        };
        users.push(newUser);
        setStorage('users', users);
        return { message: "Kayıt başarılı", user: { id: newUser.id, username: newUser.username, email: newUser.email } };
    }

    // 3. Auth: Google Login
    if (cleanEndpoint === '/auth/google' && method === 'POST') {
        const users = getStorage('users');
        let user = users.find(u => u.email === body.email);
        if (!user) {
            user = {
                id: users.length + 1,
                username: body.name.toLowerCase().replace(/\s+/g, '_'),
                email: body.email,
                password: 'google-oauth-dummy'
            };
            users.push(user);
            setStorage('users', users);
        }
        return { user: { id: user.id, username: user.username, email: user.email } };
    }

    // 4. Cart
    if (cleanEndpoint === '/cart') {
        const carts = getStorage('carts') || {};
        
        if (method === 'GET') {
            const uId = queryParams.get('userId');
            return carts[uId] || [];
        }
        
        if (method === 'POST') {
            const { userId, productId, quantity } = body;
            if (!carts[userId]) carts[userId] = [];
            const existing = carts[userId].find(item => item.productId === productId);
            if (existing) {
                existing.quantity = quantity;
            } else {
                carts[userId].push({ productId, quantity });
            }
            setStorage('carts', carts);
            return { message: "Sepet güncellendi" };
        }
    }
    
    if (cleanEndpoint.startsWith('/cart/')) {
        const carts = getStorage('carts') || {};
        const parts = cleanEndpoint.split('/');
        const productId = parts[2];
        const uId = queryParams.get('userId');
        
        if (method === 'DELETE') {
            if (carts[uId]) {
                carts[uId] = carts[uId].filter(item => item.productId !== productId);
            }
            setStorage('carts', carts);
            return { message: "Ürün sepetten silindi" };
        }
    }
    
    if (cleanEndpoint === '/cart/clear' && method === 'POST') {
        const carts = getStorage('carts') || {};
        const { userId } = body;
        carts[userId] = [];
        setStorage('carts', carts);
        return { message: "Sepet temizlendi" };
    }

    // 5. Favorites
    if (cleanEndpoint === '/favorites') {
        const favs = getStorage('favorites') || {};
        if (method === 'GET') {
            const uId = queryParams.get('userId');
            return favs[uId] || [];
        }
        if (method === 'POST') {
            const { userId, productId } = body;
            if (!favs[userId]) favs[userId] = [];
            if (!favs[userId].includes(productId)) {
                favs[userId].push(productId);
            }
            setStorage('favorites', favs);
            return { message: "Favorilere eklendi" };
        }
    }
    
    if (cleanEndpoint.startsWith('/favorites/')) {
        const favs = getStorage('favorites') || {};
        const parts = cleanEndpoint.split('/');
        const productId = parts[2];
        const uId = queryParams.get('userId');
        
        if (method === 'DELETE') {
            if (favs[uId]) {
                favs[uId] = favs[uId].filter(id => id !== productId);
            }
            setStorage('favorites', favs);
            return { message: "Favorilerden silindi" };
        }
    }

    // 6. Orders
    if (cleanEndpoint === '/orders') {
        const orders = getStorage('orders') || [];
        if (method === 'GET') {
            const uId = queryParams.get('userId');
            return orders.filter(o => o.user_id == uId);
        }
        if (method === 'POST') {
            const newOrder = {
                id: orders.length + 1,
                user_id: body.userId,
                total_price: body.totalPrice,
                status: 'Hazırlanıyor',
                created_at: new Date().toISOString(),
                items: body.items
            };
            orders.push(newOrder);
            setStorage('orders', orders);
            return { message: "Sipariş alındı", order: newOrder };
        }
    }

    // 7. Fallbacks
    if (cleanEndpoint.startsWith('/products')) {
        return appState.products;
    }
    
    if (cleanEndpoint.startsWith('/reviews')) {
        return [];
    }

    return {};
}

// Helper fetch wrapper with automatic port failover (5000 -> 5001) for local development and relative path support for Netlify production
async function apiFetch(endpoint, options = {}) {
    // Check if we are running in local environment
    const isLocal = window.location.hostname === "localhost" || 
                    window.location.hostname === "127.0.0.1" || 
                    window.location.hostname === "::1" ||
                    window.location.hostname === "";

    if (!isLocal) {
        try {
            // Production: Use relative URL path. Netlify redirects will route '/api/*' to the live backend server.
            const prodUrl = `/api${endpoint}`;
            const response = await fetch(prodUrl, options);
            if (!response.ok) {
                const data = await response.json().catch(() => ({}));
                throw new Error(data.error || `HTTP Hata Kodu: ${response.status}`);
            }
            return await response.json();
        } catch (prodErr) {
            console.warn(`[Mio Production] API call to ${endpoint} failed:`, prodErr.message);
            return handleMockApi(endpoint, options);
        }
    }

    let response;
    let response5000;
    try {
        response5000 = await fetch(`/api${endpoint}`, options);
        if (response5000.ok) {
            response = response5000;
        } else {
            // Port 5000 returned an error status (like 403/404). Trigger fallback first.
            throw new Error("Trigger fallback");
        }
    } catch (err1) {
        try {
            response = await fetch(`/api${endpoint}`, options);
        } catch (err2) {
            // Port 5001 is offline, use port 5000's response if we got one.
            if (response5000) {
                response = response5000;
            } else {
                console.warn(`[Mio Local] API call to ${endpoint} failed:`, err2.message);
                return handleMockApi(endpoint, options);
            }
        }
    }

    if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || `HTTP Hata Kodu: ${response.status}`);
    }
    return await response.json();
}


// Global Application State
let appState = {
    products: [],
    cart: localStorage.getItem('mio_bags_user') ? (JSON.parse(localStorage.getItem('mio_bags_cart')) || []) : [],
    appliedCoupon: null,
    couponDiscountValue: 0,
    couponDiscountType: 'flat',
    wishlist: JSON.parse(localStorage.getItem('mio_bags_wishlist')) || [],
    user: JSON.parse(localStorage.getItem('mio_bags_user')) || null,
    orders: JSON.parse(localStorage.getItem('mio_bags_orders')) || [],
    currentView: 'home', // 'home' or 'category'
    currentCategorySlug: '',
    activeFilters: {
        priceMax: 25000,
        materials: [],
        colors: [],
        ratings: []
    },
    currentSort: 'default',
    searchQuery: '',
    // Mock user reviews in-memory storage, indexed by product ID
    productReviews: {}
};

// Turkish Color Mapper for Dynamic CSS Bag Generator
const colorMap = {
    "siyah": "#242427",
    "gece siyahı": "#18181b",
    "karbon siyah": "#27272a",
    "siyah camo": "#3f3f46",
    "lacivert": "#1e3a8a",
    "koyu gri": "#4b5563",
    "antrasit": "#374151",
    "asfalt grisi": "#4b5563",
    "kül grisi": "#6b7280",
    "slate gri": "#475569",
    "metalik gri": "#94a3b8",
    "bulut grisi": "#cbd5e1",
    "gri melanj": "#94a3b8",
    "taba": "#c2410c",
    "kahverengi": "#78350f",
    "koyu kahve": "#451a03",
    "konyak kahve": "#5c1d02",
    "fındık kabuğu": "#854d0e",
    "karamel": "#b45309",
    "bej": "#fef08a",
    "açık bej": "#fef9c3",
    "naturel": "#eab308",
    "naturel altın": "#eab308",
    "ekru": "#fefaf0",
    "krem": "#fffbeb",
    "krem beyazı": "#fefaf0",
    "ekru / bej": "#faf5e6",
    "bordo": "#991b1b",
    "bordo / maun": "#7f1d1d",
    "kırmızı": "#dc2626",
    "haki": "#3f6212",
    "haki yeşil": "#4d7c0f",
    "asker yeşili": "#3f6212",
    "zeytin yeşili": "#166534",
    "yeşil": "#15803d",
    "yaprak desenli": "#16a34a",
    "turkuaz": "#0d9488",
    "mavi": "#2563eb",
    "açık mavi": "#60a5fa",
    "lila": "#c084fc",
    "lilac": "#d8b4fe",
    "pembe": "#f472b6",
    "pudra pembe": "#fbcfe8",
    "neon sarı": "#eab308",
    "neon turuncu": "#ea580c",
    "neon pembe": "#db2777",
    "gümüş": "#94a3b8",
    "metalik gümüş": "#e2e8f0",
    "hologram gümüş": "#f1f5f9",
    "safir mavisi": "#1d4ed8",
    "hardal sarısı": "#ca8a04",
    "kiremit": "#c2410c",
    "kiremit kahve": "#9a3412"
};

// Return a beautiful CSS-drawn bag representation matching the product's category and color
function generateCssBagHtml(product, containerType = 'thumb') {
    const mainColorName = product.specifications.color.toLowerCase().split(' / ')[0].trim();
    const bagColor = colorMap[mainColorName] || '#c5a880'; // default gold if not found
    
    // Determine handle style based on category
    let handleStyle = '';
    let bodyStyle = '';
    let accentStyle = '';
    
    if (product.category_slug === 'plaj-cantalari') {
        // Straw/jute woven look
        handleStyle = `border: 6px solid #d97706; border-radius: 50% 50% 0 0; border-bottom: none; width: 50%; height: 40px; top: -25px;`;
        bodyStyle = `background: repeating-linear-gradient(45deg, ${bagColor}, ${bagColor} 8px, #d97706 8px, #d97706 16px); border-radius: 4px 4px 20px 20px;`;
        accentStyle = `background-color: #b45309; width: 80%; height: 8px; top: 15px; left: 10%; border-radius: 2px;`;
    } else if (product.category_slug === 'bilgisayar-cantalari' || product.category_slug === 'okul-cantalari') {
        // Backpack shape
        handleStyle = `background-color: #27272a; width: 30%; height: 10px; border-radius: 5px 5px 0 0; top: -8px; left: 35%;`;
        bodyStyle = `background-color: ${bagColor}; border-radius: 12px 12px 6px 6px; box-shadow: inset 0 -15px 0 rgba(0,0,0,0.1);`;
        accentStyle = `background-color: rgba(255,255,255,0.15); width: 80%; height: 40%; bottom: 10%; left: 10%; border-radius: 4px; border: 1px dashed rgba(0,0,0,0.2);`;
    } else if (product.category_slug === 'ofis-cantalari' || product.category_slug === 'premium-segment') {
        // Elegant briefcase / structured purse
        handleStyle = `border: 8px solid #27272a; border-radius: 15px 15px 0 0; border-bottom: none; width: 40%; height: 35px; top: -20px; left: 30%;`;
        bodyStyle = `background: linear-gradient(135deg, ${bagColor} 0%, rgba(0,0,0,0.15) 100%), ${bagColor}; border-radius: 6px 6px 12px 12px;`;
        accentStyle = `background-color: #d4af37; width: 20px; height: 20px; border-radius: 50%; top: 30%; left: calc(50% - 10px); border: 2px solid #27272a;`;
    } else {
        // Casual / Trend (slouchy or mini bag)
        handleStyle = `border: 5px solid ${bagColor}; border-radius: 50% 50% 0 0; border-bottom: none; width: 70%; height: 50px; top: -35px; left: 15%;`;
        bodyStyle = `background-color: ${bagColor}; border-radius: 10px 10px 30px 30px;`;
        accentStyle = `background-color: #fff; opacity: 0.2; width: 90%; height: 20px; top: 10px; left: 5%; border-radius: 50%;`;
    }
    
    // Scale according to containerType (thumb vs detail view)
    const isDetail = containerType === 'detail';
    const wrapperClass = isDetail ? 'css-bag-detail' : 'css-bag-thumb';
    
    return `
        <div class="${wrapperClass}" style="position: relative; width: ${isDetail ? '160px' : '100px'}; height: ${isDetail ? '170px' : '110px'}; margin-top: ${isDetail ? '30px' : '20px'};">
            <div style="position: absolute; left: 0; right: 0; margin: 0 auto; ${handleStyle}"></div>
            <div style="position: absolute; bottom: 0; width: 100%; height: 80%; border: 2px solid #18181b; box-shadow: 0 4px 10px rgba(0,0,0,0.1); ${bodyStyle}">
                <div style="position: absolute; ${accentStyle}"></div>
            </div>
        </div>
    `;
}

// Synchronize user cart and wishlist data from PostgreSQL on login load
async function syncUserSessionData() {
    if (!appState.user || !appState.user.id) return;
    try {
        const dbCart = await apiFetch(`/cart?userId=${appState.user.id}`);
        appState.cart = dbCart.map(item => {
            const product = appState.products.find(p => p.id === item.id);
            return {
                id: item.id,
                name: product ? product.name : 'Mio Çanta',
                price: product ? product.price : 0,
                category: product ? product.category : '',
                category_slug: product ? product.category_slug : '',
                quantity: item.quantity,
                productRef: product
            };
        });
        localStorage.setItem('mio_bags_cart', JSON.stringify(appState.cart));
        
        appState.wishlist = await apiFetch(`/favorites?userId=${appState.user.id}`);
        localStorage.setItem('mio_bags_wishlist', JSON.stringify(appState.wishlist));
    } catch (err) {
        console.warn("Could not sync session data with database on load:", err.message);
    }
}

// Synchronize static HTML product cards on landing page and shop pages with database values
function syncStaticComponents() {
    // 1. Sync store hero cards (shop.html, category.html)
    document.querySelectorAll('.store-hero-card').forEach(card => {
        const productId = card.getAttribute('data-id');
        const product = appState.products.find(p => p.id === productId);
        if (product) {
            const nameEl = card.querySelector('.card-name');
            const descEl = card.querySelector('.card-desc');
            const priceEl = card.querySelector('.card-price');
            const imgEl = card.querySelector('.card-visual-img');
            
            if (nameEl) nameEl.innerText = product.name;
            if (descEl) descEl.innerText = product.description;
            if (priceEl) priceEl.innerText = `Fiyat: ${product.price.toLocaleString('tr-TR')} TL`;
            if (imgEl) {
                imgEl.src = product.image;
                imgEl.alt = product.name;
            }
        }
    });

    // 2. Sync showcase cards (index.html)
    document.querySelectorAll('.showcase-card').forEach(card => {
        const onclickAttr = card.getAttribute('onclick');
        if (onclickAttr && onclickAttr.includes('urun/')) {
            const productId = onclickAttr.split('urun/')[1].replace(/['"]/g, '');
            const product = appState.products.find(p => p.id === productId);
            if (product) {
                const nameEl = card.querySelector('.showcase-name');
                const priceEl = card.querySelector('.showcase-price');
                const imgEl = card.querySelector('.showcase-img');
                
                if (nameEl) nameEl.innerText = product.name;
                if (priceEl) priceEl.innerText = `${product.price.toLocaleString('tr-TR')} TL`;
                if (imgEl) {
                    imgEl.src = product.image;
                    imgEl.alt = product.name;
                }
            }
        }
    });
}

// Initialise Application
document.addEventListener('DOMContentLoaded', async () => {
    await loadProducts();
    await syncUserSessionData();
    syncStaticComponents();
    initEventListeners();
    handleRouting();
    updateCartUI();
    if (typeof updateWishlistUI === 'function') updateWishlistUI();
    setupSupportModal();
});

// Load Products from backend API (with local static array fallback)
async function loadProducts() {
    try {
        appState.products = await apiFetch('/products');
        console.log("Loaded products from Backend API:", appState.products.length);
    } catch (error) {
        console.warn("Could not load products from API, falling back to local static array:", error.message);
        appState.products = [
    {
        "id": "PLJ-001",
        "name": "Bodrum Rüzgarı Hasır Omuz Çantası",
        "slug": "bodrum-ruzgari-hasir-omuz-cantasi",
        "category": "Plaj Çantaları",
        "category_slug": "plaj-cantalari",
        "price": 1250,
        "rating": 4.7,
        "review_count": 42,
        "description": "Doğal hasırdan el işçiliğiyle üretilmiş, deri detaylı geniş omuz çantası. Plaj şıklığınızın vazgeçilmezi.",
        "image": "images/products/plaj-cantalari/bag-1.png",
        "specifications": {
            "material": "Doğal Hasır",
            "dimensions": "45x35x15 cm",
            "capacity": "23 L",
            "color": "Bej / Kahverengi"
        }
    },
    {
        "id": "PLJ-002",
        "name": "Alaçatı Marin Kanvas Plaj Çantası",
        "slug": "alacati-marin-kanvas-plaj-cantasi",
        "category": "Plaj Çantaları",
        "category_slug": "plaj-cantalari",
        "price": 890,
        "rating": 4.5,
        "review_count": 58,
        "description": "Çizgili marin desenli, kalın kanvas kumaştan üretilmiş suya dayanıklı geniş plaj çantası.",
        "image": "images/products/plaj-cantalari/bag-2.png",
        "specifications": {
            "material": "Kanvas",
            "dimensions": "50x38x18 cm",
            "capacity": "34 L",
            "color": "Lacivert / Beyaz"
        }
    },
    {
        "id": "PLJ-003",
        "name": "Riviera Püsküllü Jüt Çanta",
        "slug": "riviera-puskullu-jut-canta",
        "category": "Plaj Çantaları",
        "category_slug": "plaj-cantalari",
        "price": 1100,
        "rating": 4.6,
        "review_count": 29,
        "description": "Bohem tarzı yansıtan püskül detaylı, dayanıklı jüt iplikten örülmüş plaj ve yazlık omuz çantası.",
        "image": "images/products/plaj-cantalari/bag-3.png",
        "specifications": {
            "material": "Jüt İplik",
            "dimensions": "40x35x12 cm",
            "capacity": "17 L",
            "color": "Taba / Naturel"
        }
    },
    {
        "id": "PLJ-004",
        "name": "Sunset Büyük Boy Su Geçirmez Çanta",
        "slug": "sunset-buyuk-boy-su-gecirmez-canta",
        "category": "Plaj Çantaları",
        "category_slug": "plaj-cantalari",
        "price": 950,
        "rating": 4.4,
        "review_count": 74,
        "description": "Islak mayolar ve plaj eşyaları için özel iç astarlı, fermuarlı, su geçirmez plaj çantası.",
        "image": "images/products/plaj-cantalari/bag-4.png",
        "specifications": {
            "material": "İmperteks",
            "dimensions": "48x40x16 cm",
            "capacity": "30 L",
            "color": "Turuncu / Fuşya"
        }
    },
    {
        "id": "PLJ-005",
        "name": "Palm Beach Nakışlı Hasır El Çantası",
        "slug": "palm-beach-nakisli-hasir-el-cantasi",
        "category": "Plaj Çantaları",
        "category_slug": "plaj-cantalari",
        "price": 1350,
        "rating": 4.8,
        "review_count": 19,
        "description": "Palmiye nakış işlemeli, sert formda, mıknatıs kapamalı premium hasır el çantası.",
        "image": "images/products/plaj-cantalari/bag-5.png",
        "specifications": {
            "material": "Doğal Raphia / Hasır",
            "dimensions": "35x28x10 cm",
            "capacity": "10 L",
            "color": "Naturel Altın"
        }
    },
    {
        "id": "PLJ-006",
        "name": "Sailor Halat Saplı Çizgili Çanta",
        "slug": "sailor-halat-sapli-cizgili-canta",
        "category": "Plaj Çantaları",
        "category_slug": "plaj-cantalari",
        "price": 780,
        "rating": 4.3,
        "review_count": 85,
        "description": "Gerçek denizci halatı saplara sahip, yıkanabilir pamuklu kumaştan pratik plaj çantası.",
        "image": "images/products/plaj-cantalari/bag-6.png",
        "specifications": {
            "material": "Pamuklu Kanvas",
            "dimensions": "42x36x14 cm",
            "capacity": "21 L",
            "color": "Kırmızı / Beyaz"
        }
    },
    {
        "id": "PLJ-007",
        "name": "Ibiza Bohem File Omuz Çantası",
        "slug": "ibiza-bohem-file-omuz-cantasi",
        "category": "Plaj Çantaları",
        "category_slug": "plaj-cantalari",
        "price": 690,
        "rating": 4.2,
        "review_count": 92,
        "description": "İçindeki kumları döken, hafif ve esnek yapılı, bohem tarzı file omuz çantası.",
        "image": "images/products/plaj-cantalari/bag-7.png",
        "specifications": {
            "material": "Polyester File",
            "dimensions": "38x42 cm",
            "capacity": "15 L",
            "color": "Siyah / Ekru"
        }
    },
    {
        "id": "PLJ-008",
        "name": "Breeze Şeffaf Islak/Kuru Plaj Çantası",
        "slug": "breeze-seffaf-islak-kuru-plaj-cantasi",
        "category": "Plaj Çantaları",
        "category_slug": "plaj-cantalari",
        "price": 820,
        "rating": 4.5,
        "review_count": 33,
        "description": "Fermuarlı, şeffaf PVC yapısı sayesinde içindekileri kolayca görebileceğiniz modern plaj çantası.",
        "image": "images/products/plaj-cantalari/bag-8.png",
        "specifications": {
            "material": "Şeffaf PVC",
            "dimensions": "40x30x12 cm",
            "capacity": "14 L",
            "color": "Şeffaf / Neon Sarı"
        }
    },
    {
        "id": "PLJ-009",
        "name": "Coral Jüt Makrome Detaylı Çanta",
        "slug": "coral-jut-makrome-detayli-canta",
        "category": "Plaj Çantaları",
        "category_slug": "plaj-cantalari",
        "price": 1150,
        "rating": 4.7,
        "review_count": 24,
        "description": "Ön yüzünde el örgüsü makrome detayı bulunan, şık ve çevre dostu jüt plaj çantası.",
        "image": "images/products/plaj-cantalari/bag-9.png",
        "specifications": {
            "material": "Doğal Jüt",
            "dimensions": "42x38x10 cm",
            "capacity": "16 L",
            "color": "Kiremit / Bej"
        }
    },
    {
        "id": "PLJ-010",
        "name": "Tropicana Kanvas Omuz Çantası",
        "slug": "tropicana-kanvas-omuz-cantasi",
        "category": "Plaj Çantaları",
        "category_slug": "plaj-cantalari",
        "price": 880,
        "rating": 4.6,
        "review_count": 61,
        "description": "Canlı tropikal yaprak desenli, omuzda taşımaya uygun yumuşak kanvas çanta.",
        "image": "images/products/plaj-cantalari/bag-10.png",
        "specifications": {
            "material": "Yumuşak Kanvas",
            "dimensions": "45x40x12 cm",
            "capacity": "22 L",
            "color": "Yeşil / Yaprak Desenli"
        }
    },
    {
        "id": "TEK-001",
        "name": "TechPack Pro Darbe Korumalı Laptop Sırt Çantası",
        "slug": "techpack-pro-darbe-korumali-laptop-sirt-cantasi",
        "category": "Bilgisayar Çantaları",
        "category_slug": "bilgisayar-cantalari",
        "price": 2450,
        "rating": 4.8,
        "review_count": 142,
        "description": "15.6 inç uyumlu, özel darbe emici koruma pedli ve su geçirmez fermuarlı profesyonel bilgisayar çantası.",
        "image": "images/products/bilgisayar-cantalari/bag-1.png",
        "specifications": {
            "material": "Su Geçirmez Polyester",
            "dimensions": "45x32x15 cm",
            "capacity": "22 L",
            "color": "Siyah"
        }
    },
    {
        "id": "TEK-002",
        "name": "CyberShield Darbe Emici Laptop Kılıfı",
        "slug": "cybershield-darbe-emici-laptop-kilifi",
        "category": "Bilgisayar Çantaları",
        "category_slug": "bilgisayar-cantalari",
        "price": 750,
        "rating": 4.5,
        "review_count": 189,
        "description": "Dış darbelere karşı 3 katmanlı koruma sağlayan, kadife iç astarlı 13.3-14 inç bilgisayar kılıfı.",
        "image": "images/products/bilgisayar-cantalari/bag-2.png",
        "specifications": {
            "material": "EVA & Kadife",
            "dimensions": "35x25x3 cm",
            "capacity": "3 L",
            "color": "Koyu Gri"
        }
    },
    {
        "id": "TEK-003",
        "name": "NeoSleeve Koruyucu Neopren Kılıf",
        "slug": "neosleeve-koruyucu-neopren-kilif",
        "category": "Bilgisayar Çantaları",
        "category_slug": "bilgisayar-cantalari",
        "price": 650,
        "rating": 4.4,
        "review_count": 210,
        "description": "Esnek neopren malzemeden üretilmiş, çizilmelere karşı koruyan ultra ince laptop kılıfı.",
        "image": "images/products/bilgisayar-cantalari/bag-3.png",
        "specifications": {
            "material": "Neopren",
            "dimensions": "34x24x2 cm",
            "capacity": "2 L",
            "color": "Lacivert"
        }
    },
    {
        "id": "TEK-004",
        "name": "MetroWork Vegan Deri Laptop Çantası",
        "slug": "metrowork-vegan-deri-laptop-cantasi",
        "category": "Bilgisayar Çantaları",
        "category_slug": "bilgisayar-cantalari",
        "price": 2900,
        "rating": 4.7,
        "review_count": 65,
        "description": "Hem elde hem omuzda taşınabilir, şık vegan deri tasarımlı 15.6 inç uyumlu evrak ve bilgisayar çantası.",
        "image": "images/products/bilgisayar-cantalari/bag-4.png",
        "specifications": {
            "material": "Vegan Deri",
            "dimensions": "40x30x8 cm",
            "capacity": "10 L",
            "color": "Taba"
        }
    },
    {
        "id": "TEK-005",
        "name": "Nordic Minimalist Keçe Laptop Kılıfı",
        "slug": "nordic-minimalist-kece-laptop-kilifi",
        "category": "Bilgisayar Çantaları",
        "category_slug": "bilgisayar-cantalari",
        "price": 850,
        "rating": 4.4,
        "review_count": 88,
        "description": "İskandinav tasarım anlayışıyla üretilmiş, çevre dostu doğal keçe laptop koruyucu.",
        "image": "images/products/bilgisayar-cantalari/bag-5.png",
        "specifications": {
            "material": "Doğal Keçe",
            "dimensions": "36x26x2.5 cm",
            "capacity": "2.5 L",
            "color": "Açık Gri"
        }
    },
    {
        "id": "TEK-006",
        "name": "AlphaTech Çok Bölmeli Sırt Çantası",
        "slug": "alphatech-cok-bolmeli-sirt-cantasi",
        "category": "Bilgisayar Çantaları",
        "category_slug": "bilgisayar-cantalari",
        "price": 2600,
        "rating": 4.7,
        "review_count": 115,
        "description": "İş seyahatleri için ideal, 16 inç laptop bölmeli, powerbank çıkışlı çok fonksiyonlu sırt çantası.",
        "image": "images/products/bilgisayar-cantalari/bag-6.png",
        "specifications": {
            "material": "Balistik Naylon",
            "dimensions": "47x33x18 cm",
            "capacity": "28 L",
            "color": "Antrasit"
        }
    },
    {
        "id": "TEK-007",
        "name": "SmartPack USB Girişli Laptop Çantası",
        "slug": "smartpack-usb-girisli-laptop-cantasi",
        "category": "Bilgisayar Çantaları",
        "category_slug": "bilgisayar-cantalari",
        "price": 2150,
        "rating": 4.6,
        "review_count": 94,
        "description": "Dış kısmında USB şarj portu bulunan, yağmura dayanıklı modern teknoloji sırt çantası.",
        "image": "images/products/bilgisayar-cantalari/bag-7.png",
        "specifications": {
            "material": "İmperteks Kumaş",
            "dimensions": "44x31x14 cm",
            "capacity": "19 L",
            "color": "Haki Yeşil"
        }
    },
    {
        "id": "TEK-008",
        "name": "Voyager Seyahat & Laptop Çantası",
        "slug": "voyager-seyahat-&-laptop-cantasi",
        "category": "Bilgisayar Çantaları",
        "category_slug": "bilgisayar-cantalari",
        "price": 3200,
        "rating": 4.9,
        "review_count": 52,
        "description": "Valiz çekçek aparatlı, 17.3 inç büyük ekran laptop bölmeli, genişleyebilir seyahat bilgisayar çantası.",
        "image": "images/products/bilgisayar-cantalari/bag-8.png",
        "specifications": {
            "material": "Su Geçirmez Oxford Kumaş",
            "dimensions": "48x35x20 cm",
            "capacity": "35 L",
            "color": "Siyah"
        }
    },
    {
        "id": "TEK-009",
        "name": "CarbonShield Karbon Dokulu Kılıf",
        "slug": "carbonshield-karbon-dokulu-kilif",
        "category": "Bilgisayar Çantaları",
        "category_slug": "bilgisayar-cantalari",
        "price": 1100,
        "rating": 4.5,
        "review_count": 41,
        "description": "Karbon fiber dış dokusuyla modern ve teknolojik görünümlü, suya dayanıklı laptop kılıfı.",
        "image": "images/products/bilgisayar-cantalari/bag-9.png",
        "specifications": {
            "material": "Karbon Fiber Desenli PU",
            "dimensions": "38x27x3 cm",
            "capacity": "3.5 L",
            "color": "Karbon Siyah"
        }
    },
    {
        "id": "TEK-010",
        "name": "Apex Slim İnce Tasarım Bilgisayar Çantası",
        "slug": "apex-slim-i̇nce-tasarim-bilgisayar-cantasi",
        "category": "Bilgisayar Çantaları",
        "category_slug": "bilgisayar-cantalari",
        "price": 1650,
        "rating": 4.4,
        "review_count": 76,
        "description": "Gereksiz kalınlık yaratmayan, sadece bilgisayar ve adaptör taşımak isteyenler için ince evrak çantası.",
        "image": "images/products/bilgisayar-cantalari/bag-10.png",
        "specifications": {
            "material": "Polyester",
            "dimensions": "39x29x5 cm",
            "capacity": "6 L",
            "color": "Kül Grisi"
        }
    },
    {
        "id": "OFS-001",
        "name": "Executive Klasik Evrak Çantası",
        "slug": "executive-klasik-evrak-cantasi",
        "category": "Ofis Çantaları",
        "category_slug": "ofis-cantalari",
        "price": 4200,
        "rating": 4.8,
        "review_count": 55,
        "description": "Sert kapaklı, şifreli kilit sistemine sahip geleneksel ve prestijli ofis evrak çantası.",
        "image": "images/products/ofis-cantalari/bag-1.png",
        "specifications": {
            "material": "Suni Deri",
            "dimensions": "42x32x10 cm",
            "capacity": "13 L",
            "color": "Siyah"
        }
    },
    {
        "id": "OFS-002",
        "name": "Milano Süet Omuz Çantası",
        "slug": "milano-suet-omuz-cantasi",
        "category": "Ofis Çantaları",
        "category_slug": "ofis-cantalari",
        "price": 3600,
        "rating": 4.7,
        "review_count": 34,
        "description": "İtalyan esintili süet deri yapısıyla ofis şıklığını tamamlayan kadın omuz çantası.",
        "image": "images/products/ofis-cantalari/bag-2.png",
        "specifications": {
            "material": "Hakiki Süet",
            "dimensions": "38x30x12 cm",
            "capacity": "14 L",
            "color": "Taba"
        }
    },
    {
        "id": "OFS-003",
        "name": "Prestige Kadın Evrak Çantası",
        "slug": "prestige-kadin-evrak-cantasi",
        "category": "Ofis Çantaları",
        "category_slug": "ofis-cantalari",
        "price": 3400,
        "rating": 4.6,
        "review_count": 42,
        "description": "Modern iş kadını için tasarlanmış, tablet ve evrak bölmeli şık evrak çantası.",
        "image": "images/products/ofis-cantalari/bag-3.png",
        "specifications": {
            "material": "Vegan Deri",
            "dimensions": "39x29x9 cm",
            "capacity": "10 L",
            "color": "Bordo"
        }
    },
    {
        "id": "OFS-004",
        "name": "Boss Vegan Deri Evrak Çantası",
        "slug": "boss-vegan-deri-evrak-cantasi",
        "category": "Ofis Çantaları",
        "category_slug": "ofis-cantalari",
        "price": 2800,
        "rating": 4.5,
        "review_count": 68,
        "description": "Çevre dostu vegan deriden üretilmiş, minimalist ve profesyonel iş çantası.",
        "image": "images/products/ofis-cantalari/bag-4.png",
        "specifications": {
            "material": "Vegan Saffiano Deri",
            "dimensions": "41x30x8 cm",
            "capacity": "10 L",
            "color": "Lacivert"
        }
    },
    {
        "id": "OFS-005",
        "name": "Oxford Ofis Omuz Çantası",
        "slug": "oxford-ofis-omuz-cantasi",
        "category": "Ofis Çantaları",
        "category_slug": "ofis-cantalari",
        "price": 1950,
        "rating": 4.4,
        "review_count": 79,
        "description": "Günlük ofis kullanımına uygun, yıpranmaya dayanıklı Oxford kumaştan üretilmiş omuz çantası.",
        "image": "images/products/ofis-cantalari/bag-5.png",
        "specifications": {
            "material": "Oxford Kumaş",
            "dimensions": "40x31x11 cm",
            "capacity": "14 L",
            "color": "Koyu Gri"
        }
    },
    {
        "id": "OFS-006",
        "name": "CityChic Bölmeli Kadın Evrak Çantası",
        "slug": "citychic-bolmeli-kadin-evrak-cantasi",
        "category": "Ofis Çantaları",
        "category_slug": "ofis-cantalari",
        "price": 3100,
        "rating": 4.6,
        "review_count": 27,
        "description": "Dosya, makyaj çantası ve kişisel eşyaları düzenli tutan çok bölmeli modern iş çantası.",
        "image": "images/products/ofis-cantalari/bag-6.png",
        "specifications": {
            "material": "Dokulu Suni Deri",
            "dimensions": "37x28x13 cm",
            "capacity": "13 L",
            "color": "Vizon"
        }
    },
    {
        "id": "OFS-007",
        "name": "Signature Deri Portföy Çantası",
        "slug": "signature-deri-portfoy-cantasi",
        "category": "Ofis Çantaları",
        "category_slug": "ofis-cantalari",
        "price": 2400,
        "rating": 4.7,
        "review_count": 31,
        "description": "Toplantılarda sadece önemli evrak ve tabletinizi taşıyabileceğiniz ince, zarif portföy çanta.",
        "image": "images/products/ofis-cantalari/bag-7.png",
        "specifications": {
            "material": "Hakiki Deri",
            "dimensions": "34x24x3 cm",
            "capacity": "2.5 L",
            "color": "Siyah"
        }
    },
    {
        "id": "OFS-008",
        "name": "Prime Unisex Evrak Çantası",
        "slug": "prime-unisex-evrak-cantasi",
        "category": "Ofis Çantaları",
        "category_slug": "ofis-cantalari",
        "price": 2200,
        "rating": 4.5,
        "review_count": 59,
        "description": "Hem kadın hem erkek kullanımına uygun, kanvas ve deri detaylı modern ofis çantası.",
        "image": "images/products/ofis-cantalari/bag-8.png",
        "specifications": {
            "material": "Kanvas / Deri",
            "dimensions": "39x28x9 cm",
            "capacity": "10 L",
            "color": "Haki / Taba"
        }
    },
    {
        "id": "OFS-009",
        "name": "Heritage Deri Ofis Çantası",
        "slug": "heritage-deri-ofis-cantasi",
        "category": "Ofis Çantaları",
        "category_slug": "ofis-cantalari",
        "price": 4900,
        "rating": 4.8,
        "review_count": 18,
        "description": "Eskitme deri görünümüyle vintage tarzı yansıtan, uzun ömürlü ofis çantası.",
        "image": "images/products/ofis-cantalari/bag-9.png",
        "specifications": {
            "material": "Hakiki Eskitme Deri",
            "dimensions": "42x31x12 cm",
            "capacity": "15 L",
            "color": "Koyu Kahve"
        }
    },
    {
        "id": "OFS-010",
        "name": "Diplomat Klasik Deri Çanta",
        "slug": "diplomat-klasik-deri-canta",
        "category": "Ofis Çantaları",
        "category_slug": "ofis-cantalari",
        "price": 5800,
        "rating": 4.9,
        "review_count": 12,
        "description": "Geleneksel diplomat tarzı, körüklü ve metal tokalı hakiki deri evrak çantası.",
        "image": "images/products/ofis-cantalari/bag-10.png",
        "specifications": {
            "material": "Premium Hakiki Deri",
            "dimensions": "43x33x14 cm",
            "capacity": "20 L",
            "color": "Siyah"
        }
    },
    {
        "id": "OKL-001",
        "name": "Campus Classic Sırt Çantası",
        "slug": "campus-classic-sirt-cantasi",
        "category": "Okul Çantaları",
        "category_slug": "okul-cantalari",
        "price": 950,
        "rating": 4.6,
        "review_count": 178,
        "description": "Üniversite ve lise kullanımı için ideal, defter ve kitaplar için geniş ana bölmeli klasik okul çantası.",
        "image": "images/products/okul-cantalari/bag-1.png",
        "specifications": {
            "material": "Polyester",
            "dimensions": "42x30x14 cm",
            "capacity": "18 L",
            "color": "Bordo"
        }
    },
    {
        "id": "OKL-002",
        "name": "Explorer Ergonomik Okul Çantası",
        "slug": "explorer-ergonomik-okul-cantasi",
        "category": "Okul Çantaları",
        "category_slug": "okul-cantalari",
        "price": 1450,
        "rating": 4.8,
        "review_count": 89,
        "description": "Ortaokul ve ilkokul öğrencileri için omurga sağlığını koruyan pedli, ergonomik sırt çantası.",
        "image": "images/products/okul-cantalari/bag-2.png",
        "specifications": {
            "material": "Ortopedik Polyester",
            "dimensions": "40x28x16 cm",
            "capacity": "18 L",
            "color": "Mavi / Turuncu"
        }
    },
    {
        "id": "OKL-003",
        "name": "Academy Çok Gözlü Sırt Çantası",
        "slug": "academy-cok-gozlu-sirt-cantasi",
        "category": "Okul Çantaları",
        "category_slug": "okul-cantalari",
        "price": 1100,
        "rating": 4.5,
        "review_count": 124,
        "description": "Matara cebi, anahtarlık askısı ve 4 farklı fermuarlı cebiyle son derece organize okul çantası.",
        "image": "images/products/okul-cantalari/bag-3.png",
        "specifications": {
            "material": "Su Geçirmez Naylon",
            "dimensions": "44x32x15 cm",
            "capacity": "21 L",
            "color": "Siyah"
        }
    },
    {
        "id": "OKL-004",
        "name": "StudyBuddy Genç Sırt Çantası",
        "slug": "studybuddy-genc-sirt-cantasi",
        "category": "Okul Çantaları",
        "category_slug": "okul-cantalari",
        "price": 1250,
        "rating": 4.6,
        "review_count": 67,
        "description": "Gençlerin tarzına uygun, pastel renk tonlarında ve önü şeffaf bölmeli okul çantası.",
        "image": "images/products/okul-cantalari/bag-4.png",
        "specifications": {
            "material": "Kanvas",
            "dimensions": "41x29x13 cm",
            "capacity": "15 L",
            "color": "Lilac / Pembe"
        }
    },
    {
        "id": "OKL-005",
        "name": "Retro Canvas Okul Çantası",
        "slug": "retro-canvas-okul-cantasi",
        "category": "Okul Çantaları",
        "category_slug": "okul-cantalari",
        "price": 1350,
        "rating": 4.7,
        "review_count": 95,
        "description": "Deri kayış detaylı, büzgülü ve kapaklı retro tarz kanvas okul sırt çantası.",
        "image": "images/products/okul-cantalari/bag-5.png",
        "specifications": {
            "material": "Mumlanmış Kanvas",
            "dimensions": "43x31x15 cm",
            "capacity": "20 L",
            "color": "Haki Toprak"
        }
    },
    {
        "id": "OKL-006",
        "name": "JoyPack Renkli Ortaokul Çantası",
        "slug": "joypack-renkli-ortaokul-cantasi",
        "category": "Okul Çantaları",
        "category_slug": "okul-cantalari",
        "price": 980,
        "rating": 4.4,
        "review_count": 143,
        "description": "Öğrencilerin enerjisini yansıtan renk bloklu, hafif ve dayanıklı sırt çantası.",
        "image": "images/products/okul-cantalari/bag-6.png",
        "specifications": {
            "material": "Polyester",
            "dimensions": "41x30x13 cm",
            "capacity": "16 L",
            "color": "Renkli Bloklu"
        }
    },
    {
        "id": "OKL-007",
        "name": "ActiveSling Tek Askılı Sırt Çantası",
        "slug": "activesling-tek-askili-sirt-cantasi",
        "category": "Okul Çantaları",
        "category_slug": "okul-cantalari",
        "price": 850,
        "rating": 4.3,
        "review_count": 76,
        "description": "Çapraz takılan, pratik ve hızlı hareket etmeyi sağlayan tek askılı okul/günlük çanta.",
        "image": "images/products/okul-cantalari/bag-7.png",
        "specifications": {
            "material": "Polyester",
            "dimensions": "38x24x10 cm",
            "capacity": "9 L",
            "color": "Sarı / Siyah"
        }
    },
    {
        "id": "OKL-008",
        "name": "WonderKid İlkokul Sırt Çantası",
        "slug": "wonderkid-i̇lkokul-sirt-cantasi",
        "category": "Okul Çantaları",
        "category_slug": "okul-cantalari",
        "price": 1200,
        "rating": 4.7,
        "review_count": 52,
        "description": "Sevimli hayvan figürlü, çocukların ağırlık hissetmemesi için özel hafifletilmiş ilkokul çantası.",
        "image": "images/products/okul-cantalari/bag-8.png",
        "specifications": {
            "material": "Hafif Neopren",
            "dimensions": "36x26x12 cm",
            "capacity": "11 L",
            "color": "Pembe Tavşan"
        }
    },
    {
        "id": "OKL-009",
        "name": "Pioneer Lise Omuz Çantası",
        "slug": "pioneer-lise-omuz-cantasi",
        "category": "Okul Çantaları",
        "category_slug": "okul-cantalari",
        "price": 1050,
        "rating": 4.4,
        "review_count": 88,
        "description": "Postacı modeli, lise öğrencilerinin defter ve tabletlerini rahatça taşıyabileceği omuz çantası.",
        "image": "images/products/okul-cantalari/bag-9.png",
        "specifications": {
            "material": "Kanvas",
            "dimensions": "38x30x10 cm",
            "capacity": "11 L",
            "color": "Asker Yeşili"
        }
    },
    {
        "id": "OKL-010",
        "name": "Nova Su Geçirmez Okul Çantası",
        "slug": "nova-su-gecirmez-okul-cantasi",
        "category": "Okul Çantaları",
        "category_slug": "okul-cantalari",
        "price": 1300,
        "rating": 4.6,
        "review_count": 61,
        "description": "Yoğun yağmurlarda dahi kitapların ıslanmasını engelleyen su geçirmez okul çantası.",
        "image": "images/products/okul-cantalari/bag-10.png",
        "specifications": {
            "material": "Tarımsal PU Kaplama",
            "dimensions": "43x31x14 cm",
            "capacity": "19 L",
            "color": "Lacivert"
        }
    },
    {
        "id": "GNL-001",
        "name": "Urban Sling Günlük Omuz Çantası",
        "slug": "urban-sling-gunluk-omuz-cantasi",
        "category": "Günlük Çantalar",
        "category_slug": "gunluk-cantalar",
        "price": 880,
        "rating": 4.5,
        "review_count": 234,
        "description": "Şehir hayatında telefon, cüzdan ve anahtar gibi temel eşyaları taşımak için çapraz asılan spor çanta.",
        "image": "images/products/gunluk-cantalar/bag-1.png",
        "specifications": {
            "material": "Polyester / Naylon",
            "dimensions": "32x18x8 cm",
            "capacity": "4.5 L",
            "color": "Siyah"
        }
    },
    {
        "id": "GNL-002",
        "name": "Casual Tote Kanvas Çanta",
        "slug": "casual-tote-kanvas-canta",
        "category": "Günlük Çantalar",
        "category_slug": "gunluk-cantalar",
        "price": 680,
        "rating": 4.4,
        "review_count": 312,
        "description": "Günlük market, kütüphane veya alışveriş turları için ideal, çevre dostu geniş kanvas tote çanta.",
        "image": "images/products/gunluk-cantalar/bag-2.png",
        "specifications": {
            "material": "Doğal Kanvas",
            "dimensions": "38x40x10 cm",
            "capacity": "15 L",
            "color": "Ekru / Naturel"
        }
    },
    {
        "id": "GNL-003",
        "name": "DailyPack Minimalist Sırt Çantası",
        "slug": "dailypack-minimalist-sirt-cantasi",
        "category": "Günlük Çantalar",
        "category_slug": "gunluk-cantalar",
        "price": 1200,
        "rating": 4.7,
        "review_count": 156,
        "description": "Sade tasarımıyla her kıyafete uyum sağlayan, hafif günlük sırt çantası.",
        "image": "images/products/gunluk-cantalar/bag-3.png",
        "specifications": {
            "material": "Mat Polyester",
            "dimensions": "40x28x12 cm",
            "capacity": "13 L",
            "color": "Zeytin Yeşili"
        }
    },
    {
        "id": "GNL-004",
        "name": "CityWalk Postacı Çantası",
        "slug": "citywalk-postaci-cantasi",
        "category": "Günlük Çantalar",
        "category_slug": "gunluk-cantalar",
        "price": 1100,
        "rating": 4.5,
        "review_count": 98,
        "description": "Kapaklı tasarımı ve çapraz askısıyla rahat hareket etmenizi sağlayan postacı çantası.",
        "image": "images/products/gunluk-cantalar/bag-4.png",
        "specifications": {
            "material": "Yıkanmış Kanvas",
            "dimensions": "35x28x9 cm",
            "capacity": "9 L",
            "color": "Kahverengi"
        }
    },
    {
        "id": "GNL-005",
        "name": "Nomad Deri Bel Çantası",
        "slug": "nomad-deri-bel-cantasi",
        "category": "Günlük Çantalar",
        "category_slug": "gunluk-cantalar",
        "price": 950,
        "rating": 4.6,
        "review_count": 120,
        "description": "Belde veya göğüste taşınabilir, hakiki deri detaylı şık günlük bel çantası.",
        "image": "images/products/gunluk-cantalar/bag-5.png",
        "specifications": {
            "material": "Yumuşak Suni Deri",
            "dimensions": "28x14x8 cm",
            "capacity": "3 L",
            "color": "Taba"
        }
    },
    {
        "id": "GNL-006",
        "name": "Crossbody Soft Günlük Çanta",
        "slug": "crossbody-soft-gunluk-canta",
        "category": "Günlük Çantalar",
        "category_slug": "gunluk-cantalar",
        "price": 750,
        "rating": 4.3,
        "review_count": 145,
        "description": "Yumuşak dolgulu kumaşı ve hafif yapısıyla vücudu saran çapraz günlük çanta.",
        "image": "images/products/gunluk-cantalar/bag-6.png",
        "specifications": {
            "material": "Pofuduk Naylon",
            "dimensions": "30x20x10 cm",
            "capacity": "6 L",
            "color": "Bulut Grisi"
        }
    },
    {
        "id": "GNL-007",
        "name": "Wanderer Kanvas Sırt Çantası",
        "slug": "wanderer-kanvas-sirt-cantasi",
        "category": "Günlük Çantalar",
        "category_slug": "gunluk-cantalar",
        "price": 1400,
        "rating": 4.7,
        "review_count": 72,
        "description": "Hafta sonu gezileri ve doğa yürüyüşleri için de uygun, geniş günlük sırt çantası.",
        "image": "images/products/gunluk-cantalar/bag-7.png",
        "specifications": {
            "material": "Kalın Kanvas",
            "dimensions": "44x30x15 cm",
            "capacity": "20 L",
            "color": "Haki"
        }
    },
    {
        "id": "GNL-008",
        "name": "Everyday Büzgülü Omuz Çantası",
        "slug": "everyday-buzgulu-omuz-cantasi",
        "category": "Günlük Çantalar",
        "category_slug": "gunluk-cantalar",
        "price": 920,
        "rating": 4.4,
        "review_count": 84,
        "description": "Ağzı büzgülü ip mekanizmalı, spor-şık tasarımlı günlük omuz çantası.",
        "image": "images/products/gunluk-cantalar/bag-8.png",
        "specifications": {
            "material": "Polyester",
            "dimensions": "35x38 cm",
            "capacity": "12 L",
            "color": "Bordo"
        }
    },
    {
        "id": "GNL-009",
        "name": "Minimalist Omuz Çantası",
        "slug": "minimalist-omuz-cantasi",
        "category": "Günlük Çantalar",
        "category_slug": "gunluk-cantalar",
        "price": 1150,
        "rating": 4.6,
        "review_count": 62,
        "description": "Köşeli hatlara sahip, gereksiz hiçbir detayı olmayan minimalist günlük çanta.",
        "image": "images/products/gunluk-cantalar/bag-9.png",
        "specifications": {
            "material": "Sert PU Deri",
            "dimensions": "26x20x7 cm",
            "capacity": "3.6 L",
            "color": "Krem Beyazı"
        }
    },
    {
        "id": "GNL-010",
        "name": "ActiveLife Çok Amaçlı Çanta",
        "slug": "activelife-cok-amacli-canta",
        "category": "Günlük Çantalar",
        "category_slug": "gunluk-cantalar",
        "price": 1300,
        "rating": 4.5,
        "review_count": 49,
        "description": "Hem spor salonuna giderken hem günlük olarak kullanılabilen silindir model çanta.",
        "image": "images/products/gunluk-cantalar/bag-10.png",
        "specifications": {
            "material": "Su Geçirmez Naylon",
            "dimensions": "42x22x22 cm",
            "capacity": "20 L",
            "color": "Lacivert"
        }
    },
    {
        "id": "TRD-001",
        "name": "Luna Hilal Omuz Çantası",
        "slug": "luna-hilal-omuz-cantasi",
        "category": "Güncel Moda (Trend) Çantalar",
        "category_slug": "trend-cantalar",
        "price": 1850,
        "rating": 4.7,
        "review_count": 94,
        "description": "Bu sezonun en popüler hilal formuna sahip, kola oturan şık trend omuz çantası.",
        "image": "images/products/trend-cantalar/bag-1.png",
        "specifications": {
            "material": "Pürüzsüz PU Deri",
            "dimensions": "28x18x7 cm",
            "capacity": "3.5 L",
            "color": "Siyah"
        }
    },
    {
        "id": "TRD-002",
        "name": "Cloud Pofuduk El Çantası",
        "slug": "cloud-pofuduk-el-cantasi",
        "category": "Güncel Moda (Trend) Çantalar",
        "category_slug": "trend-cantalar",
        "price": 1450,
        "rating": 4.6,
        "review_count": 112,
        "description": "Bulut gibi yumuşak dokulu, kapitone dikişli el ve omuz trend çantası.",
        "image": "images/products/trend-cantalar/bag-2.png",
        "specifications": {
            "material": "Kapitone Yumuşak Naylon",
            "dimensions": "32x22x10 cm",
            "capacity": "7 L",
            "color": "Krem"
        }
    },
    {
        "id": "TRD-003",
        "name": "Baguette Retro Kol Çantası",
        "slug": "baguette-retro-kol-cantasi",
        "category": "Güncel Moda (Trend) Çantalar",
        "category_slug": "trend-cantalar",
        "price": 1600,
        "rating": 4.5,
        "review_count": 87,
        "description": "90'lar modasını geri getiren, kısa askılı klasik baget omuz çantası.",
        "image": "images/products/trend-cantalar/bag-3.png",
        "specifications": {
            "material": "Timsah Desenli PU Deri",
            "dimensions": "26x13x6 cm",
            "capacity": "2 L",
            "color": "Çikolata Kahvesi"
        }
    },
    {
        "id": "TRD-004",
        "name": "Mini Croco Çapraz Askılı Çanta",
        "slug": "mini-croco-capraz-askili-canta",
        "category": "Güncel Moda (Trend) Çantalar",
        "category_slug": "trend-cantalar",
        "price": 1300,
        "rating": 4.4,
        "review_count": 76,
        "description": "Kroko kabartma desenli, altın zincir askılı mini trend çanta.",
        "image": "images/products/trend-cantalar/bag-4.png",
        "specifications": {
            "material": "Kroko Desen PU",
            "dimensions": "20x14x6 cm",
            "capacity": "1.6 L",
            "color": "Zümrüt Yeşili"
        }
    },
    {
        "id": "TRD-005",
        "name": "Bella Zincirli Omuz Çantası",
        "slug": "bella-zincirli-omuz-cantasi",
        "category": "Güncel Moda (Trend) Çantalar",
        "category_slug": "trend-cantalar",
        "price": 1980,
        "rating": 4.7,
        "review_count": 48,
        "description": "Kalın altın renkli zincir sapıyla partilerde ve davetlerde göz alıcı bir çanta.",
        "image": "images/products/trend-cantalar/bag-5.png",
        "specifications": {
            "material": "Yumuşak Vegan Deri",
            "dimensions": "25x16x8 cm",
            "capacity": "3.2 L",
            "color": "Kırmızı"
        }
    },
    {
        "id": "TRD-006",
        "name": "Nova Metalik El Çantası",
        "slug": "nova-metalik-el-cantasi",
        "category": "Güncel Moda (Trend) Çantalar",
        "category_slug": "trend-cantalar",
        "price": 1750,
        "rating": 4.5,
        "review_count": 33,
        "description": "Fütüristik metalik gümüş rengiyle bu yılın sokak modası yıldızı el çantası.",
        "image": "images/products/trend-cantalar/bag-6.png",
        "specifications": {
            "material": "Metalik PU Deri",
            "dimensions": "24x18x8 cm",
            "capacity": "3.4 L",
            "color": "Metalik Gümüş"
        }
    },
    {
        "id": "TRD-007",
        "name": "Aura Şeffaf Mini Çanta",
        "slug": "aura-seffaf-mini-canta",
        "category": "Güncel Moda (Trend) Çantalar",
        "category_slug": "trend-cantalar",
        "price": 950,
        "rating": 4.2,
        "review_count": 59,
        "description": "Konser ve etkinlikler için ideal, renkli şeffaf gövdeli mini çanta.",
        "image": "images/products/trend-cantalar/bag-7.png",
        "specifications": {
            "material": "Renkli TPU",
            "dimensions": "18x12x5 cm",
            "capacity": "1 L",
            "color": "Neon Pembe"
        }
    },
    {
        "id": "TRD-008",
        "name": "Eclipse Yuvarlak Omuz Çantası",
        "slug": "eclipse-yuvarlak-omuz-cantasi",
        "category": "Güncel Moda (Trend) Çantalar",
        "category_slug": "trend-cantalar",
        "price": 1500,
        "rating": 4.4,
        "review_count": 41,
        "description": "Daire şeklinde ezber bozan tasarımıyla dikkat çeken omuz çantası.",
        "image": "images/products/trend-cantalar/bag-8.png",
        "specifications": {
            "material": "Sert Form PU",
            "dimensions": "20x20x7 cm",
            "capacity": "2.8 L",
            "color": "Hardal Sarısı"
        }
    },
    {
        "id": "TRD-009",
        "name": "Stella Hasır El Çantası",
        "slug": "stella-hasir-el-cantasi",
        "category": "Güncel Moda (Trend) Çantalar",
        "category_slug": "trend-cantalar",
        "price": 1350,
        "rating": 4.6,
        "review_count": 63,
        "description": "Şehir modasına uyarlanmış, deri kapaklı mini silindir hasır çanta.",
        "image": "images/products/trend-cantalar/bag-9.png",
        "specifications": {
            "material": "İnce Hasır / PU",
            "dimensions": "22x15x15 cm",
            "capacity": "4.9 L",
            "color": "Naturel / Taba"
        }
    },
    {
        "id": "TRD-010",
        "name": "Vibe Y2K Tarzı Omuz Çantası",
        "slug": "vibe-y2k-tarzi-omuz-cantasi",
        "category": "Güncel Moda (Trend) Çantalar",
        "category_slug": "trend-cantalar",
        "price": 1700,
        "rating": 4.5,
        "review_count": 52,
        "description": "Çok sayıda cep ve toka detayıyla Y2K estetiğini yansıtan trend çanta.",
        "image": "images/products/trend-cantalar/bag-10.png",
        "specifications": {
            "material": "Yıkanmış PU Deri",
            "dimensions": "30x15x9 cm",
            "capacity": "4 L",
            "color": "Asfalt Grisi"
        }
    },
    {
        "id": "PRM-001",
        "name": "Aurelia Hakiki Deri El Çantası",
        "slug": "aurelia-hakiki-deri-el-cantasi",
        "category": "Kaliteli Markalar (Premium Segment)",
        "category_slug": "premium-segment",
        "price": 12500,
        "rating": 4.9,
        "review_count": 24,
        "description": "En üst kalite dana derisinden el işçiliğiyle üretilmiş, imza metal logolu lüks çanta.",
        "image": "images/products/premium-segment/bag-1.png",
        "specifications": {
            "material": "Premium Dana Derisi",
            "dimensions": "30x22x12 cm",
            "capacity": "8 L",
            "color": "Gece Siyahı"
        }
    },
    {
        "id": "PRM-002",
        "name": "Monte Carlo Lüks Seyahat Çantası",
        "slug": "monte-carlo-luks-seyahat-cantasi",
        "category": "Kaliteli Markalar (Premium Segment)",
        "category_slug": "premium-segment",
        "price": 18000,
        "rating": 4.9,
        "review_count": 12,
        "description": "Hafta sonu kaçamakları için prestijli, geniş hacimli hakiki deri seyahat valizi.",
        "image": "images/products/premium-segment/bag-2.png",
        "specifications": {
            "material": "Full-Grain Deri",
            "dimensions": "50x28x25 cm",
            "capacity": "35 L",
            "color": "Konyak Kahve"
        }
    },
    {
        "id": "PRM-003",
        "name": "Grand Sovereign Evrak Çantası",
        "slug": "grand-sovereign-evrak-cantasi",
        "category": "Kaliteli Markalar (Premium Segment)",
        "category_slug": "premium-segment",
        "price": 15500,
        "rating": 4.9,
        "review_count": 15,
        "description": "Üst düzey yöneticiler için özel tasarlanmış, kadife astarlı lüks evrak çantası.",
        "image": "images/products/premium-segment/bag-3.png",
        "specifications": {
            "material": "Saffiano Hakiki Deri",
            "dimensions": "42x31x9 cm",
            "capacity": "11 L",
            "color": "Lacivert"
        }
    },
    {
        "id": "PRM-004",
        "name": "Elysian Süet Omuz Çantası",
        "slug": "elysian-suet-omuz-cantasi",
        "category": "Kaliteli Markalar (Premium Segment)",
        "category_slug": "premium-segment",
        "price": 9800,
        "rating": 4.8,
        "review_count": 19,
        "description": "Dokunma hissi uyandıran lüks İtalyan süetinden yapılmış geniş omuz çantası.",
        "image": "images/products/premium-segment/bag-4.png",
        "specifications": {
            "material": "İtalyan Süet Deri",
            "dimensions": "35x32x15 cm",
            "capacity": "16 L",
            "color": "Kiremit Kahve"
        }
    },
    {
        "id": "PRM-005",
        "name": "Royal Gold Detaylı Gece Çantası",
        "slug": "royal-gold-detayli-gece-cantasi",
        "category": "Kaliteli Markalar (Premium Segment)",
        "category_slug": "premium-segment",
        "price": 8500,
        "rating": 4.8,
        "review_count": 31,
        "description": "24 ayar altın kaplama metal aksesuarlara sahip, gece davetleri için lüks portföy.",
        "image": "images/products/premium-segment/bag-5.png",
        "specifications": {
            "material": "Saten / Pirinç Donanım",
            "dimensions": "22x12x4 cm",
            "capacity": "1 L",
            "color": "Siyah / Altın"
        }
    },
    {
        "id": "PRM-006",
        "name": "Imperial Hakiki Deri Sırt Çantası",
        "slug": "imperial-hakiki-deri-sirt-cantasi",
        "category": "Kaliteli Markalar (Premium Segment)",
        "category_slug": "premium-segment",
        "price": 14000,
        "rating": 4.9,
        "review_count": 9,
        "description": "Şehirli profesyoneller için hem lüks hem konforlu hakiki deri sırt çantası.",
        "image": "images/products/premium-segment/bag-6.png",
        "specifications": {
            "material": "Yumuşak Dana Derisi",
            "dimensions": "42x30x14 cm",
            "capacity": "17 L",
            "color": "Kömür Grisi"
        }
    },
    {
        "id": "PRM-007",
        "name": "Monarch Sınırlı Üretim Çanta",
        "slug": "monarch-sinirli-uretim-canta",
        "category": "Kaliteli Markalar (Premium Segment)",
        "category_slug": "premium-segment",
        "price": 22000,
        "rating": 5.0,
        "review_count": 6,
        "description": "Sadece 100 adet üretilmiş, özel seri numaralı ve sertifikalı el yapımı sanat eseri çanta.",
        "image": "images/products/premium-segment/bag-7.png",
        "specifications": {
            "material": "Premium Veg-Tanned Deri",
            "dimensions": "28x20x10 cm",
            "capacity": "5.6 L",
            "color": "Bordo / Maun"
        }
    },
    {
        "id": "PRM-008",
        "name": "Saint Germain Zincirli Deri Çanta",
        "slug": "saint-germain-zincirli-deri-canta",
        "category": "Kaliteli Markalar (Premium Segment)",
        "category_slug": "premium-segment",
        "price": 16500,
        "rating": 4.9,
        "review_count": 21,
        "description": "Kapitone dikişli, ikonik metal zincirli zamansız omuz çantası tasarımı.",
        "image": "images/products/premium-segment/bag-8.png",
        "specifications": {
            "material": "Kuzu Derisi",
            "dimensions": "26x16x7 cm",
            "capacity": "2.9 L",
            "color": "Siyah"
        }
    },
    {
        "id": "PRM-009",
        "name": "Venetian El Yapımı Deri Çanta",
        "slug": "venetian-el-yapimi-deri-canta",
        "category": "Kaliteli Markalar (Premium Segment)",
        "category_slug": "premium-segment",
        "price": 19500,
        "rating": 4.9,
        "review_count": 8,
        "description": "Venedik örgü tekniğiyle (intrecciato) tamamen elde örülmüş benzersiz lüks çanta.",
        "image": "images/products/premium-segment/bag-9.png",
        "specifications": {
            "material": "Örgü Nappa Deri",
            "dimensions": "34x24x12 cm",
            "capacity": "9.7 L",
            "color": "Zeytin Yeşili"
        }
    },
    {
        "id": "PRM-010",
        "name": "Renaissance Vintage Çanta",
        "slug": "renaissance-vintage-canta",
        "category": "Kaliteli Markalar (Premium Segment)",
        "category_slug": "premium-segment",
        "price": 11000,
        "rating": 4.8,
        "review_count": 14,
        "description": "Müze arşivlerindeki klasik modellerden esinlenilerek tasarlanmış vintage deri çanta.",
        "image": "images/products/premium-segment/bag-10.png",
        "specifications": {
            "material": "Eskitme Hakiki Deri",
            "dimensions": "28x21x9 cm",
            "capacity": "5.2 L",
            "color": "Taba"
        }
    }
];
}
    
    // Populate mock reviews dynamically for products
    appState.products.forEach(p => {
        appState.productReviews[p.id] = generateMockReviews(p);
    });
}

// Mock Review Generator
function generateMockReviews(product) {
    const authors = ["Gizem A.", "Murat K.", "Buse Y.", "Caner T.", "Elif S.", "Ahmet M.", "Zeynep D.", "Alp B."];
    const reviewsText = [
        "Harika bir ürün, kalitesi beklediğimin çok üzerinde. Paketleme özenliydi.",
        "Renk tonu görsele çok yakın. Çok kullanışlı, bölmeleri yeterli.",
        "Fiyat/performans ürünü. Malzemesi gayet kaliteli görünüyor.",
        "Hızlı kargo ve özenli kutulama için teşekkürler. Tavsiye ederim.",
        "Dikişleri çok sağlam, günlük kullanım için ideal bir boyutu var.",
        "Eşime hediye aldım, bayıldı. Çok kaliteli duruyor."
    ];
    
    let count = Math.min(product.review_count, 6);
    let list = [];
    for (let i = 0; i < count; i++) {
        let rating = i === 0 ? Math.ceil(product.rating) : Math.floor(product.rating) + (Math.random() > 0.5 ? 0 : -1);
        rating = Math.max(Math.min(rating, 5), 3); // 3-5 range
        list.push({
            author: authors[(product.price + i) % authors.length],
            rating: rating,
            date: `0${i+1}.06.2026`,
            text: reviewsText[(product.price + i) * (i + 1) % reviewsText.length]
        });
    }
    return list;
}

// Setup Event Listeners
function initEventListeners() {
    // Logo Click
    const logoBtn = document.getElementById('logo-btn');
    if (logoBtn) {
        logoBtn.addEventListener('click', (e) => {
            const path = window.location.pathname;
            if (path.includes('shop.html') || path.includes('category.html') || path.includes('showroom.html')) {
                // Let browser navigate to index.html naturally
                return;
            }
            e.preventDefault();
            window.location.hash = '';
        });
    }
    
    // Hero Slider Cards click to open modal
    document.querySelectorAll('.store-hero-card').forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            const productId = card.getAttribute('data-id');
            const product = appState.products.find(p => p.id === productId);
            if (product) {
                openProductDetailModal(product);
            }
        });
    });
    
    // Hash Change Navigation
    window.addEventListener('hashchange', handleRouting);
    
    // Kategori Daire Butonlarına Pop-up Açma Desteği
    document.querySelectorAll('.category-icon-item').forEach(item => {
        item.addEventListener('click', (e) => {
            const path = window.location.pathname;
            // Sadece ana sayfadayken pop-up aç, kategori sayfasındayken normal sayfa geçişi yap
            if (!path.includes('category.html')) {
                e.preventDefault();
                const href = item.getAttribute('href');
                let slug = '';
                if (href) {
                    if (href.startsWith('#kategori/')) {
                        slug = href.split('/')[1];
                    } else if (href.includes('cat=')) {
                        const urlParams = new URLSearchParams(href.split('?')[1]);
                        slug = urlParams.get('cat');
                    }
                }
                if (slug) {
                    const labelText = item.querySelector('.icon-label').textContent;
                    openCategoryPopup(slug, labelText);
                }
            }
        });
    });

    // Kategori Pop-up Kapatma
    const closeCategoryPopupBtn = document.getElementById('category-popup-close');
    const categoryPopupOverlay = document.getElementById('category-popup-overlay');
    if (closeCategoryPopupBtn && categoryPopupOverlay) {
        closeCategoryPopupBtn.addEventListener('click', () => {
            categoryPopupOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
        
        categoryPopupOverlay.addEventListener('click', (e) => {
            if (e.target === categoryPopupOverlay) {
                categoryPopupOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Search Trigger (Apple Style Search Overlay)
    const searchInput = document.getElementById('search-input');
    const searchTriggerBtn = document.getElementById('search-trigger-btn');
    const searchCloseBtn = document.getElementById('search-close-btn');
    const searchOverlay = document.getElementById('search-overlay');
    
    const triggerSearch = () => {
        const query = searchInput.value.trim();
        if (query) {
            showSearchResultsModal(query);
        }
    };
    
    if (searchTriggerBtn && searchOverlay) {
        searchTriggerBtn.addEventListener('click', () => {
            searchOverlay.classList.add('active');
            setTimeout(() => searchInput.focus(), 150);
        });
    }
    
    if (searchCloseBtn && searchOverlay) {
        searchCloseBtn.addEventListener('click', () => {
            searchOverlay.classList.remove('active');
        });
    }
    
    // Setup Suggestions container if it doesn't exist
    let suggestionsDropdown = document.getElementById('search-suggestions');
    if (!suggestionsDropdown && searchInput) {
        injectCustomPopupStyles();
        const searchContainer = searchInput.closest('.search-container');
        if (searchContainer) {
            searchContainer.style.position = 'relative';
            suggestionsDropdown = document.createElement('div');
            suggestionsDropdown.id = 'search-suggestions';
            suggestionsDropdown.className = 'search-suggestions-dropdown';
            searchContainer.appendChild(suggestionsDropdown);
        }
    }

    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') triggerSearch();
        });

        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            if (!query) {
                if (suggestionsDropdown) suggestionsDropdown.classList.remove('active');
                return;
            }

            // 1. Find matching products (up to 4)
            const matches = appState.products.filter(p => 
                p.name.toLowerCase().includes(query) || 
                p.category.toLowerCase().includes(query) ||
                (p.description && p.description.toLowerCase().includes(query))
            ).slice(0, 4);

            // 2. Find similar products (up to 3)
            let similar = [];
            if (matches.length > 0) {
                const category = matches[0].category;
                const matchedIds = new Set(matches.map(m => m.id));
                similar = appState.products.filter(p => 
                    p.category === category && !matchedIds.has(p.id)
                ).slice(0, 3);
            } else {
                similar = appState.products.slice(0, 3);
            }

            if (matches.length === 0 && similar.length === 0) {
                if (suggestionsDropdown) {
                    suggestionsDropdown.innerHTML = '<div style="padding: 16px; text-align: center; color: #86868b; font-size: 13.5px;">Eşleşen ürün bulunamadı.</div>';
                    suggestionsDropdown.classList.add('active');
                }
                return;
            }

            let html = '';
            
            // Render exact matches
            if (matches.length > 0) {
                html += `
                    <div class="suggestions-section">
                        <div class="suggestions-header">Eşleşen Ürünler</div>
                        <div style="display: flex; flex-direction: column; gap: 4px;">
                `;
                matches.forEach(p => {
                    const priceFormatted = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', minimumFractionDigits: 0 }).format(p.price);
                    html += `
                        <div class="suggestion-item" data-id="${p.id}">
                            <img class="suggestion-thumb" src="${p.image}" alt="${p.name}">
                            <div class="suggestion-info">
                                <div class="suggestion-name">${p.name}</div>
                                <div class="suggestion-meta">${p.category}</div>
                            </div>
                            <div class="suggestion-price">${priceFormatted}</div>
                        </div>
                    `;
                });
                html += `
                        </div>
                    </div>
                `;
            }

            // Render similar products
            if (similar.length > 0) {
                html += `
                    <div class="suggestions-section">
                        <div class="suggestions-header">${matches.length > 0 ? 'Benzer Ürünler' : 'Önerilen Ürünler'}</div>
                        <div style="display: flex; flex-direction: column; gap: 4px;">
                `;
                similar.forEach(p => {
                    const priceFormatted = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', minimumFractionDigits: 0 }).format(p.price);
                    html += `
                        <div class="suggestion-item" data-id="${p.id}">
                            <img class="suggestion-thumb" src="${p.image}" alt="${p.name}">
                            <div class="suggestion-info">
                                <div class="suggestion-name">${p.name}</div>
                                <div class="suggestion-meta">${p.category}</div>
                            </div>
                            <div class="suggestion-price">${priceFormatted}</div>
                        </div>
                    `;
                });
                html += `
                        </div>
                    </div>
                `;
            }

            if (suggestionsDropdown) {
                suggestionsDropdown.innerHTML = html;
                suggestionsDropdown.classList.add('active');

                // Bind click events to suggestion items
                suggestionsDropdown.querySelectorAll('.suggestion-item').forEach(item => {
                    item.addEventListener('click', (ev) => {
                        ev.preventDefault();
                        const pId = item.getAttribute('data-id');
                        const product = appState.products.find(p => p.id === pId);
                        if (product) {
                            openProductDetailModal(product);
                            if (searchOverlay) searchOverlay.classList.remove('active');
                            suggestionsDropdown.classList.remove('active');
                            searchInput.value = '';
                        }
                    });
                });
            }
        });

        // Hide suggestions on document click outside
        document.addEventListener('click', (e) => {
            if (suggestionsDropdown && !e.target.closest('#search-input') && !e.target.closest('#search-suggestions')) {
                suggestionsDropdown.classList.remove('active');
            }
        });
    }
    
    // Shopping Cart Drawer Controls
    const cartOverlay = document.getElementById('cart-drawer-overlay');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartToggle = document.getElementById('cart-toggle-btn');
    const cartClose = document.getElementById('cart-drawer-close');
    
    window.openCart = () => {
        if (cartOverlay && cartDrawer) {
            cartOverlay.classList.add('active');
            cartDrawer.classList.add('active');
        }
    };
    
    window.closeCart = () => {
        if (cartOverlay && cartDrawer) {
            cartOverlay.classList.remove('active');
            cartDrawer.classList.remove('active');
        }
    };
    
    if (cartToggle) cartToggle.addEventListener('click', window.openCart);
    if (cartClose) cartClose.addEventListener('click', window.closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', window.closeCart);
    
    // Mobile Navigation Menu Controls
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileOverlay = document.getElementById('mobile-menu-overlay');
    const mobileClose = document.getElementById('mobile-menu-close');
    
    const openMobileMenu = () => {
        if (mobileMenu && mobileOverlay) {
            mobileMenu.classList.add('active');
            mobileOverlay.classList.add('active');
        }
    };
    
    const closeMobileMenu = () => {
        if (mobileMenu && mobileOverlay) {
            mobileMenu.classList.remove('active');
            mobileOverlay.classList.remove('active');
        }
    };
    
    if (menuToggle) menuToggle.addEventListener('click', openMobileMenu);
    if (mobileClose) mobileClose.addEventListener('click', closeMobileMenu);
    if (mobileOverlay) mobileOverlay.addEventListener('click', closeMobileMenu);
    
    // Attach close logic to mobile menu items
    document.querySelectorAll('.mobile-nav-item').forEach(item => {
        item.addEventListener('click', closeMobileMenu);
    });

    // Intercept all category links pointing to category.html?cat=... to open category popup modal instead of navigating
    document.querySelectorAll('a[href*="category.html?cat="]').forEach(item => {
        item.addEventListener('click', (e) => {
            const href = item.getAttribute('href');
            if (href) {
                const path = window.location.pathname;
                // If we are on index.html (landing page) or shop.html (store catalog page), open pop-up instead of navigating!
                if (!path.includes('category.html') && !path.includes('showroom.html')) {
                    e.preventDefault();
                    const urlParams = new URLSearchParams(href.split('?')[1]);
                    const slug = urlParams.get('cat');
                    const labelText = item.textContent.trim();
                    openCategoryPopup(slug, labelText);
                    closeMobileMenu();
                }
            }
        });
    });

    // Intercept "Bize Ulaşın" links to trigger the designer Live Chat consult modal
    document.querySelectorAll('a[href*="#iletisim"], a[href*="#bize-ulasin"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const designerOverlay = document.getElementById('designer-consult-overlay');
            const chatBox = document.getElementById('designer-chat-box');
            if (designerOverlay) {
                if (window.closeCart) window.closeCart();
                designerOverlay.classList.add('active');
                document.body.style.overflow = 'hidden';
                if (chatBox) chatBox.style.display = 'none';
                const pageEl = document.querySelector('.designer-consult-page');
                if (pageEl) pageEl.classList.remove('chat-active');
                
                // Show all designers
                document.querySelectorAll('.designer-card').forEach(card => {
                    card.style.display = 'flex';
                    const btn = card.querySelector('.btn-designer-connect');
                    if (btn) btn.style.display = 'block';
                });
            }
        });
    });

    // Dynamic FAQ / Shipping Help Modal Setup & Handling
    setupHelpModal();
    
    // Dynamic Login & Register Auth Modal Setup & Handling
    setupAuthModal();
    
    // Dynamic Wishlist & User Profile Setup & Handling
    setupWishlistAndProfile();
    
    // Bestseller Slider Buttons
    const slider = document.getElementById('bestsellers-slider');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');
    
    if (prevBtn && nextBtn && slider) {
        prevBtn.addEventListener('click', () => {
            slider.scrollBy({ left: -300, behavior: 'smooth' });
        });
        nextBtn.addEventListener('click', () => {
            slider.scrollBy({ left: 300, behavior: 'smooth' });
        });
    }
    
    // Category Page Filter Triggers
    const priceSlider = document.getElementById('price-range-slider');
    const priceMaxVal = document.getElementById('price-max-val');
    
    if (priceSlider && priceMaxVal) {
        priceSlider.addEventListener('input', (e) => {
            const val = parseInt(e.target.value);
            priceMaxVal.innerText = `${val.toLocaleString('tr-TR')} TL`;
            appState.activeFilters.priceMax = val;
            applyFiltersAndRender();
        });
    }
    
    // Sort dropdown
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            appState.currentSort = e.target.value;
            applyFiltersAndRender();
        });
    }
    
    // Clear Filters Button
    const clearFiltersBtn = document.getElementById('clear-filters-btn');
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', () => {
            resetFilters();
        });
    }
    
    // Newsletter form submit
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const msg = document.getElementById('newsletter-message');
            if (msg) {
                msg.innerText = "Tebrikler! Bültenimize başarıyla kaydoldunuz. %15 indirim kodunuz e-posta adresinize gönderildi.";
                msg.className = "newsletter-msg success";
                const emailInput = document.getElementById('newsletter-email');
                if (emailInput) emailInput.value = "";
                setTimeout(() => { msg.innerText = ""; }, 5000);
            }
        });
    }
    
    // Product Detail Modal Closing (Robust Event Delegation)
    document.addEventListener('click', (e) => {
        // Close Product Details Modal
        if (e.target.closest('#product-modal-close')) {
            const overlay = document.getElementById('product-modal-overlay');
            if (overlay) {
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
        
        // Close Category Popup Modal
        if (e.target.closest('#category-popup-close') || e.target.closest('.category-popup-close')) {
            const overlay = document.getElementById('category-popup-overlay');
            if (overlay) {
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
        
        // Close Help/FAQ Modal
        if (e.target.closest('#help-modal-close') || e.target.closest('.help-modal-close')) {
            const overlay = document.getElementById('help-modal-overlay');
            if (overlay) {
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        }

        // Close Support Modal
        if (e.target.closest('#support-modal-close')) {
            closeSupportModal();
        }
    });

    const modalOverlay = document.getElementById('product-modal-overlay');
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                modalOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Checkout Button → Ödeme Sayfasını Aç
    const chkBtn = document.getElementById('checkout-btn');
    if (chkBtn) {
        chkBtn.addEventListener('click', () => {
            if (appState.cart.length === 0) return;
            openCheckoutPage();
        });
    }

    // --- Checkout Geri Butonu ---
    const chkBackBtn = document.getElementById('checkout-back-btn');
    if (chkBackBtn) {
        chkBackBtn.addEventListener('click', () => {
            closeCheckoutPage();
        });
    }

    // --- Alışverişe Devam Butonu ---
    const succHomeBtn = document.getElementById('success-home-btn');
    if (succHomeBtn) {
        succHomeBtn.addEventListener('click', () => {
            closeCheckoutPage();
        });
    }

    // --- Kart Numarası Formatlama ---
    const cardNumInput = document.getElementById('card-number-input');
    if (cardNumInput) {
        cardNumInput.addEventListener('input', (e) => {
            let val = e.target.value.replace(/\D/g, '').substring(0, 16);
            let formatted = val.match(/.{1,4}/g)?.join(' ') || val;
            e.target.value = formatted;
            const displayEl = document.getElementById('card-number-display');
            if (displayEl) {
                let display = val.padEnd(16, '\u2022').match(/.{1,4}/g).join(' ');
                displayEl.textContent = display;
            }
        });
    }

    // --- Kart Sahibi ---
    const cardHolderInput = document.getElementById('card-holder-input');
    if (cardHolderInput) {
        cardHolderInput.addEventListener('input', (e) => {
            const val = e.target.value.trim();
            const displayEl = document.getElementById('card-holder-display');
            if (displayEl) displayEl.textContent = val ? val.toUpperCase() : 'AD SOYAD';
        });
    }

    // --- Son Kullanma Tarihi ---
    const cardExpiryInput = document.getElementById('card-expiry-input');
    if (cardExpiryInput) {
        cardExpiryInput.addEventListener('input', (e) => {
            let val = e.target.value.replace(/\D/g, '').substring(0, 4);
            if (val.length >= 3) val = val.substring(0, 2) + '/' + val.substring(2);
            e.target.value = val;
            const displayEl = document.getElementById('card-expiry-display');
            if (displayEl) displayEl.textContent = val || 'AA/YY';
        });
    }

    // --- CVV Flip ---
    const cardCvvInput = document.getElementById('card-cvv-input');
    if (cardCvvInput) {
        cardCvvInput.addEventListener('focus', () => {
            const previewInner = document.getElementById('card-preview-inner');
            if (previewInner) previewInner.classList.add('flipped');
        });
        cardCvvInput.addEventListener('blur', () => {
            const previewInner = document.getElementById('card-preview-inner');
            if (previewInner) previewInner.classList.remove('flipped');
        });
        cardCvvInput.addEventListener('input', (e) => {
            let val = e.target.value.replace(/\D/g, '').substring(0, 4);
            e.target.value = val;
            const displayEl = document.getElementById('card-cvv-display');
            if (displayEl) displayEl.textContent = val ? '\u2022'.repeat(val.length) : '\u2022\u2022\u2022';
        });
    }

    // --- Ödeme Formu Gönder ---
    const paymentForm = document.getElementById('payment-form');
    if (paymentForm) {
        paymentForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const numInput = document.getElementById('card-number-input');
            const holderInput = document.getElementById('card-holder-input');
            const expiryInput = document.getElementById('card-expiry-input');
            const cvvInput = document.getElementById('card-cvv-input');
            let valid = true;
            [numInput, holderInput, expiryInput, cvvInput].forEach(el => {
                if (el) el.classList.remove('input-error');
            });
            if (numInput && numInput.value.replace(/\s/g, '').length < 16) { numInput.classList.add('input-error'); valid = false; }
            if (holderInput && !holderInput.value.trim()) { holderInput.classList.add('input-error'); valid = false; }
            if (expiryInput && expiryInput.value.length < 5) { expiryInput.classList.add('input-error'); valid = false; }
            if (cvvInput && cvvInput.value.length < 3) { cvvInput.classList.add('input-error'); valid = false; }
            if (!valid) return;
            const payBtn = document.getElementById('pay-btn');
            const payBtnText = document.getElementById('pay-btn-text');
            if (payBtn) payBtn.disabled = true;
            if (payBtnText) payBtnText.textContent = 'İşleniyor...';
            
            const orderItems = appState.cart.map(item => {
                const p = appState.products.find(prod => prod.id === item.id);
                return {
                    id: item.id,
                    name: p ? p.name : 'Mio Çanta',
                    price: p ? (p.discounted_price || p.price) : 0,
                    quantity: item.quantity
                };
            });
            const totalPrice = orderItems.reduce((sum, i) => sum + (i.price * i.quantity), 0);
            
            let discountAmount = 0;
            if (appState.appliedCoupon) {
                if (appState.couponDiscountType === 'percent') {
                    discountAmount = totalPrice * (appState.couponDiscountValue / 100);
                } else {
                    discountAmount = appState.couponDiscountValue;
                }
            }
            const finalPrice = Math.max(0, totalPrice - discountAmount);

            // Sync with backend API
            if (appState.user && appState.user.id) {
                try {
                    let response;
                    const orderPayload = { 
                        userId: appState.user.id, 
                        totalPrice: finalPrice, 
                        items: orderItems,
                        couponCode: appState.appliedCoupon 
                    };
                    
                    try {
                        response = await fetch('/api/orders', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(orderPayload)
                        });
                    } catch (errFallback) {
                        response = await fetch('/api/orders', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(orderPayload)
                        });
                    }
                    if (response && response.ok) {
                        const data = await response.json();
                        console.log("Order recorded in DB:", data.order.id);
                    }
                } catch (errApi) {
                    console.warn("Could not save order to DB, using local state only:", errApi.message);
                }
            }

            setTimeout(() => {
                const newOrder = {
                    orderId: 'MIO-' + Math.floor(100000 + Math.random() * 900000),
                    date: new Date().toLocaleDateString('tr-TR'),
                    status: 'Kargo Hazırlanıyor',
                    items: orderItems,
                    total: totalPrice
                };
                appState.orders.unshift(newOrder);
                localStorage.setItem('mio_bags_orders', JSON.stringify(appState.orders));
                
                appState.cart = [];
                saveCart();
                updateCartUI();
                
                if (window.updateProfileOrdersUI) window.updateProfileOrdersUI();
                
                document.querySelector('.checkout-page').style.display = 'none';
                document.getElementById('payment-success-screen').classList.add('active');
            }, 1800);
        });
    }

    // --- Kampanya Kupon Kodu Uygulama ---
    const applyCouponBtn = document.getElementById('checkout-coupon-apply');
    if (applyCouponBtn) {
        applyCouponBtn.addEventListener('click', async () => {
            const couponInput = document.getElementById('checkout-coupon-input');
            const couponMsg = document.getElementById('checkout-coupon-msg');
            if (!couponInput || !couponMsg) return;

            const code = couponInput.value.trim().toUpperCase();
            if (!code) {
                couponMsg.style.display = 'block';
                couponMsg.style.color = '#ff3b30';
                couponMsg.textContent = 'Lütfen bir kupon kodu girin.';
                return;
            }

            try {
                let couponData;
                try {
                    const response = await fetch(`/api/coupons/${code}`);
                    if (!response.ok) throw new Error();
                    couponData = await response.json();
                } catch (e1) {
                    const response = await fetch(`/api/coupons/${code}`);
                    if (!response.ok) {
                        const errData = await response.json().catch(() => ({}));
                        throw new Error(errData.error || `HTTP Hata Kodu: ${response.status}`);
                    }
                    couponData = await response.json();
                }

                if (couponData && couponData.success) {
                    appState.appliedCoupon = code;
                    appState.couponDiscountValue = parseFloat(couponData.discountAmount);
                    appState.couponDiscountType = couponData.discountType;
                    
                    couponMsg.style.display = 'block';
                    couponMsg.style.color = '#34c759';
                    const displayMsg = appState.couponDiscountType === 'percent' 
                        ? `Tebrikler! %${appState.couponDiscountValue} indirim uygulandı.` 
                        : `Tebrikler! ${appState.couponDiscountValue} TL indirim uygulandı.`;
                    couponMsg.textContent = displayMsg;
                    
                    populateCheckoutSummary();
                } else {
                    throw new Error(couponData.error || "Geçersiz kupon.");
                }
            } catch (err) {
                appState.appliedCoupon = null;
                appState.couponDiscountValue = 0;
                appState.couponDiscountType = 'flat';
                populateCheckoutSummary();
                couponMsg.style.display = 'block';
                couponMsg.style.color = '#ff3b30';
                couponMsg.textContent = err.message || "Geçersiz veya süresi dolmuş kupon.";
            }
        });
    }

    // ==========================================
    // TASARIMCI İLE GÖRÜŞÜN POP-UP & CHATBOX MANTIĞI
    // ==========================================
    const designerOverlay = document.getElementById('designer-consult-overlay');
    const consultBtn = document.getElementById('consult-designer-btn');
    const closeConsultBtn = document.getElementById('designer-consult-close');
    const chatBox = document.getElementById('designer-chat-box');
    const chatMessages = document.getElementById('chat-messages');
    const chatInput = document.getElementById('chat-input-text');
    const chatSendBtn = document.getElementById('chat-send-btn');
    const closeChatBtn = document.getElementById('close-chat-btn');
    const statusSelect = document.getElementById('status-select');

    let activeDesigner = null;

    const designersData = {
        1: {
            name: "Derin Soydan",
            avatar: "DS",
            avatarClass: "",
            role: "Premium Deri & Lüks Çantalar",
            status: "online",
            greeting: "Merhaba! Ben Derin Soydan. Premium Deri & Lüks Çantalar koleksiyonunun baş tasarımcısıyım. Hakiki deri malzemelerimiz, renk kombinasyonlarımız veya size özel tasarım detaylarımız hakkında konuşmak için buradayım. Nasıl yardımcı olabilirim?"
        },
        2: {
            name: "Arda Yılmaz",
            avatar: "AY",
            avatarClass: "bg-amber",
            role: "Teknolojik & Sırt Çantaları",
            status: "online",
            greeting: "Selamlar! Ben Arda Yılmaz. MIO bünyesinde darbe korumalı teknolojik çantalar ve sırt çantası tasarımlarını yönetiyorum. Su geçirmezlik, USB modülleri, bölme tasarımları veya ergonomi hakkında merak ettiklerinizi sorabilirsiniz."
        },
        3: {
            name: "Selin Demir",
            avatar: "SD",
            avatarClass: "bg-purple",
            role: "Plaj & Seyahat Aksesuarları",
            status: "busy",
            greeting: "Merhabalar! Ben Selin Demir. Plaj çantaları ve lüks seyahat serisi tasarımlarından sorumluyum. Doğal hasır örgü modellerimiz, iç astar kalitesi ve seyahat kombinasyonları ile ilgili sorularınızı yanıtlamaktan mutluluk duyarım."
        }
    };

    const simulatedReplies = {
        1: [
            "Hakiki napa derisi ve el dikişi detaylarımız çok popülerdir. İstediğiniz özel bir renk tonu var mı?",
            "Lüks serimizde altın kaplama paslanmaz metal aksesuarlar kullanıyoruz. Çantanızın ömür boyu şıklığını korumasını sağlar.",
            "Tasarımı kişiselleştirmek isterseniz çanta üzerine isminizin baş harflerini sıcak baskı (monogram) ile işleyebiliriz."
        ],
        2: [
            "Laptop bölmelerimiz 16 inç cihazları sarsıntısız tutacak şekilde darbeye dayanıklı özel süngerlerle kaplanmıştır.",
            "Çantada kullandığımız balistik naylon kumaşlar tamamen su geçirmezdir ve aşınmalara karşı 5 kat daha dayanıklıdır.",
            "USB şarj portu iç kısımdaki powerbank gözüne bağlanıyor, böylece hareket halindeyken telefonunuzu kolayca şarj edebiliyorsunuz."
        ],
        3: [
            "Plaj çantalarımızda kullandığımız hasırlar tamamen el örgüsüdür ve hafif nemli bezle kolayca temizlenebilir.",
            "İç astarlarda özel su geçirmez ve leke tutmaz kumaşlar kullanıyoruz, böylece ıslak havlularınızı güvenle taşıyabilirsiniz.",
            "Büyük boy seyahat serimize plaj şapkalarınızı asabileceğiniz özel deri kilitli askı detayları ekleyebiliyoruz."
        ]
    };

    // Pop-up Aç
    if (consultBtn) {
        consultBtn.addEventListener('click', () => {
            if (window.closeCart) window.closeCart();
            designerOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
            chatBox.style.display = 'none'; // Chat box'ı ilk başta gizli tut
            document.querySelector('.designer-consult-page').classList.remove('chat-active');
            
            // Tüm tasarımcıları göster
            document.querySelectorAll('.designer-card').forEach(card => {
                card.style.display = 'flex';
                const btn = card.querySelector('.btn-designer-connect');
                if (btn) btn.style.display = 'block';
            });
        });
    }

    // Pop-up Kapat
    if (closeConsultBtn) {
        closeConsultBtn.addEventListener('click', () => {
            designerOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // Tasarımcı Kartlarındaki "İletişime Geç" Butonları
    document.querySelectorAll('.btn-designer-connect').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.getAttribute('data-designer-id');
            startDesignerChat(id);
        });
    });

    // Sohbeti Başlat
    function startDesignerChat(designerId) {
        activeDesigner = designersData[designerId];
        if (!activeDesigner) return;

        // Container'a chat-active sınıfını ekle
        document.querySelector('.designer-consult-page').classList.add('chat-active');

        // Seçilen dışındaki tasarımcıları gizle
        document.querySelectorAll('.designer-card').forEach(card => {
            const cardId = card.getAttribute('data-designer');
            if (cardId !== designerId) {
                card.style.display = 'none';
            } else {
                card.style.display = 'flex';
                const btn = card.querySelector('.btn-designer-connect');
                if (btn) btn.style.display = 'none'; // Aktif sohbet varken butonu gizle
            }
        });

        // Chat header ve detayları güncelle
        document.getElementById('chat-designer-name').textContent = activeDesigner.name;
        const avatarEl = document.getElementById('chat-avatar');
        avatarEl.textContent = activeDesigner.avatar;
        avatarEl.className = `chat-avatar ${activeDesigner.avatarClass}`;

        // Durum filtresini güncelle
        statusSelect.value = activeDesigner.status;
        updateChatStatusUI(activeDesigner.status);

        // Sohbet alanını temizle ve selamlama mesajı ekle
        chatMessages.innerHTML = '';
        appendChatMessage(activeDesigner.greeting, 'incoming');

        // Chatbox'ı görünür kıl
        chatBox.style.display = 'flex';
        
        // Chatbox'a yumuşak kaydır
        chatBox.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }

    // Sohbet Kapat
    if (closeChatBtn) {
        closeChatBtn.addEventListener('click', () => {
            chatBox.style.display = 'none';
            document.querySelector('.designer-consult-page').classList.remove('chat-active');
            // Tüm tasarımcıları geri getir
            document.querySelectorAll('.designer-card').forEach(card => {
                card.style.display = 'flex';
                const btn = card.querySelector('.btn-designer-connect');
                if (btn) btn.style.display = 'block';
            });
        });
    }

    // Durum Değiştirildiğinde (Çevrim içi / Meşgul / Çevrim dışı)
    if (statusSelect) {
        statusSelect.addEventListener('change', (e) => {
            const newStatus = e.target.value;
            if (activeDesigner) {
                // Aktif tasarımcının kendi durumunu güncelle
                activeDesigner.status = newStatus;
                
                // İlgili tasarımcının ID'sini bul
                const designerId = Object.keys(designersData).find(key => designersData[key].name === activeDesigner.name);
                
                if (designerId) {
                    // Ana kartlardaki durum noktası ve etiketini güncelle
                    const cardDot = document.getElementById(`status-dot-${designerId}`);
                    const cardLabel = document.getElementById(`status-label-${designerId}`);
                    
                    if (cardDot && cardLabel) {
                        cardDot.className = `status-dot ${newStatus}`;
                        
                        let labelText = "Çevrim içi";
                        if (newStatus === "busy") labelText = "Meşgul";
                        if (newStatus === "offline") labelText = "Çevrim dışı";
                        cardLabel.textContent = labelText;
                    }
                }
                
                // Chat header'daki durum noktasını güncelle
                updateChatStatusUI(newStatus);
            }
        });
    }

    function updateChatStatusUI(status) {
        const chatDot = document.getElementById('chat-status-dot');
        if (chatDot) {
            chatDot.className = `status-dot ${status}`;
        }
    }

    // Mesaj Ekleme Fonksiyonu
    function appendChatMessage(text, sender) {
        const bubble = document.createElement('div');
        bubble.className = `chat-bubble ${sender}`;
        bubble.textContent = text;
        chatMessages.appendChild(bubble);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Mesaj Gönder
    function sendMessage() {
        const text = chatInput.value.trim();
        if (!text || !activeDesigner) return;

        appendChatMessage(text, 'outgoing');
        chatInput.value = '';

        // Eğer tasarımcı çevrim dışıysa yanıt vermesin
        if (activeDesigner.status === 'offline') {
            setTimeout(() => {
                appendChatMessage("İletişime geçtiğiniz tasarımcı şu an çevrim dışı. Mesajınız kaydedildi, aktif olduğunda size yanıt verecektir.", 'incoming');
            }, 1000);
            return;
        }

        // Tasarımcinin uzmanlığına göre simüle edilmiş yanıt ver
        const designerId = Object.keys(designersData).find(key => designersData[key].name === activeDesigner.name);
        const replies = simulatedReplies[designerId];
        
        if (replies && replies.length > 0) {
            // Rastgele bir yanıt seç
            const randomReply = replies[Math.floor(Math.random() * replies.length)];
            
            // 1.2 saniye gecikmeli yanıt simülasyonu
            setTimeout(() => {
                appendChatMessage(randomReply, 'incoming');
            }, 1200);
        }
    }

    if (chatSendBtn) {
        chatSendBtn.addEventListener('click', sendMessage);
    }

    if (chatInput) {
        chatInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }

    // Product Specs Accordion Toggle
    const accHeader = document.getElementById('specs-accordion-toggle');
    const accContent = document.getElementById('specs-accordion-content');
    accHeader.addEventListener('click', () => {
        accHeader.classList.toggle('active');
        accContent.classList.toggle('active');
    });
    
    // Detail Quantity Controls
    const qtyInput = document.getElementById('qty-input');
    document.getElementById('qty-minus').addEventListener('click', () => {
        let val = parseInt(qtyInput.value);
        if (val > 1) qtyInput.value = val - 1;
    });
    document.getElementById('qty-plus').addEventListener('click', () => {
        let val = parseInt(qtyInput.value);
        if (val < 10) qtyInput.value = val + 1;
    });
    
    // Add Review Form Submit
    const addReviewForm = document.getElementById('add-review-form');
    if (addReviewForm) {
        addReviewForm.addEventListener('submit', handleReviewSubmit);
    }
}

async function handleReviewSubmit(e) {
    e.preventDefault();
    if (!appState.user) {
        showToast("Lütfen değerlendirme yazmak için giriş yapın.", "error");
        return;
    }
    
    const productId = e.target.dataset.productId;
    const author = maskName(appState.user.name);
    const rating = parseInt(document.getElementById('rev-rating').value);
    const text = document.getElementById('rev-text').value.trim();
    
    if (productId && author && text) {
        try {
            let response;
            try {
                response = await fetch(`/api/reviews/${productId}`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ author, rating, text })
                });
            } catch (eFallback) {
                response = await fetch(`/api/reviews/${productId}`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ author, rating, text })
                });
            }
            if (response && response.ok) {
                const data = await response.json();
                console.log("Review saved in database:", data.review);
            }
        } catch (errApi) {
            console.warn("Could not save review in database, using local memory only:", errApi.message);
        }

        if (!appState.productReviews[productId]) {
            appState.productReviews[productId] = [];
        }
        appState.productReviews[productId].unshift({
            author: author,
            rating: rating,
            date: new Date().toLocaleDateString('tr-TR'),
            text: text
        });
        
        await renderReviews(productId);
        e.target.reset();
        showToast("Değerlendirmeniz başarıyla eklendi.", "success");
    }
}

// Router and Routing Logic
function handleRouting() {
    const homeView = document.getElementById('home-view');
    const categoryView = document.getElementById('category-view');
    if (!homeView || !categoryView) return;

    let hash = window.location.hash;
    
    // URL sorgu parametresinden kategoriyi oku (?cat=slug)
    const urlParams = new URLSearchParams(window.location.search);
    const catParam = urlParams.get('cat');
    if (catParam && (!hash || hash === '#')) {
        hash = `#kategori/${catParam}`;
    }
    
    // Remove active class from all header nav links
    document.querySelectorAll('.nav-item, .mobile-nav-item').forEach(el => el.classList.remove('active'));
    
    // Hide all views
    homeView.classList.remove('active');
    categoryView.classList.remove('active');
    
    if (!hash || hash === '#') {
        // HOME VIEW
        appState.currentView = 'home';
        document.getElementById('home-view').classList.add('active');
        document.querySelectorAll('.nav-item[data-target="home"], .mobile-nav-item[data-target="home"]').forEach(el => el.classList.add('active'));
        renderHomeBestsellers();
        renderFeaturedRealProducts();
    } else if (hash.startsWith('#kategori/')) {
        // CATEGORY VIEW
        appState.currentView = 'category';
        appState.currentCategorySlug = hash.split('/')[1];
        document.getElementById('category-view').classList.add('active');
        
        // Highlight active nav item
        document.querySelectorAll(`.nav-item[data-slug="${appState.currentCategorySlug}"], .mobile-nav-item[data-slug="${appState.currentCategorySlug}"]`).forEach(el => el.classList.add('active'));
        
        resetFilters(false); // reset filters silently without re-rendering, then let setupCategoryView render
        setupCategoryView();
    } else if (hash.startsWith('#arama/')) {
        // SEARCH RESULTS (uses category layout but displays matching items)
        appState.currentView = 'search';
        appState.searchQuery = decodeURIComponent(hash.split('/')[1]);
        document.getElementById('category-view').classList.add('active');
        
        resetFilters(false);
        setupSearchView();
    }
    
    // Scroll window to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Render Homepage Bestsellers Carousel
function renderHomeBestsellers() {
    const container = document.getElementById('bestsellers-slider');
    if (!container) return;
    
    // Filter high rating items
    const bestsellers = appState.products.filter(p => p.rating >= 4.8);
    container.innerHTML = '';
    
    bestsellers.forEach(product => {
        container.appendChild(createProductCard(product));
    });
}

// Render Homepage Featured Real Products Grouped by Category Type
function renderFeaturedRealProducts() {
    const container = document.getElementById('featured-by-category-container');
    if (!container) return;
    container.innerHTML = '';
    
    const realProductIds = [
        'PLJ-001', 'PLJ-002', 
        'TEK-001', 
        'OFS-001', 'OFS-002', 
        'OKL-001', 'OKL-002', 
        'GUN-001', 'GUN-002', 'GUN-003', 'GUN-004', 
        'TRD-001', 'TRD-002', 'TRD-003', 'TRD-004', 
        'PRM-001', 'PRM-002'
    ];
    
    // Filter products
    const featuredProducts = appState.products.filter(p => realProductIds.includes(p.id));
    
    // Group by category name
    const grouped = {};
    featuredProducts.forEach(product => {
        if (!grouped[product.category]) {
            grouped[product.category] = [];
        }
        grouped[product.category].push(product);
    });
    
    // Render each category group
    Object.keys(grouped).forEach(categoryName => {
        const productsInCat = grouped[categoryName];
        
        // Category Section wrapper
        const section = document.createElement('div');
        section.className = 'category-showcase-section';
        section.style.marginBottom = '50px';
        
        // Category Sub-heading
        const heading = document.createElement('h4');
        heading.className = 'category-showcase-title';
        heading.innerText = categoryName;
        heading.style.fontSize = '22px';
        heading.style.fontWeight = '700';
        heading.style.color = '#1d1d1f';
        heading.style.margin = '30px 0 15px 1.5rem';
        heading.style.letterSpacing = '-0.02em';
        heading.style.fontFamily = 'var(--font-sans)';
        
        // Category Grid
        const grid = document.createElement('div');
        grid.className = 'featured-grid';
        grid.style.margin = '0 auto';
        
        productsInCat.forEach(product => {
            grid.appendChild(createProductCard(product));
        });
        
        section.appendChild(heading);
        section.appendChild(grid);
        container.appendChild(section);
    });
}

// Setup and render Category View
function setupCategoryView() {
    const categoryNameElement = document.getElementById('category-page-title');
    const breadcrumbCategory = document.getElementById('breadcrumb-category');
    
    // Find category name from first product in that category
    const sampleProduct = appState.products.find(p => p.category_slug === appState.currentCategorySlug);
    const categoryName = sampleProduct ? sampleProduct.category : 'Koleksiyon';
    
    categoryNameElement.innerText = categoryName;
    breadcrumbCategory.innerText = categoryName;
    
    // Build Sidebar Filters Options dynamically based on items in this category
    const categoryProducts = appState.products.filter(p => p.category_slug === appState.currentCategorySlug);
    buildDynamicFilters(categoryProducts);
    
    // Render the products matching current state
    applyFiltersAndRender();
}

function normalizeText(text) {
    if (!text) return '';
    return text.toLowerCase()
        .replace(/ı/g, 'i')
        .replace(/ğ/g, 'g')
        .replace(/ü/g, 'u')
        .replace(/ş/g, 's')
        .replace(/ö/g, 'o')
        .replace(/ç/g, 'c');
}

// Setup and render Search View
function setupSearchView() {
    const categoryNameElement = document.getElementById('category-page-title');
    const breadcrumbCategory = document.getElementById('breadcrumb-category');
    
    categoryNameElement.innerText = `Arama Sonuçları: "${appState.searchQuery || ''}"`;
    breadcrumbCategory.innerText = "Arama";
    
    const queryStr = appState.searchQuery || '';
    const normalizedQuery = normalizeText(queryStr);
    const searchTerms = normalizedQuery.split(/\s+/).filter(t => t.length > 1);
    if (searchTerms.length === 0 && normalizedQuery.length > 0) {
        searchTerms.push(normalizedQuery);
    }
    
    // Find matching items using token relevance scoring
    let matchingProducts = [];
    try {
        if (searchTerms.length > 0) {
            const productsWithScores = appState.products.map(p => {
                let score = 0;
                const nameNorm = normalizeText(p.name);
                const descNorm = normalizeText(p.description);
                const catNorm = normalizeText(p.category);
                const matNorm = normalizeText(p.specifications?.material || '');
                const colNorm = normalizeText(p.specifications?.color || '');
                
                searchTerms.forEach(term => {
                    // Exact contains matches
                    if (nameNorm.includes(term)) score += 10;
                    if (catNorm.includes(term)) score += 5;
                    if (matNorm.includes(term)) score += 3;
                    if (colNorm.includes(term)) score += 3;
                    if (descNorm.includes(term)) score += 1;
                    
                    // Evocative/characteristic keyword associations (Turkish keyboard friendly)
                    if (term === 'su' || term === 'gecirmez' || term === 'sugecirmez' || term === 'dayanikli') {
                        if (nameNorm.includes('su') || descNorm.includes('su') || matNorm.includes('su') ||
                            descNorm.includes('dayanikli') || descNorm.includes('dayanıklı') ||
                            nameNorm.includes('dayanikli') || nameNorm.includes('dayanıklı')) {
                            score += 5;
                        }
                    }
                    if (term === 'laptop' || term === 'bilgisayar' || term === 'tablet' || term === 'teknoloji' || term === 'teknolojik') {
                        if (nameNorm.includes('laptop') || nameNorm.includes('bilgisayar') || nameNorm.includes('tablet') ||
                            descNorm.includes('laptop') || descNorm.includes('bilgisayar') || descNorm.includes('tablet') ||
                            descNorm.includes('usb') || nameNorm.includes('usb') ||
                            catNorm.includes('laptop') || catNorm.includes('bilgisayar') || catNorm.includes('teknoloji')) {
                            score += 8;
                        }
                    }
                    if (term === 'deri' || term === 'leather' || term === 'napa') {
                        if (nameNorm.includes('deri') || descNorm.includes('deri') || matNorm.includes('deri') || matNorm.includes('napa') || matNorm.includes('suede')) {
                            score += 8;
                        }
                    }
                    if (term === 'plaj' || term === 'deniz' || term === 'yaz' || term === 'hasir') {
                        if (nameNorm.includes('plaj') || nameNorm.includes('deniz') || nameNorm.includes('hasir') ||
                            descNorm.includes('plaj') || descNorm.includes('deniz') || descNorm.includes('hasir') ||
                            catNorm.includes('plaj') || matNorm.includes('hasir') || matNorm.includes('jut')) {
                            score += 8;
                        }
                    }
                    if (term === 'okul' || term === 'sirt' || term === 'ders' || term === 'ogrenci') {
                        if (nameNorm.includes('okul') || nameNorm.includes('sirt') || nameNorm.includes('ogrenci') ||
                            descNorm.includes('okul') || descNorm.includes('sirt') || descNorm.includes('ogrenci') ||
                            catNorm.includes('sirt') || catNorm.includes('okul')) {
                            score += 8;
                        }
                    }
                    if (term === 'is' || term === 'ofis' || term === 'evrak' || term === 'portfoy') {
                        if (nameNorm.includes('is') || nameNorm.includes('ofis') || nameNorm.includes('evrak') || nameNorm.includes('portfoy') ||
                            descNorm.includes('is') || descNorm.includes('ofis') || descNorm.includes('evrak') || descNorm.includes('portfoy') ||
                            catNorm.includes('ofis') || catNorm.includes('is')) {
                            score += 8;
                        }
                    }
                });
                
                return { product: p, score: score };
            });
            
            matchingProducts = productsWithScores
                .filter(item => item.score > 0)
                .sort((a, b) => b.score - a.score)
                .map(item => item.product);
        }
    } catch (err) {
        console.error("Akıllı arama hatası, güvenli aramaya geçiliyor:", err);
    }
    
    // Fallback search logic (guaranteed simple substring match if score search returned 0 items)
    if (matchingProducts.length === 0 && queryStr.trim()) {
        const queryLower = queryStr.toLowerCase();
        matchingProducts = appState.products.filter(p => 
            p.name.toLowerCase().includes(queryLower) || 
            p.description.toLowerCase().includes(queryLower) ||
            p.category.toLowerCase().includes(queryLower)
        );
    }
    
    buildDynamicFilters(matchingProducts);
    applyFiltersAndRender(matchingProducts);
}

// Populate Sidebar Filter inputs dynamically based on listing items
function buildDynamicFilters(items) {
    const materialContainer = document.getElementById('material-filter-list');
    const colorContainer = document.getElementById('color-filter-grid');
    
    // Extract unique values
    const uniqueMaterials = [...new Set(items.map(p => p.specifications.material))];
    const uniqueColors = [...new Set(items.map(p => p.specifications.color.split(' / ')[0].trim()))];
    
    // Render materials
    materialContainer.innerHTML = '';
    uniqueMaterials.forEach(mat => {
        const checked = appState.activeFilters.materials.includes(mat) ? 'checked' : '';
        const label = document.createElement('label');
        label.className = 'filter-checkbox-label';
        label.innerHTML = `
            <input type="checkbox" class="material-filter-chk" value="${mat}" ${checked}>
            <span>${mat}</span>
        `;
        
        label.querySelector('input').addEventListener('change', (e) => {
            if (e.target.checked) {
                appState.activeFilters.materials.push(mat);
            } else {
                appState.activeFilters.materials = appState.activeFilters.materials.filter(m => m !== mat);
            }
            applyFiltersAndRender();
        });
        materialContainer.appendChild(label);
    });
    
    // Render colors
    colorContainer.innerHTML = '';
    uniqueColors.forEach(col => {
        const hex = colorMap[col.toLowerCase()] || '#ccc';
        const active = appState.activeFilters.colors.includes(col) ? 'active' : '';
        const div = document.createElement('div');
        div.className = `color-option ${active}`;
        div.style.backgroundColor = hex;
        div.title = col;
        
        div.addEventListener('click', () => {
            if (appState.activeFilters.colors.includes(col)) {
                appState.activeFilters.colors = appState.activeFilters.colors.filter(c => c !== col);
                div.classList.remove('active');
            } else {
                appState.activeFilters.colors.push(col);
                div.classList.add('active');
            }
            applyFiltersAndRender();
        });
        colorContainer.appendChild(div);
    });
}

// Filter and Sort implementation
function applyFiltersAndRender(customBaseList = null) {
    let list = customBaseList;
    
    if (!list) {
        if (appState.currentView === 'category') {
            list = appState.products.filter(p => p.category_slug === appState.currentCategorySlug);
        } else if (appState.currentView === 'search') {
            list = appState.products.filter(p => 
                p.name.toLowerCase().includes(appState.searchQuery.toLowerCase()) || 
                p.description.toLowerCase().includes(appState.searchQuery.toLowerCase()) ||
                p.category.toLowerCase().includes(appState.searchQuery.toLowerCase())
            );
        } else {
            list = [...appState.products];
        }
    }
    
    // Apply Price Filter
    list = list.filter(p => p.price <= appState.activeFilters.priceMax);
    
    // Apply Material Filter
    if (appState.activeFilters.materials.length > 0) {
        list = list.filter(p => appState.activeFilters.materials.includes(p.specifications.material));
    }
    
    // Apply Color Filter
    if (appState.activeFilters.colors.length > 0) {
        list = list.filter(p => {
            const itemColor = p.specifications.color.split(' / ')[0].trim();
            return appState.activeFilters.colors.includes(itemColor);
        });
    }
    
    // Apply Rating Filter
    if (appState.activeFilters.ratings.length > 0) {
        const minRating = Math.min(...appState.activeFilters.ratings);
        list = list.filter(p => p.rating >= minRating);
    }
    
    // Apply Sorting
    if (appState.currentSort === 'price-asc') {
        list.sort((a, b) => a.price - b.price);
    } else if (appState.currentSort === 'price-desc') {
        list.sort((a, b) => b.price - a.price);
    } else if (appState.currentSort === 'rating-desc') {
        list.sort((a, b) => b.rating - a.rating);
    } else if (appState.currentSort === 'reviews-desc') {
        list.sort((a, b) => b.review_count - a.review_count);
    }
    
    // Render
    renderCategoryGrid(list);
}

// Render Category Product Grid
function renderCategoryGrid(filteredList) {
    const grid = document.getElementById('category-products-grid');
    const noProducts = document.getElementById('no-products-msg');
    const countText = document.getElementById('product-count-text');
    
    countText.innerText = `${filteredList.length} Ürün Listelendi`;
    grid.innerHTML = '';
    
    if (filteredList.length === 0) {
        noProducts.style.display = 'block';
        grid.style.display = 'none';
    } else {
        noProducts.style.display = 'none';
        grid.style.display = 'grid';
        
        filteredList.forEach(product => {
            grid.appendChild(createProductCard(product));
        });
    }
}

// Reset filter settings
function resetFilters(shouldRender = true) {
    appState.activeFilters = {
        priceMax: 25000,
        materials: [],
        colors: [],
        ratings: []
    };
    appState.currentSort = 'default';
    
    // Reset HTML Form fields
    const slider = document.getElementById('price-range-slider');
    if (slider) {
        slider.value = 25000;
        document.getElementById('price-max-val').innerText = "25.000 TL";
    }
    
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) sortSelect.value = 'default';
    
    document.querySelectorAll('.material-filter-chk').forEach(chk => chk.checked = false);
    document.querySelectorAll('.color-option').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('input[name="rating-filter"]').forEach(chk => chk.checked = false);
    
    // Listen to rating filter changes
    document.querySelectorAll('input[name="rating-filter"]').forEach(chk => {
        chk.addEventListener('change', (e) => {
            const val = parseFloat(e.target.value);
            if (e.target.checked) {
                appState.activeFilters.ratings.push(val);
            } else {
                appState.activeFilters.ratings = appState.activeFilters.ratings.filter(r => r !== val);
            }
            applyFiltersAndRender();
        });
    });
    
    if (shouldRender) applyFiltersAndRender();
}

// Create Card Element for Grid/Slider
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.id = product.id;
    
    // Badging logic
    let badgeHtml = '';
    if (product.category_slug === 'premium-segment') {
        badgeHtml = `<span class="card-badge badge-premium">Premium Lüks</span>`;
    } else if (product.rating >= 4.9) {
        badgeHtml = `<span class="card-badge badge-bestseller">Çok Satan</span>`;
    } else if (product.review_count >= 100) {
        badgeHtml = `<span class="card-badge badge-trend">Trend</span>`;
    }
    
    const isWishlisted = appState.wishlist && appState.wishlist.includes(product.id);
    const heartFill = isWishlisted ? '#ff3b30' : 'none';
    const heartColor = isWishlisted ? '#ff3b30' : '#86868b';
    const heartBg = isWishlisted ? '#ffe5e5' : 'rgba(255,255,255,0.9)';
    
    card.innerHTML = `
        <div class="product-card-visual">
            ${badgeHtml}
            <button class="card-wishlist-btn" data-id="${product.id}" aria-label="Favorilere Ekle" style="position: absolute; top: 10px; right: 10px; border-radius: 50%; width: 32px; height: 32px; background: ${heartBg}; border: 1px solid rgba(0,0,0,0.05); display: flex; justify-content: center; align-items: center; cursor: pointer; color: ${heartColor}; transition: all 0.2s ease; z-index: 10; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="${heartFill}" stroke="currentColor" stroke-width="2.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
            </button>
            <img src="${product.image}" alt="${product.name}" class="product-card-img" style="width: 100%; height: 100%; object-fit: contain; padding: 0.35rem; transition: var(--transition-smooth);" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
            <div style="display: none;">
                ${generateCssBagHtml(product, 'thumb')}
            </div>
            <button class="quick-add-btn" data-id="${product.id}">Hızlı Ekle</button>
        </div>
        <div class="product-card-info">
            <span class="product-card-cat">${product.category}</span>
            <h4 class="product-card-title">${product.name}</h4>
            <div class="product-card-rating">
                <span class="stars-gold">★★★★★</span>
                <span class="rating-num">${product.rating}</span>
                <span class="reviews-count">(${product.review_count})</span>
            </div>
            <div class="product-card-price">${product.price.toLocaleString('tr-TR')} TL</div>
        </div>
    `;
    
    // Card Click opens Modal (excluding quick add or wishlist button clicks)
    card.addEventListener('click', (e) => {
        if (!e.target.closest('.quick-add-btn') && !e.target.closest('.card-wishlist-btn')) {
            openProductDetailModal(product);
        }
    });
    
    // Quick Add Button Listener
    card.querySelector('.quick-add-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        addToCart(product.id, 1);
    });
    
    // Wishlist Toggle Listener
    card.querySelector('.card-wishlist-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        toggleWishlist(product.id);
    });
    
    return card;
}

// Open Category Popup Modal and Render Category Products
function openCategoryPopup(slug, titleText) {
    const overlay = document.getElementById('category-popup-overlay');
    const titleEl = document.getElementById('category-popup-title');
    const gridEl = document.getElementById('category-popup-grid');
    const allLink = document.getElementById('category-popup-all-link');
    
    if (!overlay || !gridEl) return;
    
    titleEl.textContent = `${titleText} Koleksiyonu`;
    allLink.setAttribute('href', `category.html?cat=${slug}`);
    
    // Filter products of this category (check both categorySlug and category_slug for safety)
    const filteredProducts = appState.products.filter(p => p.category_slug === slug || p.categorySlug === slug);
    
    gridEl.innerHTML = '';
    if (filteredProducts.length === 0) {
        gridEl.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--apple-muted-text); padding: 40px 0;">Bu kategoride henüz ürün bulunmuyor.</p>';
    } else {
        filteredProducts.forEach(product => {
            const card = createProductCard(product);
            gridEl.appendChild(card);
        });
    }
    
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Close modal when clicking the "Tümünü Gör" link
    allLink.onclick = () => {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    };
}

// Open Product Detail Overlay Modal
function openProductDetailModal(product) {
    const modal = document.getElementById('product-modal-overlay');
    
    // Elements
    document.getElementById('modal-category').innerText = product.category;
    document.getElementById('modal-title').innerText = product.name;
    document.getElementById('modal-price').innerText = `${product.price.toLocaleString('tr-TR')} TL`;
    document.getElementById('modal-desc').innerText = product.description;
    
    // Specifications
    document.getElementById('spec-material').innerText = product.specifications.material;
    document.getElementById('spec-dimensions').innerText = product.specifications.dimensions;
    document.getElementById('spec-capacity').innerText = product.specifications.capacity;
    document.getElementById('spec-color').innerText = product.specifications.color;
    
    // Highlighted Specifications (New cards under visual)
    document.getElementById('modal-spec-material').innerText = product.specifications.material;
    document.getElementById('modal-spec-color').innerText = product.specifications.color;
    
    // CSS-drawn high-res product visual
    const visualContainer = document.getElementById('modal-product-visual');
    visualContainer.innerHTML = `
        <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: contain; padding: 0.35rem; display: block;" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
        <div style="display: none; margin: 0 auto;">
            ${generateCssBagHtml(product, 'detail')}
        </div>
    `;
    
    // Stars Rating calculation
    document.getElementById('modal-stars').innerText = '★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating));
    document.getElementById('modal-reviews-count').innerText = `(${product.review_count} Müşteri Değerlendirmesi)`;
    
    // Reset quantity inputs
    const qtyInput = document.getElementById('qty-input');
    qtyInput.value = "1";
    
    // Setup add-to-cart button inside modal
    const addBtn = document.getElementById('modal-add-to-cart-btn');
    // Remove previous listeners
    const newAddBtn = addBtn.cloneNode(true);
    addBtn.parentNode.replaceChild(newAddBtn, addBtn);
    
    newAddBtn.addEventListener('click', () => {
        const qty = parseInt(qtyInput.value);
        addToCart(product.id, qty);
        modal.classList.remove('active'); // Close modal
    });
    
    // Render dynamic reviews
    renderReviews(product.id);
    
    // Check login state for review form display
    const formContainer = document.querySelector('.review-form-container');
    if (formContainer) {
        if (!appState.user) {
            // User is not logged in: show friendly prompt with login button
            formContainer.innerHTML = `
                <div style="text-align: center; padding: 24px; background: rgba(0,0,0,0.02); border: 1px dashed rgba(0,0,0,0.1); border-radius: 16px;">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-bottom: 8px; color: #86868b;"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                    <h5 style="margin: 0 0 6px 0; font-size: 14px; font-weight: 600; color: #1d1d1f;">Değerlendirme Yazmak İçin Giriş Yapın</h5>
                    <p style="margin: 0 0 16px 0; font-size: 12px; color: #86868b;">Bu ürüne puan vermek ve yorum yazmak için lütfen hesabınıza giriş yapın.</p>
                    <button class="btn-apple-action" id="modal-review-login-btn" style="padding: 8px 18px; font-size: 12px; background-color: #1d1d1f; color: #fff; border: none; border-radius: 8px; cursor: pointer;">Giriş Yap / Üye Ol</button>
                </div>
            `;
            const loginBtn = document.getElementById('modal-review-login-btn');
            if (loginBtn) {
                loginBtn.addEventListener('click', () => {
                    const modalOverlay = document.getElementById('product-modal-overlay');
                    if (modalOverlay) modalOverlay.classList.remove('active');
                    document.body.style.overflow = '';
                    if (typeof openAuthModal === 'function') {
                        openAuthModal('login');
                    }
                });
            }
        } else {
            // User is logged in: show form but remove/hide name input row!
            formContainer.innerHTML = `
                <h4>Değerlendirme Yazın</h4>
                <form id="add-review-form" class="review-form" data-product-id="${product.id}">
                    <div style="margin-bottom: 12px; font-size: 13px; color: #1d1d1f;">
                        <strong>Yorum Yapıyor:</strong> <span style="color: #ff5533; font-weight: 600;">${maskName(appState.user.name)}</span>
                    </div>
                    <div class="form-row">
                        <label for="rev-rating">Puanınız (1-5):</label>
                        <select id="rev-rating" required style="border: 1px solid rgba(0,0,0,0.15); border-radius: 10px; padding: 8px;">
                            <option value="5">5 Yıldız - Harika</option>
                            <option value="4">4 Yıldız - İyi</option>
                            <option value="3">3 Yıldız - Ortalama</option>
                            <option value="2">2 Yıldız - Zayıf</option>
                            <option value="1">1 Yıldız - Kötü</option>
                        </select>
                    </div>
                    <div class="form-row">
                        <label for="rev-text">Yorumunuz:</label>
                        <textarea id="rev-text" required rows="4" placeholder="Ürün hakkındaki görüşleriniz..." style="border: 1px solid rgba(0,0,0,0.15); border-radius: 10px; padding: 10px;"></textarea>
                    </div>
                    <button type="submit" class="btn-apple-action" style="background-color:#18181b;">Gönder</button>
                </form>
            `;
            
            const form = document.getElementById('add-review-form');
            if (form) {
                form.addEventListener('submit', handleReviewSubmit);
            }
        }
    }
    
    // Related products rendering (3 products in the same category)
    renderRelatedProducts(product);
    
    // Show Modal
    modal.classList.add('active');
}

// Render related products in Modal
function renderRelatedProducts(currentProduct) {
    const grid = document.getElementById('modal-related-grid');
    grid.innerHTML = '';
    
    // Find 3 products from same category (excluding current)
    const related = appState.products
        .filter(p => p.category_slug === currentProduct.category_slug && p.id !== currentProduct.id)
        .slice(0, 3);
        
    related.forEach(p => {
        grid.appendChild(createProductCard(p));
    });
}

// Render User Reviews for specific product
async function renderReviews(productId) {
    const list = document.getElementById('modal-reviews-list');
    const avgNum = document.getElementById('review-avg-num');
    const totalLbl = document.getElementById('review-total-lbl');
    if (!list) return;

    // Load reviews from database
    try {
        let response;
        try {
            response = await fetch(`/api/reviews/${productId}`);
        } catch (e) {
            response = await fetch(`/api/reviews/${productId}`);
        }
        if (response && response.ok) {
            const dbReviews = await response.json();
            const mockReviews = appState.productReviews[productId] || [];
            const merged = [...dbReviews, ...mockReviews.filter(m => !dbReviews.some(d => d.author === m.author && d.text === m.text))];
            appState.productReviews[productId] = merged;
        }
    } catch (err) {
        console.warn("Could not load reviews from database. Using local mock reviews:", err.message);
    }

    const reviews = appState.productReviews[productId] || [];
    list.innerHTML = '';
    
    if (reviews.length === 0) {
        list.innerHTML = `<p class="no-reviews" style="color: var(--text-muted); font-size: 0.85rem;">Bu ürün için henüz değerlendirme yapılmamış.</p>`;
        avgNum.innerText = "-";
        totalLbl.innerText = "0 Değerlendirme";
        return;
    }
    
    const sum = reviews.reduce((acc, curr) => acc + curr.rating, 0);
    const avg = (sum / reviews.length).toFixed(1);
    
    avgNum.innerText = avg;
    totalLbl.innerText = `Toplam ${reviews.length} Değerlendirme`;
    
    reviews.forEach(rev => {
        const stars = '★'.repeat(rev.rating) + '☆'.repeat(5 - rev.rating);
        const item = document.createElement('div');
        item.className = 'review-item';
        item.innerHTML = `
            <div class="review-meta">
                <span class="review-author">${rev.author}</span>
                <span class="stars-gold">${stars}</span>
                <span class="review-date">${rev.date}</span>
            </div>
            <p class="review-text">${rev.text}</p>
        `;
        list.appendChild(item);
    });
}

// Synchronize local cart actions with PostgreSQL database
async function syncCartWithDB(productId, quantity, action = 'save') {
    if (!appState.user || !appState.user.id) return;
    try {
        let response;
        if (action === 'delete') {
            try {
                response = await fetch(`/api/cart/${productId}?userId=${appState.user.id}`, { method: 'DELETE' });
            } catch (e) {
                response = await fetch(`/api/cart/${productId}?userId=${appState.user.id}`, { method: 'DELETE' });
            }
        } else if (action === 'clear') {
            try {
                response = await fetch(`/api/cart/clear`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ userId: appState.user.id })
                });
            } catch (e) {
                response = await fetch(`/api/cart/clear`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ userId: appState.user.id })
                });
            }
        } else {
            try {
                response = await fetch(`/api/cart`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ userId: appState.user.id, productId, quantity })
                });
            } catch (e) {
                response = await fetch(`/api/cart`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ userId: appState.user.id, productId, quantity })
                });
            }
        }
        if (response && !response.ok) {
            console.error("Cart sync with DB failed:", response.statusText);
        }
    } catch (err) {
        console.warn("Backend cart sync unavailable. Falling back to local storage:", err.message);
    }
}

// Synchronize local favorites actions with PostgreSQL database
async function syncWishlistWithDB(productId, action) {
    if (!appState.user || !appState.user.id) return;
    try {
        let response;
        if (action === 'delete') {
            try {
                response = await fetch(`/api/favorites/${productId}?userId=${appState.user.id}`, { method: 'DELETE' });
            } catch (e) {
                response = await fetch(`/api/favorites/${productId}?userId=${appState.user.id}`, { method: 'DELETE' });
            }
        } else {
            try {
                response = await fetch(`/api/favorites`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ userId: appState.user.id, productId })
                });
            } catch (e) {
                response = await fetch(`/api/favorites`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ userId: appState.user.id, productId })
                });
            }
        }
        if (response && !response.ok) {
            console.error("Wishlist sync with DB failed:", response.statusText);
        }
    } catch (err) {
        console.warn("Backend favorites sync unavailable. Falling back to local storage:", err.message);
    }
}

// Cart State Actions
function addToCart(productId, quantity) {
    // Prevent adding to cart if not logged in
    if (!appState.user) {
        // Close any active product or category overlays first
        const productModal = document.getElementById('product-modal-overlay');
        if (productModal) {
            productModal.classList.remove('active');
            document.body.style.overflow = '';
        }
        const categoryModal = document.getElementById('category-popup-overlay');
        if (categoryModal) {
            categoryModal.classList.remove('active');
            document.body.style.overflow = '';
        }
        
        openAuthModal('login', true);
        return;
    }

    const product = appState.products.find(p => p.id === productId);
    if (!product) return;
    
    const existing = appState.cart.find(item => item.id === productId);
    let targetQty = quantity;
    if (existing) {
        existing.quantity += quantity;
        targetQty = existing.quantity;
    } else {
        appState.cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            category: product.category,
            category_slug: product.category_slug,
            quantity: quantity,
            productRef: product // store reference to fetch specific color/spec
        });
    }
    
    saveCart();
    syncCartWithDB(productId, targetQty, 'save');
    updateCartUI();
    
    // Open Cart drawer automatically for nice UX feedback
    document.getElementById('cart-drawer-overlay').classList.add('active');
    document.getElementById('cart-drawer').classList.add('active');
}

function removeFromCart(productId) {
    appState.cart = appState.cart.filter(item => item.id !== productId);
    saveCart();
    syncCartWithDB(productId, 0, 'delete');
    updateCartUI();
}

function updateQuantity(productId, change) {
    const item = appState.cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        syncCartWithDB(productId, item.quantity, 'save');
        updateCartUI();
    }
}

function saveCart() {
    localStorage.setItem('mio_bags_cart', JSON.stringify(appState.cart));
}

// Re-render Cart Drawer items
function updateCartUI() {
    const badge = document.getElementById('cart-count');
    const container = document.getElementById('cart-items-container');
    const subtotalText = document.getElementById('cart-subtotal');
    const totalText = document.getElementById('cart-total');
    const footer = document.getElementById('cart-footer');
    
    // Calculate total count
    const totalCount = appState.cart.reduce((acc, curr) => acc + curr.quantity, 0);
    if (badge) badge.innerText = totalCount;
    
    if (!container || !footer) return;
    
    if (appState.cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart-view">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                <p>Sepetiniz şu an boş.</p>
                <a href="#kategori/trend-cantalar" class="btn btn-dark btn-block" style="text-align: center; margin-top: 1rem;" id="cart-empty-shop-btn">Alışverişe Başla</a>
            </div>
        `;
        // Hide link click to close cart
        const btn = document.getElementById('cart-empty-shop-btn');
        if (btn) {
            btn.addEventListener('click', () => {
                document.getElementById('cart-drawer-overlay').classList.remove('active');
                document.getElementById('cart-drawer').classList.remove('active');
            });
        }
        footer.style.display = 'none';
        return;
    }
    
    footer.style.display = 'block';
    container.innerHTML = '';
    
    let subtotal = 0;
    
    appState.cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        const card = document.createElement('div');
        card.className = 'cart-item';
        card.innerHTML = `
            <div class="cart-item-visual">
                <img src="${item.productRef ? item.productRef.image : ''}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: contain; padding: 4px; display: block;" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
                <div class="css-bag-cart" style="display: none;">
                    ${generateCssBagHtml(item.productRef, 'thumb')}
                </div>
            </div>
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.name}</h4>
                <span class="cart-item-cat">${item.category}</span>
                <div class="cart-item-actions">
                    <div class="qty-control">
                        <button class="cart-qty-minus" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button class="cart-qty-plus" data-id="${item.id}">+</button>
                    </div>
                    <span class="cart-item-price">${itemTotal.toLocaleString('tr-TR')} TL</span>
                    <button class="cart-item-remove" data-id="${item.id}" title="Sepetten Çıkar">Kaldır</button>
                </div>
            </div>
        `;
        
        // Quantity events
        card.querySelector('.cart-qty-minus').addEventListener('click', () => updateQuantity(item.id, -1));
        card.querySelector('.cart-qty-plus').addEventListener('click', () => updateQuantity(item.id, 1));
        card.querySelector('.cart-item-remove').addEventListener('click', () => removeFromCart(item.id));
        
        container.appendChild(card);
    });
    
    subtotalText.innerText = `${subtotal.toLocaleString('tr-TR')} TL`;
    totalText.innerText = `${subtotal.toLocaleString('tr-TR')} TL`;
}

/* ==========================================
   CHECKOUT PAGE LOGIC
   ========================================== */
function openCheckoutPage() {
    if (window.closeCart) window.closeCart();
    const overlay = document.getElementById('checkout-overlay');
    const successScreen = document.getElementById('payment-success-screen');
    const checkoutPage = document.querySelector('.checkout-page');

    // Başarı ekranını gizle, asıl sayfayı göster
    successScreen.classList.remove('active');
    checkoutPage.style.display = 'block';

    // Formu sıfırla
    document.getElementById('payment-form').reset();
    document.getElementById('card-number-display').textContent = '•••• •••• •••• ••••';
    document.getElementById('card-holder-display').textContent = 'AD SOYAD';
    document.getElementById('card-expiry-display').textContent = 'AA/YY';
    document.getElementById('card-cvv-display').textContent = '•••';
    document.getElementById('card-preview-inner').classList.remove('flipped');

    // Coupon Reset on checkout load
    appState.appliedCoupon = null;
    appState.couponDiscountValue = 0;
    appState.couponDiscountType = 'flat';
    const couponInput = document.getElementById('checkout-coupon-input');
    if (couponInput) couponInput.value = '';
    const couponMsg = document.getElementById('checkout-coupon-msg');
    if (couponMsg) {
        couponMsg.style.display = 'none';
        couponMsg.textContent = '';
    }

    // Sipariş özetini doldur
    populateCheckoutSummary();

    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCheckoutPage() {
    const overlay = document.getElementById('checkout-overlay');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

function populateCheckoutSummary() {
    const summaryItems = document.getElementById('checkout-summary-items');
    const subtotalEl = document.getElementById('checkout-subtotal');
    const totalEl = document.getElementById('checkout-total');
    if (!summaryItems) return;
    summaryItems.innerHTML = '';

    let subtotal = 0;
    appState.cart.forEach(item => {
        const product = appState.products.find(p => p.id === item.id);
        if (!product) return;
        const price = product.discounted_price || product.price;
        const quantity = item.quantity || item.qty || 0;
        const lineTotal = price * quantity;
        subtotal += lineTotal;

        const imgUrl = product.image || product.image_path || product.imagePath;

        const div = document.createElement('div');
        div.className = 'summary-item';
        div.innerHTML = `
            <div class="summary-item-img">
                ${imgUrl
                    ? `<img src="${imgUrl}" alt="${product.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">`
                    : ''
                }
                <svg width="30" height="30" viewBox="0 0 40 40" fill="none" stroke="#999" stroke-width="1.5" style="display: ${imgUrl ? 'none' : 'block'};"><rect x="5" y="12" width="30" height="22" rx="3"/><path d="M13 12v-2a7 7 0 0 1 14 0v2"/></svg>
            </div>
            <div class="summary-item-info">
                <div class="summary-item-name">${product.name}</div>
                <div class="summary-item-qty">Adet: ${quantity}</div>
            </div>
            <div class="summary-item-price">${lineTotal.toLocaleString('tr-TR')} TL</div>
        `;
        summaryItems.appendChild(div);
    });

    if (subtotalEl) subtotalEl.textContent = `${subtotal.toLocaleString('tr-TR')} TL`;
    
    // Deduct coupon discount if applied
    let total = subtotal;
    let discount = 0;
    const discountRow = document.getElementById('checkout-discount-row');
    const discountValEl = document.getElementById('checkout-discount');
    
    if (appState.appliedCoupon) {
        if (appState.couponDiscountType === 'percent') {
            discount = subtotal * (appState.couponDiscountValue / 100);
        } else {
            discount = appState.couponDiscountValue;
        }
        
        if (discountRow) discountRow.style.display = 'flex';
        if (discountValEl) discountValEl.textContent = `-${discount.toLocaleString('tr-TR')} TL`;
        total = Math.max(0, subtotal - discount);
    } else {
        if (discountRow) discountRow.style.display = 'none';
    }
    
    if (totalEl) totalEl.textContent = `${total.toLocaleString('tr-TR')} TL`;
}

// ==========================================
// DİNAMİK YARDIM VE DESTEK MODAL SİSTEMİ
// ==========================================
function setupHelpModal() {
    let overlay = document.getElementById('help-modal-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'help-modal-overlay';
        overlay.className = 'product-modal-overlay';
        overlay.style.cssText = 'display: flex; opacity: 0; visibility: hidden; transition: all 0.3s ease; justify-content: center; align-items: center; z-index: 10000; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.4); backdrop-filter: blur(20px);';
        
        overlay.innerHTML = `
            <div class="product-modal" style="max-width: 600px; padding: 30px; border-radius: 24px; background: rgba(255,255,255,0.95); box-shadow: 0 20px 50px rgba(0,0,0,0.1); width: 90%; max-height: 80vh; overflow-y: auto; position: relative; border: 1px solid rgba(0,0,0,0.08);">
                <button id="help-modal-close" class="product-modal-close" style="position: absolute; right: 20px; top: 20px; background: none; border: none; cursor: pointer; color: #1d1d1f;" aria-label="Kapat">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
                <h3 style="font-size: 22px; font-weight: 700; margin-bottom: 20px; color: #1d1d1f; border-bottom: 1px solid rgba(0,0,0,0.05); padding-bottom: 12px;" id="help-modal-title">Destek ve Yardım</h3>
                
                <div class="help-tabs" style="display: flex; gap: 15px; border-bottom: 1px solid rgba(0,0,0,0.08); padding-bottom: 12px; margin-bottom: 20px; overflow-x: auto; white-space: nowrap;">
                    <button id="tab-faq" class="help-tab-btn" style="background: none; border: none; font-weight: 600; font-size: 14px; cursor: pointer; padding: 4px 8px; transition: color 0.2s;">Sıkça Sorulan Sorular</button>
                    <button id="tab-shipping" class="help-tab-btn" style="background: none; border: none; font-weight: 600; font-size: 14px; cursor: pointer; padding: 4px 8px; transition: color 0.2s;">Kargo & İade Politikası</button>
                    <button id="tab-kvkk" class="help-tab-btn" style="background: none; border: none; font-weight: 600; font-size: 14px; cursor: pointer; padding: 4px 8px; transition: color 0.2s;">KVKK Aydınlatma</button>
                </div>
                
                <div id="help-modal-content" style="color: #515154; line-height: 1.6; font-size: 14px;">
                    <!-- Content will be injected dynamically -->
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
        
        document.getElementById('help-modal-close').addEventListener('click', () => {
            closeHelpModal();
        });
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeHelpModal();
        });
        
        document.getElementById('tab-faq').addEventListener('click', () => {
            switchHelpTab('faq');
        });
        document.getElementById('tab-shipping').addEventListener('click', () => {
            switchHelpTab('shipping');
        });
        document.getElementById('tab-kvkk').addEventListener('click', () => {
            switchHelpTab('kvkk');
        });
    }
    
    // Global delegation to handle clicks on help/kargo/kvkk links from anywhere
    document.addEventListener('click', (e) => {
        const link = e.target.closest('a[href*="#yardim"], a[href*="#kargo"], a[href*="#kvkk"]');
        if (link) {
            e.preventDefault();
            if (typeof closeProfile === 'function') closeProfile(); // close drawer
            const href = link.getAttribute('href');
            const targetTab = href.includes('kargo') ? 'shipping' : (href.includes('kvkk') ? 'kvkk' : 'faq');
            openHelpModal(targetTab);
        }
    });
}

function openHelpModal(tab) {
    const overlay = document.getElementById('help-modal-overlay');
    if (!overlay) return;
    
    if (window.closeCart) window.closeCart();
    overlay.style.visibility = 'visible';
    overlay.style.opacity = '1';
    overlay.style.pointerEvents = 'auto';
    document.body.style.overflow = 'hidden';
    
    switchHelpTab(tab);
}

function closeHelpModal() {
    const overlay = document.getElementById('help-modal-overlay');
    if (!overlay) return;
    
    overlay.style.opacity = '0';
    overlay.style.visibility = 'hidden';
    overlay.style.pointerEvents = 'none';
    document.body.style.overflow = '';
}

function switchHelpTab(tab) {
    const tabFaq = document.getElementById('tab-faq');
    const tabShipping = document.getElementById('tab-shipping');
    const tabKvkk = document.getElementById('tab-kvkk');
    const content = document.getElementById('help-modal-content');
    
    if (!tabFaq || !tabShipping || !tabKvkk || !content) return;
    
    tabFaq.style.color = '#515154';
    tabFaq.style.borderBottom = 'none';
    tabShipping.style.color = '#515154';
    tabShipping.style.borderBottom = 'none';
    tabKvkk.style.color = '#515154';
    tabKvkk.style.borderBottom = 'none';
    
    if (tab === 'faq') {
        tabFaq.style.color = '#3b82f6';
        tabFaq.style.borderBottom = '2px solid #3b82f6';
        
        content.innerHTML = `
            <div style="margin-bottom: 16px;">
                <h4 style="font-weight: 600; color: #1d1d1f; font-size: 15px; margin-bottom: 6px;">Mio çantaları su geçirmez mi?</h4>
                <p>Evet, tüm sırt çantası ve teknolojik çanta modellerimiz su geçirmez balistik naylon kumaşlar ve su sızdırmaz fermuarlar ile üretilmektedir.</p>
            </div>
            <div style="margin-bottom: 16px;">
                <h4 style="font-weight: 600; color: #1d1d1f; font-size: 15px; margin-bottom: 6px;">Deri çantaların bakımı nasıl yapılmalıdır?</h4>
                <p>Premium deri çantalarımız yüksek kaliteli hakiki napa derisinden üretilmiştir. Kimyasal temizleyiciler yerine sadece hafif nemli pamuklu bir bez ile temizlenmesi önerilir.</p>
            </div>
            <div style="margin-bottom: 16px;">
                <h4 style="font-weight: 600; color: #1d1d1f; font-size: 15px; margin-bottom: 6px;">Tasarımı kişiselleştirebilir miyim?</h4>
                <p>Evet, 'Bize Ulaşın' linkini ya da stüdyodaki 'Tasarımcı ile Görüşün' butonunu kullanarak baş tasarımcımızla doğrudan canlı sohbete geçebilir, sıcak baskı monogram (isim yazma) veya özel detay taleplerinizi iletebilirsiniz.</p>
            </div>
        `;
    } else if (tab === 'shipping') {
        tabShipping.style.color = '#3b82f6';
        tabShipping.style.borderBottom = '2px solid #3b82f6';
        
        content.innerHTML = `
            <div style="margin-bottom: 16px;">
                <h4 style="font-weight: 600; color: #1d1d1f; font-size: 15px; margin-bottom: 6px;">Kargo teslimatı kaç günde yapılır?</h4>
                <p>Siparişleriniz 24 saat içinde özenle hazırlanıp kargoya verilmektedir. İstanbul içi gönderiler 1-2 iş günü, diğer tüm şehirlere ise 2-3 iş günü içerisinde teslim edilir.</p>
            </div>
            <div style="margin-bottom: 16px;">
                <h4 style="font-weight: 600; color: #1d1d1f; font-size: 15px; margin-bottom: 6px;">İade süresi ve şartları nelerdir?</h4>
                <p>Kullanılmamış, etiketleri sökülmemiş ve orijinal ambalajı zarar görmemiş ürünleri teslim aldığınız tarihten itibaren 14 gün içerisinde ücretsiz olarak kargo ile iade edebilirsiniz.</p>
            </div>
            <div style="margin-bottom: 16px;">
                <h4 style="font-weight: 600; color: #1d1d1f; font-size: 15px; margin-bottom: 6px;">Kargo ücretli mi?</h4>
                <p>Mio Bags Store'da tüm siparişlerinizde kargo ve teslimat tamamen ücretsizdir.</p>
            </div>
        `;
    } else if (tab === 'kvkk') {
        tabKvkk.style.color = '#3b82f6';
        tabKvkk.style.borderBottom = '2px solid #3b82f6';
        
        content.innerHTML = `
            <div style="margin-bottom: 16px; max-height: 45vh; overflow-y: auto; padding-right: 8px;">
                <h4 style="font-weight: 700; color: #1d1d1f; font-size: 14px; margin-bottom: 8px;">KVKK Aydınlatma Metni</h4>
                <p style="margin-bottom: 12px; font-size: 13px;">Mio Store olarak kişisel verilerinizin güvenliğine önem veriyoruz. 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) uyarınca veri sorumlusu sıfatıyla hareket etmekteyiz.</p>
                
                <h5 style="font-weight: 600; color: #1d1d1f; font-size: 13px; margin: 12px 0 6px 0;">1. Kişisel Verilerin Toplanma Yöntemi</h5>
                <p style="margin-bottom: 12px; font-size: 13px;">Kişisel verileriniz, internet sitemiz üzerinden üyelik kaydı oluştururken, alışveriş yaparken, destek ekibiyle iletişime geçerken elektronik ortamda toplanmaktadır.</p>
                
                <h5 style="font-weight: 600; color: #1d1d1f; font-size: 13px; margin: 12px 0 6px 0;">2. Verilerin İşlenme Amaçları</h5>
                <p style="margin-bottom: 12px; font-size: 13px;">Toplanan ad, soyad, e-posta, teslimat adresi gibi kişisel verileriniz siparişlerinizin ulaştırılması, üyelik işlemlerinizin yönetilmesi ve müşteri destek taleplerinin yanıtlanması amacıyla işlenmektedir.</p>
                
                <h5 style="font-weight: 600; color: #1d1d1f; font-size: 13px; margin: 12px 0 6px 0;">3. Üçüncü Kişilere Aktarım</h5>
                <p style="margin-bottom: 12px; font-size: 13px;">Kişisel verileriniz, kargo teslimat işlemlerinin yürütülebilmesi amacıyla yalnızca ilgili kargo ve lojistik firmalarıyla (MNG Kargo, Yurtiçi Kargo vb.) paylaşılmaktadır. Üçüncü şahıslara ticari amaçlarla asla satılmamaktadır.</p>
                
                <h5 style="font-weight: 600; color: #1d1d1f; font-size: 13px; margin: 12px 0 6px 0;">4. Haklarınız</h5>
                <p style="font-size: 13px;">KVKK'nın 11. maddesi uyarınca veri sorumlusuna başvurarak verilerinizin silinmesini isteme, işlenip işlenmediğini öğrenme ve düzeltilmesini talep etme haklarına sahipsiniz.</p>
            </div>
        `;
    }
}

// ==========================================
// DİNAMİK OTURUM AÇ / KAYIT OL MODAL SİSTEMİ
// ==========================================
function setupAuthModal() {
    let overlay = document.getElementById('auth-modal-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'auth-modal-overlay';
        overlay.className = 'product-modal-overlay';
        overlay.style.cssText = 'display: flex; opacity: 0; visibility: hidden; transition: all 0.3s ease; justify-content: center; align-items: center; z-index: 10001; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.4); backdrop-filter: blur(20px);';
        
        overlay.innerHTML = `
            <div class="product-modal" style="max-width: 420px; padding: 36px; border-radius: 28px; background: rgba(255,255,255,0.96); box-shadow: 0 25px 60px rgba(0,0,0,0.12); width: 90%; border: 1px solid rgba(0,0,0,0.06); position: relative; transition: all 0.3s ease;">
                <button id="auth-modal-close" class="product-modal-close" style="position: absolute; right: 20px; top: 20px; background: none; border: none; cursor: pointer; color: #1d1d1f;" aria-label="Kapat">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
                
                <!-- Dynamic Warning Banner inside Auth Modal -->
                <div id="auth-warning-banner" style="display: none; background: rgba(255, 149, 0, 0.1); border: 1px solid rgba(255, 149, 0, 0.25); border-radius: 12px; padding: 12px; margin-bottom: 20px; color: #e07d00; font-size: 13px; font-weight: 600; align-items: center; gap: 10px;">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="flex-shrink:0;"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                    <span>Sepete ürün eklemek için lütfen giriş yapın.</span>
                </div>
                
                <!-- Auth Tabs -->
                <div class="auth-tabs" style="display: flex; gap: 20px; margin-bottom: 28px; border-bottom: 1px solid rgba(0,0,0,0.06); padding-bottom: 10px;">
                    <button id="tab-login" style="background: none; border: none; font-size: 18px; font-weight: 700; cursor: pointer; color: #1d1d1f; padding: 4px 0; position: relative;">Oturum Aç</button>
                    <button id="tab-register" style="background: none; border: none; font-size: 18px; font-weight: 700; cursor: pointer; color: #86868b; padding: 4px 0; position: relative;">Kayıt Ol</button>
                </div>
                
                <!-- Login Form -->
                <form id="login-form" style="display: flex; flex-direction: column; gap: 16px;">
                    <h2 style="display:none;">Giriş</h2>
                    <div style="display: flex; flex-direction: column; gap: 6px;">
                        <label for="login-email" style="font-size: 12px; font-weight: 600; color: #515154;">E-posta Adresi</label>
                        <input type="email" id="login-email" required placeholder="ornek@miostore.com" style="padding: 12px; border-radius: 10px; border: 1px solid rgba(0,0,0,0.1); background: #f5f5f7; font-size: 14px; outline: none; transition: border-color 0.2s;">
                    </div>
                    <div style="display: flex; flex-direction: column; gap: 6px;">
                        <label for="login-password" style="font-size: 12px; font-weight: 600; color: #515154;">Şifre</label>
                        <input type="password" id="login-password" required placeholder="••••••••" style="padding: 12px; border-radius: 10px; border: 1px solid rgba(0,0,0,0.1); background: #f5f5f7; font-size: 14px; outline: none; transition: border-color 0.2s;">
                    </div>
                    <button type="submit" class="btn-apple-action" style="background: #1d1d1f; color: white; padding: 14px; border-radius: 12px; font-weight: 600; border: none; cursor: pointer; margin-top: 10px; font-size: 14px; transition: background 0.2s;">Oturum Aç</button>
                </form>
                
                <!-- Register Form -->
                <form id="register-form" style="display: none; flex-direction: column; gap: 16px;">
                    <h2 style="display:none;">Kayıt</h2>
                    <div style="display: flex; flex-direction: column; gap: 6px;">
                        <label for="register-name" style="font-size: 12px; font-weight: 600; color: #515154;">Adınız Soyadınız</label>
                        <input type="text" id="register-name" required placeholder="Ahmet Yılmaz" style="padding: 12px; border-radius: 10px; border: 1px solid rgba(0,0,0,0.1); background: #f5f5f7; font-size: 14px; outline: none; transition: border-color 0.2s;">
                    </div>
                    <div style="display: flex; flex-direction: column; gap: 6px;">
                        <label for="register-email" style="font-size: 12px; font-weight: 600; color: #515154;">E-posta Adresi</label>
                        <input type="email" id="register-email" required placeholder="ornek@miostore.com" style="padding: 12px; border-radius: 10px; border: 1px solid rgba(0,0,0,0.1); background: #f5f5f7; font-size: 14px; outline: none; transition: border-color 0.2s;">
                    </div>
                    <div style="display: flex; flex-direction: column; gap: 6px;">
                        <label for="register-password" style="font-size: 12px; font-weight: 600; color: #515154;">Şifre</label>
                        <input type="password" id="register-password" required placeholder="En az 6 karakter" minlength="6" style="padding: 12px; border-radius: 10px; border: 1px solid rgba(0,0,0,0.1); background: #f5f5f7; font-size: 14px; outline: none; transition: border-color 0.2s;">
                    </div>
                    <button type="submit" class="btn-apple-action" style="background: #3b82f6; color: white; padding: 14px; border-radius: 12px; font-weight: 600; border: none; cursor: pointer; margin-top: 10px; font-size: 14px; transition: background 0.2s;">Hesap Oluştur</button>
                </form>
                
                <!-- Success State Overlay -->
                <div id="auth-success-state" style="display: none; position: absolute; top: 0; left: 0; width: 100%; height: 100%; border-radius: 28px; background: rgba(255,255,255,0.98); justify-content: center; align-items: center; flex-direction: column; padding: 30px; text-align: center; z-index: 10;">
                    <div style="width: 72px; height: 72px; border-radius: 50%; background: #34c759; display: flex; justify-content: center; align-items: center; margin-bottom: 20px; color: white; box-shadow: 0 8px 24px rgba(52, 199, 89, 0.3);">
                        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    </div>
                    <h4 style="font-size: 20px; font-weight: 750; color: #1d1d1f; margin-bottom: 8px;" id="auth-success-title">Giriş Başarılı!</h4>
                    <p style="font-size: 14px; color: #86868b; margin-bottom: 24px;" id="auth-success-desc">Mio dünyasına hoş geldiniz. Mağazaya yönlendiriliyorsunuz...</p>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
        
        // Add close event listeners
        document.getElementById('auth-modal-close').addEventListener('click', closeAuthModal);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeAuthModal();
        });
        
        // Tab switching
        const tabLogin = document.getElementById('tab-login');
        const tabRegister = document.getElementById('tab-register');
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');
        
        tabLogin.addEventListener('click', () => {
            switchAuthTab('login');
        });
        tabRegister.addEventListener('click', () => {
            switchAuthTab('register');
        });
        
        // Input focus styling
        const inputs = overlay.querySelectorAll('input');
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                input.style.borderColor = '#3b82f6';
                input.style.background = '#ffffff';
            });
            input.addEventListener('blur', () => {
                input.style.borderColor = 'rgba(0,0,0,0.1)';
                input.style.background = '#f5f5f7';
            });
        });
        
        // Submit listeners
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('login-email');
            const passwordInput = document.getElementById('login-password');
            if (!emailInput || !passwordInput) return;
            
            try {
                const data = await apiFetch('/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: emailInput.value, password: passwordInput.value })
                });
                
                appState.user = {
                    id: data.user.id,
                    name: data.user.username,
                    email: data.user.email,
                    is_admin: !!data.user.is_admin
                };
                localStorage.setItem('mio_bags_user', JSON.stringify(appState.user));
                showAuthSuccess('Oturum Açıldı!', 'Mio hesabınıza başarıyla giriş yaptınız. Mağazaya yönlendiriliyorsunuz...');
            } catch (err) {
                showToast(err.message || "Giriş yapılamadı.", "error");
            }
        });
        
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const nameInput = document.getElementById('register-name');
            const emailInput = document.getElementById('register-email');
            const passwordInput = document.getElementById('register-password');
            if (!nameInput || !emailInput || !passwordInput) return;
            
            try {
                const data = await apiFetch('/auth/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username: nameInput.value, email: emailInput.value, password: passwordInput.value })
                });
                
                appState.user = {
                    id: data.user.id,
                    name: data.user.username,
                    email: data.user.email,
                    is_admin: false
                };
                localStorage.setItem('mio_bags_user', JSON.stringify(appState.user));
                showAuthSuccess('Kayıt Tamamlandı!', 'Mio hesabınız başarıyla oluşturuldu. Mağazaya yönlendiriliyorsunuz...');
            } catch (err) {
                showToast(err.message || "Kayıt yapılamadı.", "error");
            }
        });
    }

    function showGoogleOAuth() {
        let oauthOverlay = document.getElementById('google-oauth-overlay');
        if (oauthOverlay) return;
        
        oauthOverlay = document.createElement('div');
        oauthOverlay.id = 'google-oauth-overlay';
        oauthOverlay.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; z-index: 100002; background: rgba(0,0,0,0.55); display: flex; align-items: center; justify-content: center; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; opacity: 0; transition: opacity 0.25s ease;';
        
        oauthOverlay.innerHTML = `
            <div id="google-oauth-card" style="background: #ffffff; width: 380px; border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.3); overflow: hidden; display: flex; flex-direction: column; transform: scale(0.95); transition: transform 0.25s ease;">
                <div style="padding: 24px 24px 16px 24px; text-align: center; border-bottom: 1px solid #e0e0e0; position: relative;">
                    <button id="google-oauth-close" style="position: absolute; right: 15px; top: 15px; background: none; border: none; cursor: pointer; color: #5f6368; font-size: 20px; line-height: 1;" aria-label="Kapat">&times;</button>
                    <svg width="24" height="24" viewBox="0 0 24 24" style="margin-bottom: 10px; display: inline-block;">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                    </svg>
                    <h3 style="margin: 0; font-size: 16px; font-weight: 500; color: #202124;">Bir hesap seçin</h3>
                    <p style="margin: 4px 0 0 0; font-size: 12px; color: #5f6368;">miostore.com uygulamasına devam et</p>
                </div>
                
                <div id="google-oauth-body" style="display: flex; flex-direction: column;">
                    <div class="google-account-row" style="display: flex; align-items: center; padding: 12px 24px; cursor: pointer; transition: background 0.2s;" data-email="arda.borekci@gmail.com" data-name="Arda Börekçi">
                        <div style="width: 32px; height: 32px; border-radius: 50%; background: #3b82f6; color: white; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 14px; margin-right: 12px;">A</div>
                        <div style="display: flex; flex-direction: column; text-align: left;">
                            <span style="font-size: 13.5px; font-weight: 500; color: #3c4043;">Arda Börekçi</span>
                            <span style="font-size: 11.5px; color: #5f6368;">arda.borekci@gmail.com</span>
                        </div>
                    </div>
                    <div class="google-account-row" style="display: flex; align-items: center; padding: 12px 24px; cursor: pointer; transition: background 0.2s; border-top: 1px solid #f1f1f1;" data-email="mio.user@gmail.com" data-name="Mio Misafir">
                        <div style="width: 32px; height: 32px; border-radius: 50%; background: #ff9f0a; color: white; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 14px; margin-right: 12px;">M</div>
                        <div style="display: flex; flex-direction: column; text-align: left;">
                            <span style="font-size: 13.5px; font-weight: 500; color: #3c4043;">Mio Misafir</span>
                            <span style="font-size: 11.5px; color: #5f6368;">mio.user@gmail.com</span>
                        </div>
                    </div>
                    <div class="google-account-row" id="google-add-custom-account" style="display: flex; align-items: center; padding: 12px 24px; cursor: pointer; transition: background 0.2s; border-top: 1px solid #f1f1f1; color: #1a73e8; text-align: left;">
                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" style="margin-right: 12px; flex-shrink:0;">
                            <path d="M9 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm8.93 1.93c-1.07-.55-2.28-.93-3.93-.93-.82 0-1.55.15-2.23.4l1.24 1.24c.32-.08.64-.14.99-.14 1.51 0 3.01.5 3.93.93v2.57h-3.93l1.5 1.5H19v-4.07c0-1-.53-1.87-1.07-2.5zm-8.93.57C6.48 14.5 2 16.74 2 19v3h14v-3c0-2.26-4.48-4.5-7-4.5z"/>
                        </svg>
                        <span style="font-size: 13.5px; font-weight: 500;">Başka bir hesap kullanın</span>
                    </div>
                </div>
                
                <div style="padding: 16px 24px; background: #f8f9fa; display: flex; justify-content: space-between; font-size: 11px; color: #5f6368; border-top: 1px solid #e0e0e0;">
                    <span>Türkçe</span>
                    <span style="display: flex; gap: 10px;">
                        <a href="help.html" target="_blank" style="color: inherit; text-decoration: none;">Yardım</a>
                        <a href="help.html?tab=kvkk" target="_blank" style="color: inherit; text-decoration: none;">Gizlilik</a>
                    </span>
                </div>
            </div>
        `;
        
        document.body.appendChild(oauthOverlay);
        
        // Animate fade-in
        setTimeout(() => {
            oauthOverlay.style.opacity = '1';
            document.getElementById('google-oauth-card').style.transform = 'scale(1)';
        }, 10);
        
        const closeOAuth = () => {
            oauthOverlay.style.opacity = '0';
            document.getElementById('google-oauth-card').style.transform = 'scale(0.95)';
            setTimeout(() => oauthOverlay.remove(), 250);
        };
        
        document.getElementById('google-oauth-close').addEventListener('click', closeOAuth);
        oauthOverlay.addEventListener('click', (e) => {
            if (e.target === oauthOverlay) closeOAuth();
        });
        
        // Add hover behavior to rows
        const rows = oauthOverlay.querySelectorAll('.google-account-row');
        rows.forEach(r => {
            r.addEventListener('mouseenter', () => r.style.background = '#f8f9fa');
            r.addEventListener('mouseleave', () => r.style.background = 'none');
        });
        
        // Account Selection Trigger
        oauthOverlay.querySelectorAll('.google-account-row[data-email]').forEach(row => {
            row.addEventListener('click', async () => {
                const email = row.getAttribute('data-email');
                const name = row.getAttribute('data-name');
                closeOAuth();
                await performGoogleAuthSubmit(email, name);
            });
        });
        
        // Custom Account Form switch
        document.getElementById('google-add-custom-account').addEventListener('click', () => {
            const body = document.getElementById('google-oauth-body');
            body.innerHTML = `
                <div id="google-custom-account-form" style="padding: 24px; display: flex; flex-direction: column; gap: 16px;">
                    <input type="text" id="google-custom-name" placeholder="Adınız Soyadınız" style="padding: 10px 12px; border-radius: 4px; border: 1px solid #dadce0; font-size: 14px; outline: none; width: 100%;">
                    <input type="email" id="google-custom-email" placeholder="E-posta (Gmail)" style="padding: 10px 12px; border-radius: 4px; border: 1px solid #dadce0; font-size: 14px; outline: none; width: 100%;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px; width: 100%;">
                        <button id="google-custom-back" style="background: none; border: none; color: #1a73e8; font-weight: 500; font-size: 14px; cursor: pointer; padding: 8px;">Geri</button>
                        <button id="google-custom-submit" style="background: #1a73e8; border: none; color: white; padding: 10px 24px; border-radius: 4px; font-weight: 500; font-size: 14px; cursor: pointer;">Giriş Yap</button>
                    </div>
                </div>
            `;
            
            document.getElementById('google-custom-back').addEventListener('click', () => {
                closeOAuth();
                showGoogleOAuth(); // Reload chooser
            });
            
            document.getElementById('google-custom-submit').addEventListener('click', async () => {
                const name = document.getElementById('google-custom-name').value.trim();
                const email = document.getElementById('google-custom-email').value.trim();
                if (!name || !email) {
                    showToast("Lütfen tüm alanları doldurun.", "error");
                    return;
                }
                if (!email.includes('@')) {
                    showToast("Geçersiz e-posta adresi.", "error");
                    return;
                }
                closeOAuth();
                await performGoogleAuthSubmit(email, name);
            });
        });
    }

    async function performGoogleAuthSubmit(email, name) {
        try {
            const data = await apiFetch('/auth/google', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, name })
            });
            
            appState.user = {
                id: data.user.id,
                name: data.user.username,
                email: data.user.email,
                is_admin: !!data.user.is_admin
            };
            localStorage.setItem('mio_bags_user', JSON.stringify(appState.user));
            showAuthSuccess('Google ile Giriş Yapıldı!', 'Mio hesabınıza Google ile başarıyla giriş yaptınız. Mağazaya yönlendiriliyorsunuz...');
        } catch (err) {
            showToast(err.message || "Google girişi başarısız oldu.", "error");
        }
    }
    
    // Bind buttons globally (on landing page and drawer)
    document.querySelectorAll('#nav-login-btn, #mobile-login-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            openAuthModal('login');
        });
    });
    
    document.querySelectorAll('#nav-register-btn, #mobile-register-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            openAuthModal('register');
        });
    });
}

function openAuthModal(tab, showWarning = false) {
    const overlay = document.getElementById('auth-modal-overlay');
    if (!overlay) return;
    
    if (window.closeCart) window.closeCart();
    overlay.style.visibility = 'visible';
    overlay.style.opacity = '1';
    overlay.style.pointerEvents = 'auto';
    document.body.style.overflow = 'hidden';
    
    // Reset success screen
    document.getElementById('auth-success-state').style.display = 'none';
    
    // Toggle warning banner
    const banner = document.getElementById('auth-warning-banner');
    if (banner) {
        banner.style.display = showWarning ? 'flex' : 'none';
    }
    
    switchAuthTab(tab);
}

function closeAuthModal() {
    const overlay = document.getElementById('auth-modal-overlay');
    if (!overlay) return;
    
    overlay.style.opacity = '0';
    overlay.style.visibility = 'hidden';
    overlay.style.pointerEvents = 'none';
    document.body.style.overflow = '';
}

function switchAuthTab(tab) {
    const tabLogin = document.getElementById('tab-login');
    const tabRegister = document.getElementById('tab-register');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    
    if (!tabLogin || !tabRegister || !loginForm || !registerForm) return;
    
    if (tab === 'login') {
        tabLogin.style.color = '#1d1d1f';
        tabLogin.style.borderBottom = '2px solid #1d1d1f';
        tabRegister.style.color = '#86868b';
        tabRegister.style.borderBottom = 'none';
        
        loginForm.style.display = 'flex';
        registerForm.style.display = 'none';
    } else {
        tabRegister.style.color = '#1d1d1f';
        tabRegister.style.borderBottom = '2px solid #1d1d1f';
        tabLogin.style.color = '#86868b';
        tabLogin.style.borderBottom = 'none';
        
        registerForm.style.display = 'flex';
        loginForm.style.display = 'none';
    }
}

function showAuthSuccess(title, desc) {
    const successScreen = document.getElementById('auth-success-state');
    const successTitle = document.getElementById('auth-success-title');
    const successDesc = document.getElementById('auth-success-desc');
    
    if (!successScreen || !successTitle || !successDesc) return;
    
    successTitle.textContent = title;
    successDesc.textContent = desc;
    
    // Save mock details if user is not set (e.g. offline fallback fallback)
    if (!appState.user) {
        const regName = document.getElementById('register-name');
        const regEmail = document.getElementById('register-email');
        const logEmail = document.getElementById('login-email');
        
        appState.user = {
            id: 99999,
            name: (regName && regName.value) ? regName.value : 'Ahmet Yılmaz',
            email: (regEmail && regEmail.value) ? regEmail.value : ((logEmail && logEmail.value) ? logEmail.value : 'ahmet@gmail.com'),
            is_admin: false
        };
        localStorage.setItem('mio_bags_user', JSON.stringify(appState.user));
    }
    
    successScreen.style.display = 'flex';
    successScreen.style.opacity = '0';
    setTimeout(() => {
        successScreen.style.opacity = '1';
        successScreen.style.transition = 'opacity 0.3s ease';
    }, 10);
    
    setTimeout(() => {
        closeAuthModal();
        window.location.href = 'shop.html';
    }, 2000);
}

// ==========================================
// DİNAMİK FAVORİLER VE PROFİL DETAY SİSTEMİ
// ==========================================
function setupWishlistAndProfile() {
    // 1. Inject Wishlist Drawer if not present
    let wishlistOverlay = document.getElementById('wishlist-drawer-overlay');
    let wishlistDrawer = document.getElementById('wishlist-drawer');
    if (!wishlistOverlay) {
        wishlistOverlay = document.createElement('div');
        wishlistOverlay.id = 'wishlist-drawer-overlay';
        wishlistOverlay.className = 'wishlist-drawer-overlay';
        document.body.appendChild(wishlistOverlay);
        
        wishlistDrawer = document.createElement('div');
        wishlistDrawer.id = 'wishlist-drawer';
        wishlistDrawer.className = 'wishlist-drawer';
        wishlistDrawer.innerHTML = `
            <div class="cart-drawer-header">
                <h3>Favorilerim</h3>
                <button id="wishlist-drawer-close" style="background: none; border: none; cursor: pointer; color: var(--apple-muted-text);">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
            </div>
            <div class="cart-drawer-items" id="wishlist-items-container">
                <!-- Items loaded dynamically -->
            </div>
        `;
        document.body.appendChild(wishlistDrawer);
        
        // Closers
        document.getElementById('wishlist-drawer-close').addEventListener('click', closeWishlist);
        wishlistOverlay.addEventListener('click', closeWishlist);
    }
    
    // 2. Inject Profile Drawer if not present
    let profileOverlay = document.getElementById('profile-drawer-overlay');
    let profileDrawer = document.getElementById('profile-drawer');
    if (!profileOverlay) {
        profileOverlay = document.createElement('div');
        profileOverlay.id = 'profile-drawer-overlay';
        profileOverlay.className = 'profile-drawer-overlay';
        document.body.appendChild(profileOverlay);
        
        profileDrawer = document.createElement('div');
        profileDrawer.id = 'profile-drawer';
        profileDrawer.className = 'profile-drawer';
        profileDrawer.innerHTML = `
            <div class="cart-drawer-header">
                <h3>Hesabım</h3>
                <button id="profile-drawer-close" style="background: none; border: none; cursor: pointer; color: var(--apple-muted-text);">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
            </div>
            <div class="cart-drawer-items" style="padding: 24px; gap: 20px;">
                <div style="display: flex; align-items: center; gap: 16px; border-bottom: 1px solid rgba(0,0,0,0.06); padding-bottom: 20px;">
                    <div id="profile-avatar-large" style="width: 64px; height: 64px; border-radius: 50%; background: #3b82f6; color: white; display: flex; justify-content: center; align-items: center; font-size: 24px; font-weight: 700; box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2);">AY</div>
                    <div>
                        <h4 id="profile-name-lbl" style="font-size: 18px; font-weight: 750; color: #1d1d1f; margin-bottom: 4px;">Ahmet Yılmaz</h4>
                        <p id="profile-email-lbl" style="font-size: 13px; color: #86868b;">ahmet@gmail.com</p>
                    </div>
                </div>
                
                <div style="display: flex; flex-direction: column; height: 35vh; overflow-y: auto; gap: 15px; margin-bottom: 10px; padding-right: 5px;">
                    <div style="display: flex; flex-direction: column;">
                        <h4 style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: #86868b; letter-spacing: 0.05em; margin-bottom: 12px;">Sipariş Geçmişim</h4>
                        <div id="profile-orders-container" style="display: flex; flex-direction: column; gap: 12px;">
                            <!-- Orders loaded dynamically -->
                        </div>
                    </div>
                    
                    <div style="border-top: 1px solid rgba(0,0,0,0.06); padding-top: 15px; display: flex; flex-direction: column; gap: 8px;">
                        <h4 style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: #86868b; letter-spacing: 0.05em; margin-bottom: 6px;">Destek Hizmetleri</h4>
                        
                        <a href="#yardim" style="display: flex; align-items: center; gap: 10px; color: #1d1d1f; font-size: 13px; text-decoration: none; padding: 10px 12px; border-radius: 12px; background: rgba(0,0,0,0.03); transition: background 0.2s;">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                            <span style="font-weight: 500;">Yardım ve SSS</span>
                        </a>
                        
                        <a href="#kargo" style="display: flex; align-items: center; gap: 10px; color: #1d1d1f; font-size: 13px; text-decoration: none; padding: 10px 12px; border-radius: 12px; background: rgba(0,0,0,0.03); transition: background 0.2s;">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
                            <span style="font-weight: 500;">Kargo & İade Şartları</span>
                        </a>
                        
                        <a href="#kvkk" style="display: flex; align-items: center; gap: 10px; color: #1d1d1f; font-size: 13px; text-decoration: none; padding: 10px 12px; border-radius: 12px; background: rgba(0,0,0,0.03); transition: background 0.2s;">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                            <span style="font-weight: 500;">KVKK Aydınlatma Metni</span>
                        </a>
                        
                        <a href="#" id="profile-contact-btn" style="display: flex; align-items: center; gap: 10px; color: #1d1d1f; font-size: 13px; text-decoration: none; padding: 10px 12px; border-radius: 12px; background: rgba(0,0,0,0.03); transition: background 0.2s;">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                            <span style="font-weight: 500;">Bize Ulaşın</span>
                        </a>
                    </div>
                </div>
                
                <button id="logout-btn" class="btn-apple-action" style="background: #ff3b30; color: white; margin-top: auto; border: none; padding: 14px; border-radius: 12px; font-weight: 600; cursor: pointer; width: 100%;">Oturumu Kapat</button>
                <button id="delete-my-account-btn" style="background: none; border: none; color: #ff3b30; font-size: 13px; font-weight: 500; cursor: pointer; width: 100%; text-align: center; margin-top: 10px; text-decoration: underline;">Hesabımı Sil</button>
            </div>
        `;
        document.body.appendChild(profileDrawer);
        
        // Closers
        document.getElementById('profile-drawer-close').addEventListener('click', closeProfile);
        profileOverlay.addEventListener('click', closeProfile);
        document.getElementById('logout-btn').addEventListener('click', logoutUser);
        document.getElementById('delete-my-account-btn').addEventListener('click', deleteUserAccount);
        
        // Live Chat Modal opener from profile drawer
        document.getElementById('profile-contact-btn').addEventListener('click', (e) => {
            e.preventDefault();
            closeProfile();
            if (typeof openSupportModal === 'function') openSupportModal();
        });
    }
    
    // Bind triggers & Load values
    updateAuthUI();
    updateWishlistUI();
    updateProfileOrdersUI();
}

function openWishlist() {
    if (window.closeCart) window.closeCart();
    closeProfile();
    document.getElementById('wishlist-drawer-overlay').classList.add('active');
    document.getElementById('wishlist-drawer').classList.add('active');
}

function closeWishlist() {
    document.getElementById('wishlist-drawer-overlay').classList.remove('active');
    document.getElementById('wishlist-drawer').classList.remove('active');
}

function openProfile() {
    if (window.closeCart) window.closeCart();
    closeWishlist();
    document.getElementById('profile-drawer-overlay').classList.add('active');
    document.getElementById('profile-drawer').classList.add('active');
}

function closeProfile() {
    document.getElementById('profile-drawer-overlay').classList.remove('active');
    document.getElementById('profile-drawer').classList.remove('active');
}

function toggleWishlist(productId) {
    let added = false;
    if (appState.wishlist.includes(productId)) {
        appState.wishlist = appState.wishlist.filter(id => id !== productId);
        syncWishlistWithDB(productId, 'delete');
    } else {
        appState.wishlist.push(productId);
        added = true;
        syncWishlistWithDB(productId, 'add');
    }
    localStorage.setItem('mio_bags_wishlist', JSON.stringify(appState.wishlist));
    
    // Dynamically toggle ALL matching heart buttons on screen instantly!
    document.querySelectorAll(`.card-wishlist-btn[data-id="${productId}"]`).forEach(btn => {
        const svg = btn.querySelector('svg');
        if (added) {
            btn.style.background = '#ffe5e5';
            btn.style.color = '#ff3b30';
            if (svg) svg.setAttribute('fill', '#ff3b30');
        } else {
            btn.style.background = 'rgba(255,255,255,0.9)';
            btn.style.color = '#86868b';
            if (svg) svg.setAttribute('fill', 'none');
        }
    });
    
    // Also redraw lists just in case
    if (window.renderProducts) window.renderProducts(appState.products);
    if (typeof applyFiltersAndRender === 'function') applyFiltersAndRender();
    
    updateWishlistUI();
}

function updateWishlistUI() {
    const badge = document.getElementById('wishlist-count');
    const container = document.getElementById('wishlist-items-container');
    if (!container) return;
    
    if (badge) {
        badge.innerText = appState.wishlist.length;
        badge.style.display = appState.wishlist.length > 0 ? 'flex' : 'none';
    }
    
    container.innerHTML = '';
    if (appState.wishlist.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; color: var(--apple-muted-text); padding: 40px 20px;">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin-bottom:12px;"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                <p>Beğendiğiniz ürün bulunmuyor.</p>
            </div>
        `;
        return;
    }
    
    appState.wishlist.forEach(id => {
        const p = appState.products.find(prod => prod.id === id);
        if (!p) return;
        
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.style.cssText = 'display: flex; gap: 16px; align-items: center; padding: 12px 16px; border-bottom: 1px solid rgba(0,0,0,0.05);';
        div.innerHTML = `
            <div style="width: 70px; height: 70px; background: #f5f5f7; border-radius: 12px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; padding: 6px;">
                <img src="${p.image}" alt="${p.name}" style="max-width: 100%; max-height: 100%; object-fit: contain;">
            </div>
            <div style="flex-grow: 1; display: flex; flex-direction: column; gap: 4px;">
                <h4 style="font-size: 13px; font-weight: 700; color: #1d1d1f; margin: 0; line-height: 1.2;">${p.name}</h4>
                <div style="font-size: 12px; font-weight: 500; color: #86868b;">${p.price.toLocaleString('tr-TR')} TL</div>
                <div style="display: flex; gap: 8px; margin-top: 4px;">
                    <button class="btn-apple-action" style="padding: 6px 12px; font-size: 11px; border-radius: 6px; background: #1d1d1f; color: white; border: none; font-weight: 600; cursor: pointer;" onclick="addToCart('${p.id}', 1); toggleWishlist('${p.id}');">Sepete Ekle</button>
                    <button style="padding: 6px 12px; font-size: 11px; border-radius: 6px; border: 1px solid rgba(0,0,0,0.15); background: white; color: #86868b; font-weight: 600; cursor: pointer;" onclick="toggleWishlist('${p.id}');">Kaldır</button>
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

function toggleSupportServicesPopover(e) {
    e.stopPropagation();
    const btn = e.currentTarget;
    let popover = document.getElementById('support-services-dropdown');
    
    if (!btn) return;
    
    if (!popover) {
        popover = document.createElement('div');
        popover.id = 'support-services-dropdown';
        popover.style.cssText = 'position: fixed; width: 220px; background: var(--apple-white); border: 1px solid var(--apple-border); border-radius: 16px; box-shadow: var(--shadow-lg); padding: 12px; z-index: 99999; display: none; flex-direction: column; gap: 4px; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: var(--apple-dark-text);';
        
        popover.innerHTML = `
            <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--apple-muted-text); letter-spacing: 0.05em; margin-bottom: 6px; padding: 0 8px;">Destek Hizmetleri</div>
            <a href="help.html?tab=faq" target="_blank" style="display: flex; align-items: center; gap: 8px; color: var(--apple-dark-text); font-size: 13px; text-decoration: none; padding: 8px 10px; border-radius: 8px; transition: background 0.2s;" onmouseenter="this.style.background='rgba(0,0,0,0.04)'" onmouseleave="this.style.background='transparent'">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                <span style="font-weight: 500;">Yardım ve SSS</span>
            </a>
            <a href="help.html?tab=shipping" target="_blank" style="display: flex; align-items: center; gap: 8px; color: var(--apple-dark-text); font-size: 13px; text-decoration: none; padding: 8px 10px; border-radius: 8px; transition: background 0.2s;" onmouseenter="this.style.background='rgba(0,0,0,0.04)'" onmouseleave="this.style.background='transparent'">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
                <span style="font-weight: 500;">Kargo & İade Şartları</span>
            </a>
            <a href="help.html?tab=kvkk" target="_blank" style="display: flex; align-items: center; gap: 8px; color: var(--apple-dark-text); font-size: 13px; text-decoration: none; padding: 8px 10px; border-radius: 8px; transition: background 0.2s;" onmouseenter="this.style.background='rgba(0,0,0,0.04)'" onmouseleave="this.style.background='transparent'">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                <span style="font-weight: 500;">KVKK Aydınlatma Metni</span>
            </a>
        `;
        document.body.appendChild(popover);
        
        document.addEventListener('click', (e) => {
            if (!popover.contains(e.target) && !btn.contains(e.target)) {
                popover.style.display = 'none';
            }
        });
    }
    
    if (document.documentElement.getAttribute('data-theme') === 'dark') {
        popover.querySelectorAll('a').forEach(a => {
            a.style.color = '#f5f5f7';
            a.onmouseenter = () => a.style.background = 'rgba(255,255,255,0.08)';
            a.onmouseleave = () => a.style.background = 'transparent';
        });
    } else {
        popover.querySelectorAll('a').forEach(a => {
            a.style.color = '#1d1d1f';
            a.onmouseenter = () => a.style.background = 'rgba(0,0,0,0.04)';
            a.onmouseleave = () => a.style.background = 'transparent';
        });
    }
    
    if (popover.style.display === 'flex') {
        popover.style.display = 'none';
    } else {
        const rect = btn.getBoundingClientRect();
        popover.style.top = `${rect.bottom + window.scrollY + 8}px`;
        popover.style.left = `${rect.right + window.scrollX - 220}px`;
        popover.style.display = 'flex';
        const notifDropdown = document.getElementById('support-notifications-dropdown');
        if (notifDropdown) notifDropdown.style.display = 'none';
    }
}

function updateAuthUI() {
    // Refresh avatar fields inside profile drawer
    const avatarLarge = document.getElementById('profile-avatar-large');
    const nameLbl = document.getElementById('profile-name-lbl');
    const emailLbl = document.getElementById('profile-email-lbl');
    
    if (appState.user) {
        const initials = appState.user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
        if (avatarLarge) avatarLarge.textContent = initials;
        if (nameLbl) nameLbl.textContent = appState.user.name;
        if (emailLbl) emailLbl.textContent = appState.user.email;
    }
    
    // Find all .navbar-actions blocks on the page
    document.querySelectorAll('.navbar-actions').forEach(actionsContainer => {
        actionsContainer.innerHTML = '';
        
        // Wishlist Toggle Icon
        const wishlistBtn = document.createElement('button');
        wishlistBtn.id = 'wishlist-toggle-btn';
        wishlistBtn.className = 'navbar-icon-btn';
        wishlistBtn.ariaLabel = 'Favoriler';
        wishlistBtn.style.position = 'relative';
        wishlistBtn.style.marginRight = '8px';
        wishlistBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
            <span class="cart-badge" id="wishlist-count" style="background: #ff3b30; display: ${appState.wishlist.length > 0 ? 'flex' : 'none'};">${appState.wishlist.length}</span>
        `;
        wishlistBtn.addEventListener('click', openWishlist);
        actionsContainer.appendChild(wishlistBtn);

        // Destek Hizmetleri Dropdown Toggle Button next to wishlist
        const supportServicesBtn = document.createElement('button');
        supportServicesBtn.id = 'support-services-toggle-btn';
        supportServicesBtn.className = 'navbar-icon-btn';
        supportServicesBtn.ariaLabel = 'Destek Hizmetleri';
        supportServicesBtn.style.marginRight = '8px';
        supportServicesBtn.title = 'Destek Hizmetleri';
        supportServicesBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
        `;
        supportServicesBtn.addEventListener('click', toggleSupportServicesPopover);
        actionsContainer.appendChild(supportServicesBtn);

        // Theme Toggle Button next to support services button
        const themeBtn = document.createElement('button');
        themeBtn.id = 'theme-toggle-btn';
        themeBtn.className = 'navbar-icon-btn';
        themeBtn.style.marginRight = '8px';
        
        const updateThemeBtnIcon = (theme) => {
            if (theme === 'sunset') {
                themeBtn.title = 'Gece Modu';
                themeBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
            } else if (theme === 'dark') {
                themeBtn.title = 'Gündüz Modu';
                themeBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
            } else {
                themeBtn.title = 'Gün Batımı Modu';
                themeBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2v2M4.93 4.93l1.41 1.41M1 12h2M21 12h2M19.07 4.93l-1.41 1.41M2 22h20M16 16a4 4 0 1 0-8 0"></path></svg>`;
            }
        };

        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        updateThemeBtnIcon(currentTheme);
        
        themeBtn.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme') || 'light';
            let nextTheme = 'light';
            if (current === 'light') nextTheme = 'sunset';
            else if (current === 'sunset') nextTheme = 'dark';
            else nextTheme = 'light';
            
            document.documentElement.setAttribute('data-theme', nextTheme);
            localStorage.setItem('mio_theme', nextTheme);
            updateThemeBtnIcon(nextTheme);
        });
        actionsContainer.appendChild(themeBtn);
        
        // Destek Button next to wishlist
        const supportBtn = document.createElement('button');
        supportBtn.id = 'support-trigger-btn';
        supportBtn.className = 'navbar-icon-btn';
        supportBtn.ariaLabel = 'Destek';
        supportBtn.style.marginRight = '8px';
        supportBtn.title = 'Destek Talebi Oluştur';
        supportBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 21a6 6 0 0 0-12 0"></path>
                <circle cx="12" cy="10" r="4"></circle>
                <path d="M12 2a5 5 0 0 0-5 5v2"></path>
                <path d="M19 9v-2a5 5 0 0 0-5-5"></path>
                <circle cx="6" cy="10" r="1" fill="currentColor"></circle>
                <circle cx="18" cy="10" r="1" fill="currentColor"></circle>
                <path d="M18 10a3 3 0 0 1-3 3h-1"></path>
            </svg>
        `;
        supportBtn.addEventListener('click', openSupportModal);
        actionsContainer.appendChild(supportBtn);

        // Support Notifications Button next to support button
        const supportNotifBtn = document.createElement('button');
        supportNotifBtn.id = 'support-notifications-btn';
        supportNotifBtn.className = 'navbar-icon-btn';
        supportNotifBtn.ariaLabel = 'Bildirimler';
        supportNotifBtn.style.marginRight = '8px';
        supportNotifBtn.style.position = 'relative';
        supportNotifBtn.style.display = appState.user ? 'inline-flex' : 'none';
        supportNotifBtn.title = 'Destek Bildirimleri';
        supportNotifBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
            <span id="support-notif-badge" style="position: absolute; top: -3px; right: -3px; background: #ff3b30; color: #fff; font-size: 8px; font-weight: 700; width: 14px; height: 14px; border-radius: 50%; display: none; align-items: center; justify-content: center; border: 1.5px solid #fff; box-shadow: 0 2px 5px rgba(255, 69, 58, 0.3);">0</span>
        `;
        supportNotifBtn.addEventListener('click', toggleNotificationsPopover);
        actionsContainer.appendChild(supportNotifBtn);
        
        const path = window.location.pathname;
        const isLanding = !path.includes('shop.html') && !path.includes('category.html') && !path.includes('showroom.html');
        
        if (!isLanding) {
            // Search trigger icon
            const searchBtn = document.createElement('button');
            searchBtn.id = 'search-trigger-btn';
            searchBtn.className = 'navbar-icon-btn';
            searchBtn.ariaLabel = 'Ara';
            searchBtn.style.marginRight = '8px';
            searchBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`;
            
            // Re-bind search trigger btn
            const searchOverlay = document.getElementById('search-overlay');
            const searchInput = document.getElementById('search-input-text');
            searchBtn.addEventListener('click', () => {
                if (searchOverlay) {
                    searchOverlay.classList.add('active');
                    if (searchInput) setTimeout(() => searchInput.focus(), 150);
                }
            });
            actionsContainer.appendChild(searchBtn);
            
            // Cart icon
            const cartBtn = document.createElement('button');
            cartBtn.id = 'cart-toggle-btn';
            cartBtn.className = 'navbar-icon-btn cart-btn-relative';
            cartBtn.ariaLabel = 'Sepeti Göster';
            cartBtn.style.marginRight = '12px';
            
            const totalCount = appState.cart.reduce((acc, curr) => acc + curr.quantity, 0);
            cartBtn.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                <span class="cart-badge" id="cart-count">${totalCount}</span>
            `;
            cartBtn.addEventListener('click', window.openCart);
            actionsContainer.appendChild(cartBtn);
        }

        // Admin Panel Link for Administrator User
        if (appState.user && appState.user.is_admin) {
            const adminBtn = document.createElement('a');
            adminBtn.href = 'admin.html';
            adminBtn.target = '_blank';
            adminBtn.className = 'navbar-icon-btn';
            adminBtn.ariaLabel = 'Yönetim Paneli';
            adminBtn.style.marginRight = '8px';
            adminBtn.style.color = '#ff9f0a';
            adminBtn.style.display = 'inline-flex';
            adminBtn.style.alignItems = 'center';
            adminBtn.style.justifyContent = 'center';
            adminBtn.title = 'Yönetim Paneli';
            adminBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>`;
            actionsContainer.appendChild(adminBtn);
        }
        
        // Profile or Login Buttons
        if (appState.user) {
            const initials = appState.user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
            const profileBtn = document.createElement('button');
            profileBtn.className = 'profile-avatar-sm';
            profileBtn.textContent = initials;
            profileBtn.addEventListener('click', openProfile);
            actionsContainer.appendChild(profileBtn);
        } else {
            if (isLanding) {
                const loginBtn = document.createElement('button');
                loginBtn.id = 'nav-login-btn';
                loginBtn.className = 'nav-item';
                loginBtn.style.cssText = 'background: none; border: none; font-size: 13px; font-weight: 600; cursor: pointer; color: var(--apple-dark-text); padding: 8px 12px;';
                loginBtn.textContent = 'Oturum Aç';
                loginBtn.addEventListener('click', () => openAuthModal('login'));
                actionsContainer.appendChild(loginBtn);
                
                const registerBtn = document.createElement('button');
                registerBtn.id = 'nav-register-btn';
                registerBtn.className = 'btn-primary';
                registerBtn.style.cssText = 'padding: 6px 14px; font-size: 13px; border-radius: 8px; background: #3b82f6; color: white; border: none; font-weight: 600; cursor: pointer; box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15); transition: all 0.2s;';
                registerBtn.textContent = 'Kayıt Ol';
                registerBtn.addEventListener('click', () => openAuthModal('register'));
                actionsContainer.appendChild(registerBtn);
            } else {
                const loginBtn = document.createElement('button');
                loginBtn.id = 'nav-login-btn';
                loginBtn.className = 'navbar-icon-btn';
                loginBtn.ariaLabel = 'Profil Giriş';
                loginBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`;
                loginBtn.addEventListener('click', () => openAuthModal('login'));
                actionsContainer.appendChild(loginBtn);
            }
        }
    });

    if (typeof checkSupportNotifications === 'function') {
        checkSupportNotifications();
    }
}

async function updateProfileOrdersUI() {
    const container = document.getElementById('profile-orders-container');
    if (!container) return;
    
    // Load latest orders from database if user is logged in
    if (appState.user && appState.user.id) {
        try {
            appState.orders = await apiFetch(`/orders?userId=${appState.user.id}`);
            localStorage.setItem('mio_bags_orders', JSON.stringify(appState.orders));
        } catch (err) {
            console.warn("Could not sync orders history from database:", err.message);
        }
    }

    container.innerHTML = '';
    if (appState.orders.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; color: var(--apple-muted-text); padding: 30px 10px; font-size: 13px;">
                Henüz bir siparişiniz bulunmuyor.
            </div>
        `;
        return;
    }
    
    appState.orders.forEach((order, index) => {
        const itemsList = order.items.map(i => `${i.name} (${i.quantity} Adet)`).join(', ');
        
        const div = document.createElement('div');
        div.style.cssText = 'background: rgba(0,0,0,0.03); border-radius: 12px; padding: 14px; display: flex; flex-direction: column; gap: 6px; font-size: 13px; border: 1px solid rgba(0,0,0,0.04); position: relative;';
        
        let actionsHtml = `<div style="display: flex; gap: 6px; position: absolute; right: 14px; bottom: 12px; align-items: center;">`;
        
        // Show Invoice Download button on all active (non-cancelled) orders
        if (order.status !== 'İptal Edildi') {
            actionsHtml += `
                <button class="download-invoice-btn" data-index="${index}" style="background: none; border: none; color: #0071e3; font-size: 11px; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 4px; padding: 4px 8px; border-radius: 6px; background: rgba(0,113,227,0.06); transition: all 0.2s;">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                    <span>Fatura</span>
                </button>
            `;
        }

        if (order.status === 'Teslim Edildi') {
            actionsHtml += `
                <button class="delete-order-btn" data-id="${order.id}" style="background: none; border: none; color: #ff3b30; font-size: 11px; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 4px; padding: 4px 8px; border-radius: 6px; background: rgba(255,59,48,0.06); transition: all 0.2s;">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                    <span>Sil</span>
                </button>
            `;
        }
        actionsHtml += `</div>`;

        div.innerHTML = `
            <div style="display: flex; justify-content: space-between; font-weight: 700; color: #1d1d1f; padding-right: 40px;">
                <span>${order.orderId}</span>
                <span style="color: ${order.status === 'İptal Edildi' ? '#ff3b30' : (order.status === 'Teslim Edildi' ? '#34c759' : '#ff9500')};">${order.status}</span>
            </div>
            <div style="color: #515154; font-size: 12px; padding-right: 45px;">${itemsList}</div>
            <div style="display: flex; justify-content: space-between; font-size: 12px; color: #86868b; margin-top: 4px; border-top: 1px solid rgba(0,0,0,0.05); padding-top: 6px; padding-right: 80px;">
                <span>Tarih: ${order.date}</span>
                <span style="font-weight: 600; color: #1d1d1f;">${order.total.toLocaleString('tr-TR')} TL</span>
            </div>
            ${actionsHtml}
        `;
        container.appendChild(div);
    });

    // Bind event listeners for delete buttons
    container.querySelectorAll('.delete-order-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const orderId = btn.getAttribute('data-id');
            showFriendlyConfirm("Bu teslim edilmiş sipariş kaydını geçmişinizden silmek istediğinize emin misiniz? 😊", async () => {
                try {
                    await apiFetch(`/orders/${orderId}`, {
                        method: 'DELETE',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ userId: appState.user.id })
                    });
                    showFriendlyAlert("Başarıyla Silindi!", "Sipariş geçmişinizden başarıyla kaldırıldı! Harika günler dileriz! ✨", "🗑️");
                    updateProfileOrdersUI();
                } catch (err) {
                    console.error("Delete order click failed:", err);
                    showFriendlyAlert("Hata Oluştu", err.message || "Bağlantı hatası oluştu.", "🔌");
                }
            });
        });
    });

    // Bind event listeners for invoice download buttons
    container.querySelectorAll('.download-invoice-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const index = parseInt(btn.getAttribute('data-index'), 10);
            downloadInvoice(index);
        });
    });
}

function cleanTurkishChars(str) {
    if (!str) return '';
    return str
        .replace(/ı/g, 'i')
        .replace(/İ/g, 'I')
        .replace(/ş/g, 's')
        .replace(/Ş/g, 'S')
        .replace(/ğ/g, 'g')
        .replace(/Ğ/g, 'G')
        .replace(/ü/g, 'u')
        .replace(/Ü/g, 'U')
        .replace(/ö/g, 'o')
        .replace(/Ö/g, 'O')
        .replace(/ç/g, 'c')
        .replace(/Ç/g, 'C');
}

async function downloadInvoice(orderIndex) {
    const order = appState.orders[orderIndex];
    if (!order) return;

    try {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        const clean = cleanTurkishChars;

        const primaryColor = [29, 29, 31]; 
        const accentColor = [197, 168, 128]; 
        const lightGray = [245, 245, 247]; 

        // --- 1. HEADER BRANDING ---
        doc.setFillColor(...primaryColor);
        doc.rect(0, 0, 210, 40, 'F'); 

        doc.setTextColor(...accentColor);
        doc.setFont("Helvetica", "bold");
        doc.setFontSize(22);
        doc.text("M I O  B A G S", 20, 25);
        
        doc.setTextColor(255, 255, 255);
        doc.setFont("Helvetica", "normal");
        doc.setFontSize(10);
        doc.text("LUXURY LEATHER GOODS & ACCESSORIES", 20, 32);

        doc.setTextColor(...accentColor);
        doc.setFont("Helvetica", "bold");
        doc.setFontSize(16);
        doc.text("SATIS FATURASI", 145, 25);

        // --- 2. INVOICE INFO BLOCK ---
        doc.setTextColor(50, 50, 50);
        doc.setFont("Helvetica", "normal");
        doc.setFontSize(10);
        
        doc.setFont("Helvetica", "bold");
        doc.text("Fatura No:", 145, 55);
        doc.setFont("Helvetica", "normal");
        doc.text(order.orderId, 170, 55);

        doc.setFont("Helvetica", "bold");
        doc.text("Tarih:", 145, 62);
        doc.setFont("Helvetica", "normal");
        doc.text(order.date, 170, 62);

        doc.setFont("Helvetica", "bold");
        doc.text("Durum:", 145, 69);
        doc.setFont("Helvetica", "normal");
        doc.text(clean(order.status), 170, 69);

        // --- 3. CUSTOMER & COMPANY INFO ---
        doc.setFont("Helvetica", "bold");
        doc.text("SATICI (Mio Bags)", 20, 55);
        doc.setFont("Helvetica", "normal");
        doc.text("Mio Bags & Accessories Tic. A.S.", 20, 62);
        doc.text("Tesvikiye Mah. Abdi Ipekci Cad. No:12", 20, 69);
        doc.text("Sisli / Istanbul", 20, 76);
        doc.text("Email: info@miostore.com", 20, 83);

        const customerName = appState.user ? appState.user.name : "Degerli Musterimiz";
        const customerEmail = appState.user ? appState.user.email : "musteri@miostore.com";
        doc.setFont("Helvetica", "bold");
        doc.text("ALICI (Musteri)", 20, 95);
        doc.setFont("Helvetica", "normal");
        doc.text(clean(customerName), 20, 102);
        doc.text(customerEmail, 20, 109);

        doc.setDrawColor(220, 220, 220);
        doc.setLineWidth(0.5);
        doc.line(20, 118, 190, 118);

        // --- 4. PRODUCTS TABLE ---
        doc.setFillColor(...lightGray);
        doc.rect(20, 125, 170, 8, 'F'); 

        doc.setFont("Helvetica", "bold");
        doc.setFontSize(9);
        doc.setTextColor(100, 100, 100);
        doc.text("Sira", 23, 131);
        doc.text("Urun Adi", 40, 131);
        doc.text("Adet", 115, 131);
        doc.text("Birim Fiyat", 135, 131);
        doc.text("Toplam", 165, 131);

        doc.setFont("Helvetica", "normal");
        doc.setTextColor(50, 50, 50);

        let currentY = 141;
        order.items.forEach((item, idx) => {
            doc.text((idx + 1).toString(), 23, currentY);
            doc.text(clean(item.name).substring(0, 36), 40, currentY);
            doc.text(item.quantity.toString(), 115, currentY);
            doc.text(`${item.price.toLocaleString('tr-TR')} TL`, 135, currentY);
            doc.text(`${(item.price * item.quantity).toLocaleString('tr-TR')} TL`, 165, currentY);
            
            doc.setDrawColor(240, 240, 240);
            doc.line(20, currentY + 3, 190, currentY + 3);
            currentY += 10;
        });

        // --- 5. SUMMARY SECTION ---
        doc.setFont("Helvetica", "bold");
        doc.text("GENEL TOPLAM:", 125, currentY + 5);
        
        doc.setTextColor(...accentColor);
        doc.setFontSize(12);
        doc.text(`${order.total.toLocaleString('tr-TR')} TL`, 160, currentY + 5);

        // --- 6. LUXURY LEGAL FOOTER ---
        doc.setDrawColor(...accentColor);
        doc.setLineWidth(1);
        doc.line(20, 255, 190, 255);

        doc.setTextColor(150, 150, 150);
        doc.setFont("Helvetica", "normal");
        doc.setFontSize(8);
        doc.text("Mio Bags & Accessories - Tasarim Cantalar & Luks Deri Urunleri", 20, 262);
        doc.text("Mio'yu tercih ettiğiniz için teşekkür ederiz. Keyifli günlerde kullanmanızı dileriz.", 20, 267);

        doc.save(`Fatura-${order.orderId}.pdf`);
        showToast("Faturanız başarıyla indirildi.", "success");
    } catch (err) {
        console.error("PDF generation failed:", err);
        showToast("Fatura PDF'i oluşturulurken bir hata oluştu.", "error");
    }
}

function logoutUser() {
    appState.user = null;
    appState.orders = [];
    appState.cart = [];
    localStorage.removeItem('mio_bags_user');
    localStorage.removeItem('mio_bags_orders');
    localStorage.removeItem('mio_bags_cart');
    
    closeProfile();
    updateAuthUI();
    updateProfileOrdersUI();
    updateCartUI();
}

async function deleteUserAccount() {
    if (!appState.user || !appState.user.id) return;
    
    const confirmed = await showConfirm(
        "Mio hesabınızı silmek istediğinize emin misiniz? Bu işlem geri alınamaz ve tüm sepetiniz, siparişleriniz ve favorileriniz silinecektir.",
        "Hesap Silme Onayı"
    );
    if (!confirmed) return;

    try {
        const response = await apiFetch(`/users/${appState.user.id}`, {
            method: 'DELETE'
        });
        showToast(response.message || "Hesabınız başarıyla silindi.", "success");
        
        // Clear local state
        appState.user = null;
        appState.orders = [];
        appState.cart = [];
        localStorage.removeItem('mio_bags_user');
        localStorage.removeItem('mio_bags_orders');
        localStorage.removeItem('mio_bags_cart');
        
        closeProfile();
        updateAuthUI();
        updateProfileOrdersUI();
        updateCartUI();
    } catch (err) {
        showToast(err.message || "Hesap silinirken bir hata oluştu.", "error");
    }
}

// --- LIVE SUPPORT TICKET SYSTEM CLIENT LOGIC ---
function openSupportModal() {
    const oldOverlay = document.getElementById('support-modal-overlay');
    if (oldOverlay) oldOverlay.remove();
    
    setupSupportModal();
    const overlay = document.getElementById('support-modal-overlay');
    if (overlay) {
        overlay.style.visibility = 'visible';
        overlay.style.opacity = '1';
        overlay.style.pointerEvents = 'auto';
        
        if (appState.user) {
            const nameField = document.getElementById('sup-form-name');
            const emailField = document.getElementById('sup-form-email');
            if (nameField) nameField.value = appState.user.name || '';
            if (emailField) emailField.value = appState.user.email || '';
        }
    }
}

function closeSupportModal() {
    const overlay = document.getElementById('support-modal-overlay');
    if (overlay) {
        overlay.style.opacity = '0';
        overlay.style.visibility = 'hidden';
        overlay.style.pointerEvents = 'none';
    }
}

async function handleSupportSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('sup-form-name').value.trim();
    const email = document.getElementById('sup-form-email').value.trim();
    const subject = document.getElementById('sup-form-subject').value;
    const message = document.getElementById('sup-form-message').value.trim();
    const agentSelect = document.getElementById('sup-form-agent');
    const assignedAgent = agentSelect ? agentSelect.value : '';
    
    const payload = {
        userId: appState.user ? appState.user.id : null,
        name,
        email,
        subject,
        message,
        assignedAgent
    };

    try {
        let response;
        try {
            response = await fetch('/api/support', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
        } catch (e1) {
            response = await fetch('/api/support', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
        }

        if (response && response.ok) {
            const data = await response.json();
            const modalEl = document.querySelector('#support-modal-overlay .product-modal');
            if (modalEl) {
                const agentName = data.ticket.assigned_agent || 'Canan Kaya';
                modalEl.innerHTML = `
                    <button id="support-modal-close" class="product-modal-close" style="position: absolute; right: 20px; top: 20px; background: none; border: none; cursor: pointer; color: #1d1d1f;" aria-label="Kapat">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                    <div style="display: flex; flex-direction: column; align-items: center; text-align: center; padding: 20px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
                        <div style="width: 70px; height: 70px; border-radius: 50%; background: #e3fbeb; display: flex; align-items: center; justify-content: center; margin-bottom: 20px; color: #34c759; animation: scale-up 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);">
                            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                                <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                        </div>
                        <h3 style="font-size: 22px; font-weight: 700; color: #1d1d1f; margin-bottom: 12px;">Destek Talebi Oluşturuldu</h3>
                        <p style="font-size: 15px; color: #86868b; line-height: 1.5; margin-bottom: 25px; max-width: 340px;">
                            Talebiniz başarıyla alınmıştır. Destek arkadaşımız <span style="font-weight: 600; color: #1d1d1f;">${agentName}</span> en kısa sürede sizinle ilgilenecektir.
                        </p>
                        <button id="support-success-close-btn" style="padding: 14px; border-radius: 12px; background: #000; color: #fff; border: none; font-weight: 600; cursor: pointer; transition: all 0.2s; font-size: 15px; width: 100%; max-width: 220px;">Tamam</button>
                    </div>
                `;

                document.getElementById('support-modal-close').addEventListener('click', closeSupportModal);
                const successCloseBtn = document.getElementById('support-success-close-btn');
                if (successCloseBtn) {
                    successCloseBtn.addEventListener('click', closeSupportModal);
                    successCloseBtn.addEventListener('mouseenter', () => { successCloseBtn.style.background = '#1d1d1f'; });
                    successCloseBtn.addEventListener('mouseleave', () => { successCloseBtn.style.background = '#000'; });
                }

                setTimeout(() => {
                    closeSupportModal();
                }, 4000);
            }
            e.target.reset();
        } else {
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData.error || "Destek talebi gönderilirken hata oluştu.");
        }
    } catch (err) {
        console.error("Support submit failed:", err);
        showToast(err.message || "Bağlantı hatası: Destek talebi gönderilemedi.", "error");
    }
}

function setupSupportModal() {
    let overlay = document.getElementById('support-modal-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'support-modal-overlay';
        overlay.className = 'product-modal-overlay';
        overlay.style.cssText = 'display: flex; opacity: 0; visibility: hidden; transition: all 0.3s ease; justify-content: center; align-items: center; z-index: 10000; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.4); backdrop-filter: blur(20px);';
        
        overlay.innerHTML = `
            <div class="product-modal" style="max-width: 780px; padding: 30px; border-radius: 24px; background: rgba(255,255,255,0.95); box-shadow: 0 20px 50px rgba(0,0,0,0.1); width: 95%; position: relative; border: 1px solid rgba(0,0,0,0.08); color: #1d1d1f; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
                <button id="support-modal-close" class="product-modal-close" style="position: absolute; right: 20px; top: 20px; background: none; border: none; cursor: pointer; color: #1d1d1f;" aria-label="Kapat">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
                <h3 style="font-size: 22px; font-weight: 700; margin-bottom: 20px; color: #1d1d1f; border-bottom: 1px solid rgba(0,0,0,0.05); padding-bottom: 12px;">Mio Canlı Destek</h3>
                
                <div style="display: flex; gap: 30px; flex-wrap: wrap;">
                    <!-- Sol Taraf: Destek Temsilcileri -->
                    <div style="flex: 1; min-width: 250px;">
                        <h4 style="font-size: 15px; font-weight: 600; margin: 0 0 8px 0; color: #1d1d1f;">Aktif Destek Ekibimiz</h4>
                        <p style="font-size: 12.5px; color: #86868b; line-height: 1.4; margin-bottom: 16px;">
                            Uzman temsilcilerimiz size yardımcı olmak için hazır. Görüşmek istediğiniz temsilciyi sağdaki formdan seçebilirsiniz.
                        </p>
                        <div id="website-support-team-list" style="display: flex; flex-direction: column; gap: 10px; max-height: 280px; overflow-y: auto; padding-right: 5px;">
                            <div style="font-size: 13px; color: #86868b;">Temsilciler yükleniyor...</div>
                        </div>
                    </div>
                    
                    <!-- Sağ Taraf: Form -->
                    <form id="support-ticket-form" style="flex: 1.2; min-width: 280px;">
                        <div style="display: flex; flex-direction: column; gap: 15px; margin-bottom: 20px;">
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                                <div>
                                    <label style="display: block; font-size: 12px; font-weight: 600; margin-bottom: 6px; color: #1d1d1f;">Adınız Soyadınız</label>
                                    <input type="text" id="sup-form-name" placeholder="Ad Soyad" style="width: 100%; padding: 12px; border-radius: 10px; border: 1px solid rgba(0,0,0,0.12); font-size: 13.5px; background: #fff; color: #1d1d1f; transition: all 0.2s;" required>
                                </div>
                                <div>
                                    <label style="display: block; font-size: 12px; font-weight: 600; margin-bottom: 6px; color: #1d1d1f;">E-posta Adresiniz</label>
                                    <input type="email" id="sup-form-email" placeholder="E-posta" style="width: 100%; padding: 12px; border-radius: 10px; border: 1px solid rgba(0,0,0,0.12); font-size: 13.5px; background: #fff; color: #1d1d1f; transition: all 0.2s;" required>
                                </div>
                            </div>
                            <div>
                                <label style="display: block; font-size: 12px; font-weight: 600; margin-bottom: 6px; color: #1d1d1f;">Görüşmek İstediğiniz Temsilci</label>
                                <select id="sup-form-agent" style="width: 100%; padding: 12px; border-radius: 10px; border: 1px solid rgba(0,0,0,0.12); font-size: 13.5px; background: #fff; color: #1d1d1f; transition: all 0.2s; cursor: pointer;" required>
                                    <option value="" disabled selected>Bir temsilci seçin...</option>
                                    <!-- Dynamic select options -->
                                </select>
                            </div>
                            <div>
                                <label style="display: block; font-size: 12px; font-weight: 600; margin-bottom: 6px; color: #1d1d1f;">Destek Konusu</label>
                                <input type="text" id="sup-form-subject" placeholder="Örn: Kargo Gecikmesi" style="width: 100%; padding: 12px; border-radius: 10px; border: 1px solid rgba(0,0,0,0.12); font-size: 13.5px; background: #fff; color: #1d1d1f; transition: all 0.2s;" required>
                            </div>
                            <div>
                                <label style="display: block; font-size: 12px; font-weight: 600; margin-bottom: 6px; color: #1d1d1f;">Mesajınız</label>
                                <textarea id="sup-form-message" rows="3" placeholder="Yardım almak istediğiniz konuyu açıklayın" style="width: 100%; padding: 12px; border-radius: 10px; border: 1px solid rgba(0,0,0,0.12); font-size: 13.5px; background: #fff; color: #1d1d1f; resize: none; transition: all 0.2s;" required></textarea>
                            </div>
                        </div>
                        <button type="submit" class="action-btn" id="sup-form-submit-btn" style="width: 100%; padding: 13px; border-radius: 10px; background: #000; color: #fff; border: none; font-weight: 600; cursor: pointer; transition: all 0.2s; font-size: 14.5px;">Destek Talebi Gönder</button>
                    </form>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        document.getElementById('support-modal-close').addEventListener('click', closeSupportModal);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeSupportModal();
        });

        // Add visual interactive focus styles
        const inputs = [
            document.getElementById('sup-form-name'),
            document.getElementById('sup-form-email'),
            document.getElementById('sup-form-subject'),
            document.getElementById('sup-form-message')
        ];
        inputs.forEach(input => {
            if (!input) return;
            input.addEventListener('focus', () => {
                input.style.borderColor = '#007aff';
                input.style.boxShadow = '0 0 0 4px rgba(0, 122, 255, 0.15)';
                input.style.outline = 'none';
            });
            input.addEventListener('blur', () => {
                input.style.borderColor = 'rgba(0,0,0,0.12)';
                input.style.boxShadow = 'none';
            });
        });

        // Add hover & active style behaviors to the send button
        const submitBtn = document.getElementById('sup-form-submit-btn');
        if (submitBtn) {
            submitBtn.addEventListener('mouseenter', () => {
                submitBtn.style.background = '#1d1d1f';
            });
            submitBtn.addEventListener('mouseleave', () => {
                submitBtn.style.background = '#000';
            });
            submitBtn.addEventListener('mousedown', () => {
                submitBtn.style.transform = 'scale(0.98)';
            });
            submitBtn.addEventListener('mouseup', () => {
                submitBtn.style.transform = 'scale(1)';
            });
        }

        document.getElementById('support-ticket-form').addEventListener('submit', handleSupportSubmit);

        // Fetch active support team members dynamically
        (async () => {
            const listContainer = document.getElementById('website-support-team-list');
            const agentSelect = document.getElementById('sup-form-agent');
            if (listContainer && agentSelect) {
                let response;
                let agents = [];
                try {
                    response = await fetch('/api/support/agents');
                    if (response.ok) agents = await response.json();
                } catch (e1) {
                    try {
                        response = await fetch('/api/support/agents');
                        if (response.ok) agents = await response.json();
                    } catch (e2) {
                        console.error("Agents fetch failed:", e2);
                    }
                }
                
                if (agents.length === 0) {
                    agents = [
                        { name: 'Canan Kaya', role: 'Genel Sorular' },
                        { name: 'Murat Yılmaz', role: 'Sipariş & Kargo' },
                        { name: 'Elif Demir', role: 'İade & İptal' },
                        { name: 'Kaan Çelik', role: 'Teknik Destek' }
                    ];
                }
                
                listContainer.innerHTML = '';
                agentSelect.innerHTML = '<option value="" disabled selected>Bir temsilci seçin...</option>';
                
                const colors = ['#ff9f0a', '#bf5af2', '#ff453a', '#32d74b', '#0a84ff', '#ff375f'];
                agents.forEach((a, idx) => {
                    const initials = a.name.split(/\s+/).map(p => p.charAt(0)).join('').toUpperCase().slice(0, 2);
                    const color = colors[idx % colors.length];
                    
                    const item = document.createElement('div');
                    item.style.cssText = 'display: flex; align-items: center; gap: 12px; background: rgba(0,0,0,0.03); border: 1px solid rgba(0,0,0,0.05); border-radius: 12px; padding: 10px; transition: transform 0.2s ease;';
                    item.innerHTML = `
                        <div style="width: 36px; height: 36px; border-radius: 50%; background: ${color}; display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 700; font-size: 13px; flex-shrink: 0; box-shadow: 0 3px 10px ${color}33;">
                            ${initials}
                        </div>
                        <div style="overflow: hidden;">
                            <h5 style="margin: 0; font-size: 13px; font-weight: 600; color: #1d1d1f; white-space: nowrap; text-overflow: ellipsis;">${a.name}</h5>
                            <span style="font-size: 11px; color: #86868b;">${a.role || 'Destek Temsilcisi'}</span>
                        </div>
                    `;
                    listContainer.appendChild(item);
                    
                    const opt = document.createElement('option');
                    opt.value = a.name;
                    opt.textContent = `${a.name} (${a.role || 'Destek Temsilcisi'})`;
                    agentSelect.appendChild(opt);
                });
            }
        })();
    }
}

// --- NOTIFICATIONS POP-OVER AND CHAT DETAIL ROUTINES ---
let unreadRepliesList = [];

async function checkSupportNotifications() {
    if (!appState.user) return;
    
    try {
        let port = window.location.port === '5000' || window.location.port === '5001' ? window.location.port : '5001';
        const res = await fetch(`http://localhost:${port}/api/support/notifications/${appState.user.id}`);
        if (res.ok) {
            unreadRepliesList = await res.json();
            updateNotificationsBadge();
        }
    } catch (err) {
        console.error("Notifications poll error:", err);
    }
}

// Check every 25 seconds for new ticket replies automatically
setInterval(checkSupportNotifications, 25000);

function updateNotificationsBadge() {
    const badge = document.getElementById('support-notif-badge');
    if (!badge) return;
    
    if (unreadRepliesList.length > 0) {
        badge.innerText = unreadRepliesList.length;
        badge.style.display = 'flex';
    } else {
        badge.style.display = 'none';
    }
}

function toggleNotificationsPopover() {
    const btn = document.getElementById('support-notifications-btn');
    let popover = document.getElementById('support-notifications-dropdown');
    
    if (!btn) return;
    
    if (!popover) {
        popover = document.createElement('div');
        popover.id = 'support-notifications-dropdown';
        popover.style.cssText = 'position: fixed; width: 320px; background: rgba(255,255,255,0.98); backdrop-filter: blur(20px); border: 1px solid rgba(0,0,0,0.08); border-radius: 16px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); padding: 15px; z-index: 99999; display: none; flex-direction: column; gap: 10px; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #1d1d1f;';
        document.body.appendChild(popover);
        
        // Hide popover if clicking outside
        document.addEventListener('click', (e) => {
            if (!popover.contains(e.target) && !btn.contains(e.target)) {
                popover.style.display = 'none';
            }
        });
    }
    
    if (popover.style.display === 'flex') {
        popover.style.display = 'none';
    } else {
        const rect = btn.getBoundingClientRect();
        popover.style.top = `${rect.bottom + window.scrollY + 8}px`;
        popover.style.left = `${rect.right + window.scrollX - 320}px`;
        popover.style.display = 'flex';
        renderNotificationsList(popover);
    }
}

function renderNotificationsList(popover) {
    popover.innerHTML = `
        <h4 style="margin: 0 0 6px 0; font-size: 14px; font-weight: 700; color: #1d1d1f;">Destek Bildirimleri</h4>
        <div style="border-bottom: 1px solid rgba(0,0,0,0.05); margin-bottom: 5px;"></div>
    `;
    
    if (unreadRepliesList.length === 0) {
        popover.innerHTML += `
            <div style="text-align: center; color: #86868b; font-size: 13px; padding: 20px 10px;">
                Yeni bildirim bulunmuyor.
            </div>
            <button id="btn-view-support-history" style="width: 100%; padding: 8px; border-radius: 8px; background: #000; color: white; border: none; font-size: 12px; font-weight: 600; cursor: pointer; transition: opacity 0.2s;">
                Destek Geçmişimi Gör
            </button>
        `;
        const historyBtn = document.getElementById('btn-view-support-history');
        if (historyBtn) {
            historyBtn.addEventListener('click', () => {
                popover.style.display = 'none';
                openSupportHistoryChat();
            });
        }
        return;
    }
    
    const itemsWrapper = document.createElement('div');
    itemsWrapper.style.cssText = 'display: flex; flex-direction: column; gap: 8px; max-height: 200px; overflow-y: auto;';
    
    unreadRepliesList.forEach(n => {
        const item = document.createElement('div');
        item.style.cssText = 'padding: 10px; border-radius: 10px; background: rgba(0,0,0,0.02); border: 1px solid rgba(0,0,0,0.04); cursor: pointer; transition: all 0.2s;';
        item.innerHTML = `
            <div style="font-size: 11px; font-weight: 700; color: #007aff; text-transform: uppercase;">${n.sender_name} yanıtladı</div>
            <div style="font-size: 12.5px; font-weight: 600; color: #1d1d1f; margin: 2px 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">Konu: ${n.subject}</div>
            <div style="font-size: 12px; color: #515154; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">"${n.message}"</div>
        `;
        item.addEventListener('mouseenter', () => { item.style.background = 'rgba(0,0,0,0.05)'; });
        item.addEventListener('mouseleave', () => { item.style.background = 'rgba(0,0,0,0.02)'; });
        item.addEventListener('click', () => {
            popover.style.display = 'none';
            openSupportChatModal(n.ticket_id, n.subject);
        });
        itemsWrapper.appendChild(item);
    });
    
    popover.appendChild(itemsWrapper);
}

let activeChatTicketId = null;

function setupCustomerChatModal() {
    let chatModal = document.getElementById('support-chat-modal');
    if (chatModal) return;
    
    chatModal = document.createElement('div');
    chatModal.id = 'support-chat-modal';
    chatModal.className = 'product-modal-overlay';
    chatModal.style.cssText = 'display: flex; opacity: 0; visibility: hidden; transition: all 0.3s ease; justify-content: center; align-items: center; z-index: 10000; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.4); backdrop-filter: blur(20px);';
    
    chatModal.innerHTML = `
        <div class="product-modal" style="max-width: 500px; padding: 25px; border-radius: 24px; background: rgba(255,255,255,0.95); box-shadow: 0 20px 50px rgba(0,0,0,0.1); width: 90%; max-height: 85vh; display: flex; flex-direction: column; border: 1px solid rgba(0,0,0,0.08); color: #1d1d1f; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif;">
            <button id="support-chat-close" class="product-modal-close" style="position: absolute; right: 20px; top: 20px; background: none; border: none; cursor: pointer; color: #1d1d1f;" aria-label="Kapat">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px; padding-right: 25px;">
                <h3 id="support-chat-title" style="font-size: 20px; font-weight: 700; color: #1d1d1f; margin: 0;">Destek Görüşmesi</h3>
                <button id="btn-end-support-chat" style="padding: 6px 12px; font-size: 11px; border-radius: 8px; border: 1px solid rgba(255, 69, 58, 0.25); background: rgba(255, 69, 58, 0.08); color: #ff3b30; font-weight: 700; cursor: pointer; transition: all 0.2s;">Sohbeti Sonlandır</button>
            </div>
            <span id="support-chat-subtitle" style="font-size: 13px; color: #86868b; border-bottom: 1px solid rgba(0,0,0,0.05); padding-bottom: 12px; margin-bottom: 15px;">Konu: -</span>
            
            <div id="support-chat-messages" style="flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 12px; margin-bottom: 20px; padding-right: 5px; max-height: 350px;">
                <!-- Messages will load here -->
            </div>
            
            <form id="support-chat-reply-form" style="display: flex; gap: 10px;">
                <input type="text" id="support-chat-input" placeholder="Bir mesaj yazın..." style="flex: 1; padding: 12px; border-radius: 12px; border: 1px solid rgba(0,0,0,0.12); font-size: 14px; background: #fff; color: #1d1d1f; transition: all 0.2s;" required>
                <button type="submit" class="action-btn" style="padding: 0 20px; border-radius: 12px; background: #000; color: #fff; border: none; font-weight: 600; cursor: pointer; transition: all 0.2s; font-size: 14px;">Gönder</button>
            </form>
        </div>
    `;
    document.body.appendChild(chatModal);
    
    document.getElementById('support-chat-close').addEventListener('click', closeSupportChatModal);
    chatModal.addEventListener('click', (e) => {
        if (e.target === chatModal) closeSupportChatModal();
    });
    
    document.getElementById('support-chat-reply-form').addEventListener('submit', submitCustomerChatReply);
}

function closeSupportChatModal() {
    const modal = document.getElementById('support-chat-modal');
    if (modal) {
        modal.style.opacity = '0';
        modal.style.visibility = 'hidden';
        modal.style.pointerEvents = 'none';
        activeChatTicketId = null;
        
        // Restore original HTML if rating view was open
        const modalContent = modal.querySelector('.product-modal');
        if (modalContent && modalContent.dataset.originalHtml) {
            modalContent.innerHTML = modalContent.dataset.originalHtml;
            delete modalContent.dataset.originalHtml;
            
            // Re-bind listeners for restored elements
            document.getElementById('support-chat-close').addEventListener('click', closeSupportChatModal);
            document.getElementById('support-chat-reply-form').addEventListener('submit', submitCustomerChatReply);
        }
    }
}

async function openSupportChatModal(ticketId, subject) {
    setupCustomerChatModal();
    activeChatTicketId = ticketId;
    
    const modal = document.getElementById('support-chat-modal');
    const subtitle = document.getElementById('support-chat-subtitle');
    if (subtitle) subtitle.textContent = `Konu: ${subject}`;
    
    if (modal) {
        modal.style.visibility = 'visible';
        modal.style.opacity = '1';
        modal.style.pointerEvents = 'auto';
    }

    // Fetch ticket status to check if resolved
    let isResolved = false;
    let ticketRating = null;
    activeChatTicketObj = null; // Reset first
    
    try {
        let port = window.location.port === '5000' || window.location.port === '5001' ? window.location.port : '5001';
        const ticketsRes = await fetch(`http://localhost:${port}/api/support/tickets/${appState.user.id}`);
        if (ticketsRes.ok) {
            const tickets = await ticketsRes.json();
            const ticket = tickets.find(t => t.id == ticketId);
            if (ticket) {
                isResolved = ticket.status === 'Çözüldü';
                ticketRating = ticket.rating;
                activeChatTicketObj = ticket; // Save active ticket object reference
            }
        }
    } catch (err) {
        console.error("Fetch ticket status failed:", err);
    }
    
    const endBtn = document.getElementById('btn-end-support-chat');
    const replyForm = document.getElementById('support-chat-reply-form');
    
    // Remove old banner if exists
    const oldBanner = document.getElementById('chat-resolved-banner');
    if (oldBanner) oldBanner.remove();
    
    if (isResolved) {
        if (endBtn) endBtn.style.display = 'none';
        if (replyForm) replyForm.style.display = 'none';
        
        const banner = document.createElement('div');
        banner.id = 'chat-resolved-banner';
        banner.style.cssText = 'background: rgba(52,199,89,0.08); border: 1px solid rgba(52,199,89,0.15); border-radius: 12px; padding: 12px; text-align: center; color: #34c759; font-size: 13px; font-weight: 600; margin-top: 10px;';
        banner.innerHTML = `Bu destek görüşmesi sonlandırılmıştır. ${ticketRating ? `Değerlendirmeniz: ${'★'.repeat(ticketRating)}` : ''}`;
        replyForm.parentNode.insertBefore(banner, replyForm);
    } else {
        if (endBtn) {
            endBtn.style.display = 'block';
            endBtn.onclick = () => showSupportRatingView(ticketId);
        }
        if (replyForm) replyForm.style.display = 'flex';
    }
    
    if (activeChatTicketObj) {
        await loadSupportChatMessages(activeChatTicketObj);
    } else {
        await loadSupportChatMessages({ id: ticketId, customer_name: 'Müşteri', message: '', created_at: new Date() });
    }
    
    // Mark notifications of this ticket as read on open
    const ticketUnread = unreadRepliesList.filter(n => n.ticket_id == ticketId).map(n => n.id);
    if (ticketUnread.length > 0) {
        try {
            let port = window.location.port === '5000' || window.location.port === '5001' ? window.location.port : '5001';
            await fetch(`http://localhost:${port}/api/support/notifications/read`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ replyIds: ticketUnread })
            });
            await checkSupportNotifications();
        } catch (err) {}
    }
}

function showSupportRatingView(ticketId) {
    const modalContent = document.querySelector('#support-chat-modal .product-modal');
    if (!modalContent) return;
    
    modalContent.dataset.originalHtml = modalContent.innerHTML;
    
    modalContent.innerHTML = `
        <button id="support-rating-close" class="product-modal-close" style="position: absolute; right: 20px; top: 20px; background: none; border: none; cursor: pointer; color: #1d1d1f;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
        <h3 style="font-size: 20px; font-weight: 700; margin-bottom: 8px; color: #1d1d1f; text-align: center;">Hizmetimizi Değerlendirin</h3>
        <p style="font-size: 13.5px; color: #86868b; text-align: center; margin-bottom: 25px; line-height: 1.4;">Destek ekibimizle olan görüşmeniz sonlandırıldı. Lütfen aldığınız hizmeti değerlendirerek bize geri bildirimde bulunun.</p>
        
        <div style="display: flex; justify-content: center; gap: 12px; margin-bottom: 25px;" id="star-rating-container">
            <span class="star-rating-btn" data-value="1" style="font-size: 36px; cursor: pointer; color: #d2d2d7; transition: transform 0.2s, color 0.2s;">★</span>
            <span class="star-rating-btn" data-value="2" style="font-size: 36px; cursor: pointer; color: #d2d2d7; transition: transform 0.2s, color 0.2s;">★</span>
            <span class="star-rating-btn" data-value="3" style="font-size: 36px; cursor: pointer; color: #d2d2d7; transition: transform 0.2s, color 0.2s;">★</span>
            <span class="star-rating-btn" data-value="4" style="font-size: 36px; cursor: pointer; color: #d2d2d7; transition: transform 0.2s, color 0.2s;">★</span>
            <span class="star-rating-btn" data-value="5" style="font-size: 36px; cursor: pointer; color: #d2d2d7; transition: transform 0.2s, color 0.2s;">★</span>
        </div>
        
        <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 25px;">
            <label style="font-size: 12px; font-weight: 600; color: #515154;">Görüş ve Önerileriniz (İsteğe bağlı)</label>
            <textarea id="support-rating-comment" placeholder="Temsilcimiz veya hizmetimiz hakkındaki düşünceleriniz..." rows="3" style="width: 100%; padding: 12px; border-radius: 12px; border: 1px solid rgba(0,0,0,0.12); font-size: 13.5px; resize: none; font-family: inherit; background:#fff; color:#1d1d1f;"></textarea>
        </div>
        
        <button id="btn-submit-support-rating" style="width: 100%; padding: 14px; border-radius: 14px; background: #000; color: #fff; border: none; font-weight: 600; font-size: 14px; cursor: pointer; transition: opacity 0.2s; opacity: 0.5;" disabled>Değerlendirmeyi Gönder</button>
    `;
    
    document.getElementById('support-rating-close').addEventListener('click', closeSupportChatModal);
    
    const stars = modalContent.querySelectorAll('.star-rating-btn');
    const submitBtn = document.getElementById('btn-submit-support-rating');
    let selectedRating = 0;
    
    stars.forEach(star => {
        star.addEventListener('mouseenter', () => {
            const val = parseInt(star.getAttribute('data-value'));
            stars.forEach(s => {
                const sVal = parseInt(s.getAttribute('data-value'));
                s.style.color = sVal <= val ? '#ff9500' : '#d2d2d7';
            });
        });
        
        star.addEventListener('mouseleave', () => {
            stars.forEach(s => {
                const sVal = parseInt(s.getAttribute('data-value'));
                s.style.color = sVal <= selectedRating ? '#ff9500' : '#d2d2d7';
            });
        });
        
        star.addEventListener('click', () => {
            selectedRating = parseInt(star.getAttribute('data-value'));
            submitBtn.removeAttribute('disabled');
            submitBtn.style.opacity = '1';
            stars.forEach(s => {
                const sVal = parseInt(s.getAttribute('data-value'));
                s.style.color = sVal <= selectedRating ? '#ff9500' : '#d2d2d7';
                s.style.transform = sVal === selectedRating ? 'scale(1.2)' : 'scale(1)';
            });
        });
    });
    
    submitBtn.addEventListener('click', async () => {
        const comment = document.getElementById('support-rating-comment').value.trim();
        
        try {
            let port = window.location.port === '5000' || window.location.port === '5001' ? window.location.port : '5001';
            const res = await fetch(`http://localhost:${port}/api/support/ticket/${ticketId}/rate`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ rating: selectedRating, feedback: comment })
            });
            
            if (res.ok) {
                modalContent.innerHTML = `
                    <div style="text-align: center; padding: 20px 0;">
                        <h3 style="font-size: 20px; font-weight: 700; margin: 20px 0 10px 0; color: #34c759; text-align: center;">Değerlendireniz İçin Teşekkür Ederiz!</h3>
                        <p style="font-size: 14px; color: #86868b; text-align: center; margin-bottom: 25px;">Geri bildiriminiz başarıyla kaydedilmiştir. Size daha iyi hizmet vermek için çalışmaya devam edeceğiz.</p>
                        <button id="rating-success-close" style="width: 100%; padding: 12px; border-radius: 12px; background: #000; color: #fff; border: none; font-weight: 600; cursor: pointer;">Kapat</button>
                    </div>
                `;
                document.getElementById('rating-success-close').addEventListener('click', closeSupportChatModal);
            }
        } catch (err) {
            console.error("Submit rating failed:", err);
        }
    });
}

let activeChatTicketObj = null;

async function loadSupportChatMessages(ticket) {
    const container = document.getElementById('support-chat-messages');
    if (!container) return;
    
    // We only draw "Yükleniyor..." if container is currently empty to prevent flicker on background polling
    if (!container.innerHTML || container.innerHTML.includes('Yükleniyor...')) {
        container.innerHTML = '<div style="color:#86868b;font-size:13px;">Yükleniyor...</div>';
    }
    
    try {
        let port = window.location.port === '5000' || window.location.port === '5001' ? window.location.port : '5001';
        const res = await fetch(`http://localhost:${port}/api/admin/support/${ticket.id}/replies`);
        if (res.ok) {
            const replies = await res.json();
            container.innerHTML = '';
            
            // Prepend the customer's original message
            const allMessages = [
                {
                    sender_name: ticket.customer_name || ticket.customerName || 'Müşteri',
                    message: ticket.message,
                    created_at: ticket.created_at || ticket.createdAt,
                    is_admin: false
                },
                ...replies
            ];
            
            allMessages.forEach(r => {
                const isAdminSender = !!r.is_admin;
                
                const timeStr = new Date(r.created_at).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
                
                const msg = document.createElement('div');
                msg.style.cssText = isAdminSender
                    ? 'align-self: flex-start; background: #f2f2f7; color: #1d1d1f; border-radius: 14px 14px 14px 0; padding: 10px 14px; max-width: 80%; width: fit-content; font-size: 13.5px; line-height: 1.4; margin-right: auto; margin-bottom: 4px;'
                    : 'align-self: flex-end; background: #007aff; color: #fff; border-radius: 14px 14px 0 14px; padding: 10px 14px; max-width: 80%; width: fit-content; font-size: 13.5px; line-height: 1.4; margin-left: auto; margin-bottom: 4px;';
                
                msg.innerHTML = `
                    <div style="font-size: 10.5px; font-weight: 700; color: ${isAdminSender ? '#86868b' : 'rgba(255,255,255,0.7)'}; margin-bottom: 2px;">${r.sender_name} • ${timeStr}</div>
                    <div style="white-space: pre-wrap;">${r.message}</div>
                `;
                container.appendChild(msg);
            });
            
            // Only scroll down if user was already near bottom
            container.scrollTop = container.scrollHeight;
        }
    } catch (err) {
        container.innerHTML = '<div style="color:#ff3b30;font-size:13px;">Mesajlar yüklenemedi.</div>';
    }
}

// Auto-refresh chat history in customer portal every 3 seconds if active
setInterval(() => {
    if (activeChatTicketId && activeChatTicketObj) {
        loadSupportChatMessages(activeChatTicketObj);
    }
}, 3000);

async function submitCustomerChatReply(e) {
    e.preventDefault();
    if (!activeChatTicketId) return;
    
    const input = document.getElementById('support-chat-input');
    const message = input.value.trim();
    if (!message) return;
    
    const payload = {
        ticketId: activeChatTicketId,
        senderName: appState.user ? appState.user.name || 'Müşteri' : 'Müşteri',
        message
    };
    
    try {
        let port = window.location.port === '5000' || window.location.port === '5001' ? window.location.port : '5001';
        const res = await fetch(`http://localhost:${port}/api/support/reply`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        if (res.ok) {
            input.value = '';
            await loadSupportChatMessages(activeChatTicketId);
        }
    } catch (err) {
        console.error("Failed to post chat reply:", err);
    }
}

async function openSupportHistoryChat() {
    if (!appState.user) return;
    
    let historyModal = document.getElementById('support-history-modal');
    if (historyModal) historyModal.remove();
    
    historyModal = document.createElement('div');
    historyModal.id = 'support-history-modal';
    historyModal.className = 'product-modal-overlay';
    historyModal.style.cssText = 'display: flex; opacity: 1; visibility: visible; pointer-events: auto; justify-content: center; align-items: center; z-index: 10000; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.4); backdrop-filter: blur(20px);';
    
    historyModal.innerHTML = `
        <div class="product-modal" style="position: relative; max-width: 500px; padding: 25px; border-radius: 24px; background: rgba(255,255,255,0.95); box-shadow: 0 20px 50px rgba(0,0,0,0.1); width: 90%; max-height: 80vh; display: flex; flex-direction: column; border: 1px solid rgba(0,0,0,0.08); color: #1d1d1f; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif;">
            <button id="support-history-close" class="product-modal-close" style="position: absolute; right: 20px; top: 20px; background: none; border: none; cursor: pointer; color: #1d1d1f;" aria-label="Kapat">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            <h3 style="font-size: 20px; font-weight: 700; margin-bottom: 15px; color: #1d1d1f; border-bottom: 1px solid rgba(0,0,0,0.05); padding-bottom: 12px;">Destek Talebi Geçmişi</h3>
            
            <div id="support-history-list" style="flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; max-height: 400px; padding-right: 5px;">
                <div style="color:#86868b;font-size:13px;">Talepleriniz yükleniyor...</div>
            </div>
        </div>
    `;
    
    document.body.appendChild(historyModal);
    
    const closeBtn = document.getElementById('support-history-close');
    const dismissHistoryModal = () => {
        historyModal.style.opacity = '0';
        historyModal.style.visibility = 'hidden';
        setTimeout(() => historyModal.remove(), 300);
    };
    
    if (closeBtn) closeBtn.addEventListener('click', dismissHistoryModal);
    historyModal.addEventListener('click', (e) => {
        if (e.target === historyModal) dismissHistoryModal();
    });
    
    try {
        let port = window.location.port === '5000' || window.location.port === '5001' ? window.location.port : '5001';
        const res = await fetch(`http://localhost:${port}/api/support/tickets/${appState.user.id}`);
        if (res.ok) {
            const tickets = await res.json();
            const list = document.getElementById('support-history-list');
            list.innerHTML = '';
            
            if (tickets.length === 0) {
                list.innerHTML = '<div style="text-align:center;color:#86868b;font-size:13px;padding:30px 10px;">Daha önce açtığınız destek talebi bulunmuyor.</div>';
                return;
            }
            
            tickets.forEach(t => {
                const dateStr = new Date(t.created_at).toLocaleDateString('tr-TR');
                const row = document.createElement('div');
                row.style.cssText = 'padding:14px; border-radius:12px; background:rgba(0,0,0,0.02); border:1px solid rgba(0,0,0,0.04); cursor:pointer; transition:all 0.2s;';
                row.innerHTML = `
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                        <span style="font-weight:700; font-size:13.5px; color:#1d1d1f;">${t.subject}</span>
                        <span style="font-size:11px; padding:3px 8px; border-radius:6px; font-weight:600; background:${t.status === 'Çözüldü' ? 'rgba(52,199,89,0.1)' : 'rgba(255,149,0,0.1)'}; color:${t.status === 'Çözüldü' ? '#34c759' : '#ff9500'};">${t.status}</span>
                    </div>
                    <p style="font-size:12.5px; color:#515154; margin:4px 0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">"${t.message}"</p>
                    <div style="font-size:11px; color:#86868b; margin-top:6px; display:flex; justify-content:space-between;">
                        <span>Temsilci: ${t.assigned_agent || '-'}</span>
                        <span>${dateStr}</span>
                    </div>
                `;
                row.addEventListener('mouseenter', () => row.style.background = 'rgba(0,0,0,0.05)');
                row.addEventListener('mouseleave', () => row.style.background = 'rgba(0,0,0,0.02)');
                row.addEventListener('click', () => {
                    historyModal.remove();
                    openSupportChatModal(t.id, t.subject);
                });
                list.appendChild(row);
            });
        }
    } catch (err) {
        console.error(err);
    }
}

function showFriendlyConfirm(message, onConfirm) {
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.4); backdrop-filter: blur(15px); -webkit-backdrop-filter: blur(15px); display: flex; justify-content: center; align-items: center; z-index: 20000; opacity: 0; transition: opacity 0.3s ease; pointer-events: auto;';
    
    overlay.innerHTML = `
        <div style="background: rgba(255, 255, 255, 0.95); border: 1px solid rgba(0,0,0,0.08); border-radius: 20px; padding: 25px; max-width: 380px; width: 90%; text-align: center; box-shadow: 0 20px 45px rgba(0,0,0,0.12); transform: scale(0.9); transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif; color: #1d1d1f;">
            <div style="font-size: 32px; margin-bottom: 12px;">📦</div>
            <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 10px; color: #1d1d1f;">Sipariş Kaydını Sil</h3>
            <p style="font-size: 13px; color: #515154; line-height: 1.5; margin-bottom: 20px;">${message}</p>
            <div style="display: flex; gap: 10px; justify-content: center;">
                <button id="friendly-confirm-cancel" style="flex: 1; padding: 10px; border-radius: 10px; border: 1px solid rgba(0,0,0,0.1); background: #fff; color: #515154; font-weight: 600; font-size: 12.5px; cursor: pointer; transition: all 0.2s;">Vazgeç</button>
                <button id="friendly-confirm-yes" style="flex: 1; padding: 10px; border-radius: 10px; border: none; background: #ff3b30; color: #fff; font-weight: 600; font-size: 12.5px; cursor: pointer; transition: all 0.2s; box-shadow: 0 4px 12px rgba(255, 59, 48, 0.25);">Evet, Sil</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(overlay);
    
    setTimeout(() => {
        overlay.style.opacity = '1';
        overlay.querySelector('div').style.transform = 'scale(1)';
    }, 10);
    
    const close = () => {
        overlay.style.opacity = '0';
        overlay.querySelector('div').style.transform = 'scale(0.9)';
        setTimeout(() => overlay.remove(), 300);
    };
    
    overlay.querySelector('#friendly-confirm-cancel').addEventListener('click', close);
    overlay.querySelector('#friendly-confirm-yes').addEventListener('click', () => {
        close();
        onConfirm();
    });
}

function showFriendlyAlert(title, message, emoji = '✨') {
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.4); backdrop-filter: blur(15px); -webkit-backdrop-filter: blur(15px); display: flex; justify-content: center; align-items: center; z-index: 20000; opacity: 0; transition: opacity 0.3s ease; pointer-events: auto;';
    
    overlay.innerHTML = `
        <div style="background: rgba(255, 255, 255, 0.95); border: 1px solid rgba(0,0,0,0.08); border-radius: 20px; padding: 25px; max-width: 380px; width: 90%; text-align: center; box-shadow: 0 20px 45px rgba(0,0,0,0.12); transform: scale(0.9); transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif; color: #1d1d1f;">
            <div style="font-size: 32px; margin-bottom: 12px;">${emoji}</div>
            <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 10px; color: #1d1d1f;">${title}</h3>
            <p style="font-size: 13px; color: #515154; line-height: 1.5; margin-bottom: 20px;">${message}</p>
            <button id="friendly-alert-ok" style="width: 100%; padding: 10px; border-radius: 10px; border: none; background: #007aff; color: #fff; font-weight: 600; font-size: 12.5px; cursor: pointer; transition: all 0.2s; box-shadow: 0 4px 12px rgba(0, 122, 255, 0.25);">Harika</button>
        </div>
    `;
    
    document.body.appendChild(overlay);
    
    setTimeout(() => {
        overlay.style.opacity = '1';
        overlay.querySelector('div').style.transform = 'scale(1)';
    }, 10);
    
    const close = () => {
        overlay.style.opacity = '0';
        overlay.querySelector('div').style.transform = 'scale(0.9)';
        setTimeout(() => overlay.remove(), 300);
    };
    
    overlay.querySelector('#friendly-alert-ok').addEventListener('click', close);
}


