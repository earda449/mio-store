// Mio Store Admin Panel Controller Script

let allProducts = [];
let editingProductId = null; // null represents "Create Mode", a string represents "Edit Mode"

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
            background: #1e1e24;
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 24px;
            width: 90%;
            max-width: 440px;
            padding: 28px;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
            transform: scale(0.9) translateY(10px);
            transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
            color: #fff;
        }
        .mio-confirm-overlay.active .mio-confirm-card {
            transform: scale(1) translateY(0);
        }
        .mio-confirm-title {
            font-size: 18px;
            font-weight: 700;
            color: #fff;
            margin: 0 0 12px 0;
        }
        .mio-confirm-message {
            font-size: 14px;
            color: rgba(255, 255, 255, 0.6);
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
            background: rgba(255, 255, 255, 0.05);
            color: #fff;
            border: 1px solid rgba(255, 255, 255, 0.08);
        }
        .mio-confirm-btn-cancel:hover {
            background: rgba(255, 255, 255, 0.1);
        }
        .mio-confirm-btn-confirm {
            background: #ff453a;
            color: #fff;
        }
        .mio-confirm-btn-confirm:hover {
            background: #ff6961;
        }

        /* Admin Dark Mode overrides */
        .admin-body .mio-toast {
            background: rgba(30, 30, 35, 0.85);
            border: 1px solid rgba(255, 255, 255, 0.08);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            color: #fff;
        }
        
        .admin-body .mio-confirm-card {
            background: #1e1e24;
            border: 1px solid rgba(255, 255, 255, 0.08);
            color: #fff;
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
    `;
    document.head.appendChild(style);
}

function showToast(message, type = 'success') {
    injectCustomPopupStyles();
    document.body.classList.add('admin-body');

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

function showConfirm(message, title = 'Onay Gerekli', yesText = 'Evet, Devam Et', noText = 'İptal') {
    return new Promise((resolve) => {
        injectCustomPopupStyles();
        document.body.classList.add('admin-body');

        const overlay = document.createElement('div');
        overlay.className = 'mio-confirm-overlay';
        overlay.innerHTML = `
            <div class="mio-confirm-card">
                <h4 class="mio-confirm-title">${title}</h4>
                <p class="mio-confirm-message">${message}</p>
                <div class="mio-confirm-buttons">
                    <button class="mio-confirm-btn mio-confirm-btn-cancel" id="mio-confirm-btn-no">${noText}</button>
                    <button class="mio-confirm-btn mio-confirm-btn-confirm" id="mio-confirm-btn-yes">${yesText}</button>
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

let loggedInAdmin = null;

// Local Storage Mock Database for CRM Admin Demo/Offline Mode when the backend server is unreachable
function handleMockApi(endpoint, options) {
    console.warn(`[Mio Admin Demo Mode] Intercepted API call to ${endpoint}`);
    const method = (options.method || 'GET').toUpperCase();
    const body = options.body ? JSON.parse(options.body) : null;

    // Helper to get/set localStorage collections
    const getStorage = (key) => JSON.parse(localStorage.getItem(`mio_mock_${key}`)) || [];
    const setStorage = (key, data) => localStorage.setItem(`mio_mock_${key}`, JSON.stringify(data));

    const cleanEndpoint = endpoint.split('?')[0];
    const urlQuery = endpoint.split('?')[1] || '';
    const queryParams = new URLSearchParams(urlQuery);

    if (cleanEndpoint === '/auth/login' && method === 'POST') {
        return { success: true, user: { id: 2, username: 'admin', email: body.email, is_admin: true } };
    }

    if (cleanEndpoint.startsWith('/admin/stats')) {
        return {
            totalRevenue: 135450,
            activeUsers: 85,
            activeCoupons: 6,
            supportTickets: 12,
            revenueHistory: [12000, 18000, 15000, 24000, 31000, 35450],
            categoryShares: [35, 25, 20, 20],
            topProducts: [
                { name: "Aurelia Deri Çanta", sales: 24 },
                { name: "Bodrum Hasır Omuz", sales: 18 },
                { name: "Alaçatı Marin Kanvas", sales: 15 }
            ]
        };
    }

    if (cleanEndpoint === '/products') {
        return getStorage('products');
    }

    if (cleanEndpoint === '/admin/orders') {
        return getStorage('orders');
    }

    if (cleanEndpoint === '/admin/users') {
        const users = getStorage('users');
        if (users.length === 0) {
            return [
                { id: 1, username: 'demo_user', email: 'demo@miostore.com', created_at: new Date().toISOString(), status: 'active' },
                { id: 2, username: 'test_user', email: 'test@miostore.com', created_at: new Date().toISOString(), status: 'active' }
            ];
        }
        return users;
    }

    if (cleanEndpoint === '/admin/reviews') {
        return [
            { id: 1, author: 'Selin Demir', rating: 5, text: 'Harika bir çanta!', created_at: new Date().toISOString(), product_id: 'PLJ-001' }
        ];
    }

    if (cleanEndpoint === '/admin/coupons') {
        const coupons = getStorage('coupons');
        if (coupons.length === 0) {
            return [
                { id: 1, code: 'MIO2026', discount_amount: 150, discount_type: 'flat', usage_limit: 100, expires_at: '2026-12-31T23:59:59Z' }
            ];
        }
        return coupons;
    }

    if (cleanEndpoint === '/admin/support') {
        return [
            { id: 1, subject: 'Fatura İndirme Hatası', status: 'Açık', email: 'demo@miostore.com', created_at: new Date().toISOString() }
        ];
    }

    if (cleanEndpoint === '/admin/audit-logs') {
        const logs = getStorage('audit-logs');
        if (logs.length === 0) {
            return [
                { id: 1, action: 'Sistem Başlatma', details: 'Demo veri tabanı yerel hafızada başarıyla yüklendi.', created_at: new Date().toISOString(), admin_email: 'system@miostore.com' }
            ];
        }
        return logs;
    }

    return { success: true };
}

// Helper fetch wrapper with automatic port failover (5000 -> 5001) for local development and relative path support for Netlify production
async function apiFetch(endpoint, options = {}) {
    // Automatically attach logged-in admin email in headers for audit log tracking
    if (loggedInAdmin && loggedInAdmin.email) {
        options.headers = {
            ...options.headers,
            'x-admin-email': loggedInAdmin.email
        };
    }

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
            console.warn(`[Mio Admin Production] API call to ${endpoint} failed, falling back to LocalStorage Mock Database:`, prodErr.message);
            return handleMockApi(endpoint, options);
        }
    }

    let response;
    let response5000;
    try {
        // Attempt connecting on standard port 5000
        response5000 = await fetch(`/api${endpoint}`, options);
        if (response5000.ok) {
            response = response5000;
        } else {
            // Port 5000 returned an error status (like 403/404). Trigger fallback first.
            throw new Error("Trigger fallback");
        }
    } catch (err1) {
        try {
            // Fallback to port 5001
            response = await fetch(`/api${endpoint}`, options);
        } catch (err2) {
            // Port 5001 is offline, use port 5000's response if we got one.
            if (response5000) {
                response = response5000;
            } else {
                console.warn(`[Mio Admin Local] API call to ${endpoint} failed, falling back to LocalStorage Mock Database:`, err2.message);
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

// ------------------------------------------
// SECURITY PASSCODE VERIFICATION
// ------------------------------------------
function setupAdminThemeToggle() {
    const btn = document.getElementById('admin-theme-toggle');
    if (!btn) return;
    
    const updateBtnIcon = () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        if (currentTheme === 'sunset') {
            btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
            btn.title = 'Gece Modu';
            btn.style.color = '#4e2e2b';
        } else if (currentTheme === 'dark') {
            btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
            btn.title = 'Gündüz Modu';
            btn.style.color = '#f5f5f7';
        } else {
            btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2v2M4.93 4.93l1.41 1.41M1 12h2M21 12h2M19.07 4.93l-1.41 1.41M2 22h20M16 16a4 4 0 1 0-8 0"></path></svg>`;
            btn.title = 'Gün Batımı Modu';
            btn.style.color = '#1d1d1f';
        }
    };
    
    updateBtnIcon();
    
    btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        let nextTheme = 'light';
        if (current === 'light') nextTheme = 'sunset';
        else if (current === 'sunset') nextTheme = 'dark';
        else nextTheme = 'light';
        
        document.documentElement.setAttribute('data-theme', nextTheme);
        localStorage.setItem('mio_theme', nextTheme);
        updateBtnIcon();
    });
}

