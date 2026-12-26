# Mi universo — Ornella Zaccardo

Última versión del portfolio: ilustraciones naturales en 2D, planetas fijos a distintas distancias, lunas animadas y cursor de cohete.
Repositorio Git nuevo con un único commit inicial, sin historial ni imágenes de diseños descartados. Versión estática adaptada para GitHub Pages; no contiene servidor privado ni base de datos.

## Publicar desde GitHub Desktop (recomendado)
1. Descomprimir el ZIP.
2. Instalar y abrir GitHub Desktop, e iniciar sesión con tu cuenta.
3. File > Add local repository, elegir la carpeta descomprimida que contiene .git e index.html.
4. Publish repository; nombrarlo TU_USUARIO.github.io y desmarcar la opción de privacidad si usarás GitHub Pages gratis.
5. En GitHub, Settings > Pages, elegir Deploy from a branch, main, /(root), Save.

## Publicar manualmente en GitHub web (alternativa)
1. Crear un repositorio público con nombre TU_USUARIO.github.io.
2. Descomprimir este ZIP y subir los archivos y carpetas contenidos, excepto la carpeta oculta .git. No subir el ZIP ni una carpeta que englobe los archivos.
3. En Settings > Pages > Build and deployment, elegir Deploy from a branch, main, /(root), Save.
4. Abrir la URL indicada por Pages. Para conectar www.ornellazaccardo.com, configurar Custom domain en Pages y luego el registro DNS CNAME del dominio; verificar la titularidad y activar HTTPS. No apuntar simultáneamente el dominio a dos alojamientos.

## Mantener el mismo QR
El PNG apunta a https://www.ornellazaccardo.com/qr. Solo funcionará cuando el dominio esté conectado.
La carpeta qr/ contiene la redirección. Para cambiar el destino sin cambiar el QR, iniciar sesión en GitHub, editar qr/destino.js, modificar la dirección entre comillas y hacer commit. Esperar a que Pages publique el cambio. La dirección "../" abre el inicio del portfolio. Usar una URL completa https://... para enviar a otro sitio.
La edición se hace en GitHub, no mediante formularios públicos.

## Archivos
index.html: contenido; style.css: estética; app.js: navegación, mapas, animaciones; art/: ilustraciones; qr/: redirección; qr-permanente.png: código QR.
