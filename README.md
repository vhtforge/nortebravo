
# NORTE BRAVO — Carnes & Parrilladas

Sitio web oficial de **Norte Bravo**, un concepto gastronómico enfocado en carnes y parrilladas.

El proyecto consiste en un sitio web estático, desarrollado con HTML, CSS y JavaScript, y publicado mediante GitHub Pages.

> El fuego reúne, el sabor permanece.

---

## 1. Información del proyecto

| Propiedad | Descripción |
|---|---|
| Proyecto | Norte Bravo |
| Tipo | Sitio web multipágina |
| Categoría | Restaurante |
| Ubicación | Nuevo Laredo, Tamaulipas, México |
| Tecnologías | HTML5, CSS3 y JavaScript |
| Datos dinámicos | Archivos JSON |
| Hosting | GitHub Pages |
| Backend | No requiere |

**Sitio web:** https://vhtforge.github.io/nortebravo/

**Repositorio:** https://github.com/vhtforge/nortebravo

---

## 2. Identidad visual

La identidad de Norte Bravo utiliza un estilo rústico contemporáneo, con una combinación de tonos cálidos, elementos de parrilla y una presentación editorial.

### Paleta de colores

| Color | Código | Uso |
|---|---|---|
| Carbón | `#30251F` | Fondos oscuros |
| Crema | `#F4E8D6` | Fondos claros |
| Terracota | `#A65D3B` | Acentos |
| Cobre | `#B58A59` | Detalles y elementos de marca |
| Olivo | `#697451` | Acentos secundarios |

### Elementos de marca

Los recursos gráficos se encuentran en `images/logo/`.

- Emblema geométrico de cabeza de toro.
- Wordmark NORTE BRAVO.
- Versiones del logotipo en diferentes tamaños.

Los archivos originales de identidad deben conservarse para mantener la consistencia visual del sitio.

---

## 3. Estructura del sitio

El sitio está dividido en cuatro páginas principales:

| Archivo | Descripción |
|---|---|
| `index.html` | Página de inicio |
| `menu.html` | Menú del restaurante |
| `nosotros.html` | Historia e identidad de la marca |
| `contacto.html` | Información de contacto y ubicación |

### Componentes compartidos

Los elementos comunes se encuentran separados para evitar repetir código:

- `components/header.html`: encabezado y navegación.
- `components/footer.html`: pie de página, redes sociales y código QR.

Estos componentes se cargan dinámicamente mediante JavaScript.

---

## 4. Estructura de carpetas

```text
nortebravo/
│
├── index.html
├── menu.html
├── nosotros.html
├── contacto.html
│
├── components/
│   ├── header.html
│   └── footer.html
│
├── css/
│   └── styles.css
│
├── js/
│   ├── main.js
│   ├── menu.js
│   ├── menu-pdf.js
│   ├── footer.js
│   └── qrcode.min.js
│
├── data/
│   ├── brand.json
│   ├── menu.json
│   └── favoritos.json
│
├── images/
│   ├── logo/
│   ├── portada/
│   ├── menu/
│   └── gallery/
│       ├── home/
│       ├── about/
│       └── contact/
│
├── favicon.jpg
└── README.md
```

---

## 5. Administración del contenido

Una de las características del proyecto es mantener la información separada de la presentación visual.

Esto permite actualizar contenido sin tener que modificar directamente los archivos HTML.

### Menú del restaurante

Archivo: `data/menu.json`

Contiene la información de las categorías y platillos del restaurante.

Se puede modificar para:

- Agregar platillos.
- Editar nombres y descripciones.
- Actualizar precios.
- Modificar categorías.
- Cambiar imágenes.
- Actualizar notas y porciones.

El archivo `js/menu.js` lee esta información y genera las tarjetas del menú.

**Importante:** los cambios de contenido se realizan directamente en el JSON desde GitHub, sin necesidad de editar JavaScript.

### Datos de marca

Archivo: `data/brand.json`

Centraliza la información de marca utilizada por las funciones que requieren estos datos.

### Platillos destacados

Archivo: `data/favoritos.json`

Contiene los platillos destacados que aparecen en la página de inicio.

Permite modificar:

- Nombre del platillo.
- Descripción.
- Precio.
- Imagen.
- Texto alternativo de la imagen.

Los elementos se generan dinámicamente mediante `js/main.js`.

---

## 6. Funcionalidades

### Navegación
- Encabezado compartido.
- Navegación entre las cuatro páginas.
- Menú desplegable para dispositivos móviles.
- Indicador de página activa.

### Página de inicio
- Presentación de la marca.
- Fotografías principales.
- Sección de platillos destacados.
- Información de identidad del restaurante.

### Menú
- Categorías y platillos generados desde JSON.
- Descripciones, porciones y precios.
- Presentación adaptable a dispositivos móviles.
- Opción para preparar una versión imprimible del menú y guardarla como PDF.

### Nosotros
- Presentación de la marca.
- Historia y valores.
- Fotografías relacionadas con el concepto gastronómico.

### Contacto
- Información general del restaurante.
- Horarios de atención.
- Fotografías de Nuevo Laredo.
- Enlace para explorar la zona en Google Maps.

### Footer
- Información del restaurante.
- Enlaces a redes sociales.
- Código QR que dirige directamente al menú digital.
- Año actualizado automáticamente.

---

## 7. Código QR del menú

El footer incluye un código QR generado mediante una biblioteca JavaScript local.

Archivos involucrados:

- `js/qrcode.min.js`
- `js/footer.js`
- `components/footer.html`

El código QR dirige a `menu.html`, independientemente de la página desde la que se consulte.

No requiere servicios externos para su generación.

---

## 8. Redes sociales y contacto

El footer incluye accesos a las siguientes plataformas:

- Facebook
- Instagram
- YouTube
- TikTok

Los iconos se encuentran en `images/icons/` y utilizan versiones de 24 × 24 píxeles.

Los enlaces actuales dirigen a las páginas principales de cada plataforma y están preparados para abrirse en una pestaña nueva.

El enlace de WhatsApp queda pendiente de configurar con el número comercial del restaurante.

---

## 9. Tecnologías y dependencias

El proyecto utiliza tecnologías web estándar:

- **HTML5:** estructura y contenido.
- **CSS3:** diseño, estilos y adaptación a diferentes pantallas.
- **JavaScript:** navegación, componentes y generación dinámica de contenido.
- **JSON:** almacenamiento de información del menú y platillos destacados.
- **GitHub Pages:** publicación del sitio.
- **QRCode.js:** generación local del código QR.

No utiliza frameworks de frontend ni requiere una base de datos o servidor backend.

---

## 10. Desarrollo local

Para trabajar con el proyecto en una computadora:

1. Clonar el repositorio.
2. Abrir la carpeta en Visual Studio Code.
3. Ejecutar el sitio mediante Live Server.

```bash
git clone https://github.com/vhtforge/nortebravo.git
```

Es recomendable utilizar un servidor local porque los componentes HTML y los archivos JSON se cargan mediante `fetch()`.

Abrir los archivos directamente con `file://` puede impedir que estas funciones trabajen correctamente.

---

## 11. Publicación

El sitio se publica mediante GitHub Pages desde la rama `main`.

Para actualizar el sitio:

1. Modificar los archivos necesarios.
2. Guardar los cambios.
3. Realizar commit.
4. Enviar los cambios al repositorio remoto.

```bash
git add .
git commit -m "Descripción de los cambios"
git push origin main
```

Una vez que GitHub Pages complete la publicación, los cambios estarán disponibles en el sitio.

---

## 12. Consideraciones

- Mantener las rutas de imágenes actualizadas.
- Respetar los nombres y extensiones reales de los archivos.
- Validar la sintaxis de los archivos JSON antes de publicarlos.
- No modificar los recursos originales de identidad visual.
- Probar los cambios en dispositivos móviles y de escritorio.
- Utilizar Live Server para las pruebas locales.

---

## 13. Estado del proyecto

Proyecto en desarrollo y pruebas.

Algunos datos de contacto y enlaces pueden permanecer como demostración hasta contar con la información comercial definitiva.

---

**NORTE BRAVO — CARNES & PARRILLADAS**

*El fuego reúne, el sabor permanece.*