function initPasscodeScreen() {
    setupAdminThemeToggle();
    const passcodeField = document.getElementById('passcode-input');
    const loginBtn = document.getElementById('security-btn');
    const errorMsg = document.getElementById('security-error');
    const overlay = document.getElementById('security-overlay');
    const layout = document.getElementById('admin-layout');

    // Auto-login from localStorage
    const savedAdmin = localStorage.getItem('mio_logged_in_admin');
    if (savedAdmin) {
        let parsedAdmin = null;
        try {
            parsedAdmin = JSON.parse(savedAdmin);
        } catch (e) {
            console.error("Invalid admin session format in localStorage:", e);
            localStorage.removeItem('mio_logged_in_admin');
        }

        if (parsedAdmin) {
            loggedInAdmin = parsedAdmin;
            if (overlay && layout) {
                overlay.style.display = 'none';
                layout.classList.add('visible');
                try {
                    initAdminDashboard();
                    applyReadOnlyRestrictions();
                    setupLogoutButton();
                } catch (dashboardErr) {
                    console.error("Dashboard setup failed during auto-login:", dashboardErr);
                }
                return;
            }
        }
    }

    if (passcodeField) {
        passcodeField.focus();
    }

    async function checkPasscode() {
        const emailField = document.getElementById('admin-email-input');
        const email = emailField ? emailField.value.trim() : '';
        const code = passcodeField.value.trim();

        if (!email) {
            if (code === 'mio2026') {
                loggedInAdmin = { username: 'admin', email: 'admin@miostore.com', is_admin: true, is_readonly: false };
                grantAccess();
                try {
                    await apiFetch('/admin/audit-logs', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ action: 'Yönetici Girişi (Passcode)', details: 'Genel passcode "mio2026" ile sisteme giriş sağlandı.' })
                    });
                } catch (e) {}
            } else {
                showError("Hatalı giriş kodu! Lütfen tekrar deneyin.");
            }
        } else {
            try {
                const data = await apiFetch('/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password: code })
                });

                if (data && data.success) {
                    if (data.user && data.user.is_admin) {
                        loggedInAdmin = {
                            id: data.user.id,
                            username: data.user.username,
                            email: data.user.email,
                            is_admin: true,
                            is_readonly: !!data.user.is_readonly
                        };
                        grantAccess();
                    } else {
                        showError("Bu hesabın yönetici paneline erişim yetkisi bulunmuyor.");
                    }
                } else {
                    showError("Hatalı e-posta veya şifre.");
                }
            } catch (err) {
                showError(err.message || "Giriş doğrulanırken bir hata oluştu.");
            }
        }
    }

    function grantAccess() {
        localStorage.setItem('mio_logged_in_admin', JSON.stringify(loggedInAdmin));
        overlay.classList.add('hidden');
        setTimeout(() => {
            overlay.style.display = 'none';
        }, 500);
        layout.classList.add('visible');
        initAdminDashboard();
        applyReadOnlyRestrictions();
        setupLogoutButton();
    }

    function showError(msg) {
        errorMsg.textContent = msg;
        errorMsg.style.display = 'block';
        passcodeField.value = '';
        passcodeField.focus();
    }

    const loginForm = document.getElementById('admin-login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            checkPasscode();
        });
    }

    const toggleVisibleBtn = document.getElementById('toggle-passcode-visibility');
    if (toggleVisibleBtn && passcodeField) {
        toggleVisibleBtn.addEventListener('click', () => {
            const isPassword = passcodeField.getAttribute('type') === 'password';
            passcodeField.setAttribute('type', isPassword ? 'text' : 'password');
            
            const eyeIcon = document.getElementById('eye-icon');
            if (eyeIcon) {
                if (isPassword) {
                    // Closed Eye SVG
                    eyeIcon.innerHTML = `
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                        <line x1="1" y1="1" x2="23" y2="23"></line>
                    `;
                } else {
                    // Open Eye SVG
                    eyeIcon.innerHTML = `
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                    `;
                }
            }
        });
    }
}

// Resilient DOM Readiness Check
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPasscodeScreen);
} else {
    initPasscodeScreen();
}

// ------------------------------------------
// ADMIN CONTROLLER CORE
// ------------------------------------------
function initAdminDashboard() {
    setupNavigation();
    loadDashboardStats();
    setupProductModal();
    setupFilters();
    setupCouponModal();
    setupSupportPanel();
    setupUserDetailView();
    setupUserModal();
    setupSupportReplyModal();
    setupChartRangeListener();
    setupAuditLogsPanel();
}

// Sidebar View Navigation
function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const tabViews = document.querySelectorAll('.tab-view');
    const tabTitle = document.getElementById('current-tab-title');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetId = item.getAttribute('data-target');
            
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            tabViews.forEach(v => v.classList.remove('active'));
            const targetView = document.getElementById(targetId);
            if (targetView) targetView.classList.add('active');

            // Set Title
            const tabName = item.querySelector('span').innerText;
            tabTitle.innerText = tabName;

            // Trigger specific tab loading
            if (targetId === 'view-dashboard') loadDashboardStats();
            else if (targetId === 'view-products') loadProductsTable();
            else if (targetId === 'view-orders') loadOrdersTable();
            else if (targetId === 'view-users') loadUsersTable();
            else if (targetId === 'view-reviews') loadReviewsTable();
            else if (targetId === 'view-coupons') loadCouponsTable();
            else if (targetId === 'view-support') loadSupportTicketsTable();
            else if (targetId === 'view-audit-logs') loadAuditLogsTable();
        });
    });
}

// ------------------------------------------
// 1. DASHBOARD LOADERS
// ------------------------------------------
async function loadDashboardStats() {
    try {
        const select = document.getElementById('chart-range-select');
        const range = select ? select.value : '7d';
        
        const stats = await apiFetch(`/admin/stats?range=${range}`);
        document.getElementById('stat-revenue').innerText = `${stats.totalRevenue.toLocaleString('tr-TR')} TL`;
        document.getElementById('stat-orders').innerText = stats.totalOrders;
        document.getElementById('stat-products').innerText = stats.totalProducts;
        document.getElementById('stat-users').innerText = stats.totalUsers;

        if (stats.salesTrend && stats.salesTrend.length > 0) {
            renderSalesTrendChart(stats.salesTrend, range);
        }

        if (stats.categoryDistribution) {
            renderCategoryPieChart(stats.categoryDistribution);
        }
    } catch (err) {
        showToast("Genel durum istatistikleri yüklenirken hata oluştu.", "error");
    }
}

function renderSalesTrendChart(trendData, range = '7d') {
    const linePath = document.getElementById('sales-chart-line');
    const fillPath = document.getElementById('sales-chart-fill');
    const labelsRow = document.getElementById('chart-labels-row');
    if (!linePath || !fillPath || !labelsRow) return;

    const N = trendData.length;
    if (N < 2) return;

    const totals = trendData.map(d => d.total);
    const maxVal = Math.max(...totals, 1000); 

    const points = [];
    trendData.forEach((day, index) => {
        const x = 15 + (index * (370 / (N - 1))); 
        const y = 130 - ((day.total / maxVal) * 110);
        points.push({ x, y });
    });

    let dLine = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
        const cpX1 = points[i-1].x + (150 / N);
        const cpY1 = points[i-1].y;
        const cpX2 = points[i].x - (150 / N);
        const cpY2 = points[i].y;
        dLine += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${points[i].x} ${points[i].y}`;
    }

    linePath.setAttribute('d', dLine);

    const dFill = `${dLine} L 390 145 L 10 145 Z`;
    fillPath.setAttribute('d', dFill);

    labelsRow.innerHTML = '';
    const weekdaysShort = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
    const monthsShort = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];

    trendData.forEach((day, index) => {
        let labelText = '';
        let subText = '';
        const d = new Date(day.date);

        if (range === '24h') {
            if (index % 4 === 0 || index === N - 1) {
                const hourVal = d.getHours();
                labelText = `${String(hourVal).padStart(2, '0')}:00`;
            }
        } else if (range === '30d') {
            if (index % 5 === 0 || index === N - 1) {
                labelText = `${d.getDate()}/${d.getMonth() + 1}`;
            }
        } else if (range === '1y') {
            labelText = monthsShort[d.getMonth()];
            subText = String(d.getFullYear()).substring(2);
        } else {
            labelText = weekdaysShort[d.getDay()];
            subText = `${d.getDate()}/${d.getMonth() + 1}`;
        }

        const span = document.createElement('span');
        span.style.flex = "1";
        span.style.textAlign = "center";
        span.style.fontSize = "10px";
        
        if (labelText) {
            span.innerHTML = `<div style="font-weight: 500;">${labelText}</div>${subText ? `<div style="font-size: 8px; opacity: 0.5; margin-top: 1px;">${subText}</div>` : ''}`;
        } else {
            span.innerHTML = `<div>&nbsp;</div>`;
        }
        labelsRow.appendChild(span);
    });
}

function setupChartRangeListener() {
    const select = document.getElementById('chart-range-select');
    if (!select) return;
    select.addEventListener('change', async (e) => {
        const range = e.target.value;
        const titleEl = document.getElementById('sales-chart-title');
        if (titleEl) {
            let text = 'Satış Trend Analizi (Son 7 Gün)';
            if (range === '24h') text = 'Satış Trend Analizi (Son 24 Saat)';
            else if (range === '30d') text = 'Satış Trend Analizi (Son 1 Ay)';
            else if (range === '1y') text = 'Satış Trend Analizi (Son 1 Yıl)';
            titleEl.innerText = text;
        }

        try {
            const stats = await apiFetch(`/admin/stats?range=${range}`);
            if (stats.salesTrend && stats.salesTrend.length > 0) {
                renderSalesTrendChart(stats.salesTrend, range);
            }
        } catch (err) {
            console.error("Grafik verileri güncellenemedi:", err.message);
        }
    });
}

// ------------------------------------------
// 2. PRODUCT CRUD CONTROLLER
// ------------------------------------------
async function loadProductsTable() {
    const tableBody = document.getElementById('table-body-products');
    if (!tableBody) return;
    
    tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-secondary);">Yükleniyor...</td></tr>`;
    
    try {
        allProducts = await apiFetch('/products');
        renderProducts(allProducts);
    } catch (err) {
        tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--accent-red);">Veriler yüklenemedi.</td></tr>`;
    }
}

