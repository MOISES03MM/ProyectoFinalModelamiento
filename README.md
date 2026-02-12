# 🚀 Sistema de Reservas - BookingEventos

Este es un sistema **Fullstack** diseñado para la gestión de reservas de salones de eventos, permitiendo la asignación de staff (DJs y Bartenders) con validaciones de horarios y montos totales.

## 🛠️ Tecnologías Utilizadas

- **Backend:** .NET 9 (C#) con Arquitectura Hexagonal.
- **Frontend:** React + Vite con Tailwind CSS.
- **Base de Datos:** MySQL 8.0.
- **Infraestructura:** Docker & Docker Compose.

---

## 📦 Despliegue con Docker

El proyecto está completamente dockerizado. Para levantar todos los servicios (Base de Datos, API y Frontend), solo necesitas ejecutar el siguiente comando en la raíz del proyecto:

```bash
docker-compose up --build -d
ENTRAR A LA BASE DE DATO
docker exec -it mysql_booking mysql -u root -pbooking_db -p

Contraseña: TuPasswordFuerte123!
