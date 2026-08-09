# 🚀 Web Applications & Frontend Showcase

Welcome to the main repository containing a collection of responsive, high-performance web applications and frontend projects built with **Vanilla HTML5, CSS3, and JavaScript**.

This central repository aggregates multiple web projects ranging from productivity tools with persistent state to modern, interactive UI designs.

---

## 🌐 Project Portfolio & Quick Links

| Project Name | Description | Live Demo | Directory |
| :--- | :--- | :---: | :---: |
| **🛒 Product Management System** | Complete client-side product management tool with LocalStorage & real-time search | [🔗 Live Demo](https://product-syst.netlify.app) | [`/CRUDS`](./CRUDS) |
| **📝 Interactive Survey Form** | Accessible feedback survey form (Neaty Galleries) with custom styling | [🔗 Live Demo](https://neaty-galleries.netlify.app) | [`/Survey-form`](./Survey-form) |
| **🕊️ Dr. Norman Borlaug Tribute** | Modern tribute page celebrating Nobel Laureate Dr. Borlaug with animated timeline | [🔗 Live Demo](https://dr-norman-borlaug-me.netlify.app) | [`/Tribute-page`](./Tribute-page) |

---

## 📁 Repository Structure

```text
Projects/
├── README.md                   # Single master README for the repository
├── CRUDS/                      # Product Management System
│   ├── index.html
│   ├── main.js
│   └── style.css
├── Survey-form/                # Interactive Feedback Form
│   ├── index.html
│   ├── styles.css
│   └── images/
└── Tribute-page/               # Dr. Norman Borlaug Tribute Page
    ├── index.html
    └── images/
```

---

## 🛠️ Detailed Project Overview

### 1. 🛒 Product Management System (`/CRUDS`)
* **Live Demo**: [product-syst.netlify.app](https://product-syst.netlify.app)
* **Main Files**: [`CRUDS/index.html`](./CRUDS/index.html), [`CRUDS/main.js`](./CRUDS/main.js), [`CRUDS/style.css`](./CRUDS/style.css)
* **Overview**: A full-featured inventory and pricing dashboard for managing products with real-time financial calculations (Total = Price + Taxes + Ads - Discount).
* **Key Features**:
  * ➕ **Create & Bulk Creation**: Add single or multiple products at once using the `Count` input field.
  * 💾 **LocalStorage Data Persistence**: Automatically saves and loads records across browser sessions.
  * ✏️ **Edit & Update**: Populate existing product details into the form for easy updating.
  * 🗑️ **Single & Bulk Deletion**: Clear individual items or delete all entries with one click.
  * 🔍 **Dual-Mode Search**: Instant search filtering by product **Title** or **Category**.

---

### 2. 📝 Interactive Survey Form (`/Survey-form`)
* **Live Demo**: [neaty-galleries.netlify.app](https://neaty-galleries.netlify.app)
* **Main Files**: [`Survey-form/index.html`](./Survey-form/index.html), [`Survey-form/styles.css`](./Survey-form/styles.css)
* **Overview**: A clean, accessible feedback survey form designed for Neaty Galleries.
* **Key Features**:
  * 🎨 **Custom Styling**: Aesthetic semi-transparent glass card, background overlay, and Google Fonts (`Poppins`, `Open Sans`).
  * 📋 **Rich Input Controls**: Text inputs, validated email fields, number inputs with min/max, dropdown selectors, radio options, checkboxes, and comment textareas.
  * 📱 **Responsive Design**: Optimized for mobile, tablet, and desktop screens.

---

### 3. 🕊️ Dr. Norman Borlaug Tribute Page (`/Tribute-page`)
* **Live Demo**: [dr-norman-borlaug-me.netlify.app](https://dr-norman-borlaug-me.netlify.app)
* **Main Files**: [`Tribute-page/index.html`](./Tribute-page/index.html)
* **Overview**: An inspiring tribute page celebrating Dr. Norman Borlaug, father of the Green Revolution and Nobel Peace Prize laureate.
* **Key Features**:
  * 💎 **Modern Aesthetics**: Sleek dark gradient styling, floating cards, elegant typography (`Playfair Display` + `Inter`), and CSS keyframe entrance animations.
  * 📜 **Chronological Life Timeline**: Interactive summary of key milestones in Dr. Borlaug's life.
  * 🖼️ **Media Showcase**: Styled portrait container with caption and external reference links.

---

## ⚡ Technologies Used

| Technology | Role & Implementation |
| :--- | :--- |
| **HTML5** | Semantic structure (`<header>`, `<main>`, `<section>`, `<form>`, `<table>`) |
| **CSS3** | Flexbox, CSS Grid, Custom Variables, Keyframe Animations, Glassmorphism & Gradients |
| **JavaScript (ES6+)** | Dynamic DOM manipulation, LocalStorage API, event handling, real-time filtering |
| **Google Fonts** | Custom web typography (`Poppins`, `Open Sans`, `Playfair Display`, `Inter`) |
| **Netlify** | Continuous deployment and live web hosting |

---

## 💻 How to Run Locally

Because all projects are built with standard frontend technologies, no compilation or build steps are required.

### Option 1: Direct Browser Opening
Double-click `index.html` inside any project folder (`CRUDS`, `Survey-form`, or `Tribute-page`).

### Option 2: Local HTTP Server (Recommended)
You can serve the entire repository using any HTTP server:

* **VS Code Live Server**: Right-click `index.html` -> *Open with Live Server*.
* **Python**:
  ```bash
  python -m http.server 8000
  ```
  Then navigate to `http://localhost:8000` in your browser.
* **Node.js (`npx serve`)**:
  ```bash
  npx serve .
  ```