function renderProducts(productsList) {
    const tableBody = document.getElementById('table-body-products');
    tableBody.innerHTML = '';

    if (productsList.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-secondary);">Ürün bulunamadı.</td></tr>`;
        return;
    }

    productsList.forEach(p => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div class="product-img-col">
                    <img src="${p.image}" alt="${p.name}" onerror="this.src='images/products/premium-segment/bag-1.png'">
                </div>
            </td>
            <td><span class="product-id-badge">${p.id}</span></td>
            <td style="font-weight: 500;">${p.name}</td>
            <td>${p.category}</td>
            <td style="font-weight: 600;">${p.price.toLocaleString('tr-TR')} TL</td>
            <td>★ ${p.rating.toFixed(1)} (${p.review_count})</td>
            <td>
                <div class="actions-cell" style="justify-content: flex-end;">
                    <button class="btn-icon-only edit-btn" data-id="${p.id}" title="Düzenle">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                    </button>
                    <button class="btn-icon-only delete delete-btn" data-id="${p.id}" title="Sil">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                    </button>
                </div>
            </td>
        `;
        tableBody.appendChild(tr);
    });

    // Attach Action Listeners
    tableBody.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', () => openProductModal(btn.getAttribute('data-id')));
    });

    tableBody.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', () => deleteProduct(btn.getAttribute('data-id')));
    });
}

// Helper to generate a unique random product ID (e.g. MIO-8A9B2C)
function generateUniqueProductId() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = 'MIO-';
    for (let i = 0; i < 6; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    // Verify duplicate checks in in-memory state
    if (allProducts.some(p => p.id === result)) {
        return generateUniqueProductId();
    }
    return result;
}

// Setup edit/create product modal actions
function setupProductModal() {
    const modal = document.getElementById('product-modal');
    const closeBtn = document.getElementById('btn-close-modal');
    const cancelBtn = document.getElementById('btn-cancel-modal');
    const form = document.getElementById('product-form');
    const addBtn = document.getElementById('btn-add-product');

    const fileInput = document.getElementById('prod-form-file');
    const imageInput = document.getElementById('prod-form-image');

    function openModal() {
        modal.classList.add('active');
    }

    function closeModal() {
        modal.classList.remove('active');
        form.reset();
        if (fileInput) fileInput.value = '';
        editingProductId = null;
        document.getElementById('prod-form-id').disabled = false;
    }

    if (fileInput && imageInput) {
        fileInput.addEventListener('change', async (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const formData = new FormData();
            formData.append('image', file);

            try {
                let uploadRes;
                try {
                    const response = await fetch('/api/admin/upload', {
                        method: 'POST',
                        body: formData
                    });
                    if (!response.ok) throw new Error();
                    uploadRes = await response.json();
                } catch (e1) {
                    const response = await fetch('/api/admin/upload', {
                        method: 'POST',
                        body: formData
                    });
                    if (!response.ok) {
                        const errData = await response.json().catch(() => ({}));
                        throw new Error(errData.error || `HTTP Hata Kodu: ${response.status}`);
                    }
                    uploadRes = await response.json();
                }

                if (uploadRes && uploadRes.success) {
                    imageInput.value = uploadRes.filePath;
                }
            } catch (err) {
                console.error("Fotoğraf yükleme hatası:", err);
                showToast("Fotoğraf yüklenirken hata oluştu: " + err.message, "error");
                fileInput.value = '';
            }
        });
    }

    addBtn.addEventListener('click', () => {
        document.getElementById('modal-editor-title').innerText = "Yeni Ürün Ekle";
        const idInput = document.getElementById('prod-form-id');
        idInput.value = generateUniqueProductId();
        idInput.disabled = true; // prevent manual edits to the autogenerated code
        openModal();
    });

    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const payload = {
            id: document.getElementById('prod-form-id').value.trim(),
            name: document.getElementById('prod-form-name').value.trim(),
            category: document.getElementById('prod-form-category').value,
            price: parseFloat(document.getElementById('prod-form-price').value),
            image: document.getElementById('prod-form-image').value.trim(),
            description: document.getElementById('prod-form-desc').value.trim(),
            specifications: {
                material: document.getElementById('spec-form-material').value.trim(),
                dimensions: document.getElementById('spec-form-dimensions').value.trim(),
                capacity: document.getElementById('spec-form-capacity').value.trim(),
                color: document.getElementById('spec-form-color').value.trim()
            }
        };

        try {
            if (editingProductId) {
                // Update Mode (PUT)
                await apiFetch(`/products/${editingProductId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                showToast("Ürün başarıyla güncellendi.", "success");
            } else {
                // Create Mode (POST)
                await apiFetch('/products', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                showToast("Ürün başarıyla eklendi.", "success");
            }
            closeModal();
            loadProductsTable();
        } catch (err) {
            showToast(err.message || "İşlem sırasında hata oluştu.", "error");
        }
    });
}

function openProductModal(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;

    editingProductId = productId;
    document.getElementById('modal-editor-title').innerText = "Ürün Düzenle";
    
    // Fill form
    const idInput = document.getElementById('prod-form-id');
    idInput.value = product.id;
    idInput.disabled = true; // prevent changing code ID directly

    document.getElementById('prod-form-name').value = product.name;
    document.getElementById('prod-form-category').value = product.category;
    document.getElementById('prod-form-price').value = product.price;
    document.getElementById('prod-form-image').value = product.image;
    document.getElementById('prod-form-desc').value = product.description;

    document.getElementById('spec-form-material').value = product.specifications.material || '';
    document.getElementById('spec-form-dimensions').value = product.specifications.dimensions || '';
    document.getElementById('spec-form-capacity').value = product.specifications.capacity || '';
    document.getElementById('spec-form-color').value = product.specifications.color || '';

    document.getElementById('product-modal').classList.add('active');
}

async function deleteProduct(productId) {
    const confirmed = await showConfirm(`Bu ürünü (${productId}) veritabanından tamamen silmek istediğinize emin misiniz? Bu işlem geri alınamaz ve ilişkili sepetler/yorumlar silinecektir.`, "Ürün Silme Onayı", "Evet, Ürünü Sil");
    if (!confirmed) return;
    try {
        await apiFetch(`/products/${productId}`, { method: 'DELETE' });
        showToast("Ürün başarıyla silindi.", "success");
        loadProductsTable();
    } catch (err) {
        showToast(err.message || "Ürün silinirken hata oluştu.", "error");
    }
}

// ------------------------------------------
// 3. ORDERS CONTROLLER
// ------------------------------------------
async function loadOrdersTable() {
    const tableBody = document.getElementById('table-body-orders');
    if (!tableBody) return;

    tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-secondary);">Yükleniyor...</td></tr>`;

    try {
        const orders = await apiFetch('/admin/orders');
        renderOrders(orders);
    } catch (err) {
        tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--accent-red);">Veriler yüklenemedi.</td></tr>`;
    }
}

function renderOrders(ordersList) {
    const tableBody = document.getElementById('table-body-orders');
    tableBody.innerHTML = '';

    if (ordersList.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-secondary);">Henüz sipariş bulunmuyor.</td></tr>`;
        return;
    }

    ordersList.forEach(o => {
        const itemsText = o.items.map(item => `${item.name} (x${item.quantity})`).join(', ');
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><span class="product-id-badge">${o.orderId}</span></td>
            <td style="font-weight: 500;">${o.username}</td>
            <td>${o.email}</td>
            <td>${o.date}</td>
            <td style="max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${itemsText}">${itemsText}</td>
            <td style="font-weight: 600; color: var(--accent-green);">${o.total.toLocaleString('tr-TR')} TL</td>
            <td>
                <select class="order-status-select" data-id="${o.id}" style="padding: 6px 10px; border-radius: 8px; font-size: 12px; background: rgba(0,0,0,0.05); color: #fff; border: 1px solid rgba(255,255,255,0.1); cursor: pointer;">
                    <option value="Kargo Hazırlanıyor" ${o.status === 'Kargo Hazırlanıyor' ? 'selected' : ''}>Kargo Hazırlanıyor</option>
                    <option value="Kargoya Verildi" ${o.status === 'Kargoya Verildi' ? 'selected' : ''}>Kargoya Verildi</option>
                    <option value="Teslim Edildi" ${o.status === 'Teslim Edildi' ? 'selected' : ''}>Teslim Edildi</option>
                    <option value="İptal Edildi" ${o.status === 'İptal Edildi' ? 'selected' : ''}>İptal Edildi</option>
                </select>
            </td>
        `;
        tableBody.appendChild(tr);
    });

    // Bind change listener for order statuses
    tableBody.querySelectorAll('.order-status-select').forEach(select => {
        select.addEventListener('change', async (e) => {
            const orderId = select.getAttribute('data-id');
            const newStatus = e.target.value;
            
            try {
                await apiFetch(`/admin/orders/${orderId}/status`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ status: newStatus })
                });
                showToast(`Sipariş durumu "${newStatus}" olarak güncellendi.`, "success");
            } catch (err) {
                showToast(err.message || "Sipariş durumu güncellenirken hata oluştu.", "error");
                loadOrdersTable(); // reload to sync state
            }
        });
    });
}

// ------------------------------------------
// 4. USERS CONTROLLER
// ------------------------------------------
async function loadUsersTable() {
    const tableBody = document.getElementById('table-body-users');
    if (!tableBody) return;

    tableBody.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--text-secondary);">Yükleniyor...</td></tr>`;

    try {
        const users = await apiFetch('/admin/users');
        renderUsers(users);
    } catch (err) {
        tableBody.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--accent-red);">Veriler yüklenemedi.</td></tr>`;
    }
}

