# 🔐 OAuth3 Project – Sistema de Autenticación Fullstack

Aplicación fullstack de autenticación con:

* 🧠 Backend: Django REST + Docker + MySQL
* 🎨 Frontend: HTML + CSS + JavaScript

Permite registrar usuarios y autenticarse contra una API.

---

## 🚀 Tecnologías

* Python 3.10
* Django 5 + Django REST Framework
* MySQL 8
* Docker & Docker Compose
* HTML5, CSS3, JavaScript

---

## 📁 Estructura del proyecto

```
login/   → Frontend (UI)
oauth3/  → Backend (API)
```

---

## ▶️ Cómo ejecutar el proyecto

### 🔹 1. Levantar backend (Docker)

```bash
cd oauth3
docker compose up --build
```

API disponible en:
http://localhost:8000

---

### 🔹 2. Levantar frontend

1. Abrir carpeta `login/` en VS Code
2. Ejecutar **Live Server** en `index.html`

---

## 📡 Funcionalidades

* Registro de usuario
* Login
* Validación de formularios
* Persistencia en base de datos MySQL
* Panel de administración Django

---

## 🔗 Endpoints principales

* POST `/api/auth/register/`
* POST `/api/auth/login/`

---

## 🔐 Panel admin

http://localhost:8000/admin/

---

## ⚠️ Notas

* El backend debe estar corriendo para que el frontend funcione
* El registro se realiza vía API

---

## 👨‍💻 Autor

Alejandro López
