const path = require('path');
// Load environment variables from workspace root (.env.local or .env)
require('dotenv').config({ path: path.resolve(__dirname, '../.env.local') });
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const fs = require('fs');
const pool = require('./db');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Serve the storefront (index.html, admin.html, images, scripts) from the project root
// so the whole site + API run on a single URL (e.g. Render). Block sensitive files.
app.use((req, res, next) => {
    if (/^\/(backend|\.env|\.neon|\.agents|\.git)/i.test(req.path)) return res.status(404).end();
    next();
});
app.use(express.static(path.join(__dirname, '..'), { dotfiles: 'deny' }));

// Setup Multer for Product Image Uploads
const multer = require('multer');
const uploadDir = path.join(__dirname, '../images/products/uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.originalname);
        cb(null, 'upload-' + uniqueSuffix + ext);
    }
});

const upload = multer({ storage: storage });

// Audit Log Utility Helpers
const getClientIp = (req) => {
    let ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';
    if (ip.startsWith('::ffff:')) {
        ip = ip.substring(7);
    }
    return ip;
};

async function logAuditEvent(adminEmail, ipAddress, action, details) {
    try {
        await pool.query(
            'INSERT INTO audit_logs (admin_email, ip_address, action, details) VALUES ($1, $2, $3, $4)',
            [adminEmail || 'Sistem', ipAddress || 'Bilinmeyen', action, details]
        );
        console.log(`[AUDIT LOG] ${adminEmail || 'Sistem'} (${ipAddress}): ${action} - ${details}`);
    } catch (err) {
        console.error("Audit logging failed:", err.message);
    }
}

// Initialize Database Table and Seed Data
async function initDatabase() {
    try {
        // Test connection
        await pool.query('SELECT NOW()');
        console.log("Database connected successfully.");

        // Create table if it doesn't exist
        const createTableQuery = `
            CREATE TABLE IF NOT EXISTS products (
                id VARCHAR(50) PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                slug VARCHAR(255) NOT NULL,
                category VARCHAR(255) NOT NULL,
                category_slug VARCHAR(255) NOT NULL,
                price NUMERIC NOT NULL,
                rating NUMERIC NOT NULL,
                review_count INTEGER NOT NULL,
                description TEXT NOT NULL,
                image VARCHAR(255) NOT NULL,
                specifications JSONB NOT NULL
            );
        `;
        await pool.query(createTableQuery);
        console.log("Products table verified/created.");

        // Create users table if it doesn't exist
        const createUsersTableQuery = `
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                username VARCHAR(100) UNIQUE NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `;
        await pool.query(createUsersTableQuery);
        console.log("Users table verified/created.");

        // Create cart table if it doesn't exist
        const createCartTableQuery = `
            CREATE TABLE IF NOT EXISTS cart (
                user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
                product_id VARCHAR(50) REFERENCES products(id) ON DELETE CASCADE,
                quantity INTEGER NOT NULL,
                PRIMARY KEY (user_id, product_id)
            );
        `;
        await pool.query(createCartTableQuery);
        console.log("Cart table verified/created.");

        // Create favorites table if it doesn't exist
        const createFavoritesTableQuery = `
            CREATE TABLE IF NOT EXISTS favorites (
                user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
                product_id VARCHAR(50) REFERENCES products(id) ON DELETE CASCADE,
                PRIMARY KEY (user_id, product_id)
            );
        `;
        await pool.query(createFavoritesTableQuery);
        console.log("Favorites table verified/created.");

        // Create orders table if it doesn't exist
        const createOrdersTableQuery = `
            CREATE TABLE IF NOT EXISTS orders (
                id SERIAL PRIMARY KEY,
                user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
                total_price NUMERIC NOT NULL,
                items JSONB NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `;
        await pool.query(createOrdersTableQuery);
        console.log("Orders table verified/created.");

        // Alter orders table to support coupon logging
        await pool.query('ALTER TABLE orders ADD COLUMN IF NOT EXISTS coupon_code VARCHAR(50);');
        await pool.query('ALTER TABLE orders ADD COLUMN IF NOT EXISTS status VARCHAR(50) DEFAULT \'Kargo Hazırlanıyor\';');
        await pool.query('ALTER TABLE orders ADD COLUMN IF NOT EXISTS delivered_at TIMESTAMP DEFAULT NULL;');

        // Create coupons table if it doesn't exist
        const createCouponsTableQuery = `
            CREATE TABLE IF NOT EXISTS coupons (
                id SERIAL PRIMARY KEY,
                code VARCHAR(50) UNIQUE NOT NULL,
                discount_amount NUMERIC NOT NULL,
                discount_type VARCHAR(20) DEFAULT 'flat',
                usage_limit INTEGER DEFAULT NULL,
                usage_count INTEGER DEFAULT 0,
                expires_at TIMESTAMP DEFAULT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `;
        await pool.query(createCouponsTableQuery);
        // Ensure discount_type exists in database if table was created previously
        await pool.query('ALTER TABLE coupons ADD COLUMN IF NOT EXISTS discount_type VARCHAR(20) DEFAULT \'flat\';');
        await pool.query('ALTER TABLE coupons ADD COLUMN IF NOT EXISTS expires_at TIMESTAMP DEFAULT NULL;');
        console.log("Coupons table verified/created.");

        // Seed mio200 coupon if not exists
        const couponCheck = await pool.query("SELECT * FROM coupons WHERE code = 'MIO200'");
        if (couponCheck.rows.length === 0) {
            await pool.query(
                "INSERT INTO coupons (code, discount_amount, discount_type, usage_limit, usage_count) VALUES ('MIO200', 200, 'flat', 1000, 0)"
            );
            console.log("Coupon 'MIO200' seeded successfully.");
        }

        // Create support_tickets table if it doesn't exist
        const createSupportTicketsTableQuery = `
            CREATE TABLE IF NOT EXISTS support_tickets (
                id SERIAL PRIMARY KEY,
                user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
                customer_name VARCHAR(100) NOT NULL,
                customer_email VARCHAR(255) NOT NULL,
                subject VARCHAR(150) NOT NULL,
                message TEXT NOT NULL,
                assigned_agent VARCHAR(100) NOT NULL,
                status VARCHAR(50) DEFAULT 'Bekliyor',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `;
        await pool.query(createSupportTicketsTableQuery);
        await pool.query('ALTER TABLE support_tickets ADD COLUMN IF NOT EXISTS rating INT DEFAULT NULL;');
        await pool.query('ALTER TABLE support_tickets ADD COLUMN IF NOT EXISTS rating_feedback TEXT DEFAULT NULL;');
        console.log("Support tickets table verified/created.");

        // Create ticket replies table if it doesn't exist
        const createRepliesTableQuery = `
            CREATE TABLE IF NOT EXISTS ticket_replies (
                id SERIAL PRIMARY KEY,
                ticket_id INT REFERENCES support_tickets(id) ON DELETE CASCADE,
                sender_name VARCHAR(100) NOT NULL,
                message TEXT NOT NULL,
                is_read BOOLEAN DEFAULT FALSE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `;
        await pool.query(createRepliesTableQuery);
        await pool.query('ALTER TABLE ticket_replies ADD COLUMN IF NOT EXISTS is_admin BOOLEAN DEFAULT FALSE;');
        console.log("Ticket replies table verified/created.");

        // Create reviews table if it doesn't exist
        const createReviewsTableQuery = `
            CREATE TABLE IF NOT EXISTS reviews (
                id SERIAL PRIMARY KEY,
                product_id VARCHAR(50) REFERENCES products(id) ON DELETE CASCADE,
                author VARCHAR(100) NOT NULL,
                rating INTEGER CHECK (rating >= 1 AND rating <= 5),
                text TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `;
        await pool.query(createReviewsTableQuery);
        console.log("Reviews table verified/created.");

        // Create audit logs table if it doesn't exist
        const createAuditLogsTableQuery = `
            CREATE TABLE IF NOT EXISTS audit_logs (
                id SERIAL PRIMARY KEY,
                timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                admin_email VARCHAR(255),
                ip_address VARCHAR(50),
                action VARCHAR(255) NOT NULL,
                details TEXT
            );
        `;
        await pool.query(createAuditLogsTableQuery);
        console.log("Audit logs table verified/created.");

        // Check if table is empty
        const countRes = await pool.query('SELECT COUNT(*) FROM products');
        const count = parseInt(countRes.rows[0].count, 10);
        
        if (count === 0) {
            console.log("Products table is empty. Seeding data from products.json...");
            const productsPath = path.join(__dirname, '../products.json');
            if (fs.existsSync(productsPath)) {
                const products = JSON.parse(fs.readFileSync(productsPath, 'utf8'));
                
                for (const p of products) {
                    const insertQuery = `
                        INSERT INTO products (id, name, slug, category, category_slug, price, rating, review_count, description, image, specifications)
                        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
                        ON CONFLICT (id) DO NOTHING;
                    `;
                    await pool.query(insertQuery, [
                        p.id,
                        p.name,
                        p.slug,
                        p.category,
                        p.category_slug,
                        p.price,
                        p.rating,
                        p.review_count,
                        p.description,
                        p.image,
                        JSON.stringify(p.specifications)
                    ]);
                }
                console.log(`Seeded ${products.length} products successfully.`);
            } else {
                console.warn("products.json not found. Database seeding skipped.");
            }
        } else {
            console.log(`Products table contains ${count} products. Seeding skipped.`);
        }

        // Add is_admin column if it doesn't exist
        await pool.query('ALTER TABLE users ADD COLUMN IF NOT EXISTS is_admin BOOLEAN DEFAULT FALSE;');
        await pool.query('ALTER TABLE users ADD COLUMN IF NOT EXISTS is_banned BOOLEAN DEFAULT FALSE;');
        await pool.query('ALTER TABLE users ADD COLUMN IF NOT EXISTS is_readonly BOOLEAN DEFAULT FALSE;');
        await pool.query('ALTER TABLE users ADD COLUMN IF NOT EXISTS is_support_team BOOLEAN DEFAULT FALSE;');
        await pool.query('ALTER TABLE users ADD COLUMN IF NOT EXISTS support_role VARCHAR(100) DEFAULT NULL;');

        // Seed admin user if not exists
        const adminCheck = await pool.query("SELECT * FROM users WHERE username = 'admin'");
        if (adminCheck.rows.length === 0) {
            await pool.query(
                "INSERT INTO users (username, email, password, is_admin) VALUES ('admin', 'admin@miostore.com', 'mio2026', TRUE)"
            );
            console.log("Admin user seeded successfully.");
        } else {
            await pool.query(
                "UPDATE users SET email = 'admin@miostore.com', password = 'mio2026', is_admin = TRUE WHERE username = 'admin'"
            );
            console.log("Admin user updated with admin@miostore.com and password mio2026.");
        }

        // Seed support team users if they don't exist
        const supportAgents = [
            { username: 'Canan Kaya', email: 'canan.kaya@miostore.com', password: 'mio2026support', is_admin: true, is_readonly: true, is_support_team: true, support_role: 'Genel Sorular' },
            { username: 'Murat Yılmaz', email: 'murat.yilmaz@miostore.com', password: 'mio2026support', is_admin: true, is_readonly: true, is_support_team: true, support_role: 'Sipariş & Kargo' },
            { username: 'Elif Demir', email: 'elif.demir@miostore.com', password: 'mio2026support', is_admin: true, is_readonly: true, is_support_team: true, support_role: 'İade & İptal' },
            { username: 'Kaan Çelik', email: 'kaan.celik@miostore.com', password: 'mio2026support', is_admin: true, is_readonly: true, is_support_team: true, support_role: 'Teknik Destek' }
        ];

        for (const agent of supportAgents) {
            const agentCheck = await pool.query("SELECT * FROM users WHERE email = $1", [agent.email]);
            if (agentCheck.rows.length === 0) {
                await pool.query(
                    "INSERT INTO users (username, email, password, is_admin, is_readonly, is_support_team, support_role) VALUES ($1, $2, $3, $4, $5, $6, $7)",
                    [agent.username, agent.email, agent.password, agent.is_admin, agent.is_readonly, agent.is_support_team, agent.support_role]
                );
                console.log(`Support user seeded: ${agent.email}`);
            } else {
                await pool.query(
                    "UPDATE users SET username = $1, password = $2, is_admin = $3, is_readonly = $4, is_support_team = $5, support_role = $6 WHERE email = $7",
                    [agent.username, agent.password, agent.is_admin, agent.is_readonly, agent.is_support_team, agent.support_role, agent.email]
                );
            }
        }
    } catch (err) {
        console.error("Database initialization failed:", err.message);
    }
}

