# 🛒 Node.js CLI - Fake Store API

Este proyecto es un cliente de línea de comandos (CLI) desarrollado en Node.js. Permite realizar operaciones sobre la [Fake Store API](https://fakestoreapi.com/) directamente desde la terminal, parseando los argumentos ingresados por el usuario.

## ✨ Características

- **Enrutamiento por terminal:** Utiliza `process.argv` y una estructura `switch` para identificar el método HTTP y la acción requerida.
- **Operaciones HTTP:** Soporte para obtener todos los productos, buscar por ID, crear un nuevo producto y eliminar por ID utilizando la API nativa `fetch`.
- **Manejo de Errores:** Bloques `try/catch` independientes en cada función para capturar problemas de conexión y validación de respuestas (`response.ok`), mostrando mensajes claros en consola.

## 🛠️ Tecnologías utilizadas

- **Lenguaje:** JavaScript (Node.js)
- **Peticiones:** Fetch API
- **Formato de datos:** JSON

## 🚀 Cómo usarlo

Abre tu terminal, navega hasta la carpeta del proyecto y utiliza los siguientes comandos (asegúrate de que el archivo se llame `index.js`):

**1. Obtener todos los productos:**
```bash
node index.js GET products