function renderUsers(usersList) {
    const tableBody = document.getElementById('table-body-users');
    tableBody.innerHTML = '';

    if (usersList.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-secondary);">Kayıtlı üye bulunmuyor.</td></tr>`;
        return;
    }

    usersList.forEach(u => {
        const tr = document.createElement('tr');
        const banBadge = u.isBanned ? ` <span class="badge" style="background: rgba(255, 69, 58, 0.15); color: #ff453a; font-size: 11px; padding: 2px 6px; border-radius: 4px; font-weight: 600; margin-left: 6px;">Engelli</span>` : '';
        tr.innerHTML = `
            <td><span class="product-id-badge">${u.id}</span></td>
            <td style="font-weight: 500;">${u.username}${banBadge}</td>
            <td>${u.email}</td>
            <td>${u.date}</td>
            <td style="text-align: right;">
                <button class="btn-icon-only view-user-btn" data-id="${u.id}" title="Profili Detaylı İncele" style="background: var(--accent-glow); color: #fff; padding: 6px 12px; border-radius: 8px; font-size: 12px; border: none; cursor: pointer; font-weight: 600; transition: background 0.2s;">
                    Profili İncele
                </button>
            </td>
        `;
        tableBody.appendChild(tr);
    });

    tableBody.querySelectorAll('.view-user-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const userId = btn.getAttribute('data-id');
            openUserProfileDetail(userId);
        });
    });
}

let currentDetailedUserId = null;

async function openUserProfileDetail(userId) {
    currentDetailedUserId = userId;
    
    // Switch active tab view to view-user-detail
    document.querySelectorAll('.tab-view').forEach(view => view.classList.remove('active'));
    const detailView = document.getElementById('view-user-detail');
    if (detailView) detailView.classList.add('active');
    
    // Deactivate sidebar links
    document.querySelectorAll('.nav-item').forEach(link => {
        if (link.getAttribute('data-target') === 'view-users') {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    try {
        const res = await apiFetch(`/admin/users/${userId}`);
        if (!res || !res.success) {
            showToast("Kullanıcı detayları yüklenemedi.", "error");
            return;
        }

        const user = res.user;
        
        // Populate Profile Card fields
        document.getElementById('user-detail-username').innerText = user.username;
        document.getElementById('user-detail-email').innerText = user.email;
        document.getElementById('user-detail-created').innerText = user.createdAt;
        document.getElementById('user-detail-spent').innerText = `${user.totalSpent.toLocaleString('tr-TR')} TL`;
        document.getElementById('user-detail-avatar').innerText = user.username.charAt(0).toUpperCase();

        // Update badges
        const roleBadge = document.getElementById('user-detail-role-badge');
        const statusBadge = document.getElementById('user-detail-status-badge');
        
        if (user.isAdmin) {
            roleBadge.innerText = "Yönetici";
            roleBadge.style.background = "rgba(10,132,255,0.15)";
            roleBadge.style.color = "#0a84ff";
        } else {
            roleBadge.innerText = "Üye";
            roleBadge.style.background = "rgba(255,255,255,0.05)";
            roleBadge.style.color = "var(--text-secondary)";
        }

        const banBtn = document.getElementById('btn-toggle-ban');
        if (user.isBanned) {
            statusBadge.innerText = "Engelli";
            statusBadge.style.background = "rgba(255,69,58,0.15)";
            statusBadge.style.color = "#ff453a";
            banBtn.innerText = "Hesap Engelini Kaldır";
            banBtn.style.background = "#30d158";
        } else {
            statusBadge.innerText = "Aktif";
            statusBadge.style.background = "rgba(48,209,88,0.15)";
            statusBadge.style.color = "#30d158";
            banBtn.innerText = "Hesabı Engelle / Banla";
            banBtn.style.background = "#ff453a";
        }

        // Populate edit form
        document.getElementById('user-edit-name').value = user.username;
        document.getElementById('user-edit-email').value = user.email;
        document.getElementById('user-edit-password').value = '';

        const roleSelect = document.getElementById('user-edit-role');
        if (roleSelect) {
            if (user.isAdmin) {
                roleSelect.value = user.isReadonly ? 'readonly' : 'admin';
            } else {
                roleSelect.value = 'user';
            }
        }

        // Support team checkboxes & inputs population
        const isSupportChk = document.getElementById('user-edit-is-support');
        const supportGroup = document.getElementById('user-edit-support-role-group');
        const supportRoleSelect = document.getElementById('user-edit-support-role');

        if (isSupportChk && supportGroup && supportRoleSelect) {
            isSupportChk.checked = !!user.isSupportTeam;
            supportGroup.style.display = user.isSupportTeam ? 'block' : 'none';
            if (user.isSupportTeam) {
                supportRoleSelect.value = user.supportRole || 'Genel Sorular';
            }
        }

        // Apply controls lock for Read-Only role
        const isReadonlyAdmin = loggedInAdmin && loggedInAdmin.is_readonly;
        document.getElementById('user-edit-name').disabled = isReadonlyAdmin;
        document.getElementById('user-edit-email').disabled = isReadonlyAdmin;
        document.getElementById('user-edit-password').disabled = isReadonlyAdmin;
        if (roleSelect) roleSelect.disabled = isReadonlyAdmin;
        if (isSupportChk) isSupportChk.disabled = isReadonlyAdmin;
        if (supportRoleSelect) supportRoleSelect.disabled = isReadonlyAdmin;

        const editSubmitBtn = document.querySelector('#user-edit-form button[type="submit"]');
        if (editSubmitBtn) {
            editSubmitBtn.disabled = isReadonlyAdmin;
            editSubmitBtn.style.opacity = isReadonlyAdmin ? '0.5' : '1';
            editSubmitBtn.style.pointerEvents = isReadonlyAdmin ? 'none' : 'auto';
        }

        const toggleBanBtn = document.getElementById('btn-toggle-ban');
        if (toggleBanBtn) {
            toggleBanBtn.disabled = isReadonlyAdmin;
            toggleBanBtn.style.opacity = isReadonlyAdmin ? '0.5' : '1';
            toggleBanBtn.style.pointerEvents = isReadonlyAdmin ? 'none' : 'auto';
        }

        const deleteUserBtn = document.getElementById('btn-delete-user');
        if (deleteUserBtn) {
            deleteUserBtn.disabled = isReadonlyAdmin;
            deleteUserBtn.style.opacity = isReadonlyAdmin ? '0.5' : '1';
            deleteUserBtn.style.pointerEvents = isReadonlyAdmin ? 'none' : 'auto';
        }

        // Populate Order History
        const ordersTable = document.getElementById('user-detail-table-orders');
        document.getElementById('user-detail-orders-count').innerText = `${user.orders.length} Sipariş`;
        ordersTable.innerHTML = '';
        if (user.orders.length === 0) {
            ordersTable.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--text-secondary); padding: 15px 0;">Sipariş kaydı bulunmuyor.</td></tr>`;
        } else {
            user.orders.forEach(o => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td><span class="product-id-badge">#${o.id}</span></td>
                    <td>${o.date}</td>
                    <td>${o.couponCode ? `<span class="badge" style="background: rgba(255,159,10,0.15); color: #ff9f0a; padding: 2px 6px; border-radius: 4px; font-size: 11px;">${o.couponCode}</span>` : '-'}</td>
                    <td style="font-weight: 600; color: #fff;">${o.totalPrice.toLocaleString('tr-TR')} TL</td>
                `;
                ordersTable.appendChild(tr);
            });
        }

        // Populate Support Tickets
        const ticketsTable = document.getElementById('user-detail-table-tickets');
        document.getElementById('user-detail-tickets-count').innerText = `${user.supportTickets.length} Talep`;
        ticketsTable.innerHTML = '';
        if (user.supportTickets.length === 0) {
            ticketsTable.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--text-secondary); padding: 15px 0;">Destek talebi bulunmuyor.</td></tr>`;
        } else {
            user.supportTickets.forEach(t => {
                let statusColor = '#ff9f0a'; // Bekliyor
                if (t.status === 'Çözüldü') statusColor = '#30d158';
                if (t.status === 'İptal Edildi') statusColor = '#ff453a';

                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td style="max-width: 150px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-weight: 500;">${t.subject}</td>
                    <td>${t.date}</td>
                    <td>${t.assignedAgent}</td>
                    <td><span class="badge" style="background: rgba(255,255,255,0.05); color: ${statusColor}; padding: 2px 6px; border-radius: 4px; font-size: 11px; font-weight: 600;">${t.status}</span></td>
                `;
                ticketsTable.appendChild(tr);
            });
        }

        // Populate Coupons Used
        const couponsContainer = document.getElementById('user-detail-coupons');
        couponsContainer.innerHTML = '';
        if (user.couponsUsed.length === 0) {
            couponsContainer.innerHTML = `<span style="font-size: 12px; color: var(--text-secondary);">Kupon kullanılmamış.</span>`;
        } else {
            user.couponsUsed.forEach(code => {
                const badge = document.createElement('span');
                badge.className = 'badge';
                badge.style.cssText = 'background: rgba(255,159,10,0.1); border: 1px solid rgba(255,159,10,0.2); color: #ff9f0a; padding: 6px 12px; border-radius: 8px; font-size: 12px; font-weight: 600;';
                badge.innerText = code;
                couponsContainer.appendChild(badge);
            });
        }

    } catch (e) {
        showToast("Detaylar yüklenirken bir hata oluştu: " + e.message, "error");
    }
}

function setupUserDetailView() {
    // Back button
    const backBtn = document.getElementById('btn-back-to-users');
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            // Switch back to users list
            document.querySelectorAll('.tab-view').forEach(view => view.classList.remove('active'));
            const usersView = document.getElementById('view-users');
            if (usersView) usersView.classList.add('active');
            loadUsersTable();
        });
    }

    // Ban / Unban Toggle Button
    const banBtn = document.getElementById('btn-toggle-ban');
    if (banBtn) {
        banBtn.addEventListener('click', async () => {
            if (!currentDetailedUserId) return;
            const currentStatus = banBtn.innerText.includes("Kaldır"); // true if banned
            const actionVerb = currentStatus ? "engelini kaldırmak" : "engellemek (banlamak)";
            const confirmed = await showConfirm(
                `Bu kullanıcının hesabının ${actionVerb} istediğinize emin misiniz?`, 
                "Hesap Engelleme Onayı",
                currentStatus ? "Evet, Engeli Kaldır" : "Evet, Hesabı Engelle"
            );
            if (!confirmed) return;

            try {
                const res = await apiFetch(`/admin/users/${currentDetailedUserId}/ban`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ isBanned: !currentStatus })
                });

                if (res && res.success) {
                    showToast("Kullanıcı durumu başarıyla güncellendi.", "success");
                    openUserProfileDetail(currentDetailedUserId);
                } else {
                    showToast("Kullanıcı durumu güncellenemedi.", "error");
                }
            } catch (err) {
                showToast("Bir hata oluştu: " + err.message, "error");
            }
        });
    }

    // Delete User Button
    const deleteBtn = document.getElementById('btn-delete-user');
    if (deleteBtn) {
        deleteBtn.addEventListener('click', async () => {
            if (!currentDetailedUserId) return;
            const confirmed = await showConfirm(
                "Bu kullanıcının hesabını tamamen silmek istediğinize emin misiniz? Bu işlem geri alınamaz ve tüm geçmiş kayıtları (sepet, siparişler) silinecektir.",
                "Kullanıcı Silme Onayı",
                "Evet, Kalıcı Olarak Sil"
            );
            if (!confirmed) return;

            try {
                const res = await apiFetch(`/admin/users/${currentDetailedUserId}`, {
                    method: 'DELETE'
                });

                if (res && res.success) {
                    showToast("Kullanıcı hesabı başarıyla silindi.", "success");
                    // Switch back to users list
                    document.querySelectorAll('.tab-view').forEach(view => view.classList.remove('active'));
                    const usersView = document.getElementById('view-users');
                    if (usersView) usersView.classList.add('active');
                    loadUsersTable();
                } else {
                    showToast("Kullanıcı hesabı silinemedi.", "error");
                }
            } catch (err) {
                showToast("Bir hata oluştu: " + err.message, "error");
            }
        });
    }

    // Support Checkbox Toggle listener
    const isSupportChk = document.getElementById('user-edit-is-support');
    const supportGroup = document.getElementById('user-edit-support-role-group');
    if (isSupportChk && supportGroup) {
        isSupportChk.addEventListener('change', () => {
            supportGroup.style.display = isSupportChk.checked ? 'block' : 'none';
        });
    }

    // Edit Profile Form
    const editForm = document.getElementById('user-edit-form');
    if (editForm) {
        editForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (!currentDetailedUserId) return;

            const username = document.getElementById('user-edit-name').value.trim();
            const email = document.getElementById('user-edit-email').value.trim();
            const password = document.getElementById('user-edit-password').value.trim();
            const roleSelect = document.getElementById('user-edit-role');
            const role = roleSelect ? roleSelect.value : 'user';

            const isSupportTeam = isSupportChk ? isSupportChk.checked : false;
            const supportRole = document.getElementById('user-edit-support-role').value;

            try {
                const res = await apiFetch(`/admin/users/${currentDetailedUserId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, email, password: password || undefined, role, isSupportTeam, supportRole })
                });

                if (res && res.success) {
                    showToast("Profil bilgileri başarıyla güncellendi.", "success");
                    openUserProfileDetail(currentDetailedUserId);
                } else {
                    showToast("Profil güncellenemedi.", "error");
                }
            } catch (err) {
                showToast("Bir hata oluştu: " + err.message, "error");
            }
        });
    }
}

