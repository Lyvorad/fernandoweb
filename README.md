# Fernando Chura - Portfolio Personal

Este proyecto es una página web personal profesional diseñada para ser ligera, rápida y fácil de desplegar.

## 🚀 Cómo ejecutar en local

1.  Asegúrate de tener **Node.js** instalado.
2.  Abre una terminal en la carpeta del proyecto.
3.  Instala las dependencias:
    ```bash
    npm install
    ```
4.  Inicia el servidor de desarrollo:
    ```bash
    npm run dev
    ```
5.  Abre tu navegador en la URL que aparece (usualmente `http://localhost:3000` o `http://localhost:5173`).

## 📦 Cómo subir a Render

1.  Sube este código a un repositorio en **GitHub**.
2.  Crea una cuenta en [Render](https://render.com/).
3.  Selecciona **"New Static Site"**.
4.  Conecta tu repositorio.
5.  Usa la siguiente configuración:
    *   **Build Command:** `npm run build`
    *   **Publish Directory:** `dist`
6.  Haz clic en **"Create Static Site"**.

## 📂 Estructura de Archivos

*   `index.html`: Página de inicio.
*   `sobre.html`: Sobre mí.
*   `ambiental.html`: Ingeniería Ambiental.
*   `programacion.html`: Programación.
*   `videojuegos.html`: Desarrollo de Videojuegos.
*   `efectos.html`: VFX y Efectos Especiales.
*   `blog.html`: Blog personal.
*   `descargas.html`: Centro de descargas.
*   `encuestas.html`: Encuestas.
*   `contacto.html`: Contacto.
*   `src/css/style.css`: Estilos y diseño.
*   `src/js/main.js`: Lógica e interactividad.
*   `public/assets`: Imágenes e iconos.
*   `public/docs`: Archivos PDF para descargar.

## 📝 Guía de Gestión de Contenido

### ✍️ Cómo agregar un nuevo artículo al Blog

1.  Abre el archivo `blog.html`.
2.  Busca la sección `<div class="card-grid">`.
3.  Copia y pega el siguiente bloque de código dentro de esa sección:
    ```html
    <article class="card">
        <span class="tag">Categoría</span>
        <h3>Título del Artículo</h3>
        <p>Breve descripción del contenido del artículo.</p>
        <br>
        <a href="ENLACE_AL_ARTICULO_COMPLETO" class="btn btn-secondary">Leer Artículo</a>
    </article>
    ```
4.  Reemplaza "Categoría", "Título", "Descripción" y el enlace con tu contenido.

### ⬇️ Cómo agregar archivos descargables

1.  Coloca tu archivo (PDF, ZIP, APK) en la carpeta `public/docs`.
2.  Abre `descargas.html`.
3.  Busca la lista correspondiente (ej. Mis Juegos Android).
4.  Agrega un nuevo ítem a la lista:
    ```html
    <li style="margin-bottom: 0.5rem;"><a href="/docs/NOMBRE_DEL_ARCHIVO.extensión" download>⬇️ Nombre Visible (Tipo)</a></li>
    ```

### 🖼️ Cómo agregar imágenes

1.  Guarda tus imágenes en la carpeta `public/assets/images`.
2.  Para usar una imagen en el código HTML, usa la etiqueta `<img>`:
    ```html
    <img src="/assets/images/nombre-imagen.jpg" alt="Descripción de la imagen" class="clase-css-si-necesitas">
    ```
