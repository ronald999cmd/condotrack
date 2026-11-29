use("condotrack");

db.equipos.drop();
db.reportes_servicio.drop();
db.incidencias.drop();

// Colección 1: equipos (documento embebido, referencia extendida y subconjunto)
db.createCollection("equipos", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Equipo o instalación común sujeta a mantenimiento",
      required: ["_id", "nombre", "tipo", "estado", "ubicacion", "plan", "ultimos_mantenimientos"],
      properties: {
        _id: { bsonType: "int", minimum: 1, description: "id_equipo del modelo relacional" },
        nombre: { enum: ["Ascensor", "Cisterna", "Bomba de agua", "Tablero eléctrico", "Sistema contra incendios"] },
        tipo: { bsonType: "string", minLength: 3, maxLength: 100 },
        marca_modelo: { bsonType: "string", maxLength: 100 },
        fecha_instalacion: { bsonType: "date" },
        estado: { enum: ["operativo", "en mantenimiento", "fuera de servicio"] },
        ubicacion: {
          bsonType: "object",
          required: ["id_edificio", "edificio", "distrito", "area"],
          properties: {
            id_edificio: { bsonType: "int", minimum: 1 },
            edificio: { bsonType: "string", maxLength: 100 },
            distrito: { bsonType: "string", maxLength: 100 },
            area: { bsonType: "string", maxLength: 100 }
          }
        },
        plan: {
          bsonType: "object",
          required: ["frecuencia", "proxima_fecha", "tipo_mantenimiento"],
          properties: {
            id_plan: { bsonType: "int" },
            frecuencia: { enum: ["mensual", "trimestral", "semestral", "anual"] },
            proxima_fecha: { bsonType: "date" },
            tipo_mantenimiento: { enum: ["preventivo", "correctivo"] }
          }
        },
        especificaciones: { bsonType: "object", description: "Campos técnicos que varían según el tipo de equipo" },
        ultimos_mantenimientos: {
          bsonType: "array",
          maxItems: 3,
          items: {
            bsonType: "object",
            required: ["id_orden", "fecha", "tipo", "proveedor", "costo"],
            properties: {
              id_orden: { bsonType: "int" },
              fecha: { bsonType: "date" },
              tipo: { enum: ["preventivo", "correctivo"] },
              proveedor: { bsonType: "string" },
              servicio: { bsonType: "string" },
              costo: { bsonType: "number", minimum: 0 }
            }
          }
        },
        total_mantenimientos: { bsonType: "int", minimum: 0 },
        gasto_acumulado: { bsonType: "number", minimum: 0 }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
});

// Colección 2: reportes_servicio (esquema polimórfico y arreglos de evidencias)
db.createCollection("reportes_servicio", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Reporte técnico de un servicio de mantenimiento ejecutado",
      required: ["id_orden", "id_equipo", "proveedor", "tipo_servicio", "fecha_finalizacion", "checklist", "evidencias"],
      properties: {
        id_orden: { bsonType: "int", minimum: 1 },
        id_equipo: { bsonType: "int", minimum: 1 },
        equipo: { bsonType: "string" },
        edificio: { bsonType: "string" },
        proveedor: {
          bsonType: "object",
          required: ["id_proveedor", "razon_social", "ruc"],
          properties: {
            id_proveedor: { bsonType: "int" },
            razon_social: { bsonType: "string", maxLength: 100 },
            ruc: { bsonType: "string", pattern: "^(10|20)[0-9]{9}$" }
          }
        },
        tipo_servicio: { bsonType: "string", maxLength: 100 },
        fecha_finalizacion: { bsonType: "date" },
        tecnico: {
          bsonType: "object",
          properties: {
            nombre: { bsonType: "string" },
            telefono: { bsonType: "string", pattern: "^9[0-9]{8}$" }
          }
        },
        checklist: {
          bsonType: "array",
          minItems: 1,
          items: {
            bsonType: "object",
            required: ["item", "resultado"],
            properties: {
              item: { bsonType: "string" },
              resultado: { enum: ["conforme", "observado", "no aplica"] },
              observacion: { bsonType: "string", maxLength: 250 }
            }
          }
        },
        mediciones: { bsonType: "object", description: "Mediciones propias de cada tipo de servicio" },
        evidencias: {
          bsonType: "array",
          minItems: 1,
          maxItems: 10,
          items: {
            bsonType: "object",
            required: ["tipo", "url"],
            properties: {
              tipo: { enum: ["foto", "informe", "acta"] },
              url: { bsonType: "string", pattern: "^https://" },
              descripcion: { bsonType: "string" }
            }
          }
        },
        pagos: {
          bsonType: "array",
          items: {
            bsonType: "object",
            required: ["comprobante", "categoria", "monto"],
            properties: {
              comprobante: { bsonType: "string", pattern: "^F[0-9]{3}-[0-9]+$" },
              categoria: { enum: ["mano de obra", "repuestos", "otros"] },
              monto: { bsonType: "number", minimum: 0.01 }
            }
          }
        },
        conformidad: {
          bsonType: "object",
          required: ["firmado_por", "fecha"],
          properties: {
            firmado_por: { bsonType: "string" },
            cargo: { bsonType: "string" },
            fecha: { bsonType: "date" }
          }
        }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
});