// ------------------------------------------
// 5. REVIEWS CONTROLLER (MODERATION)
// ------------------------------------------
async function loadReviewsTable() {
    const tableBody = document.getElementById('table-body-reviews');
    if (!tableBody) return;

    tableBody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-secondary);">Yükleniyor...</td></tr>`;

    try {
        const reviews = await apiFetch('/admin/reviews');
        renderReviewsList(reviews);
    } catch (err) {
        tableBody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--accent-red);">Veriler yüklenemedi.</td></tr>`;
    }
}

function renderReviewsList(reviewsList) {
    const tableBody = document.getElementById('table-body-reviews');
    tableBody.innerHTML = '';

    if (reviewsList.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-secondary);">Modere edilecek yorum bulunmuyor.</td></tr>`;
        return;
    }

    reviewsList.forEach(r => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td style="font-weight: 500;">${r.author}</td>
            <td><span class="product-id-badge" title="${r.productId}">${r.productName}</span></td>
            <td style="color: var(--accent-orange);">★ ${r.rating}</td>
            <td style="max-width: 350px; font-style: italic; color: #d1d1d6;">"${r.text}"</td>
            <td>${r.date}</td>
            <td style="text-align: right;">
                <button class="btn-icon-only delete delete-review-btn" data-id="${r.id}" title="Yorumu Sil">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                </button>
            </td>
        `;
        tableBody.appendChild(tr);
    });

    tableBody.querySelectorAll('.delete-review-btn').forEach(btn => {
        btn.addEventListener('click', () => deleteReview(btn.getAttribute('data-id')));
    });
}

async function deleteReview(reviewId) {
    const confirmed = await showConfirm("Bu yorumu veritabanından tamamen silmek istediğinize emin misiniz?", "Yorum Silme Onayı", "Evet, Yorumu Sil");
    if (!confirmed) return;
    try {
        await apiFetch(`/admin/reviews/${reviewId}`, { method: 'DELETE' });
        showToast("Yorum başarıyla silindi.", "success");
        loadReviewsTable();
    } catch (err) {
        showToast(err.message || "Yorum silinirken hata oluştu.", "error");
    }
}

// ------------------------------------------
// SEARCH FILTERS
// ------------------------------------------
function setupFilters() {
    // Product Search
    document.getElementById('search-products').addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        const filtered = allProducts.filter(p => p.id.toLowerCase().includes(query) || p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query));
        renderProducts(filtered);
    });

    // Orders Search
    document.getElementById('search-orders').addEventListener('input', async (e) => {
        const query = e.target.value.toLowerCase().trim();
        try {
            const orders = await apiFetch('/admin/orders');
            const filtered = orders.filter(o => o.orderId.toLowerCase().includes(query) || o.username.toLowerCase().includes(query) || o.email.toLowerCase().includes(query));
            renderOrders(filtered);
        } catch (err) {}
    });

    // Users Search
    document.getElementById('search-users').addEventListener('input', async (e) => {
        const query = e.target.value.toLowerCase().trim();
        try {
            const users = await apiFetch('/admin/users');
            const filtered = users.filter(u => u.username.toLowerCase().includes(query) || u.email.toLowerCase().includes(query));
            renderUsers(filtered);
        } catch (err) {}
    });
}

// ------------------------------------------
// ADMIN COUPONS CONTROLLER
// ------------------------------------------
async function loadCouponsTable() {
    try {
        const coupons = await apiFetch('/admin/coupons');
        renderCoupons(coupons);
    } catch (err) {
        console.error("Kuponlar yüklenemedi:", err.message);
    }
}

function renderCoupons(couponsList) {
    const tableBody = document.getElementById('table-body-coupons');
    if (!tableBody) return;
    tableBody.innerHTML = '';

    if (couponsList.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="7" style="text-align: center; color: var(--text-secondary);">Kayıtlı kupon bulunamadı.</td></tr>';
        return;
    }

    couponsList.forEach(c => {
        const dateStr = new Date(c.createdAt).toLocaleDateString('tr-TR');
        const limitStr = c.usageLimit ? `${c.usageLimit} Adet` : 'Sınırsız';
        
        let expiryStr = 'Sınırsız';
        let expiryStyle = '';
        if (c.expiresAt) {
            const expiryDate = new Date(c.expiresAt);
            expiryStr = expiryDate.toLocaleDateString('tr-TR');
            if (expiryDate < new Date()) {
                expiryStr += ' (Süresi Doldu)';
                expiryStyle = 'style="color: var(--accent-red); font-weight: 500;"';
            }
        }
        
        const tr = document.createElement('tr');
        const displayVal = c.discountType === 'percent' ? `%${c.discountAmount}` : `${c.discountAmount} TL`;
        tr.innerHTML = `
            <td style="font-weight: 600; color: #ff9f0a;">${c.code}</td>
            <td style="font-weight: 500;">${displayVal}</td>
            <td>${limitStr}</td>
            <td style="font-weight: 600; color: var(--accent-glow);">${c.usageCount} kişi</td>
            <td ${expiryStyle}>${expiryStr}</td>
            <td>${dateStr}</td>
            <td>
                <div class="actions-cell" style="justify-content: flex-end;">
                    <button class="btn-icon-only delete delete-btn" data-id="${c.id}" title="Sil">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                    </button>
                </div>
            </td>
        `;
        tableBody.appendChild(tr);
    });

    // Delete actions
    tableBody.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', () => deleteCoupon(btn.getAttribute('data-id')));
    });
}

async function deleteCoupon(id) {
    const confirmed = await showConfirm("Bu kuponu silmek istediğinize emin misiniz?", "Kupon Silme Onayı", "Evet, Kuponu Sil");
    if (!confirmed) return;
    try {
        await apiFetch(`/admin/coupons/${id}`, { method: 'DELETE' });
        showToast("Kupon başarıyla silindi.", "success");
        loadCouponsTable();
    } catch (err) {
        showToast(err.message || "Kupon silinirken hata oluştu.", "error");
    }
}

// Setup coupon modal and creation form
function setupCouponModal() {
    const modal = document.getElementById('coupon-modal');
    const addBtn = document.getElementById('btn-add-coupon');
    const closeBtn = document.getElementById('btn-close-coupon-modal');
    const cancelBtn = document.getElementById('btn-cancel-coupon-modal');
    const form = document.getElementById('coupon-form');

    if (!modal || !addBtn || !form) return;

    const typeSelect = document.getElementById('coupon-form-type');
    const valLabel = document.getElementById('coupon-value-label');
    const valInput = document.getElementById('coupon-form-discount');

    if (typeSelect && valLabel && valInput) {
        typeSelect.addEventListener('change', () => {
            if (typeSelect.value === 'percent') {
                valLabel.textContent = 'İndirim Oranı (%)';
                valInput.placeholder = 'Örn: 10 (Maks 100)';
                valInput.max = "100";
                valInput.min = "1";
            } else {
                valLabel.textContent = 'İndirim Tutarı (TL)';
                valInput.placeholder = 'Örn: 200';
                valInput.removeAttribute('max');
                valInput.removeAttribute('min');
            }
        });
    }

    function openModal() {
        modal.classList.add('active');
    }

    function closeModal() {
        modal.classList.remove('active');
        form.reset();
        if (valLabel) valLabel.textContent = 'İndirim Tutarı (TL)';
        if (valInput) {
            valInput.placeholder = 'Örn: 200';
            valInput.removeAttribute('max');
            valInput.removeAttribute('min');
        }
    }

    addBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const limitVal = document.getElementById('coupon-form-limit').value.trim();
        const expiryVal = document.getElementById('coupon-form-expiry').value.trim();
        const payload = {
            code: document.getElementById('coupon-form-code').value.trim().toUpperCase(),
            discountAmount: parseFloat(valInput.value),
            discountType: typeSelect ? typeSelect.value : 'flat',
            usageLimit: limitVal ? parseInt(limitVal, 10) : null,
            expiresAt: expiryVal ? expiryVal + ' 23:59:59' : null
        };

        try {
            await apiFetch('/admin/coupons', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            showToast("Kupon başarıyla oluşturuldu.", "success");
            closeModal();
            loadCouponsTable();
        } catch (err) {
            showToast(err.message || "Kupon oluşturulurken hata oluştu.", "error");
        }
    });
}

// ------------------------------------------
// ADMIN SUPPORT TICKETS CONTROLLER
// ------------------------------------------
let selectedSupportAgent = null;

async function loadSupportTicketsTable() {
    try {
        const tickets = await apiFetch('/admin/support');
        renderSupportTickets(tickets);
        await loadSupportAgentsList(tickets);
    } catch (err) {
        console.error("Destek talepleri yüklenemedi:", err.message);
    }
}

async function loadSupportAgentsList(ticketsList = []) {
    const container = document.getElementById('admin-support-agents-container');
    if (!container) return;
    container.innerHTML = '';

    try {
        const agents = await apiFetch('/support/agents');
        if (!agents || agents.length === 0) {
            container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-secondary); padding: 15px;">Aktif destek ekibi üyesi bulunmuyor.</div>`;
            return;
        }

        const colors = ['#ff9f0a', '#bf5af2', '#ff453a', '#32d74b', '#0a84ff', '#ff375f'];

        agents.forEach((a, idx) => {
            const initials = a.name.split(/\s+/).map(p => p.charAt(0)).join('').toUpperCase().slice(0, 2);
            const color = colors[idx % colors.length];

            const assignedTickets = ticketsList.filter(t => t.assignedAgent === a.name);
            const activeCount = assignedTickets.filter(t => t.status !== 'Çözüldü' && t.status !== 'İptal Edildi').length;
            const resolvedCount = assignedTickets.filter(t => t.status === 'Çözüldü').length;

            const isSelected = selectedSupportAgent === a.name;
            const card = document.createElement('div');
            card.className = `agent-card${isSelected ? ' active' : ''}`;
            card.innerHTML = `
                <div class="agent-initials-avatar" style="background: ${color}; box-shadow: 0 4px 15px ${color}33;">
                    ${initials}
                </div>
                <div>
                    <h4 class="agent-name">${a.name}</h4>
                    <div class="agent-role">${a.role || 'Destek Temsilcisi'}</div>
                    <div class="agent-stats">
                        <span>Aktif: <strong style="color: #ff9f0a;">${activeCount}</strong></span>
                        <span>Çözüldü: <strong style="color: #30d158;">${resolvedCount}</strong></span>
                    </div>
                </div>
            `;
            
            card.addEventListener('click', () => {
                if (selectedSupportAgent === a.name) {
                    selectedSupportAgent = null; // Turn off filter
                } else {
                    selectedSupportAgent = a.name; // Turn on filter
                }
                loadSupportTicketsTable();
            });

            container.appendChild(card);
        });
    } catch (err) {
        console.error("Could not load support agents list:", err);
    }
}