// GET /api/products
app.get('/api/products', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM products');
        
        // Map products back to standard frontend objects
        const products = result.rows.map(row => ({
            id: row.id,
            name: row.name,
            slug: row.slug,
            category: row.category,
            category_slug: row.category_slug,
            price: parseFloat(row.price),
            rating: parseFloat(row.rating),
            review_count: parseInt(row.review_count, 10),
            description: row.description,
            image: row.image,
            specifications: typeof row.specifications === 'string' ? JSON.parse(row.specifications) : row.specifications
        }));
        
        res.json(products);
    } catch (err) {
        console.error("Failed to fetch products:", err.message);
        res.status(500).json({ error: "Server database query failed" });
    }
});

// POST /api/auth/register
app.post('/api/auth/register', async (req, res) => {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
        return res.status(400).json({ error: "Lütfen tüm alanları doldurun." });
    }
    try {
        const userExists = await pool.query('SELECT * FROM users WHERE email = $1 OR username = $2', [email, username]);
        if (userExists.rows.length > 0) {
            await logAuditEvent(email, getClientIp(req), 'Başarısız Kayıt', `Kullanıcı zaten mevcut: ${username}`);
            return res.status(400).json({ error: "E-posta veya kullanıcı adı zaten kullanımda." });
        }
        const insertRes = await pool.query(
            'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id, username, email',
            [username, email, password]
        );
        const user = insertRes.rows[0];
        await logAuditEvent(email, getClientIp(req), 'Kayıt Olma', `Yeni kullanıcı kaydı oluşturuldu (Kullanıcı: ${username})`);
        res.status(201).json({ success: true, user });
    } catch (err) {
        console.error("Register failed:", err.message);
        res.status(500).json({ error: "Kayıt işlemi başarısız oldu." });
    }
});

// POST /api/auth/google
app.post('/api/auth/google', async (req, res) => {
    const { name, email } = req.body;
    if (!email || !name) {
        return res.status(400).json({ error: "E-posta ve isim gereklidir." });
    }
    try {
        let userRes = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        let user;
        let isNewUser = false;
        if (userRes.rows.length === 0) {
            const mockPassword = 'google_auth_' + Math.random().toString(36).slice(-8);
            const insertRes = await pool.query(
                'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING *',
                [name, email, mockPassword]
            );
            user = insertRes.rows[0];
            isNewUser = true;
        } else {
            user = userRes.rows[0];
        }

        if (user.is_banned) {
            await logAuditEvent(email, getClientIp(req), 'Engelli Hesap Giriş Girişimi', `Banlı Google hesabı ile giriş yapılmaya çalışıldı: ${email}`);
            return res.status(403).json({ error: "Hesabınız engellenmiştir. Lütfen destek ekibiyle iletişime geçin." });
        }

        await logAuditEvent(email, getClientIp(req), 'Google ile Giriş', isNewUser ? `Google ile ilk kez kayıt olundu ve giriş yapıldı.` : `Google ile giriş yapıldı.`);
        res.json({
            success: true,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                is_admin: !!user.is_admin,
                is_banned: !!user.is_banned,
                is_readonly: !!user.is_readonly
            }
        });
    } catch (err) {
        console.error("Google auth failed:", err.message);
        res.status(500).json({ error: "Google ile giriş yapılırken hata oluştu." });
    }
});

