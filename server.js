const express = require('express');
const app = express();
app.use(express.urlencoded({ extended: true }));

const ADMIN_USER = "admin";
const ADMIN_PASS = "gerardo123";
let usuarios = []; 
let cuentas = []; 

const paginaBase = (contenido) => `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JF VENTAS | OFICIAL</title>
    <style>
        @keyframes move-bg { from { background-position: 0 0; } to { background-position: 100px 100px; } }
        body { 
            background-color: #050505; color: white; font-family: 'Segoe UI', sans-serif;
            background-image: linear-gradient(rgba(255, 0, 0, 0.1) 1px, transparent 1px), 
                              linear-gradient(90deg, rgba(255, 0, 0, 0.1) 1px, transparent 1px);
            background-size: 40px 40px; animation: move-bg 15s linear infinite;
            display: flex; flex-direction: column; align-items: center; min-height: 100vh; margin: 0;
        }
        .card { 
            background: rgba(10, 10, 10, 0.95); margin: 20px; padding: 30px; 
            border-radius: 20px; border: 2px solid #ff0000; box-shadow: 0 0 30px rgba(255, 0, 0, 0.6);
            text-align: center; width: 340px; backdrop-filter: blur(10px);
        }
        .item-cuenta { border: 1px solid #333; margin: 10px; padding: 15px; border-radius: 10px; background: #111; width: 280px; }
        .item-cuenta img { width: 100%; border-radius: 8px; height: 160px; object-fit: cover; }
        h2 { color: #ff0000; text-transform: uppercase; letter-spacing: 2px; }
        input { width: 100%; padding: 12px; margin: 8px 0; background: #1a1a1a; border: 1px solid #333; color: white; border-radius: 8px; box-sizing: border-box; }
        .btn { width: 100%; padding: 15px; background: #ff0000; border: none; color: white; font-weight: bold; border-radius: 8px; cursor: pointer; text-transform: uppercase; margin-top: 10px; }
        .btn-ws { background: #25d366; box-shadow: 0 0 15px #25d366; }
        .info-pago { text-align: left; background: #000; padding: 15px; border-radius: 10px; border: 1px solid #444; font-size: 14px; line-height: 1.6; }
        .alerta-banco { color: #ffff00; font-weight: bold; background: rgba(255, 0, 0, 0.3); padding: 10px; border-radius: 5px; margin-top: 10px; font-size: 12px; border: 1px solid #ff0000; }
        .footer-legal { margin-top: auto; padding: 40px 20px; text-align: center; color: #555; font-size: 11px; max-width: 650px; border-top: 1px solid #1a1a1a; width: 100%; }
    </style>
</head>
<body>
    ${contenido}
    <div class="footer-legal">
        <p><b>JF VENTAS • MARACAIBO, ZULIA</b></p>
        <p>© 2026 TODOS LOS DERECHOS RESERVADOS. SOPORTE: +58 414-8994367</p>
    </div>
</body>
</html>
`;

// --- RUTAS DE ACCESO ---
app.get('/', (req, res) => {
    res.send(paginaBase(`
        <div class="card">
            <h2>ACCESO JF</h2>
            <form action="/login" method="POST">
                <input type="text" name="user" placeholder="USUARIO" required>
                <input type="password" name="pass" placeholder="CONTRASEÑA" required>
                <button type="submit" class="btn">ENTRAR AL SISTEMA</button>
            </form>
            <a href="/registro" style="color:#555; font-size:12px; display:block; margin-top:15px; text-decoration:none;">Crear cuenta de cliente</a>
        </div>
    `));
});

app.post('/login', (req, res) => {
    const { user, pass } = req.body;
    if (user === ADMIN_USER && pass === ADMIN_PASS) return res.redirect('/admin');
    const u = usuarios.find(u => u.user === user && u.pass === pass);
    if (u) return res.redirect('/tienda');
    res.send("<script>alert('Datos incorrectos'); window.location='/';</script>");
});

// --- PANEL ADMIN ---
app.get('/admin', (req, res) => {
    res.send(paginaBase(`
        <div class="card">
            <h2>SUBIR CUENTA NUEVA</h2>
            <form action="/subir" method="POST">
                <input type="text" name="nombre" placeholder="Nombre de la cuenta" required>
                <input type="text" name="precio" placeholder="Precio (Ej: 15$)" required>
                <input type="text" name="foto" placeholder="Link de la imagen" required>
                <button type="submit" class="btn" style="background: #0066ff;">PUBLICAR AHORA</button>
            </form>
            <br><a href="/tienda" style="color:white;">Ver Catálogo</a>
        </div>
    `));
});

app.post('/subir', (req, res) => {
    cuentas.push(req.body);
    res.redirect('/tienda');
});

// --- TIENDA ---
app.get('/tienda', (req, res) => {
    let lista = cuentas.map((c, i) => `
        <div class="item-cuenta">
            <img src="${c.foto}">
            <h3>${c.nombre}</h3>
            <p style="color:#00ff00; font-size:20px; font-weight:bold;">${c.precio}</p>
            <button class="btn" onclick="location.href='/comprar/${i}'">COMPRAR</button>
        </div>
    `).join('');
    res.send(paginaBase(`
        <h2 style="margin-top:40px;">CUENTAS DISPONIBLES</h2>
        <div style="display:flex; flex-wrap:wrap; justify-content:center;">${lista || '<p>Cargando inventario...</p>'}</div>
    `));
});

// --- PAGO FINAL (Tus datos actualizados) ---
app.get('/comprar/:id', (req, res) => {
    const c = cuentas[req.params.id];
    res.send(paginaBase(`
        <div class="card" style="width:380px;">
            <h2>MÉTODOS DE PAGO</h2>
            <p>Producto: <b>${c.nombre}</b></p>
            <div class="info-pago">
                <p>🟠 <b>BINANCE:</b> cesargabriel8899@gmail.com</p>
                <hr color="#222">
                <p>🇻🇪 <b>PAGO MÓVIL:</b><br>
                🪪 Cédula: 16116619<br>
                📞 Tlf: 0414-9049609<br>
                🏦 Banco: <b>(0104) Venezolano de Crédito</b></p>
            </div>
            <div class="alerta-banco">
                ⚠️ RECORDATORIO: NO ES BANCO DE VENEZUELA. ES BANCO VENEZOLANO DE CRÉDITO. SI HACE EL PAGO AL VENEZUELA NO NOS HACEMOS RESPONSABLES.
            </div>
            <button class="btn btn-ws" onclick="window.open('https://wa.me/584148994367?text=Hola Gerardo! Pagué la cuenta ${c.nombre}. Aquí mi comprobante.')">
                ENVIAR CAPTURE POR WHATSAPP
            </button>
        </div>
    `));
});

// --- REGISTRO ---
app.get('/registro', (req, res) => {
    res.send(paginaBase(`
        <div class="card">
            <h2>REGISTRO</h2>
            <form action="/registrar-cliente" method="POST">
                <input type="text" name="user" placeholder="USUARIO NUEVO" required>
                <input type="password" name="pass" placeholder="CLAVE NUEVA" required>
                <button type="submit" class="btn">CREAR CUENTA</button>
            </form>
        </div>
    `));
});

app.post('/registrar-cliente', (req, res) => {
    usuarios.push(req.body);
    res.send("<script>alert('¡Registro exitoso!'); window.location='/';</script>");
});

app.listen(3000, () => console.log("Servidor JF ONLINE"));