function renderSupportTickets(ticketsList) {
    const tableBody = document.getElementById('table-body-support');
    if (!tableBody) return;
    tableBody.innerHTML = '';

    // Apply support agent profile filtering
    let displayList = ticketsList;
    if (selectedSupportAgent) {
        displayList = displayList.filter(t => t.assignedAgent === selectedSupportAgent);
    }

    if (displayList.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="8" style="text-align: center; color: var(--text-secondary);">Destek talebi bulunmuyor.</td></tr>';
        return;
    }

    displayList.forEach(t => {
        const dateStr = new Date(t.createdAt).toLocaleString('tr-TR');
        
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td style="font-weight: 500;">${t.customerName}</td>
            <td>${t.customerEmail}</td>
            <td style="font-weight: 600;">${t.subject}</td>
            <td style="max-width: 250px; white-space: normal; line-height: 1.4; color: var(--text-secondary); font-size: 13px;">${t.message}</td>
            <td style="font-weight: 500; color: #ff9f0a;">${t.assignedAgent}</td>
            <td>
                <select class="status-select" data-id="${t.id}" style="padding: 6px 10px; border-radius: 8px; font-size: 12px; background: rgba(0,0,0,0.05); color: #fff; border: 1px solid rgba(255,255,255,0.1); cursor: pointer;">
                    <option value="Bekliyor" ${t.status === 'Bekliyor' ? 'selected' : ''}>Bekliyor</option>
                    <option value="İşlemde" ${t.status === 'İşlemde' ? 'selected' : ''}>İşlemde</option>
                    <option value="Çözüldü" ${t.status === 'Çözüldü' ? 'selected' : ''}>Çözüldü</option>
                </select>
                ${t.rating ? `<div style="color: #ff9500; font-size: 11px; margin-top: 5px; font-weight: 700; cursor: help;" title="Puan: ${t.rating}/5\nGeri bildirim: ${t.ratingFeedback || 'Girilmedi'}">${'★'.repeat(t.rating)}</div>` : ''}
            </td>
            <td>${dateStr}</td>
            <td>
                <div class="actions-cell" style="justify-content: flex-end;">
                    <button class="btn-icon-only reply-ticket-btn" data-id="${t.id}" title="Yanıtla" style="color: var(--accent-glow); margin-right: 8px;">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                    </button>
                    <button class="btn-icon-only delete delete-btn" data-id="${t.id}" title="Sil">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                    </button>
                </div>
            </td>
        `;
        tableBody.appendChild(tr);
    });

    // Bind status select change
    tableBody.querySelectorAll('.status-select').forEach(select => {
        select.addEventListener('change', (e) => {
            const ticketId = select.getAttribute('data-id');
            const newStatus = e.target.value;
            updateSupportTicketStatus(ticketId, newStatus);
        });
    });

    // Bind reply action
    tableBody.querySelectorAll('.reply-ticket-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const ticketId = btn.getAttribute('data-id');
            const ticket = ticketsList.find(x => x.id == ticketId);
            openSupportReplyModal(ticket);
        });
    });

    // Bind delete action
    tableBody.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', () => deleteSupportTicket(btn.getAttribute('data-id')));
    });
}

async function updateSupportTicketStatus(id, status) {
    try {
        await apiFetch(`/admin/support/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status })
        });
        showToast(`Destek talebi durumu "${status}" olarak güncellendi.`, "success");
        loadSupportTicketsTable();
    } catch (err) {
        showToast(err.message || "Destek talebi güncellenirken hata oluştu.", "error");
    }
}