// POST /api/auth/login
app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ error: "Lütfen e-posta ve şifrenizi girin." });
    }
    try {
        const userRes = await pool.query('SELECT * FROM users WHERE email = $1 AND password = $2', [email, password]);
        if (userRes.rows.length === 0) {
            await logAuditEvent(email, getClientIp(req), 'Başarısız Giriş', `Hatalı şifre veya e-posta girildi.`);
            return res.status(401).json({ error: "Hatalı e-posta veya şifre." });
        }
        const user = userRes.rows[0];
        if (user.is_banned) {
            await logAuditEvent(email, getClientIp(req), 'Engelli Hesap Giriş Girişimi', `Engelli hesap ile giriş yapılmaya çalışıldı.`);
            return res.status(403).json({ error: "Hesabınız engellenmiştir. Lütfen destek ekibiyle iletişime geçin." });
        }
        await logAuditEvent(email, getClientIp(req), user.is_admin ? 'Yönetici Girişi' : 'Kullanıcı Girişi', `Hesaba başarıyla giriş yapıldı.`);
        res.json({ success: true, user: { id: user.id, username: user.username, email: user.email, is_admin: !!user.is_admin, is_banned: !!user.is_banned, is_readonly: !!user.is_readonly } });
    } catch (err) {
        console.error("Login failed:", err.message);
        res.status(500).json({ error: "Giriş işlemi başarısız oldu." });
    }
});

// GET /api/cart
app.get('/api/cart', async (req, res) => {
    const { userId } = req.query;
    if (!userId) return res.status(400).json({ error: "Missing userId" });
    try {
        const result = await pool.query('SELECT product_id AS id, quantity FROM cart WHERE user_id = $1', [userId]);
        const cartItems = result.rows.map(row => ({
            id: row.id,
            quantity: parseInt(row.quantity, 10)
        }));
        res.json(cartItems);
    } catch (err) {
        console.error("Fetch cart failed:", err.message);
        res.status(500).json({ error: "Sepet yüklenirken hata oluştu." });
    }
});

// POST /api/cart
app.post('/api/cart', async (req, res) => {
    const { userId, productId, quantity } = req.body;
    if (!userId || !productId || quantity === undefined) {
        return res.status(400).json({ error: "Missing fields" });
    }
    try {
        const insertQuery = `
            INSERT INTO cart (user_id, product_id, quantity)
            VALUES ($1, $2, $3)
            ON CONFLICT (user_id, product_id)
            DO UPDATE SET quantity = $3;
        `;
        await pool.query(insertQuery, [userId, productId, quantity]);
        res.json({ success: true });
    } catch (err) {
        console.error("Save cart failed:", err.message);
        res.status(500).json({ error: "Sepete kaydedilirken hata oluştu." });
    }
});

// DELETE /api/cart/:productId
app.delete('/api/cart/:productId', async (req, res) => {
    const { productId } = req.params;
    const { userId } = req.query;
    if (!userId) return res.status(400).json({ error: "Missing userId" });
    try {
        await pool.query('DELETE FROM cart WHERE user_id = $1 AND product_id = $2', [userId, productId]);
        res.json({ success: true });
    } catch (err) {
        console.error("Delete cart item failed:", err.message);
        res.status(500).json({ error: "Ürün sepetten silinirken hata oluştu." });
    }
});

// POST /api/cart/clear
app.post('/api/cart/clear', async (req, res) => {
    const { userId } = req.body;
    if (!userId) return res.status(400).json({ error: "Missing userId" });
    try {
        await pool.query('DELETE FROM cart WHERE user_id = $1', [userId]);
        res.json({ success: true });
    } catch (err) {
        console.error("Clear cart failed:", err.message);
        res.status(500).json({ error: "Sepet temizlenirken hata oluştu." });
    }
});

// GET /api/favorites
app.get('/api/favorites', async (req, res) => {
    const { userId } = req.query;
    if (!userId) return res.status(400).json({ error: "Missing userId" });
    try {
        const result = await pool.query('SELECT product_id FROM favorites WHERE user_id = $1', [userId]);
        const favorites = result.rows.map(row => row.product_id);
        res.json(favorites);
    } catch (err) {
        console.error("Fetch favorites failed:", err.message);
        res.status(500).json({ error: "Favoriler yüklenirken hata oluştu." });
    }
});

// POST /api/favorites
app.post('/api/favorites', async (req, res) => {
    const { userId, productId } = req.body;
    if (!userId || !productId) return res.status(400).json({ error: "Missing fields" });
    try {
        await pool.query('INSERT INTO favorites (user_id, product_id) VALUES ($1, $2) ON CONFLICT DO NOTHING', [userId, productId]);
        res.json({ success: true });
    } catch (err) {
        console.error("Add favorite failed:", err.message);
        res.status(500).json({ error: "Favorilere eklenirken hata oluştu." });
    }
});

// DELETE /api/favorites/:productId
app.delete('/api/favorites/:productId', async (req, res) => {
    const { productId } = req.params;
    const { userId } = req.query;
    if (!userId) return res.status(400).json({ error: "Missing userId" });
    try {
        await pool.query('DELETE FROM favorites WHERE user_id = $1 AND product_id = $2', [userId, productId]);
        res.json({ success: true });
    } catch (err) {
        console.error("Delete favorite failed:", err.message);
        res.status(500).json({ error: "Favorilerden silinirken hata oluştu." });
    }
});

// POST /api/orders
app.post('/api/orders', async (req, res) => {
    const { userId, totalPrice, items, couponCode } = req.body;
    if (!userId || !totalPrice || !items) {
        return res.status(400).json({ error: "Missing fields" });
    }
    try {
        const result = await pool.query(
            'INSERT INTO orders (user_id, total_price, items, coupon_code) VALUES ($1, $2, $3, $4) RETURNING id, total_price, items, created_at, coupon_code',
            [userId, totalPrice, JSON.stringify(items), couponCode || null]
        );
        
        // If a coupon code is supplied, increment its usage count
        if (couponCode) {
            await pool.query(
                'UPDATE coupons SET usage_count = usage_count + 1 WHERE code = $1',
                [couponCode.trim().toUpperCase()]
            );
        }
        
        // Clear user's cart in db
        await pool.query('DELETE FROM cart WHERE user_id = $1', [userId]);
        res.status(201).json({ success: true, order: result.rows[0] });
    } catch (err) {
        console.error("Create order failed:", err.message);
        res.status(500).json({ error: "Sipariş tamamlanırken hata oluştu." });
    }
});

// GET /api/orders
app.get('/api/orders', async (req, res) => {
    const { userId } = req.query;
    if (!userId) return res.status(400).json({ error: "Missing userId" });
    try {
        // Auto-delete orders that were marked as 'Teslim Edildi' more than 30 minutes ago
        await pool.query("DELETE FROM orders WHERE status = 'Teslim Edildi' AND delivered_at IS NOT NULL AND delivered_at <= NOW() - INTERVAL '30 minutes'");
        
        const result = await pool.query('SELECT id, total_price, items, status, created_at FROM orders WHERE user_id = $1 ORDER BY created_at DESC', [userId]);
        const orders = result.rows.map(row => ({
            id: row.id,
            orderId: 'MIO-' + row.id,
            total: parseFloat(row.total_price),
            items: typeof row.items === 'string' ? JSON.parse(row.items) : row.items,
            date: new Date(row.created_at).toLocaleDateString('tr-TR'),
            status: row.status || 'Kargo Hazırlanıyor'
        }));
        res.json(orders);
    } catch (err) {
        console.error("Fetch orders failed:", err.message);
        res.status(500).json({ error: "Sipariş geçmişi yüklenirken hata oluştu." });
    }
});

// DELETE /api/orders/:id - Customer deletes a delivered order
app.delete('/api/orders/:id', async (req, res) => {
    const { id } = req.params;
    const { userId } = req.body;
    if (!userId) {
        return res.status(400).json({ error: "Kullanıcı bilgisi eksik." });
    }
    try {
        const result = await pool.query('DELETE FROM orders WHERE id = $1 AND user_id = $2 AND status = \'Teslim Edildi\'', [id, userId]);
        if (result.rowCount === 0) {
            return res.status(400).json({ error: "Silinecek teslim edilmiş sipariş bulunamadı." });
        }
        res.json({ success: true });
    } catch (err) {
        console.error("Delete order failed:", err.message);
        res.status(500).json({ error: "Sipariş geçmişinden silinirken hata oluştu." });
    }
});

