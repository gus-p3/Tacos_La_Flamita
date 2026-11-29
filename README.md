# 🌮 Taquería La Flamita — Pedidos del Salón

Página estática para **GitHub Pages** donde los compañeros del salón pueden elegir su orden de **Taquería La Flamita** (con fotos del menú, precios, opción de carne desde \$50 y selector de bebidas), calcular automáticamente su total a pagar y enviar el pedido directo a **Google Sheets**.

## 1. Conectar con tu Google Sheet (2 minutos)

Tu hoja ya fue creada en Google Drive:
- **Hoja:** [Pedidos - Taquería La Flamita](https://docs.google.com/spreadsheets/d/1fP5sRO4VPEMfy47iITvIKo1v25IHoX7CdEwhMP9BPH0/edit)

Pasos para activar el envío automático:
1. Abre la hoja de Google Sheets del enlace de arriba.
2. En el menú superior ve a **Extensiones → Apps Script**.
3. Borra el código de ejemplo y pega todo el contenido de [`apps-script/Code.gs`](apps-script/Code.gs).
4. Guarda (`Ctrl + S`) y haz clic en **Implementar → Nueva implementación**.
5. Configura:
   - **Tipo:** Aplicación web
   - **Ejecutar como:** Yo
   - **Quién tiene acceso:** Cualquier persona
6. Autoriza los permisos y copia la **URL de la aplicación web** (`https://script.google.com/macros/s/.../exec`).
7. Abre [`config.js`](config.js) y reemplaza `PEGA_AQUI_TU_URL_DE_APPS_SCRIPT` por esa URL.

## 2. Publicar en GitHub Pages

1. Sube este proyecto a tu repositorio `gus-p3/Tacos_La_Flamita`:
   ```bash
   git push -u origin main
   ```
2. En GitHub entra a **Settings → Pages**.
3. En **Source**, selecciona **Deploy from a branch** → rama `main`, carpeta `/ (root)` y guarda.
4. En ~1 minuto tu formulario quedará publicado en:
   `https://gus-p3.github.io/Tacos_La_Flamita/`