async function deleteSupportTicket(id) {
    const confirmed = await showConfirm("Bu destek talebini silmek istediğinize emin misiniz?", "Talep Silme Onayı", "Evet, Talebi Sil");
    if (!confirmed) return;
    try {
        await apiFetch(`/admin/support/${id}`, { method: 'DELETE' });
        showToast("Destek talebi başarıyla silindi.", "success");
        loadSupportTicketsTable();
    } catch (err) {
        showToast(err.message || "Destek talebi silinirken hata oluştu.", "error");
    }
}

function setupSupportPanel() {
    const searchInput = document.getElementById('search-support');
    if (searchInput) {
        searchInput.addEventListener('input', async (e) => {
            const query = e.target.value.toLowerCase().trim();
            try {
                const tickets = await apiFetch('/admin/support');
                const filtered = tickets.filter(t => 
                    t.customerName.toLowerCase().includes(query) || 
                    t.customerEmail.toLowerCase().includes(query) || 
                    t.subject.toLowerCase().includes(query) || 
                    t.message.toLowerCase().includes(query) || 
                    t.assignedAgent.toLowerCase().includes(query)
                );
                renderSupportTickets(filtered);
            } catch (err) {}
        });
    }
}

function setupUserModal() {
    const modal = document.getElementById('user-modal');
    const addBtn = document.getElementById('btn-add-user');
    const closeBtn = document.getElementById('btn-close-user-modal');
    const cancelBtn = document.getElementById('btn-cancel-user-modal');
    const form = document.getElementById('user-create-form-modal');

    if (!modal || !addBtn || !form) return;

    // Toggle support role select visibility
    const isSupportChk = document.getElementById('user-create-is-support');
    const supportGroup = document.getElementById('user-create-support-role-group');
    if (isSupportChk && supportGroup) {
        isSupportChk.addEventListener('change', () => {
            supportGroup.style.display = isSupportChk.checked ? 'block' : 'none';
        });
    }

    function openModal() {
        if (loggedInAdmin && loggedInAdmin.is_readonly) {
            showToast("Sadece Oku yetkisine sahipsiniz. Yeni üye oluşturamazsınız.", "error");
            return;
        }
        modal.classList.add('active');
    }

    function closeModal() {
        modal.classList.remove('active');
        form.reset();
        if (supportGroup) supportGroup.style.display = 'none';
    }

    addBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (loggedInAdmin && loggedInAdmin.is_readonly) {
            showToast("Sadece Oku modundasınız. Bu işlemi yapamazsınız.", "error");
            return;
        }
        const username = document.getElementById('user-create-username').value.trim();
        const email = document.getElementById('user-create-email').value.trim();
        const password = document.getElementById('user-create-password').value.trim();
        const role = document.getElementById('user-create-role').value;

        const isSupportTeam = isSupportChk ? isSupportChk.checked : false;
        const supportRole = document.getElementById('user-create-support-role').value;

        try {
            const res = await apiFetch('/admin/users', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email, password, role, isSupportTeam, supportRole })
            });

            if (res && res.success) {
                showToast("Yeni üye başarıyla oluşturuldu.", "success");
                closeModal();
                loadUsersTable();
            } else {
                showToast("Üye oluşturulamadı.", "error");
            }
        } catch (err) {
            showToast(err.message || "Üye oluşturulurken hata oluştu.", "error");
        }
    });
}