// GET /api/reviews/:productId
app.get('/api/reviews/:productId', async (req, res) => {
    const { productId } = req.params;
    try {
        const result = await pool.query('SELECT author, rating, text, created_at FROM reviews WHERE product_id = $1 ORDER BY created_at DESC', [productId]);
        const reviews = result.rows.map(row => ({
            author: row.author,
            rating: parseInt(row.rating, 10),
            date: new Date(row.created_at).toLocaleDateString('tr-TR'),
            text: row.text
        }));
        res.json(reviews);
    } catch (err) {
        console.error("Fetch reviews failed:", err.message);
        res.status(500).json({ error: "Yorumlar yüklenirken hata oluştu." });
    }
});

// POST /api/reviews/:productId
app.post('/api/reviews/:productId', async (req, res) => {
    const { productId } = req.params;
    const { author, rating, text } = req.body;
    if (!author || !rating || !text) {
        return res.status(400).json({ error: "Lütfen adınızı, puanınızı ve yorumunuzu doldurun." });
    }
    try {
        const result = await pool.query(
            'INSERT INTO reviews (product_id, author, rating, text) VALUES ($1, $2, $3, $4) RETURNING author, rating, text, created_at',
            [productId, author, rating, text]
        );
        const newReview = result.rows[0];
        res.status(201).json({
            success: true,
            review: {
                author: newReview.author,
                rating: parseInt(newReview.rating, 10),
                date: new Date(newReview.created_at).toLocaleDateString('tr-TR'),
                text: newReview.text
            }
        });
    } catch (err) {
        console.error("Add review failed:", err.message);
        res.status(500).json({ error: "Yorum kaydedilirken hata oluştu." });
    }
});

// ==========================================
// ADMIN DASHBOARD & CRUD API ENDPOINTS
// ==========================================

// GET /api/admin/stats
app.get('/api/admin/stats', async (req, res) => {
    const range = req.query.range || '7d';
    try {
        const revRes = await pool.query('SELECT SUM(total_price) as total FROM orders');
        const ordRes = await pool.query('SELECT COUNT(*) as count FROM orders');
        const prodRes = await pool.query('SELECT COUNT(*) as count FROM products');
        const userRes = await pool.query('SELECT COUNT(*) as count FROM users');
        const revSum = parseFloat(revRes.rows[0].total || 0);

        let salesTrend = [];

        if (range === '24h') {
            const salesRes = await pool.query(`
                SELECT 
                    DATE_TRUNC('hour', created_at) as order_date, 
                    SUM(total_price) as daily_total
                FROM orders
                WHERE created_at >= NOW() - INTERVAL '23 hours'
                GROUP BY DATE_TRUNC('hour', created_at)
                ORDER BY DATE_TRUNC('hour', created_at) ASC
            `);
            
            const hoursMap = {};
            const now = new Date();
            for (let i = 23; i >= 0; i--) {
                const d = new Date(now.getTime() - (i * 60 * 60 * 1000));
                const dateKey = new Date(d.getFullYear(), d.getMonth(), d.getDate(), d.getHours()).toISOString();
                hoursMap[dateKey] = 0;
            }

            salesRes.rows.forEach(row => {
                const dateKey = new Date(row.order_date).toISOString();
                if (hoursMap[dateKey] !== undefined) {
                    hoursMap[dateKey] = parseFloat(row.daily_total || 0);
                }
            });

            salesTrend = Object.keys(hoursMap).sort().map(key => ({
                date: key,
                total: hoursMap[key]
            }));

        } else if (range === '30d') {
            const salesRes = await pool.query(`
                SELECT 
                    DATE(created_at) as order_date, 
                    SUM(total_price) as daily_total
                FROM orders
                WHERE created_at >= CURRENT_DATE - INTERVAL '29 days'
                GROUP BY DATE(created_at)
                ORDER BY DATE(created_at) ASC
            `);

            const daysMap = {};
            for (let i = 29; i >= 0; i--) {
                const d = new Date();
                d.setDate(d.getDate() - i);
                const dateStr = d.toISOString().split('T')[0];
                daysMap[dateStr] = 0;
            }

            salesRes.rows.forEach(row => {
                let dateStr = row.order_date;
                if (row.order_date instanceof Date) {
                    dateStr = row.order_date.toISOString().split('T')[0];
                } else if (typeof row.order_date === 'string') {
                    dateStr = row.order_date.split('T')[0];
                }
                if (daysMap[dateStr] !== undefined) {
                    daysMap[dateStr] = parseFloat(row.daily_total || 0);
                }
            });

            salesTrend = Object.keys(daysMap).sort().map(key => ({
                date: key,
                total: daysMap[key]
            }));

        } else if (range === '1y') {
            const salesRes = await pool.query(`
                SELECT 
                    DATE_TRUNC('month', created_at) as order_date, 
                    SUM(total_price) as daily_total
                FROM orders
                WHERE created_at >= CURRENT_DATE - INTERVAL '11 months'
                GROUP BY DATE_TRUNC('month', created_at)
                ORDER BY DATE_TRUNC('month', created_at) ASC
            `);

            const monthsMap = {};
            const d = new Date();
            for (let i = 11; i >= 0; i--) {
                const targetDate = new Date(d.getFullYear(), d.getMonth() - i, 1);
                const key = `${targetDate.getFullYear()}-${String(targetDate.getMonth() + 1).padStart(2, '0')}`;
                monthsMap[key] = 0;
            }

            salesRes.rows.forEach(row => {
                const rowDate = new Date(row.order_date);
                const key = `${rowDate.getFullYear()}-${String(rowDate.getMonth() + 1).padStart(2, '0')}`;
                if (monthsMap[key] !== undefined) {
                    monthsMap[key] = parseFloat(row.daily_total || 0);
                }
            });

            salesTrend = Object.keys(monthsMap).sort().map(key => ({
                date: key + "-01", 
                total: monthsMap[key]
            }));

        } else {
            const salesRes = await pool.query(`
                SELECT 
                    DATE(created_at) as order_date, 
                    SUM(total_price) as daily_total
                FROM orders
                WHERE created_at >= CURRENT_DATE - INTERVAL '6 days'
                GROUP BY DATE(created_at)
                ORDER BY DATE(created_at) ASC
            `);

            const last7Days = {};
            for (let i = 6; i >= 0; i--) {
                const d = new Date();
                d.setDate(d.getDate() - i);
                const dateStr = d.toISOString().split('T')[0];
                last7Days[dateStr] = 0;
            }

            salesRes.rows.forEach(row => {
                let dateStr = row.order_date;
                if (row.order_date instanceof Date) {
                    dateStr = row.order_date.toISOString().split('T')[0];
                } else if (typeof row.order_date === 'string') {
                    dateStr = row.order_date.split('T')[0];
                }
                if (last7Days[dateStr] !== undefined) {
                    last7Days[dateStr] = parseFloat(row.daily_total || 0);
                }
            });

            salesTrend = Object.keys(last7Days).sort().map(dateKey => ({
                date: dateKey,
                total: last7Days[dateKey]
            }));
        }

        const catRes = await pool.query('SELECT category, COUNT(*) as count FROM products GROUP BY category');
        const categoryDistribution = catRes.rows.map(row => ({
            category: row.category,
            count: parseInt(row.count, 10)
        }));

        res.json({
            totalRevenue: revSum,
            totalOrders: parseInt(ordRes.rows[0].count, 10),
            totalProducts: parseInt(prodRes.rows[0].count, 10),
            totalUsers: parseInt(userRes.rows[0].count, 10),
            salesTrend: salesTrend,
            categoryDistribution: categoryDistribution
        });
    } catch (err) {
        console.error("Fetch admin stats failed:", err.message);
        res.status(500).json({ error: "İstatistikler yüklenirken hata oluştu." });
    }
});

