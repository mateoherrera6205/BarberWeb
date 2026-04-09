# 💈 BarberMS — Barber Management System

Sistema de administración de reservas, servicios y métricas para barberías, construido con arquitectura MVC usando Meteor.js y MongoDB.

---

## 🧱 Arquitectura MVC

| Capa | Responsabilidad | Ejemplos |
|---|---|---|
| **Model** | Datos y colecciones | Citas, Barberos, Servicios, Clientes, Horarios |
| **View** | Interfaz de usuario | Formularios de reserva, Dashboard, Calendario |
| **Controller** | Lógica de negocio | Agendar, cancelar, disponibilidad, reportes |

---

## ✨ Funcionalidades

- 🔐 Registro y login de clientes y barberos
- 📅 Agendamiento de citas (fecha, hora, servicio, barbero)
- 📊 Panel de métricas (citas por día, servicios más solicitados, ingresos)
- ✂️ Gestión de servicios (corte, afeitado, etc. con precios y duración)
- 📋 Historial de citas por cliente

---

## 🛠️ Tecnologías

- [Meteor.js](https://meteor.com) — Framework fullstack reactivo
- [MongoDB](https://mongodb.com) — Base de datos NoSQL
- [React](https://react.dev) — Interfaz de usuario
- [Node.js](https://nodejs.org) — Runtime del servidor

---

## 🖥️ Servidor de desarrollo

El proyecto corre en un servidor propio montado en un **Redmi K40 Gaming** con:
- Ubuntu (proot-distro sobre Termux)
- MongoDB 7.0 (binario ARM64)
- Gitea (repositorio Git privado)
- SSH habilitado (puerto 8022)

### Conectarse al servidor por SSH
```bash
ssh u0_a328@192.168.100.149 -p 8022
```

### Acceder a Gitea (repositorio)
```
http://192.168.100.149:3000
```

### Arrancar todos los servicios
Dentro de Ubuntu en el celular ejecutar:
```bash
iniciar-servidor.sh
```

---

## 🚀 Instalación y configuración local

### Requisitos previos
- [Meteor.js](https://meteor.com/developers/install)
- Node.js 20+
- Git

### 1. Clonar el repositorio
```bash
git clone http://192.168.100.149:3000/Teo/web-engineering.git
cd web-engineering
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Correr en desarrollo
```bash
meteor run
```

La app estará disponible en:
```
http://localhost:3000
```

---

## 📦 Flujo de trabajo Git

### Clonar por primera vez
```bash
git clone http://192.168.100.149:3000/Teo/web-engineering.git
```

### Guardar cambios (commit + push)
```bash
git add .
git commit -m "descripción de los cambios"
git push origin main
```

### Traer cambios del servidor (pull)
```bash
git pull origin main
```

### Si hay conflictos al hacer pull
```bash
git pull origin main --allow-unrelated-histories
```

---

## 📁 Estructura del proyecto
```
web-engineering/
├── client/          # Vistas (React components, CSS, HTML)
├── server/          # Lógica del servidor y publicaciones
├── imports/
│   ├── api/         # Modelos y colecciones MongoDB
│   └── ui/          # Componentes React reutilizables
├── public/          # Archivos estáticos
├── private/         # Archivos privados del servidor
└── tests/           # Tests
```

---

## 👤 Autor

**Teo** — [@Teo](http://192.168.100.149:3000/Teo)