function applyReadOnlyRestrictions() {
    if (!loggedInAdmin || !loggedInAdmin.is_readonly) return;

    const mainLayout = document.getElementById('admin-layout');
    if (mainLayout && !document.getElementById('readonly-banner')) {
        const banner = document.createElement('div');
        banner.id = 'readonly-banner';
        banner.style.cssText = 'background: rgba(255,159,10,0.12); border: 1px solid rgba(255,159,10,0.25); border-radius: 12px; padding: 12px 18px; display: flex; align-items: center; gap: 10px; color: #ff9f0a; font-size: 13px; font-weight: 500; margin: 20px;';
        banner.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="flex-shrink:0;"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
            <span><strong>Sadece Oku Modu:</strong> Değişiklik yapma yetkiniz bulunmamaktadır. Siparişler, talepler ve üye geçmişlerini inceleyebilirsiniz ancak ekleme, silme, düzenleme yapamazsınız.</span>
        `;
        const mainContent = document.querySelector('.main-content');
        if (mainContent) {
            mainContent.insertBefore(banner, mainContent.firstChild);
        }
    }

    const addProductBtn = document.getElementById('btn-add-product');
    if (addProductBtn) {
        addProductBtn.style.opacity = '0.5';
        addProductBtn.style.pointerEvents = 'none';
    }
    const addCouponBtn = document.getElementById('btn-add-coupon');
    if (addCouponBtn) {
        addCouponBtn.style.opacity = '0.5';
        addCouponBtn.style.pointerEvents = 'none';
    }
    const addUserBtn = document.getElementById('btn-add-user');
    if (addUserBtn) {
        addUserBtn.style.opacity = '0.5';
        addUserBtn.style.pointerEvents = 'none';
    }

    if (!document.getElementById('readonly-css-rules')) {
        const style = document.createElement('style');
        style.id = 'readonly-css-rules';
        style.innerHTML = `
            .admin-table .delete, 
            .admin-table .edit,
            .admin-table .delete-btn,
            .admin-table .status-select,
            .delete-review-btn {
                display: none !important;
            }
        `;
        document.head.appendChild(style);
    }
}

let currentReplyTicketId = null;
let currentReplyTicketObj = null;

function openSupportReplyModal(ticket) {
    currentReplyTicketId = ticket.id;
    currentReplyTicketObj = ticket;
    
    document.getElementById('reply-ticket-customer').innerText = ticket.customerName;
    document.getElementById('reply-ticket-email').innerText = ticket.customerEmail;
    document.getElementById('reply-ticket-subject').innerText = ticket.subject;
    document.getElementById('reply-ticket-message').innerText = ticket.message;
    document.getElementById('reply-textarea').value = '';
    
    // Clear chat history
    const chatContainer = document.getElementById('reply-tickets-chat-container');
    chatContainer.innerHTML = '<div style="color: var(--text-secondary); font-size: 13px;">Yükleniyor...</div>';
    
    // Fetch and display replies
    loadTicketReplies(ticket.id);
    
    const modal = document.getElementById('support-reply-modal');
    if (modal) modal.classList.add('active');
}

async function loadTicketReplies(ticketId) {
    const chatContainer = document.getElementById('reply-tickets-chat-container');
    if (!chatContainer) return;
    
    try {
        const replies = await apiFetch(`/admin/support/${ticketId}/replies`);
        chatContainer.innerHTML = '';
        
        let allMessages = [];
        if (currentReplyTicketObj && currentReplyTicketObj.id == ticketId) {
            allMessages.push({
                sender_name: currentReplyTicketObj.customerName,
                message: currentReplyTicketObj.message,
                created_at: currentReplyTicketObj.createdAt,
                is_admin: false
            });
        }
        
        if (replies && replies.length > 0) {
            allMessages = allMessages.concat(replies);
        }
        
        allMessages.forEach(r => {
            const timeStr = new Date(r.created_at).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
            const dateStr = new Date(r.created_at).toLocaleDateString('tr-TR');
            const isAdminSender = !!r.is_admin; 
            
            const msgBox = document.createElement('div');
            msgBox.style.cssText = isAdminSender 
                ? 'align-self: flex-end; background: rgba(10,132,255,0.15); border: 1px solid rgba(10,132,255,0.25); border-radius: 12px 12px 0 12px; padding: 10px; max-width: 80%; width: fit-content; margin-left: auto; margin-bottom: 5px;'
                : 'align-self: flex-start; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px 12px 12px 0; padding: 10px; max-width: 80%; width: fit-content; margin-right: auto; margin-bottom: 5px;';
            
            msgBox.innerHTML = `
                <div style="display: flex; justify-content: space-between; font-size: 11px; margin-bottom: 4px; gap: 15px;">
                    <span style="font-weight: 600; color: ${isAdminSender ? '#0a84ff' : '#fff'};">${r.sender_name}</span>
                    <span style="color: rgba(255,255,255,0.4);">${dateStr} ${timeStr}</span>
                </div>
                <div style="font-size: 13px; color: #fff; line-height: 1.4; white-space: pre-wrap;">${r.message}</div>
            `;
            chatContainer.appendChild(msgBox);
        });
        
        chatContainer.scrollTop = chatContainer.scrollHeight;
        
    } catch (err) {
        chatContainer.innerHTML = '<div style="color: var(--accent-red); font-size: 13px;">Yazışmalar yüklenirken hata oluştu.</div>';
    }
}

// Auto-refresh chat history in admin panel every 3 seconds if active
setInterval(() => {
    if (currentReplyTicketId) {
        loadTicketReplies(currentReplyTicketId);
    }
}, 3000);

function setupSupportReplyModal() {
    const modal = document.getElementById('support-reply-modal');
    const closeBtn = document.getElementById('btn-close-support-reply-modal');
    const form = document.getElementById('support-reply-form');
    
    if (!modal || !form) return;
    
    function closeModal() {
        modal.classList.remove('active');
        currentReplyTicketId = null;
    }
    
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!currentReplyTicketId) return;
        
        const message = document.getElementById('reply-textarea').value.trim();
        if (!message) return;
        
        const senderName = loggedInAdmin ? (loggedInAdmin.username === 'admin' ? 'Destek Ekibi' : loggedInAdmin.username) : 'Destek Ekibi';
        
        try {
            await apiFetch(`/admin/support/${currentReplyTicketId}/replies`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ senderName, message })
            });
            
            showToast("Yanıt başarıyla gönderildi.", "success");
            document.getElementById('reply-textarea').value = '';
            loadTicketReplies(currentReplyTicketId);
            loadSupportTicketsTable();
            
        } catch (err) {
            showToast(err.message || "Yanıt gönderilirken hata oluştu.", "error");
        }
    });
}

function renderCategoryPieChart(distribution) {
    const container = document.getElementById('category-chart-container');
    if (!container) return;
    
    if (!distribution || distribution.length === 0) {
        container.innerHTML = '<div style="color: var(--text-secondary); font-size: 13px;">Veri bulunmuyor.</div>';
        return;
    }
    
    distribution.sort((a, b) => b.count - a.count);
    
    const totalCount = distribution.reduce((sum, item) => sum + item.count, 0);
    
    const colors = [
        '#007aff', // Blue
        '#ff9500', // Orange
        '#34c759', // Green
        '#af52de', // Purple
        '#ff3b30', // Red
        '#5856d6', // Indigo
        '#ffcc00', // Yellow
        '#5ac8fa'  // Teal
    ];
    
    const r = 15.91549430918954;
    const cx = 18;
    const cy = 18;
    
    let svgContent = '';
    let cumulativePercent = 0;
    
    distribution.forEach((item, idx) => {
        const percent = Math.round((item.count / totalCount) * 100);
        if (percent <= 0) return;
        
        const color = colors[idx % colors.length];
        const offset = 100 - cumulativePercent;
        
        svgContent += `
            <circle 
                r="${r}" 
                cx="${cx}" 
                cy="${cy}" 
                fill="transparent" 
                stroke="${color}" 
                stroke-width="3" 
                stroke-dasharray="${percent} ${100 - percent}" 
                stroke-dashoffset="${offset}" 
                transform="rotate(-90 ${cx} ${cy})"
                style="transition: all 0.5s ease-in-out;"
            />
        `;
        cumulativePercent += percent;
        item.percent = percent;
        item.color = color;
    });
    
    let legendContent = '<div style="display: flex; flex-direction: column; gap: 8px; flex: 1; min-width: 140px; max-height: 150px; overflow-y: auto; padding-right: 5px;">';
    distribution.forEach(item => {
        if (item.percent <= 0) return;
        legendContent += `
            <div style="display: flex; align-items: center; justify-content: space-between; font-size: 12px; color: var(--text-secondary); line-height: 1.2;">
                <div style="display: flex; align-items: center; gap: 6px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                    <span style="width: 8px; height: 8px; border-radius: 50%; background: ${item.color}; display: inline-block; flex-shrink: 0;"></span>
                    <span style="font-weight: 500; color: #fff; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;">${item.category}</span>
                </div>
                <span style="font-weight: 700; color: var(--accent-glow); margin-left: 8px;">%${item.percent}</span>
            </div>
        `;
    });
    legendContent += '</div>';
    
    container.innerHTML = `
        <div style="position: relative; width: 100px; height: 100px; flex-shrink: 0; display: flex; align-items: center; justify-content: center;">
            <svg width="100" height="100" viewBox="0 0 36 36" style="filter: drop-shadow(0 4px 8px rgba(0,0,0,0.15));">
                ${svgContent}
            </svg>
            <div style="position: absolute; display: flex; flex-direction: column; align-items: center; justify-content: center;">
                <span style="font-size: 16px; font-weight: 700; color: #fff; line-height: 1;">${totalCount}</span>
                <span style="font-size: 8px; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.5px; margin-top: 2px;">Ürün</span>
            </div>
        </div>
        ${legendContent}
    `;
}

function setupLogoutButton() {
    const logoutBtn = document.getElementById('admin-logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', async () => {
            try {
                await apiFetch('/admin/audit-logs', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ action: 'Yönetici Çıkışı', details: 'Yönetici oturumu sonlandırıldı.' })
                });
            } catch (e) {}
            localStorage.removeItem('mio_logged_in_admin');
            window.location.reload();
        });
    }
}

// 8. SECURITY AUDIT LOGS CONTROLLER
// ------------------------------------------
function setupAuditLogsPanel() {
    const refreshBtn = document.getElementById('btn-refresh-audit-logs');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', loadAuditLogsTable);
    }
}

async function loadAuditLogsTable() {
    const tableBody = document.getElementById('table-body-audit-logs');
    if (!tableBody) return;

    tableBody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-secondary);">Yükleniyor...</td></tr>`;

    try {
        const logs = await apiFetch('/admin/audit-logs');
        renderAuditLogs(logs);
    } catch (err) {
        tableBody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--accent-red);">Veriler yüklenemedi: ${err.message}</td></tr>`;
    }
}

function renderAuditLogs(logsList) {
    const tableBody = document.getElementById('table-body-audit-logs');
    tableBody.innerHTML = '';

    if (logsList.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-secondary);">Kayıtlı güvenlik eylemi bulunmuyor.</td></tr>`;
        return;
    }

    logsList.forEach(log => {
        const tr = document.createElement('tr');
        
        let actionBadgeColor = 'rgba(255, 255, 255, 0.08)';
        let actionTextColor = '#ffffff';
        if (log.action.includes('Silme')) {
            actionBadgeColor = 'rgba(255, 69, 58, 0.15)';
            actionTextColor = '#ff453a';
        } else if (log.action.includes('Engelle') || log.action.includes('Ban') || log.action.includes('Kısıt')) {
            actionBadgeColor = 'rgba(255, 159, 10, 0.15)';
            actionTextColor = '#ff9f0a';
        } else if (log.action.includes('Giriş') || log.action.includes('Kayıt') || log.action.includes('Oturum')) {
            actionBadgeColor = 'rgba(48, 209, 88, 0.15)';
            actionTextColor = '#30d158';
        }
        
        const actionBadge = `<span class="badge" style="background: ${actionBadgeColor}; color: ${actionTextColor}; font-size: 11px; padding: 4px 8px; border-radius: 6px; font-weight: 600;">${log.action}</span>`;

        tr.innerHTML = `
            <td style="color: var(--text-secondary); font-size: 12px; white-space: nowrap;">${log.timestamp}</td>
            <td style="font-weight: 600; color: #fff;">${log.adminEmail}</td>
            <td><code style="background: rgba(255,255,255,0.05); padding: 2px 6px; border-radius: 4px; font-family: monospace; font-size: 12px;">${log.ipAddress}</code></td>
            <td>${actionBadge}</td>
            <td style="color: var(--text-secondary); font-size: 13px;">${log.details}</td>
        `;
        tableBody.appendChild(tr);
    });
}