// GET /api/admin/orders
app.get('/api/admin/orders', async (req, res) => {
    try {
        // Auto-delete orders that were marked as 'Teslim Edildi' more than 30 minutes ago
        await pool.query("DELETE FROM orders WHERE status = 'Teslim Edildi' AND delivered_at IS NOT NULL AND delivered_at <= NOW() - INTERVAL '30 minutes'");
        
        const result = await pool.query(`
            SELECT o.id, o.total_price, o.items, o.status, o.created_at, u.username, u.email 
            FROM orders o 
            JOIN users u ON o.user_id = u.id 
            ORDER BY o.created_at DESC
        `);
        const orders = result.rows.map(row => ({
            id: row.id,
            orderId: 'MIO-' + row.id,
            username: row.username,
            email: row.email,
            total: parseFloat(row.total_price),
            items: typeof row.items === 'string' ? JSON.parse(row.items) : row.items,
            date: new Date(row.created_at).toLocaleDateString('tr-TR'),
            status: row.status || 'Kargo Hazırlanıyor'
        }));
        res.json(orders);
    } catch (err) {
        console.error("Fetch admin orders failed:", err.message);
        res.status(500).json({ error: "Siparişler yüklenirken hata oluştu." });
    }
});

// PUT /api/admin/orders/:id/status - Update order status
app.put('/api/admin/orders/:id/status', async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    if (!status) {
        return res.status(400).json({ error: "Durum alanı zorunludur." });
    }
    try {
        await pool.query(
            "UPDATE orders SET status = $1, delivered_at = CASE WHEN $1::text = 'Teslim Edildi' THEN CURRENT_TIMESTAMP ELSE NULL END WHERE id = $2",
            [status, id]
        );
        res.json({ success: true });
    } catch (err) {
        console.error("Update order status failed:", err.message);
        res.status(500).json({ error: "Sipariş durumu güncellenemedi." });
    }
});

// GET /api/admin/users
app.get('/api/admin/users', async (req, res) => {
    try {
        const result = await pool.query('SELECT id, username, email, is_banned, created_at FROM users ORDER BY created_at DESC');
        const users = result.rows.map(row => ({
            id: row.id,
            username: row.username,
            email: row.email,
            isBanned: !!row.is_banned,
            date: new Date(row.created_at).toLocaleDateString('tr-TR')
        }));
        res.json(users);
    } catch (err) {
        console.error("Fetch admin users failed:", err.message);
        res.status(500).json({ error: "Kullanıcılar yüklenirken hata oluştu." });
    }
});

// GET /api/admin/users/:id - User CRM Detail
app.get('/api/admin/users/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const userRes = await pool.query('SELECT id, username, email, is_admin, is_banned, is_readonly, is_support_team, support_role, created_at FROM users WHERE id = $1', [id]);
        if (userRes.rows.length === 0) {
            return res.status(404).json({ error: "Kullanıcı bulunamadı." });
        }
        const user = userRes.rows[0];

        const spentRes = await pool.query('SELECT SUM(total_price) as total_spent FROM orders WHERE user_id = $1', [id]);
        const totalSpent = parseFloat(spentRes.rows[0].total_spent || 0);

        const ordersRes = await pool.query('SELECT id, total_price, created_at, coupon_code FROM orders WHERE user_id = $1 ORDER BY created_at DESC', [id]);
        const orders = ordersRes.rows.map(row => ({
            id: row.id,
            totalPrice: parseFloat(row.total_price),
            date: new Date(row.created_at).toLocaleDateString('tr-TR'),
            couponCode: row.coupon_code
        }));

        const ticketsRes = await pool.query('SELECT id, subject, assigned_agent, status, created_at FROM support_tickets WHERE user_id = $1 ORDER BY created_at DESC', [id]);
        const supportTickets = ticketsRes.rows.map(row => ({
            id: row.id,
            subject: row.subject,
            assignedAgent: row.assigned_agent,
            status: row.status,
            date: new Date(row.created_at).toLocaleDateString('tr-TR')
        }));

        const couponsRes = await pool.query('SELECT DISTINCT coupon_code FROM orders WHERE user_id = $1 AND coupon_code IS NOT NULL', [id]);
        const couponsUsed = couponsRes.rows.map(row => row.coupon_code);

        res.json({
            success: true,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                isAdmin: user.is_admin,
                isBanned: user.is_banned,
                isReadonly: user.is_readonly,
                isSupportTeam: !!user.is_support_team,
                supportRole: user.support_role,
                createdAt: new Date(user.created_at).toLocaleDateString('tr-TR'),
                totalSpent,
                orders,
                supportTickets,
                couponsUsed
            }
        });
    } catch (err) {
        console.error("Fetch user details failed:", err.message);
        res.status(500).json({ error: "Kullanıcı detayları yüklenirken hata oluştu." });
    }
});

// PUT /api/admin/users/:id - Update user profile fields & role & support classification
app.put('/api/admin/users/:id', async (req, res) => {
    const { id } = req.params;
    const { username, email, password, role, isSupportTeam, supportRole } = req.body;
    if (!username || !email) {
        return res.status(400).json({ error: "Kullanıcı adı ve e-posta alanları zorunludur." });
    }
    
    let isAdmin = false;
    let isReadonly = false;
    if (role === 'readonly') {
        isAdmin = true;
        isReadonly = true;
    } else if (role === 'admin') {
        isAdmin = true;
        isReadonly = false;
    } else if (role === 'user') {
        isAdmin = false;
        isReadonly = false;
    }

    try {
        if (password) {
            await pool.query('UPDATE users SET username = $1, email = $2, password = $3, is_admin = $4, is_readonly = $5, is_support_team = $6, support_role = $7 WHERE id = $8', [username, email, password, isAdmin, isReadonly, !!isSupportTeam, isSupportTeam ? supportRole : null, id]);
        } else {
            await pool.query('UPDATE users SET username = $1, email = $2, is_admin = $3, is_readonly = $4, is_support_team = $5, support_role = $6 WHERE id = $7', [username, email, isAdmin, isReadonly, !!isSupportTeam, isSupportTeam ? supportRole : null, id]);
        }
        const adminEmail = req.headers['x-admin-email'] || 'admin@miostore.com';
        await logAuditEvent(adminEmail, getClientIp(req), 'Kullanıcı Güncelleme', `Kullanıcı profili ve rolleri güncellendi. (Üye: ${email}, Rol: ${role}, Destek Ekibi: ${isSupportTeam ? 'Evet - ' + supportRole : 'Hayır'})`);
        res.json({ success: true });
    } catch (err) {
        console.error("Update user profile failed:", err.message);
        res.status(500).json({ error: "Kullanıcı güncellenirken hata oluştu." });
    }
});

// POST /api/admin/users - Create a new user with role and support settings
app.post('/api/admin/users', async (req, res) => {
    const { username, email, password, role, isSupportTeam, supportRole } = req.body;
    if (!username || !email || !password) {
        return res.status(400).json({ error: "Kullanıcı adı, e-posta ve şifre alanları zorunludur." });
    }

    let isAdmin = false;
    let isReadonly = false;
    if (role === 'readonly') {
        isAdmin = true;
        isReadonly = true;
    } else if (role === 'admin') {
        isAdmin = true;
        isReadonly = false;
    }

    try {
        const userExists = await pool.query('SELECT * FROM users WHERE email = $1 OR username = $2', [email, username]);
        if (userExists.rows.length > 0) {
            return res.status(400).json({ error: "E-posta veya kullanıcı adı zaten kullanımda." });
        }
        await pool.query(
            'INSERT INTO users (username, email, password, is_admin, is_readonly, is_support_team, support_role) VALUES ($1, $2, $3, $4, $5, $6, $7)',
            [username, email, password, isAdmin, isReadonly, !!isSupportTeam, isSupportTeam ? supportRole : null]
        );
        const adminEmail = req.headers['x-admin-email'] || 'admin@miostore.com';
        await logAuditEvent(adminEmail, getClientIp(req), 'Kullanıcı Oluşturma', `Yeni üye/yönetici kaydı oluşturuldu. (E-posta: ${email}, Kullanıcı Adı: ${username}, Rol: ${role})`);
        res.status(201).json({ success: true });
    } catch (err) {
        console.error("Create admin user failed:", err.message);
        res.status(500).json({ error: "Kullanıcı oluşturulurken hata oluştu." });
    }
});

