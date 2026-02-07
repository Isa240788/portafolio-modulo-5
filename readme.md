# 📈 CryptoDash – Portafolio Bursátil

**CryptoDash** es una aplicación web que muestra información bursátil de criptomonedas en tiempo real utilizando la API pública de CoinGecko.
El proyecto fue desarrollado con **HTML**, **CSS** y **JavaScript** puro, aplicando buenas prácticas de frontend como separación de responsabilidades, manejo de estado y persistencia.

## 🧠 Objetivo del proyecto

El objetivo de esta aplicación es:

- consumir una API real

- mostrar datos dinámicos en una tabla

- aplicar filtros sin perder información

- manejar estado de la interfaz

- mejorar la experiencia de usuario en desktop y móviles

-----

## 🚀 Funcionalidades

- 📊 Visualización de criptomonedas en tiempo real

- 🔄 Actualización manual de precios

- 🔍 Filtro de activos por nombre

- 💾 Persistencia del filtro con sessionStorage

- 📱 Sidebar colapsable en móviles

- 🎨 Interfaz moderna y responsive

- ⏳ Loader durante la carga de datos

- 🔺🔻 Indicador visual de variación de precios

-----

## 🛠️ Tecnologías utilizadas

- HTML5

- CSS3 (Flexbox + Media Queries)

- JavaScript ES6

- API CoinGecko

- sessionStorage

-----

## 📂 Estructura del proyecto

````text
📁 CryptoDash
├── index.html
├── style.css
├── app.js
└── README.md
````

## ⚙️ Cómo ejecutar el proyecto

- Clonar o descargar el repositorio

- Abrir el archivo `index.html` en el navegador

- Asegurarse de tener conexión a internet (para la API)

> No se requieren librerías ni instalación adicional.

## 🧩 Arquitectura del código

El proyecto está dividido en responsabilidades claras:

🔹 MercadoAPI:

- Se encarga únicamente de comunicarse con la API.
- Obtiene los datos del mercado

🔹 UI:

- Maneja la interfaz de usuario
- Renderiza la tabla
- Muestra y oculta el loader
- Formatea precios

🔹 app.js:

- Controla la lógica general
- Maneja eventos
- Aplica filtros
- Guarda y restaura estado con sessionStorage

-----

## 📌 Posibles mejoras futuras

- Ordenar activos por precio o market cap

- Filtros avanzados

- Gráficos de evolución

- Uso de localStorage

- Modularización con import / export

-----

✨ *Proyecto desarrollado con fines educativos.*
