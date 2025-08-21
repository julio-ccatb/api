# API Carrito — Node.js + TypeScript + Zod

Este proyecto expone una API REST básica para manejar productos y un carrito de compras.

## Endpoints

- `GET /api/products` → lista estática
- `POST /api/cart` → body `{ "id": number }` valida con Zod
- `GET /api/cart` → items agregados (memoria)

---

## 🚀 Requisitos

- Node.js 18+
- npm, pnpm o yarn

---

## 🛠 Instalación

```bash
npm i
npm run dev   # http://localhost:3001
```