// PUT /api/admin/users/:id/ban - Ban / Unban Toggle
app.put('/api/admin/users/:id/ban', async (req, res) => {
    const { id } = req.params;
    const { isBanned } = req.body;
    try {
        const updateRes = await pool.query('UPDATE users SET is_banned = $1 WHERE id = $2 RETURNING email, username', [isBanned, id]);
        if (updateRes.rows.length === 0) {
            return res.status(404).json({ error: "Kullanıcı bulunamadı." });
        }
        const user = updateRes.rows[0];
        const adminEmail = req.headers['x-admin-email'] || 'admin@miostore.com';
        const actionText = isBanned ? 'Kullanıcı Engelleme' : 'Kullanıcı Engeli Kaldırma';
        await logAuditEvent(adminEmail, getClientIp(req), actionText, `Kullanıcı durumu değiştirildi. (Üye: ${user.email}, Durum: ${isBanned ? 'Engelli' : 'Aktif'})`);
        res.json({ success: true });
    } catch (err) {
        console.error("Ban/unban user failed:", err.message);
        res.status(500).json({ error: "Kullanıcı engellenirken hata oluştu." });
    }
});

// DELETE /api/users/:id - Logged-in user deletes their own account
app.delete('/api/users/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING id, email, username', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Kullanıcı bulunamadı." });
        }
        const user = result.rows[0];
        await logAuditEvent(user.email, getClientIp(req), 'Hesap Silme (Kendi)', `Kullanıcı kendi hesabını sildi. (Kullanıcı Adı: ${user.username}, ID: ${user.id})`);
        res.json({ success: true, message: "Hesabınız başarıyla silindi." });
    } catch (err) {
        console.error("Self delete user failed:", err.message);
        res.status(500).json({ error: "Hesap silinirken hata oluştu." });
    }
});

// DELETE /api/admin/users/:id - Admin deletes a user account
app.delete('/api/admin/users/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING id, email, username', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Kullanıcı bulunamadı." });
        }
        const user = result.rows[0];
        const adminEmail = req.headers['x-admin-email'] || 'admin@miostore.com';
        await logAuditEvent(adminEmail, getClientIp(req), 'Kullanıcı Silme (Yönetici)', `Yönetici üye hesabını sildi. (Silinen: ${user.email}, Kullanıcı Adı: ${user.username}, ID: ${user.id})`);
        res.json({ success: true, message: "Kullanıcı hesabı başarıyla silindi." });
    } catch (err) {
        console.error("Admin delete user failed:", err.message);
        res.status(500).json({ error: "Kullanıcı silinirken hata oluştu." });
    }
});

// GET /api/admin/audit-logs
app.get('/api/admin/audit-logs', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM audit_logs ORDER BY timestamp DESC LIMIT 200');
        const logs = result.rows.map(row => ({
            id: row.id,
            timestamp: new Date(row.timestamp).toLocaleString('tr-TR'),
            adminEmail: row.admin_email,
            ipAddress: row.ip_address,
            action: row.action,
            details: row.details
        }));
        res.json(logs);
    } catch (err) {
        console.error("Get audit logs failed:", err.message);
        res.status(500).json({ error: "Denetim günlükleri yüklenirken hata oluştu." });
    }
});

// POST /api/admin/audit-logs - Log custom client-side event
app.post('/api/admin/audit-logs', async (req, res) => {
    const { action, details } = req.body;
    const adminEmail = req.headers['x-admin-email'] || 'admin@miostore.com';
    try {
        await logAuditEvent(adminEmail, getClientIp(req), action, details);
        res.json({ success: true });
    } catch (err) {
        console.error("Post audit log failed:", err.message);
        res.status(500).json({ error: "Günlük kaydedilirken hata oluştu." });
    }
});

// GET /api/admin/reviews
app.get('/api/admin/reviews', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT r.id, r.product_id, r.author, r.rating, r.text, r.created_at, p.name as product_name 
            FROM reviews r 
            LEFT JOIN products p ON r.product_id = p.id 
            ORDER BY r.created_at DESC
        `);
        const reviews = result.rows.map(row => ({
            id: row.id,
            productId: row.product_id,
            productName: row.product_name || 'Silinmiş Ürün',
            author: row.author,
            rating: parseInt(row.rating, 10),
            text: row.text,
            date: new Date(row.created_at).toLocaleDateString('tr-TR')
        }));
        res.json(reviews);
    } catch (err) {
        console.error("Fetch admin reviews failed:", err.message);
        res.status(500).json({ error: "Yorumlar yüklenirken hata oluştu." });
    }
});

// DELETE /api/admin/reviews/:id
app.delete('/api/admin/reviews/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query('DELETE FROM reviews WHERE id = $1 RETURNING author, text, product_id', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Yorum bulunamadı." });
        }
        const review = result.rows[0];
        const adminEmail = req.headers['x-admin-email'] || 'admin@miostore.com';
        await logAuditEvent(adminEmail, getClientIp(req), 'Yorum Silme', `Müşteri yorumu silindi. (Yazar: ${review.author}, Ürün ID: ${review.product_id}, Yorum: "${review.text.substring(0, 50)}...")`);
        res.json({ success: true });
    } catch (err) {
        console.error("Delete review failed:", err.message);
        res.status(500).json({ error: "Yorum silinirken hata oluştu." });
    }
});

// POST /api/products
app.post('/api/products', async (req, res) => {
    const { id, name, category, price, description, image, specifications } = req.body;
    if (!id || !name || !category || !price || !description || !image || !specifications) {
        return res.status(400).json({ error: "Lütfen tüm ürün alanlarını doldurun." });
    }
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const category_slug = category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    try {
        const checkQuery = await pool.query('SELECT * FROM products WHERE id = $1', [id]);
        if (checkQuery.rows.length > 0) {
            return res.status(400).json({ error: "Bu ürün kodu (ID) zaten kullanımda." });
        }
        await pool.query(`
            INSERT INTO products (id, name, slug, category, category_slug, price, rating, review_count, description, image, specifications)
            VALUES ($1, $2, $3, $4, $5, $6, 5.0, 0, $7, $8, $9)
        `, [id, name, slug, category, category_slug, price, description, image, JSON.stringify(specifications)]);
        
        const adminEmail = req.headers['x-admin-email'] || 'admin@miostore.com';
        await logAuditEvent(adminEmail, getClientIp(req), 'Ürün Ekleme', `Yeni ürün eklendi. (Ürün Adı: ${name}, Kodu: ${id}, Fiyatı: ${price} TL)`);
        
        res.status(201).json({ success: true });
    } catch (err) {
        console.error("Create product failed:", err.message);
        res.status(500).json({ error: "Ürün eklenirken hata oluştu." });
    }
});

// PUT /api/products/:id
app.put('/api/products/:id', async (req, res) => {
    const { id } = req.params;
    const { name, category, price, description, image, specifications } = req.body;
    if (!name || !category || !price || !description || !image || !specifications) {
        return res.status(400).json({ error: "Lütfen tüm alanları doldurun." });
    }
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const category_slug = category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    try {
        const checkQuery = await pool.query('SELECT * FROM products WHERE id = $1', [id]);
        if (checkQuery.rows.length === 0) {
            return res.status(404).json({ error: "Ürün bulunamadı." });
        }
        
        const oldProduct = checkQuery.rows[0];
        
        // Track changes between old state and new state
        const changes = [];
        if (oldProduct.name !== name) {
            changes.push(`İsim: "${oldProduct.name}" -> "${name}"`);
        }
        if (oldProduct.category !== category) {
            changes.push(`Kategori: "${oldProduct.category}" -> "${category}"`);
        }
        if (parseFloat(oldProduct.price) !== parseFloat(price)) {
            changes.push(`Fiyat: ${parseFloat(oldProduct.price).toLocaleString('tr-TR')} TL -> ${parseFloat(price).toLocaleString('tr-TR')} TL`);
        }
        if (oldProduct.description !== description) {
            changes.push(`Açıklama güncellendi`);
        }
        if (oldProduct.image !== image) {
            changes.push(`Görsel değiştirildi`);
        }
        
        // Compare specifications JSON
        const oldSpecs = oldProduct.specifications || {};
        const newSpecs = specifications || {};
        const specChanges = [];
        for (const key in newSpecs) {
            if (oldSpecs[key] !== newSpecs[key]) {
                specChanges.push(`${key}: "${oldSpecs[key] || 'Yok'}" -> "${newSpecs[key]}"`);
            }
        }
        if (specChanges.length > 0) {
            changes.push(`Özellikler (${specChanges.join(', ')})`);
        }

        await pool.query(`
            UPDATE products 
            SET name = $1, slug = $2, category = $3, category_slug = $4, price = $5, description = $6, image = $7, specifications = $8
            WHERE id = $9
        `, [name, slug, category, category_slug, price, description, image, JSON.stringify(specifications), id]);
        
        const adminEmail = req.headers['x-admin-email'] || 'admin@miostore.com';
        const changeDetails = changes.length > 0 ? changes.join(' | ') : 'Hiçbir alanda değişiklik yapılmadı.';
        await logAuditEvent(adminEmail, getClientIp(req), 'Ürün Güncelleme', `Ürün (#${id}) özellikleri düzenlendi. Detaylar: ${changeDetails}`);
        
        res.json({ success: true });
    } catch (err) {
        console.error("Update product failed:", err.message);
        res.status(500).json({ error: "Ürün güncellenirken hata oluştu." });
    }
});

