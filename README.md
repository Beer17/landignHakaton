# Landing Page Node.js + Vercel

Landing page moderna y responsive construida con Node.js y Express, lista para desplegar en Vercel con configuración optimizada.

## 📋 Tabla de Contenidos

- [Descripción](#descripción)
- [Características](#características)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Prerequisitos](#prerequisitos)
- [Instalación Local](#instalación-local)
- [Desarrollo](#desarrollo)
- [Despliegue en Vercel](#-despliegue-en-vercel)
- [Rutas de la API](#rutas-de-la-api)
- [Personalización](#personalización)
- [Licencia](#licencia)

## 📝 Descripción

Esta es una landing page básica pero completa que funciona con Node.js y puede ser desplegada en Vercel con configuración mínima. Incluye:

- Servidor Express serviendo archivos estáticos
- HTML5 semántico con estructura moderna
- CSS3 con animaciones sutiles y efectos visuales
- JavaScript interactivo
- Configuración listo para Vercel
- Diseño responsive para móviles y desktop

## ✨ Características

| Característica | Descripción |
|---------------|-------------|
| **Servidor Node.js** | Express corriendo en el puerto 3000 |
| **Responsive Design** | Se adapta a móviles, tablets y desktop |
| **Animaciones CSS** | Efectos shine, staggered entries, hover states |
| **Favicon Ready** | Listo para agregar favicon personalizado |
| **Health Check** | Ruta `/health` para Vercel monitoring |
| **SEO Friendly** | Estructura semántica adecuada |
| **Formulario de Contacto** | Listo para integración con servicios externos |

## 📁 Estructura del Proyecto

```
landign hakaton/
├── package.json          # Configuración de dependencias y scripts
├── server.js             # Servidor Node.js principal
├── vercel.json           # Configuración optimizada para Vercel
├── README.md             # Esta documentación
├── public/
│   ├── index.html        # HTML de la landing page
│   ├── style.css         # CSS con animaciones avanzadas
│   └── script.js         # JavaScript interactivo
└── node_modules/         # Dependencias instaladas
```

## 🔧 Prerequisitos

- **Node.js**: Versión 14 o superior
- **npm**: Elgestor de paquetes de Node (incluido con Node.js)
- **Cuenta de Vercel** (opcional, para despliegue)

Verifica tus versiones:
```bash
node -v      # Debe ser v14+
npm -v
```

## 🚀 Instalación Local

Sigue estos pasos para correr el proyecto en tu máquina local:

### 1. Clona o navega al directorio del proyecto
```bash
cd D:\Systemsbeer\landign hakaton
```

### 2. Instala las dependencias
```bash
npm install
```

Esto instalará:
- `express` - Servidor web framework
- `nodemon` (devDependency) - Reinicio automático durante desarrollo

### 3. Corre el servidor en modo desarrollo
```bash
npm run dev
```
O en modo producción:
```bash
npm start
```

### 4. Accede a la landing page
Abre tu navegador en:
```
http://localhost:3000
```

### 5. Verifica la salud de la API
```
http://localhost:3000/health
```
Deberías ver: `{"status":"OK"}`

## 🛠️ Desarrollo

### Scripts disponibles

| Script | Comando | Descripción |
|--------|---------|-------------|
| `start` | `node server.js` | Modo producción |
| `dev` | `nodemon server.js` | Modo desarrollo con auto-recarga |

### Estructura de archivos públicos

- **index.html**: Contiene la estructura semántica de la landing page
- **style.css**: Estilos completos con animaciones, variables CSS y diseño responsive
- **script.js**: Comportamiento interaccional y efectos de scroll

### Personalizar la página

#### Cambiar el título y contenido
Edita `public/index.html` para modificar:
- El contenido del hero section
- Las características (features)
- La información "About"
- El formulario de contacto

#### Cambiar colores y estilo
Las variables CSS están definidas en `:root` en `style.css`:
```css
:root {
  --primary-color: #2d3748;
  --secondary-color: #4a5568;
  --accent-color: #42b983;
  --light-bg: #f7fafc;
  --white: #ffffff;
  --text-gray: #2d3748;
}
```

Modifica estos valores para cambiar todo el esquema de colores.

#### Agregar un favicon
1. Coloca tu archivo `.ico` o `.png` en la carpeta `public/`
2. Agrega la etiqueta en `index.html` dentro del `<head>`:
```html
<link rel="icon" type="image/png" href="/favicon.png">
```

## 🌐 Despliegue en Vercel

### Opción 1: Despliegue desde GitHub

1. **Crea un repositorio** en GitHub con estos archivos
2. **Conecta con Vercel**:
   - Ve a https://vercel.com
   - Haz clic en "Add New" → "Project"
   - Importa tu repositorio de GitHub
3. **Configuración automática**:
   - Vercel detectará automáticamente que es un proyecto Node.js
   - El archivo `vercel.json` configurará el routing correctamente
4. **Despliega**:
   - Haz clic en "Deploy"
   - Vercel construirá y desplegará tu sitio

### Opción 2: CLI de Vercel

```bash
# Instalar Vercel CLI
npm install -g vercel

# Iniciar sesión
vercel login

# Desplegar
vercel
```

### Configuración importante (`vercel.json`)

El archivo `vercel.json` incluido en el proyecto maneja:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "server.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "server.js"
    }
  ]
}
```

Esto asegura que:
- Todas las rutas sean manejadas por tu servidor Node.js
- Las peticiones a activos estáticos funcionen correctamente
- El routing client-side funcione en el despliegue

### Variables de entorno (opcional)

Si necesitas configurar variables de entorno:

1. Ve a la configuración de tu proyecto en Vercel
2. Haz clic en "Environment Variables"
3. Agrega las variables necesarias (por ejemplo, claves de API para formularios)

## � API Rutas

### Rutas disponibles

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/` | Sirve `index.html` (landing page) |
| `GET` | `/health` | Verificación de salud del servidor |
| `GET` | `*` | Ruta 404 - Página no encontrada |

### Ejemplo de respuesta `/health`

```json
{
  "status": "OK"
}
```

## 📱 Personalización Avanzada

### Agregar nuevas secciones

Puedo agregar nuevas secciones editando `public/index.html` siguiendo el patrón existente. Las secciones incluyen:

1. **Hero Section** - La sección principal con llamado a la acción
2. **Features** - Tarjetas de características
3. **About** - Información sobre el proyecto
4. **Contact** - Formulario de contacto

### Integrar con servicios externos

El formulario de contacto está listo para integrarse con:

- **Formspree**: `action="https://formspree.io/f/your-form-id"`
- **Netlify Forms**: Agregar `data-netlify="true"` al form
- **EmailJS**: Configurar servicio de email
- **Backend propio**: El servidor Express puede procesar el formulario

### Modo Dark/Light

La estructura usa variables CSS, facilitando la creación de un modo oscuro. Puedes agregar:

```css
@media (prefers-color-scheme: dark) {
  :root {
    --primary-color: #cbd5e0;
    --secondary-color: #a0aec0;
    --accent-color: #68d391;
    --light-bg: #2d3748;
    --white: #4a5568;
    --text-gray: #f7fafc;
  }
}
```

## 🐛 Solución de Problemas

### Problema: El servidor no inicia

**Solución**: Verifica que Node.js esté instalado correctamente y que no haya otro proceso en el puerto 3000.

```bash
# Verificar versión de Node
node -v

# Verificar si el puerto 3000 está en uso
lsof -i :3000  # En Mac/Linux
netstat -ano | findstr :3000  # En Windows
```

### Problema: Errores de npm install

**Solución**: Borra `node_modules` y `package-lock.json`, luego reinstala:

```bash
rm -rf node_modules package-lock.json
npm install
```

### Problema: La landing no se ve bien en Vercel

**Solución**: Verifica que:
1. El archivo `vercel.json` esté en la raíz
2. Todos los archivos estáticos estén en la carpeta `public/`
3. No hay conflictos de routing con las rutas del servidor

### Problema: Animaciones no funcionan

**Solución**: Las animaciones requieren soporte de CSS3 moderno. En navegadores muy antiguos, el contenido seguirá siendo visible pero sin los efectos visuales.

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Puedes usar, modificar y distribuir libremente este código para proyectos personales o comerciales.

```
MIT License

Copyright (c) 2026 Landign Hakaton

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:
```