// Colección 3: incidencias (reportes de residentes con seguimiento embebido)
db.createCollection("incidencias", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Incidencia reportada por un residente, propietario o conserje",
      required: ["codigo", "id_edificio", "reportado_por", "categoria", "descripcion", "prioridad", "estado", "fecha_reporte", "seguimiento"],
      properties: {
        codigo: { bsonType: "string", pattern: "^INC-[0-9]{4}-[0-9]{3}$" },
        id_edificio: { bsonType: "int", minimum: 1 },
        edificio: { bsonType: "string" },
        unidad: { bsonType: "string", maxLength: 20 },
        reportado_por: {
          bsonType: "object",
          required: ["nombre", "rol"],
          properties: {
            nombre: { bsonType: "string", minLength: 3 },
            rol: { enum: ["residente", "propietario", "conserje"] }
          }
        },
        categoria: { enum: ["ascensor", "agua", "electricidad", "seguridad", "limpieza", "otros"] },
        descripcion: { bsonType: "string", minLength: 10, maxLength: 500 },
        prioridad: { enum: ["baja", "media", "alta", "urgente"] },
        estado: { enum: ["abierta", "en atención", "resuelta", "cerrada"] },
        fecha_reporte: { bsonType: "date" },
        id_equipo: { bsonType: "int" },
        id_orden: { bsonType: "int" },
        seguimiento: {
          bsonType: "array",
          minItems: 1,
          items: {
            bsonType: "object",
            required: ["fecha", "estado", "comentario"],
            properties: {
              fecha: { bsonType: "date" },
              estado: { enum: ["abierta", "en atención", "resuelta", "cerrada"] },
              comentario: { bsonType: "string", maxLength: 250 },
              usuario: { bsonType: "string" }
            }
          }
        },
        adjuntos: { bsonType: "array", maxItems: 5, items: { bsonType: "string", pattern: "^https://" } },
        etiquetas: { bsonType: "array", uniqueItems: true, items: { bsonType: "string" } }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
});

db.equipos.createIndex({ "plan.proxima_fecha": 1 });
db.equipos.createIndex({ "ubicacion.id_edificio": 1, estado: 1 });
db.reportes_servicio.createIndex({ id_equipo: 1, fecha_finalizacion: -1 });
db.reportes_servicio.createIndex({ "proveedor.id_proveedor": 1 });
db.incidencias.createIndex({ codigo: 1 }, { unique: true });
db.incidencias.createIndex({ id_edificio: 1, estado: 1, prioridad: 1 });
db.incidencias.createIndex({ descripcion: "text" }, { default_language: "spanish" });

printjson(db.getCollectionNames());
