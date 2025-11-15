# VyomGarud -- UAV Systems Landing Page

A modern, military‑grade themed landing page for **VyomGarud**, built
with **React.js** and **Tailwind CSS**.\
The design focuses on precision, reliability, and advanced engineering
--- suitable for a UAV/drone systems company.

------------------------------------------------------------------------

## 🚀 Features

-   Modern **dark aerospace UI**
-   Sections:
    -   Hero
    -   About
    -   Capabilities & Products
    -   Highlights
    -   Contact
-   Fully responsive
-   Smooth **Framer Motion animations**
-   Clean component structure
-   Professional typography (Poppins / Inter / Montserrat)

------------------------------------------------------------------------

## 📁 Project Structure

    src/
     ├── App.js
     ├── index.js
     ├── components/
     │    ├── Hero.jsx
     │    ├── About.jsx
     │    ├── Capabilities.jsx
     │    ├── Highlights.jsx
     │    ├── Contact.jsx
     │    └── Navbar.jsx (optional)
     ├── assets/
     └── styles/

------------------------------------------------------------------------

## 🛠️ Setup Instructions

Follow the steps below to run the project locally.

### 1️⃣ Clone the repository

    git clone https://github.com/yourusername/vyomgarud-landing.git
    cd vyomgarud-landing

### 2️⃣ Install dependencies

    npm install

### 3️⃣ Install Tailwind CSS

    npm install -D tailwindcss postcss autoprefixer
    npx tailwindcss init -p

Add to **tailwind.config.js**:

    content: ["./src/**/*.{js,jsx}"],
    theme: { extend: {} },
    plugins: [],

Add to **index.css**:

    @tailwind base;
    @tailwind components;
    @tailwind utilities;

### 4️⃣ Install Framer Motion

    npm install framer-motion

### 5️⃣ Start development server

    npm start

------------------------------------------------------------------------

## 🎨 Design Notes

  Property            Value
  ------------------- ----------------------------------------------
  **Theme**           Dark, military-grade, clean
  **Primary Color**   Orange `#ff7b00`
  **Background**      Charcoal / near-black
  **Typography**      Poppins, Inter, Montserrat
  **Cards**           Soft rounded edges, minimal borders
  **Animations**      Subtle fades + slide-ins using Framer Motion

This style inspiration was derived from: - Onomondo - Raphe - Aerospace
/ defense UI systems

------------------------------------------------------------------------

## 📸 Screenshot

Below is a preview of the live landing page:

![VyomGarud Screenshot]("vyomgaurd/public/screenshot.png")

------------------------------------------------------------------------

## 📞 Contact

For improvements or issues, feel free to reach out!

------------------------------------------------------------------------

### ✔ You're all set!

Let me know if you want: - A GitHub-ready version - Deployment setup
(Vercel / Netlify) - Additional pages (Products, Careers, Contact, UAV
Specs)
