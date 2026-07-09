const express = require("express");
const hbs = require("hbs");
const path = require("path");

const app = express();
const PORT = 3000;

// Configuración de HBS
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));
hbs.registerPartials(path.join(__dirname, "views/partials"));

// Archivos estáticos
app.use(express.static(path.join(__dirname, "public")));

// Permite recibir datos desde formularios
app.use(express.urlencoded({ extended: true }));

// Helper de Handlebars
hbs.registerHelper("mayusculas", function (texto) {
    return texto.toUpperCase();
});

// Datos dinámicos
const nombreTienda = "MiniShop";
const mensajeBienvenida = "Bienvenidos a nuestra tienda online";

const productos = [
    {
        nombre: "Camiseta Básica",
        precio: 15,
        disponible: true,
        imagen: "/img/camiseta.jpg"
    },
    {
        nombre: "Pantalón Jeans",
        precio: 30,
        disponible: false,
        imagen: "/img/pantalon.jpg"
    },
    {
        nombre: "Zapatos Deportivos",
        precio: 50,
        disponible: true,
        imagen: "/img/zapatos.webp"
    },
    {
        nombre: "Chaqueta de Cuero",
        precio: 80,
        disponible: true,
        imagen: "/img/chaqueta.jpg"
    },
    {
        nombre: "Gorra Clásica",
        precio: 12,
        disponible: true,
        imagen: "/img/gorra.jpg"
    },
    {
        nombre: "Bolso de Mano",
        precio: 45,
        disponible: false,
        imagen: "/img/bolso.webp"
    },
    {
        nombre: "Reloj Digital",
        precio: 60,
        disponible: true,
        imagen: "/img/reloj.webp"
    },
    {
        nombre: "Bufanda de Lana",
        precio: 18,
        disponible: true,
        imagen: "/img/bufanda.jpg"
    },
    {
        nombre: "Sudadera Hoodie",
        precio: 35,
        disponible: false,
        imagen: "/img/sudadera.webp"
    },
    {
        nombre: "Gafas de Sol",
        precio: 25,
        disponible: true,
        imagen: "/img/gafas.avif"
    }
];

// Rutas permitidas
app.get("/", (req, res) => {
    res.render("home", {
        nombreTienda,
        mensajeBienvenida,
        productos
    });
});

app.get("/about", (req, res) => {
    res.render("about", {
        nombreTienda
    });
});

app.get("/contact", (req, res) => {
    res.render("contact", {
        nombreTienda
    });
});

app.post("/contact", (req, res) => {
    const nombre = req.body.nombre;

    res.render("success", {
        nombre
    });
});

// Bloqueo de métodos no permitidos
app.all("/", (req, res) => {
    res.status(405).send("Método no permitido");
});

app.all("/about", (req, res) => {
    res.status(405).send("Método no permitido");
});

app.all("/contact", (req, res) => {
    res.status(405).send("Método no permitido");
});

// Ruta no encontrada
app.use((req, res) => {
    res.status(404).send("Página no encontrada");
});

// Levantar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto: ${PORT}`);
});