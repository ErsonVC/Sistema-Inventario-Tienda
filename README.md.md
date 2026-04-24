# 🛒 Sistema de Gestión de Inventario

Sistema web para gestión de inventario de tienda, con alertas de stock mínimo.

## 🛠️ Tecnologías

### Backend
- Java 21 + Spring Boot
- Spring Data JPA + PostgreSQL
- Spring Mail (alertas por email)
- Swagger (documentación API)

### Frontend
- React + Vite
- Axios
- React Router DOM

## 🚀 Cómo ejecutar

### Backend
1. Crea la base de datos en PostgreSQL:
```sql
   CREATE DATABASE inventario_db;
```
2. Configura tus credenciales en `backend/src/main/resources/application.yml`
3. Ejecuta desde IntelliJ o con:
```bash
   cd backend
   ./mvnw spring-boot:run
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## 📌 Funcionalidades
- CRUD de Categorías y Productos
- Soporte para venta por unidad y por granel (kg)
- Alertas de stock mínimo in-app 🔔
- Alertas automáticas por email Gmail
- Búsqueda y filtro por categoría en tiempo real
- Paginación de productos

## 📄 Documentación API
Con el backend corriendo visita:
`http://localhost:8080/swagger-ui.html`
