# CondoTrack – Base de datos (CodLAB)

Proyecto del curso 1ASI0787 – Base de Datos (UPC). CondoTrack organiza la información de mantenimiento de edificios y condominios: equipos, planes, órdenes de trabajo, proveedores, pagos, alertas e incidencias.

## Estructura

```
sql/
  condotrack.sql           Crea la base condotrack y sus 18 tablas (PK, FK, CHECK, DEFAULT, UNIQUE)
  condotrack_inserts.sql   Carga los datos de prueba
  condotrack_objetos.sql   Procedimientos almacenados, funciones y triggers
  condotrack_pruebas.sql   Consultas y pruebas de cada objeto
mongodb/
  mongo_colecciones.js     Crea las colecciones con validación $jsonSchema e índices
  mongo_carga.js           Carga los documentos con insertMany
  mongo_consultas.js       Consultas en mongosh
  diagrama_documentos.png  Diagrama de documentos
diagramas/
  erd_logico.png           Diagrama entidad-relación lógico
  erd_fisico.png           Diagrama entidad-relación físico (SQL Server)
```

## Modelo relacional (SQL Server)

Ejecutar en SQL Server Management Studio, en este orden:

1. `condotrack.sql`
2. `condotrack_inserts.sql`
3. `condotrack_objetos.sql`
4. `condotrack_pruebas.sql`

Probado en SQL Server 2019 (LocalDB, `(localdb)\MSSQLLocalDB`).

> `condotrack_pruebas.sql` modifica datos (crea una orden y una alerta, y cambia estados y calificaciones). Para repetir las pruebas desde cero, eliminar la base (`DROP DATABASE condotrack`) y volver a ejecutar los scripts 1 a 3.
>
> Varios objetos usan `GETDATE()`, así que los resultados dependen de la fecha de ejecución. Los del informe corresponden al 29/11/2026.

## Modelo no relacional (MongoDB)

Ejecutar en mongosh (o en la consola de MongoDB Compass), en este orden:

```
mongosh --file mongo_colecciones.js
mongosh --file mongo_carga.js
mongosh --file mongo_consultas.js
```

Probado en MongoDB 9.0.8 Community Server.

> Las consultas usan una fecha fija (`const hoy = new Date("2026-11-29T00:00:00Z")`). La consulta 8 actualiza la incidencia INC-2026-003.

## Integrantes

- Yance Abregu, Deybis
- Salazar Mejía, Clint Patrick
- Fernández Rojas, Sebastian Facundo
- Eslava Arce, Ronald Santiago
- Gavilan Ávila, Darikson Jhafet

Los datos son ficticios y se usan solo con fines académicos. Las contraseñas de la tabla `usuarios` son valores de prueba, no hashes reales.
