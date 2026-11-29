# CondoTrack – Base de datos (CodLAB)

Proyecto del curso 1ASI0787 – Base de Datos (UPC). CondoTrack organiza la información de mantenimiento de edificios y condominios: equipos, planes, órdenes de trabajo, proveedores, pagos, alertas e incidencias.

## Estructura

```
sql/
  condotrack.sql           Crea la base condotrack y sus 16 tablas (PK, FK, UNIQUE)
  condotrack_inserts.sql   Carga los datos de prueba
  condotrack_objetos.sql   Procedimientos almacenados, funciones y triggers
  condotrack_pruebas.sql   Consultas y pruebas de cada objeto
mongodb/
  mongo_colecciones.js     Crea las colecciones con validación $jsonSchema e índices
  mongo_carga.js           Carga los documentos con insertMany
  mongo_consultas.js       Consultas en mongosh
  diagrama_documentos.png  Diagrama de documentos
```

## Modelo relacional (SQL Server)

Ejecutar en SQL Server Management Studio, en este orden:

1. `condotrack.sql`
2. `condotrack_inserts.sql`
3. `condotrack_objetos.sql`
4. `condotrack_pruebas.sql`

Probado en SQL Server 2019 (LocalDB, `(localdb)\MSSQLLocalDB`).

> `condotrack_pruebas.sql` modifica datos (crea una orden, alertas y cambia estados y calificaciones). Para repetir las pruebas desde cero, volver a ejecutar los scripts 1 a 3 sobre una base vacía.

## Modelo no relacional (MongoDB)

Ejecutar en mongosh (o en la consola de MongoDB Compass), en este orden:

```
mongosh --file mongo_colecciones.js
mongosh --file mongo_carga.js
mongosh --file mongo_consultas.js
```

Probado en MongoDB 9.0.8 Community Server.

> La consulta 8 de `mongo_consultas.js` actualiza la incidencia INC-2026-003.

## Integrantes

- Yance Abregu, Deybis
- Salazar Mejía, Clint Patrick
- Fernández Rojas, Sebastian Facundo
- Eslava Arce, Ronald Santiago
- Gavilan Ávila, Darikson Jhafet

Los datos son ficticios y se usan solo con fines académicos.