// DELETE /api/products/:id
app.delete('/api/products/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query('DELETE FROM products WHERE id = $1 RETURNING name', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Ürün bulunamadı." });
        }
        const product = result.rows[0];
        const adminEmail = req.headers['x-admin-email'] || 'admin@miostore.com';
        await logAuditEvent(adminEmail, getClientIp(req), 'Ürün Silme', `Mağazadan ürün silindi. (Ürün Adı: ${product.name}, ID: ${id})`);
        res.json({ success: true });
    } catch (err) {
        console.error("Delete product failed:", err.message);
        res.status(500).json({ error: "Ürün silinirken hata oluştu." });
    }
});

// POST /api/admin/upload
app.post('/api/admin/upload', upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: "Lütfen bir dosya seçin." });
    }
    const relativePath = `images/products/uploads/${req.file.filename}`;
    res.json({ success: true, filePath: relativePath });
});

// GET /api/coupons/:code - Validate coupon
app.get('/api/coupons/:code', async (req, res) => {
    const code = req.params.code.trim().toUpperCase();
    try {
        const result = await pool.query('SELECT * FROM coupons WHERE code = $1', [code]);
        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, error: "Geçersiz veya hatalı kupon kodu." });
        }
        const coupon = result.rows[0];
        
        // Check expiration if set
        if (coupon.expires_at !== null && new Date(coupon.expires_at) < new Date()) {
            return res.status(400).json({ success: false, error: "Bu kuponun kullanım süresi dolmuştur." });
        }
        
        // Check usage limits if set
        if (coupon.usage_limit !== null && coupon.usage_count >= coupon.usage_limit) {
            return res.status(400).json({ success: false, error: "Bu kuponun kullanım limiti dolmuştur." });
        }
        
        res.json({ 
            success: true, 
            discountAmount: parseFloat(coupon.discount_amount), 
            discountType: coupon.discount_type 
        });
    } catch (err) {
        console.error("Validate coupon failed:", err.message);
        res.status(500).json({ success: false, error: "Kupon doğrulanamadı." });
    }
});

// GET /api/admin/coupons - List all coupons
app.get('/api/admin/coupons', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM coupons ORDER BY created_at DESC');
        const coupons = result.rows.map(row => ({
            id: row.id,
            code: row.code,
            discountAmount: parseFloat(row.discount_amount),
            discountType: row.discount_type,
            usageLimit: row.usage_limit,
            usageCount: parseInt(row.usage_count, 10),
            expiresAt: row.expires_at,
            createdAt: row.created_at
        }));
        res.json(coupons);
    } catch (err) {
        console.error("Fetch admin coupons failed:", err.message);
        res.status(500).json({ error: "Kuponlar yüklenirken hata oluştu." });
    }
});

// POST /api/admin/coupons - Create coupon
app.post('/api/admin/coupons', async (req, res) => {
    const { code, discountAmount, discountType, usageLimit, expiresAt } = req.body;
    if (!code || !discountAmount) {
        return res.status(400).json({ error: "Lütfen kupon kodu ve indirim değerini girin." });
    }
    const cleanCode = code.trim().toUpperCase();
    const type = discountType || 'flat';
    try {
        const check = await pool.query('SELECT * FROM coupons WHERE code = $1', [cleanCode]);
        if (check.rows.length > 0) {
            return res.status(400).json({ error: "Bu kupon kodu zaten mevcut." });
        }
        const result = await pool.query(
            'INSERT INTO coupons (code, discount_amount, discount_type, usage_limit, expires_at) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [cleanCode, discountAmount, type, usageLimit || null, expiresAt || null]
        );
        const adminEmail = req.headers['x-admin-email'] || 'admin@miostore.com';
        await logAuditEvent(adminEmail, getClientIp(req), 'Kupon Oluşturma', `Yeni indirim kuponu oluşturuldu. (Kod: ${cleanCode}, Değer: ${discountAmount} ${type === 'percentage' ? '%' : 'TL'})`);
        res.status(201).json({ success: true, coupon: result.rows[0] });
    } catch (err) {
        console.error("Create coupon failed:", err.message);
        res.status(500).json({ error: "Kupon oluşturulamadı." });
    }
});

// DELETE /api/admin/coupons/:id - Delete coupon
app.delete('/api/admin/coupons/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query('DELETE FROM coupons WHERE id = $1 RETURNING code', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Kupon bulunamadı." });
        }
        const coupon = result.rows[0];
        const adminEmail = req.headers['x-admin-email'] || 'admin@miostore.com';
        await logAuditEvent(adminEmail, getClientIp(req), 'Kupon Silme', `İndirim kuponu silindi. (Kupon Kodu: ${coupon.code}, ID: ${id})`);
        res.json({ success: true });
    } catch (err) {
        console.error("Delete coupon failed:", err.message);
        res.status(500).json({ error: "Kupon silinirken hata oluştu." });
    }
});

// GET /api/support/agents - List all active support team members
app.get('/api/support/agents', async (req, res) => {
    try {
        const result = await pool.query('SELECT id, username, email, support_role FROM users WHERE is_support_team = TRUE AND is_banned = FALSE ORDER BY username ASC');
        const agents = result.rows.map(row => ({
            id: row.id,
            name: row.username,
            email: row.email,
            role: row.support_role
        }));
        res.json(agents);
    } catch (err) {
        console.error("Fetch support agents failed:", err.message);
        res.status(500).json({ error: "Destek ekibi üyeleri yüklenirken hata oluştu." });
    }
});

// POST /api/support - Create support ticket
app.post('/api/support', async (req, res) => {
    const { userId, name, email, subject, message, assignedAgent } = req.body;
    if (!name || !email || !subject || !message) {
        return res.status(400).json({ error: "Lütfen tüm alanları doldurun." });
    }
    
    // Fallback: Assign support agent based on keywords in custom subject
    let agent = assignedAgent;
    if (!agent) {
        agent = "Canan Kaya"; // Default
        const lowerSubject = subject.toLowerCase();
        if (lowerSubject.includes("sipariş") || lowerSubject.includes("kargo") || lowerSubject.includes("teslim") || lowerSubject.includes("kurye") || lowerSubject.includes("post") || lowerSubject.includes("takip") || lowerSubject.includes("gönderi")) {
            agent = "Murat Yılmaz";
        } else if (lowerSubject.includes("iade") || lowerSubject.includes("iptal") || lowerSubject.includes("geri ödeme") || lowerSubject.includes("para") || lowerSubject.includes("ücret") || lowerSubject.includes("kart")) {
            agent = "Elif Demir";
        } else if (lowerSubject.includes("teknik") || lowerSubject.includes("hata") || lowerSubject.includes("sistem") || lowerSubject.includes("bozuk") || lowerSubject.includes("şifre") || lowerSubject.includes("giriş") || lowerSubject.includes("hesap") || lowerSubject.includes("bug")) {
            agent = "Kaan Çelik";
        }
    }

    try {
        const result = await pool.query(
            'INSERT INTO support_tickets (user_id, customer_name, customer_email, subject, message, assigned_agent) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
            [userId || null, name, email, subject, message, agent]
        );
        res.status(201).json({ success: true, ticket: result.rows[0] });
    } catch (err) {
        console.error("Create support ticket failed:", err.message);
        res.status(500).json({ error: "Destek talebi oluşturulamadı." });
    }
});

