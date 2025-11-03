-- Crear base de datos (ejecutar en psql o pgAdmin)
-- CREATE DATABASE veterinaria;

-- Conectarse a la BD veterinaria y crear la tabla:
CREATE TABLE IF NOT EXISTS animales (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100),
  especie VARCHAR(100),
  edad INT,
  propietario VARCHAR(100),
  telefono VARCHAR(20)
);