// GET /api/admin/support/:id/replies - List replies for support ticket
app.get('/api/admin/support/:id/replies', async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query('SELECT * FROM ticket_replies WHERE ticket_id = $1 ORDER BY created_at ASC', [id]);
        res.json(result.rows);
    } catch (err) {
        console.error("Fetch ticket replies failed:", err.message);
        res.status(500).json({ error: "Bilet yanıtları yüklenemedi." });
    }
});

// POST /api/admin/support/:id/replies - Reply to a ticket (Admin / Support Agent)
app.post('/api/admin/support/:id/replies', async (req, res) => {
    const { id } = req.params;
    const { senderName, message } = req.body;
    if (!senderName || !message) {
        return res.status(400).json({ error: "Lütfen tüm alanları doldurun." });
    }
    try {
        await pool.query(
            'INSERT INTO ticket_replies (ticket_id, sender_name, message, is_read, is_admin) VALUES ($1, $2, $3, FALSE, TRUE)',
            [id, senderName, message]
        );
        // Automatically switch status to 'İşlemde' when replied by admin
        await pool.query("UPDATE support_tickets SET status = 'İşlemde' WHERE id = $1", [id]);
        res.status(201).json({ success: true });
    } catch (err) {
        console.error("Post ticket reply failed:", err.message);
        res.status(500).json({ error: "Yanıt gönderilemedi." });
    }
});

// GET /api/support/notifications/:userId - Get unread ticket replies
app.get('/api/support/notifications/:userId', async (req, res) => {
    const { userId } = req.params;
    try {
        const result = await pool.query(`
            SELECT r.id, r.ticket_id, r.sender_name, r.message, r.created_at, t.subject
            FROM ticket_replies r
            JOIN support_tickets t ON r.ticket_id = t.id
            WHERE t.user_id = $1 AND r.is_read = FALSE
            ORDER BY r.created_at DESC
        `, [userId]);
        res.json(result.rows);
    } catch (err) {
        console.error("Fetch user support notifications failed:", err.message);
        res.status(500).json({ error: "Bildirimler yüklenemedi." });
    }
});

// PUT /api/support/notifications/read - Mark replies as read
app.put('/api/support/notifications/read', async (req, res) => {
    const { replyIds } = req.body;
    if (!replyIds || !Array.isArray(replyIds) || replyIds.length === 0) {
        return res.status(400).json({ error: "Geçersiz parametre." });
    }
    try {
        await pool.query('UPDATE ticket_replies SET is_read = TRUE WHERE id = ANY($1)', [replyIds]);
        res.json({ success: true });
    } catch (err) {
        console.error("Mark notifications read failed:", err.message);
        res.status(500).json({ error: "Bildirimler okundu olarak işaretlenemedi." });
    }
});

// GET /api/support/tickets/:userId - Get tickets with inline replies for history view
app.get('/api/support/tickets/:userId', async (req, res) => {
    const { userId } = req.params;
    try {
        const ticketsRes = await pool.query('SELECT * FROM support_tickets WHERE user_id = $1 ORDER BY created_at DESC', [userId]);
        const tickets = ticketsRes.rows;
        
        for (const ticket of tickets) {
            const repliesRes = await pool.query('SELECT * FROM ticket_replies WHERE ticket_id = $1 ORDER BY created_at ASC', [ticket.id]);
            ticket.replies = repliesRes.rows;
        }
        
        res.json(tickets);
    } catch (err) {
        console.error("Fetch user tickets failed:", err.message);
        res.status(500).json({ error: "Destek geçmişi yüklenemedi." });
    }
});

// POST /api/support/reply - User reply (follow-up message)
app.post('/api/support/reply', async (req, res) => {
    const { ticketId, senderName, message } = req.body;
    if (!ticketId || !senderName || !message) {
        return res.status(400).json({ error: "Eksik parametre." });
    }
    try {
        await pool.query(
            'INSERT INTO ticket_replies (ticket_id, sender_name, message, is_read, is_admin) VALUES ($1, $2, $3, TRUE, FALSE)',
            [ticketId, senderName, message]
        );
        // Automatically switch status to 'Bekliyor' when replied by user
        await pool.query("UPDATE support_tickets SET status = 'Bekliyor' WHERE id = $1", [ticketId]);
        res.status(201).json({ success: true });
    } catch (err) {
        console.error("User reply failed:", err.message);
        res.status(500).json({ error: "Cevap gönderilemedi." });
    }
});

// POST /api/support/ticket/:id/rate - Save ticket rating and resolve ticket
app.post('/api/support/ticket/:id/rate', async (req, res) => {
    const { id } = req.params;
    const { rating, feedback } = req.body;
    if (!rating || rating < 1 || rating > 5) {
        return res.status(400).json({ error: "Lütfen 1-5 arasında geçerli bir puan verin." });
    }
    try {
        await pool.query(
            "UPDATE support_tickets SET status = 'Çözüldü', rating = $1, rating_feedback = $2 WHERE id = $3",
            [rating, feedback || null, id]
        );
        res.json({ success: true });
    } catch (err) {
        console.error("Rate support ticket failed:", err.message);
        res.status(500).json({ error: "Değerlendirme kaydedilemedi." });
    }
});

// GET /api/admin/support - List all support tickets
app.get('/api/admin/support', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM support_tickets ORDER BY created_at DESC');
        const tickets = result.rows.map(row => ({
            id: row.id,
            userId: row.user_id,
            customerName: row.customer_name,
            customerEmail: row.customer_email,
            subject: row.subject,
            message: row.message,
            assignedAgent: row.assigned_agent,
            status: row.status,
            rating: row.rating,
            ratingFeedback: row.rating_feedback,
            createdAt: row.created_at
        }));
        res.json(tickets);
    } catch (err) {
        console.error("Fetch admin support tickets failed:", err.message);
        res.status(500).json({ error: "Destek talepleri yüklenirken hata oluştu." });
    }
});

// PUT /api/admin/support/:id - Update support ticket status
app.put('/api/admin/support/:id', async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    if (!status) return res.status(400).json({ error: "Eksik durum bilgisi." });
    try {
        const result = await pool.query(
            'UPDATE support_tickets SET status = $1 WHERE id = $2 RETURNING *',
            [status, id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Talep bulunamadı." });
        }
        const adminEmail = req.headers['x-admin-email'] || 'admin@miostore.com';
        await logAuditEvent(adminEmail, getClientIp(req), 'Destek Güncelleme', `Destek talebi #${id} durumu "${status}" olarak değiştirildi.`);
        res.json({ success: true, ticket: result.rows[0] });
    } catch (err) {
        console.error("Update support ticket failed:", err.message);
        res.status(500).json({ error: "Destek talebi güncellenirken hata oluştu." });
    }
});

// DELETE /api/admin/support/:id - Delete support ticket
app.delete('/api/admin/support/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query('DELETE FROM support_tickets WHERE id = $1 RETURNING subject, email', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Talep bulunamadı." });
        }
        const ticket = result.rows[0];
        const adminEmail = req.headers['x-admin-email'] || 'admin@miostore.com';
        await logAuditEvent(adminEmail, getClientIp(req), 'Destek Silme', `Destek talebi silindi. (Konu: "${ticket.subject}", Talep Sahibi: ${ticket.email}, ID: ${id})`);
        res.json({ success: true });
    } catch (err) {
        console.error("Delete support ticket failed:", err.message);
        res.status(500).json({ error: "Destek talebi silinirken hata oluştu." });
    }
});

// Start Server with fallback
const server = app.listen(PORT, async () => {
    console.log(`Mio Store Backend API port ${PORT} üzerinde çalışıyor...`);
    await initDatabase();
});

server.on('error', async (err) => {
    if (err.code === 'EADDRINUSE' && PORT === 5000) {
        console.warn(`Port 5000 meşgul (macOS AirPlay servisi olabilir). Port 5001 deneniyor...`);
        const FALLBACK_PORT = 5001;
        app.listen(FALLBACK_PORT, async () => {
            console.log(`Mio Store Backend API yedek port ${FALLBACK_PORT} üzerinde çalışıyor...`);
            await initDatabase();
        });
    } else {
        console.error("Sunucu hatası:", err.message);
    }
});
