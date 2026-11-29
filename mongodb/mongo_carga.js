use("condotrack");

db.equipos.insertMany([
  {
    _id: 1,
    nombre: "Cisterna",
    tipo: "Agua",
    marca_modelo: "Rotoplas RTP-10000",
    fecha_instalacion: ISODate("2019-02-10T00:00:00Z"),
    estado: "operativo",
    ubicacion: {
      id_edificio: 1,
      edificio: "Residencial Los Olivos",
      distrito: "Los Olivos",
      area: "Sótano"
    },
    plan: {
      id_plan: 1,
      frecuencia: "semestral",
      proxima_fecha: ISODate("2026-10-21T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      capacidad_litros: 10000,
      material: "polietileno"
    },
    ultimos_mantenimientos: [
      {
        id_orden: 2,
        fecha: ISODate("2026-07-10T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Limpieza y desinfección de cisterna",
        costo: 504.39
      }
    ],
    total_mantenimientos: 1,
    gasto_acumulado: 504.39
  },
  {
    _id: 2,
    nombre: "Bomba de agua",
    tipo: "Agua",
    marca_modelo: "Pedrollo CPm 620",
    fecha_instalacion: ISODate("2020-06-18T00:00:00Z"),
    estado: "operativo",
    ubicacion: {
      id_edificio: 1,
      edificio: "Residencial Los Olivos",
      distrito: "Los Olivos",
      area: "Sótano"
    },
    plan: {
      id_plan: 2,
      frecuencia: "trimestral",
      proxima_fecha: ISODate("2026-12-19T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      potencia_hp: 1.5,
      caudal_l_min: 90
    },
    ultimos_mantenimientos: [
      {
        id_orden: 3,
        fecha: ISODate("2026-06-05T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Revisión de bombas de agua",
        costo: 379.39
      }
    ],
    total_mantenimientos: 1,
    gasto_acumulado: 379.39
  },
  {
    _id: 3,
    nombre: "Tablero eléctrico",
    tipo: "Eléctrico",
    marca_modelo: "Schneider Prisma",
    fecha_instalacion: ISODate("2018-11-05T00:00:00Z"),
    estado: "operativo",
    ubicacion: {
      id_edificio: 1,
      edificio: "Residencial Los Olivos",
      distrito: "Los Olivos",
      area: "Sótano"
    },
    plan: {
      id_plan: 3,
      frecuencia: "anual",
      proxima_fecha: ISODate("2027-01-02T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      amperaje_a: 225,
      tension_v: 380
    },
    ultimos_mantenimientos: [
      {
        id_orden: 4,
        fecha: ISODate("2026-07-26T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "ElectroMant Técnicos S.R.L.",
        servicio: "Mantenimiento de tablero eléctrico",
        costo: 782.79
      },
      {
        id_orden: 5,
        fecha: ISODate("2026-05-06T00:00:00Z"),
        tipo: "correctivo",
        proveedor: "ElectroMant Técnicos S.R.L.",
        servicio: "Reparación correctiva",
        costo: 561.11
      }
    ],
    total_mantenimientos: 2,
    gasto_acumulado: 1343.9
  },
  {
    _id: 4,
    nombre: "Ascensor",
    tipo: "Transporte vertical",
    marca_modelo: "Schindler 3300",
    fecha_instalacion: ISODate("2019-08-22T00:00:00Z"),
    estado: "fuera de servicio",
    ubicacion: {
      id_edificio: 1,
      edificio: "Residencial Los Olivos",
      distrito: "Los Olivos",
      area: "Azotea"
    },
    plan: {
      id_plan: 4,
      frecuencia: "mensual",
      proxima_fecha: ISODate("2026-12-19T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      capacidad_kg: 780,
      paradas: 10,
      velocidad_m_s: 1.0
    },
    ultimos_mantenimientos: [
      {
        id_orden: 6,
        fecha: ISODate("2026-07-07T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Ascensores Andinos S.A.C.",
        servicio: "Mantenimiento preventivo de ascensor",
        costo: 944.04
      }
    ],
    total_mantenimientos: 1,
    gasto_acumulado: 944.04
  },
  {
    _id: 5,
    nombre: "Sistema contra incendios",
    tipo: "Seguridad",
    marca_modelo: "Tyco Gabinete Clase III",
    fecha_instalacion: ISODate("2021-01-14T00:00:00Z"),
    estado: "operativo",
    ubicacion: {
      id_edificio: 1,
      edificio: "Residencial Los Olivos",
      distrito: "Los Olivos",
      area: "Lobby"
    },
    plan: {
      id_plan: 5,
      frecuencia: "semestral",
      proxima_fecha: ISODate("2026-11-02T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      gabinetes: 5,
      extintores: 9,
      ultima_prueba_hidrostatica: ISODate("2024-03-15T00:00:00Z")
    },
    ultimos_mantenimientos: [
      {
        id_orden: 7,
        fecha: ISODate("2026-10-05T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Protección Contra Incendios del Perú S.A.C.",
        servicio: "Inspección de sistema contra incendios",
        costo: 1077.19
      }
    ],
    total_mantenimientos: 1,
    gasto_acumulado: 1077.19
  },
  {
    _id: 6,
    nombre: "Cisterna",
    tipo: "Agua",
    marca_modelo: "Rotoplas RTP-10000",
    fecha_instalacion: ISODate("2019-02-10T00:00:00Z"),
    estado: "operativo",
    ubicacion: {
      id_edificio: 2,
      edificio: "Condominio Parque San Martín",
      distrito: "Pueblo Libre",
      area: "Sótano"
    },
    plan: {
      id_plan: 6,
      frecuencia: "semestral",
      proxima_fecha: ISODate("2027-01-08T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      capacidad_litros: 10000,
      material: "polietileno"
    },
    ultimos_mantenimientos: [
      {
        id_orden: 9,
        fecha: ISODate("2026-09-17T00:00:00Z"),
        tipo: "correctivo",
        proveedor: "Juan Pérez Gamarra",
        servicio: "Reparación correctiva",
        costo: 712.19
      }
    ],
    total_mantenimientos: 1,
    gasto_acumulado: 712.19
  },
  {
    _id: 7,
    nombre: "Bomba de agua",
    tipo: "Agua",
    marca_modelo: "Pedrollo CPm 620",
    fecha_instalacion: ISODate("2020-06-18T00:00:00Z"),
    estado: "operativo",
    ubicacion: {
      id_edificio: 2,
      edificio: "Condominio Parque San Martín",
      distrito: "Pueblo Libre",
      area: "Sótano"
    },
    plan: {
      id_plan: 7,
      frecuencia: "trimestral",
      proxima_fecha: ISODate("2026-10-18T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      potencia_hp: 1.5,
      caudal_l_min: 90
    },
    ultimos_mantenimientos: [
      {
        id_orden: 11,
        fecha: ISODate("2026-10-25T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Revisión de bombas de agua",
        costo: 597.36
      },
      {
        id_orden: 10,
        fecha: ISODate("2026-07-18T00:00:00Z"),
        tipo: "correctivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Reparación correctiva",
        costo: 351.15
      }
    ],
    total_mantenimientos: 2,
    gasto_acumulado: 948.51
  },
  {
    _id: 8,
    nombre: "Tablero eléctrico",
    tipo: "Eléctrico",
    marca_modelo: "Schneider Prisma",
    fecha_instalacion: ISODate("2018-11-05T00:00:00Z"),
    estado: "operativo",
    ubicacion: {
      id_edificio: 2,
      edificio: "Condominio Parque San Martín",
      distrito: "Pueblo Libre",
      area: "Sótano"
    },
    plan: {
      id_plan: 8,
      frecuencia: "anual",
      proxima_fecha: ISODate("2026-10-10T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      amperaje_a: 225,
      tension_v: 380
    },
    ultimos_mantenimientos: [
      {
        id_orden: 12,
        fecha: ISODate("2026-10-17T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "ElectroMant Técnicos S.R.L.",
        servicio: "Mantenimiento de tablero eléctrico",
        costo: 721.71
      }
    ],
    total_mantenimientos: 1,
    gasto_acumulado: 721.71
  },
  {
    _id: 9,
    nombre: "Ascensor",
    tipo: "Transporte vertical",
    marca_modelo: "Schindler 3300",
    fecha_instalacion: ISODate("2019-08-22T00:00:00Z"),
    estado: "operativo",
    ubicacion: {
      id_edificio: 2,
      edificio: "Condominio Parque San Martín",
      distrito: "Pueblo Libre",
      area: "Azotea"
    },
    plan: {
      id_plan: 9,
      frecuencia: "mensual",
      proxima_fecha: ISODate("2027-01-14T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      capacidad_kg: 630,
      paradas: 10,
      velocidad_m_s: 1.0
    },
    ultimos_mantenimientos: [
      {
        id_orden: 13,
        fecha: ISODate("2026-10-14T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Juan Pérez Gamarra",
        servicio: "Mantenimiento preventivo de ascensor",
        costo: 1037.02
      },
      {
        id_orden: 14,
        fecha: ISODate("2026-06-22T00:00:00Z"),
        tipo: "correctivo",
        proveedor: "Juan Pérez Gamarra",
        servicio: "Reparación correctiva",
        costo: 1070.39
      }
    ],
    total_mantenimientos: 2,
    gasto_acumulado: 2107.41
  },
  {
    _id: 10,
    nombre: "Sistema contra incendios",
    tipo: "Seguridad",
    marca_modelo: "Tyco Gabinete Clase III",
    fecha_instalacion: ISODate("2021-01-14T00:00:00Z"),
    estado: "en mantenimiento",
    ubicacion: {
      id_edificio: 2,
      edificio: "Condominio Parque San Martín",
      distrito: "Pueblo Libre",
      area: "Lobby"
    },
    plan: {
      id_plan: 10,
      frecuencia: "semestral",
      proxima_fecha: ISODate("2026-10-18T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      gabinetes: 4,
      extintores: 10,
      ultima_prueba_hidrostatica: ISODate("2024-03-15T00:00:00Z")
    },
    ultimos_mantenimientos: [],
    total_mantenimientos: 0,
    gasto_acumulado: 0
  },
  {
    _id: 11,
    nombre: "Cisterna",
    tipo: "Agua",
    marca_modelo: "Rotoplas RTP-10000",
    fecha_instalacion: ISODate("2019-02-10T00:00:00Z"),
    estado: "operativo",
    ubicacion: {
      id_edificio: 3,
      edificio: "Torre Miraflores Park",
      distrito: "Miraflores",
      area: "Sótano"
    },
    plan: {
      id_plan: 11,
      frecuencia: "semestral",
      proxima_fecha: ISODate("2026-10-19T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      capacidad_litros: 10000,
      material: "polietileno"
    },
    ultimos_mantenimientos: [
      {
        id_orden: 17,
        fecha: ISODate("2026-07-07T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Limpieza y desinfección de cisterna",
        costo: 481.54
      }
    ],
    total_mantenimientos: 1,
    gasto_acumulado: 481.54
  },
  {
    _id: 12,
    nombre: "Bomba de agua",
    tipo: "Agua",
    marca_modelo: "Pedrollo CPm 620",
    fecha_instalacion: ISODate("2020-06-18T00:00:00Z"),
    estado: "operativo",
    ubicacion: {
      id_edificio: 3,
      edificio: "Torre Miraflores Park",
      distrito: "Miraflores",
      area: "Sótano"
    },
    plan: {
      id_plan: 12,
      frecuencia: "trimestral",
      proxima_fecha: ISODate("2027-01-10T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      potencia_hp: 1.5,
      caudal_l_min: 90
    },
    ultimos_mantenimientos: [
      {
        id_orden: 18,
        fecha: ISODate("2026-07-25T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Revisión de bombas de agua",
        costo: 527.04
      }
    ],
    total_mantenimientos: 1,
    gasto_acumulado: 527.04
  },
  {
    _id: 13,
    nombre: "Tablero eléctrico",
    tipo: "Eléctrico",
    marca_modelo: "Schneider Prisma",
    fecha_instalacion: ISODate("2018-11-05T00:00:00Z"),
    estado: "operativo",
    ubicacion: {
      id_edificio: 3,
      edificio: "Torre Miraflores Park",
      distrito: "Miraflores",
      area: "Sótano"
    },
    plan: {
      id_plan: 13,
      frecuencia: "anual",
      proxima_fecha: ISODate("2026-12-27T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      amperaje_a: 225,
      tension_v: 380
    },
    ultimos_mantenimientos: [
      {
        id_orden: 19,
        fecha: ISODate("2026-08-10T00:00:00Z"),
        tipo: "correctivo",
        proveedor: "ElectroMant Técnicos S.R.L.",
        servicio: "Reparación correctiva",
        costo: 917.98
      },
      {
        id_orden: 20,
        fecha: ISODate("2026-06-24T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "ElectroMant Técnicos S.R.L.",
        servicio: "Mantenimiento de tablero eléctrico",
        costo: 566.6
      }
    ],
    total_mantenimientos: 2,
    gasto_acumulado: 1484.58
  },
  {
    _id: 14,
    nombre: "Ascensor",
    tipo: "Transporte vertical",
    marca_modelo: "Schindler 3300",
    fecha_instalacion: ISODate("2019-08-22T00:00:00Z"),
    estado: "operativo",
    ubicacion: {
      id_edificio: 3,
      edificio: "Torre Miraflores Park",
      distrito: "Miraflores",
      area: "Azotea"
    },
    plan: {
      id_plan: 14,
      frecuencia: "mensual",
      proxima_fecha: ISODate("2026-12-06T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      capacidad_kg: 930,
      paradas: 10,
      velocidad_m_s: 1.0
    },
    ultimos_mantenimientos: [
      {
        id_orden: 21,
        fecha: ISODate("2026-09-08T00:00:00Z"),
        tipo: "correctivo",
        proveedor: "Ascensores Andinos S.A.C.",
        servicio: "Reparación correctiva",
        costo: 601.92
      }
    ],
    total_mantenimientos: 1,
    gasto_acumulado: 601.92
  },
  {
    _id: 15,
    nombre: "Sistema contra incendios",
    tipo: "Seguridad",
    marca_modelo: "Tyco Gabinete Clase III",
    fecha_instalacion: ISODate("2021-01-14T00:00:00Z"),
    estado: "operativo",
    ubicacion: {
      id_edificio: 3,
      edificio: "Torre Miraflores Park",
      distrito: "Miraflores",
      area: "Lobby"
    },
    plan: {
      id_plan: 15,
      frecuencia: "semestral",
      proxima_fecha: ISODate("2027-01-04T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      gabinetes: 3,
      extintores: 11,
      ultima_prueba_hidrostatica: ISODate("2024-03-15T00:00:00Z")
    },
    ultimos_mantenimientos: [
      {
        id_orden: 22,
        fecha: ISODate("2026-08-20T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Protección Contra Incendios del Perú S.A.C.",
        servicio: "Inspección de sistema contra incendios",
        costo: 1452.5
      },
      {
        id_orden: 23,
        fecha: ISODate("2026-06-25T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Protección Contra Incendios del Perú S.A.C.",
        servicio: "Inspección de sistema contra incendios",
        costo: 1370.45
      }
    ],
    total_mantenimientos: 2,
    gasto_acumulado: 2822.95
  },
  {
    _id: 16,
    nombre: "Cisterna",
    tipo: "Agua",
    marca_modelo: "Rotoplas RTP-10000",
    fecha_instalacion: ISODate("2019-02-10T00:00:00Z"),
    estado: "operativo",
    ubicacion: {
      id_edificio: 4,
      edificio: "Edificio Las Palmeras",
      distrito: "San Borja",
      area: "Sótano"
    },
    plan: {
      id_plan: 16,
      frecuencia: "semestral",
      proxima_fecha: ISODate("2026-12-19T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      capacidad_litros: 10000,
      material: "polietileno"
    },
    ultimos_mantenimientos: [
      {
        id_orden: 24,
        fecha: ISODate("2026-10-24T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Limpieza y desinfección de cisterna",
        costo: 435.97
      }
    ],
    total_mantenimientos: 1,
    gasto_acumulado: 435.97
  },
  {
    _id: 17,
    nombre: "Bomba de agua",
    tipo: "Agua",
    marca_modelo: "Pedrollo CPm 620",
    fecha_instalacion: ISODate("2020-06-18T00:00:00Z"),
    estado: "operativo",
    ubicacion: {
      id_edificio: 4,
      edificio: "Edificio Las Palmeras",
      distrito: "San Borja",
      area: "Sótano"
    },
    plan: {
      id_plan: 17,
      frecuencia: "trimestral",
      proxima_fecha: ISODate("2026-12-07T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      potencia_hp: 1.5,
      caudal_l_min: 90
    },
    ultimos_mantenimientos: [
      {
        id_orden: 26,
        fecha: ISODate("2026-08-23T00:00:00Z"),
        tipo: "correctivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Reparación correctiva",
        costo: 363.86
      }
    ],
    total_mantenimientos: 1,
    gasto_acumulado: 363.86
  },
  {
    _id: 18,
    nombre: "Tablero eléctrico",
    tipo: "Eléctrico",
    marca_modelo: "Schneider Prisma",
    fecha_instalacion: ISODate("2018-11-05T00:00:00Z"),
    estado: "operativo",
    ubicacion: {
      id_edificio: 4,
      edificio: "Edificio Las Palmeras",
      distrito: "San Borja",
      area: "Sótano"
    },
    plan: {
      id_plan: 18,
      frecuencia: "anual",
      proxima_fecha: ISODate("2027-01-12T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      amperaje_a: 225,
      tension_v: 380
    },
    ultimos_mantenimientos: [
      {
        id_orden: 27,
        fecha: ISODate("2026-06-17T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "ElectroMant Técnicos S.R.L.",
        servicio: "Mantenimiento de tablero eléctrico",
        costo: 595.91
      }
    ],
    total_mantenimientos: 1,
    gasto_acumulado: 595.91
  },
  {
    _id: 19,
    nombre: "Ascensor",
    tipo: "Transporte vertical",
    marca_modelo: "Schindler 3300",
    fecha_instalacion: ISODate("2019-08-22T00:00:00Z"),
    estado: "operativo",
    ubicacion: {
      id_edificio: 4,
      edificio: "Edificio Las Palmeras",
      distrito: "San Borja",
      area: "Azotea"
    },
    plan: {
      id_plan: 19,
      frecuencia: "mensual",
      proxima_fecha: ISODate("2026-10-18T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      capacidad_kg: 780,
      paradas: 10,
      velocidad_m_s: 1.0
    },
    ultimos_mantenimientos: [
      {
        id_orden: 29,
        fecha: ISODate("2026-05-14T00:00:00Z"),
        tipo: "correctivo",
        proveedor: "Ascensores Andinos S.A.C.",
        servicio: "Reparación correctiva",
        costo: 615.4
      },
      {
        id_orden: 28,
        fecha: ISODate("2026-05-06T00:00:00Z"),
        tipo: "correctivo",
        proveedor: "Juan Pérez Gamarra",
        servicio: "Reparación correctiva",
        costo: 677.5
      }
    ],
    total_mantenimientos: 2,
    gasto_acumulado: 1292.9
  },
  {
    _id: 20,
    nombre: "Sistema contra incendios",
    tipo: "Seguridad",
    marca_modelo: "Tyco Gabinete Clase III",
    fecha_instalacion: ISODate("2021-01-14T00:00:00Z"),
    estado: "operativo",
    ubicacion: {
      id_edificio: 4,
      edificio: "Edificio Las Palmeras",
      distrito: "San Borja",
      area: "Lobby"
    },
    plan: {
      id_plan: 20,
      frecuencia: "semestral",
      proxima_fecha: ISODate("2026-12-03T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      gabinetes: 5,
      extintores: 8,
      ultima_prueba_hidrostatica: ISODate("2024-03-15T00:00:00Z")
    },
    ultimos_mantenimientos: [
      {
        id_orden: 30,
        fecha: ISODate("2026-06-22T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Protección Contra Incendios del Perú S.A.C.",
        servicio: "Inspección de sistema contra incendios",
        costo: 815.78
      }
    ],
    total_mantenimientos: 1,
    gasto_acumulado: 815.78
  },
  {
    _id: 21,
    nombre: "Cisterna",
    tipo: "Agua",
    marca_modelo: "Rotoplas RTP-10000",
    fecha_instalacion: ISODate("2019-02-10T00:00:00Z"),
    estado: "operativo",
    ubicacion: {
      id_edificio: 5,
      edificio: "Condominio Villa Surco",
      distrito: "Santiago de Surco",
      area: "Sótano"
    },
    plan: {
      id_plan: 21,
      frecuencia: "semestral",
      proxima_fecha: ISODate("2027-01-19T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      capacidad_litros: 10000,
      material: "polietileno"
    },
    ultimos_mantenimientos: [
      {
        id_orden: 31,
        fecha: ISODate("2026-07-22T00:00:00Z"),
        tipo: "correctivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Reparación correctiva",
        costo: 776.5
      }
    ],
    total_mantenimientos: 1,
    gasto_acumulado: 776.5
  },
  {
    _id: 22,
    nombre: "Bomba de agua",
    tipo: "Agua",
    marca_modelo: "Pedrollo CPm 620",
    fecha_instalacion: ISODate("2020-06-18T00:00:00Z"),
    estado: "operativo",
    ubicacion: {
      id_edificio: 5,
      edificio: "Condominio Villa Surco",
      distrito: "Santiago de Surco",
      area: "Sótano"
    },
    plan: {
      id_plan: 22,
      frecuencia: "trimestral",
      proxima_fecha: ISODate("2026-10-20T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      potencia_hp: 1.5,
      caudal_l_min: 90
    },
    ultimos_mantenimientos: [
      {
        id_orden: 33,
        fecha: ISODate("2026-06-06T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Revisión de bombas de agua",
        costo: 329.62
      }
    ],
    total_mantenimientos: 1,
    gasto_acumulado: 329.62
  },
  {
    _id: 23,
    nombre: "Tablero eléctrico",
    tipo: "Eléctrico",
    marca_modelo: "Schneider Prisma",
    fecha_instalacion: ISODate("2018-11-05T00:00:00Z"),
    estado: "operativo",
    ubicacion: {
      id_edificio: 5,
      edificio: "Condominio Villa Surco",
      distrito: "Santiago de Surco",
      area: "Sótano"
    },
    plan: {
      id_plan: 23,
      frecuencia: "anual",
      proxima_fecha: ISODate("2026-10-16T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      amperaje_a: 225,
      tension_v: 380
    },
    ultimos_mantenimientos: [
      {
        id_orden: 35,
        fecha: ISODate("2026-09-14T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Juan Pérez Gamarra",
        servicio: "Mantenimiento de tablero eléctrico",
        costo: 719.88
      },
      {
        id_orden: 34,
        fecha: ISODate("2026-08-25T00:00:00Z"),
        tipo: "correctivo",
        proveedor: "ElectroMant Técnicos S.R.L.",
        servicio: "Reparación correctiva",
        costo: 527.14
      }
    ],
    total_mantenimientos: 2,
    gasto_acumulado: 1247.02
  },
  {
    _id: 24,
    nombre: "Ascensor",
    tipo: "Transporte vertical",
    marca_modelo: "Schindler 3300",
    fecha_instalacion: ISODate("2019-08-22T00:00:00Z"),
    estado: "en mantenimiento",
    ubicacion: {
      id_edificio: 5,
      edificio: "Condominio Villa Surco",
      distrito: "Santiago de Surco",
      area: "Azotea"
    },
    plan: {
      id_plan: 24,
      frecuencia: "mensual",
      proxima_fecha: ISODate("2027-01-22T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      capacidad_kg: 630,
      paradas: 10,
      velocidad_m_s: 1.0
    },
    ultimos_mantenimientos: [
      {
        id_orden: 36,
        fecha: ISODate("2026-05-27T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Ascensores Andinos S.A.C.",
        servicio: "Mantenimiento preventivo de ascensor",
        costo: 1005.45
      }
    ],
    total_mantenimientos: 1,
    gasto_acumulado: 1005.45
  },
  {
    _id: 25,
    nombre: "Sistema contra incendios",
    tipo: "Seguridad",
    marca_modelo: "Tyco Gabinete Clase III",
    fecha_instalacion: ISODate("2021-01-14T00:00:00Z"),
    estado: "operativo",
    ubicacion: {
      id_edificio: 5,
      edificio: "Condominio Villa Surco",
      distrito: "Santiago de Surco",
      area: "Lobby"
    },
    plan: {
      id_plan: 25,
      frecuencia: "semestral",
      proxima_fecha: ISODate("2026-12-14T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      gabinetes: 4,
      extintores: 9,
      ultima_prueba_hidrostatica: ISODate("2024-03-15T00:00:00Z")
    },
    ultimos_mantenimientos: [
      {
        id_orden: 38,
        fecha: ISODate("2026-07-27T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Protección Contra Incendios del Perú S.A.C.",
        servicio: "Inspección de sistema contra incendios",
        costo: 1481.6
      }
    ],
    total_mantenimientos: 1,
    gasto_acumulado: 1481.6
  }
]);

db.reportes_servicio.insertMany([
  {
    id_orden: 2,
    id_equipo: 1,
    equipo: "Cisterna",
    edificio: "Residencial Los Olivos",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Limpieza y desinfección de cisterna",
    fecha_finalizacion: ISODate("2026-07-10T00:00:00Z"),
    tecnico: {
      nombre: "Pedro Quispe",
      telefono: "987002742"
    },
    checklist: [
      {
        item: "Vaciado",
        resultado: "conforme"
      },
      {
        item: "Limpieza de paredes",
        resultado: "conforme"
      },
      {
        item: "Desinfección con cloro",
        resultado: "observado",
        observacion: "Requiere ajuste en próxima visita"
      },
      {
        item: "Tapa hermética",
        resultado: "conforme"
      },
      {
        item: "Análisis de cloro residual",
        resultado: "observado",
        observacion: "Desgaste visible, programar cambio"
      }
    ],
    mediciones: {
      cloro_residual_ppm: 0.63
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_2/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_2/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1001",
        categoria: "mano de obra",
        monto: 504.39
      }
    ],
    conformidad: {
      firmado_por: "Conserje Olivos",
      cargo: "conserje",
      fecha: ISODate("2026-07-10T00:00:00Z")
    }
  },
  {
    id_orden: 3,
    id_equipo: 2,
    equipo: "Bomba de agua",
    edificio: "Residencial Los Olivos",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Revisión de bombas de agua",
    fecha_finalizacion: ISODate("2026-06-05T00:00:00Z"),
    tecnico: {
      nombre: "Pedro Quispe",
      telefono: "987004113"
    },
    checklist: [
      {
        item: "Sellos mecánicos",
        resultado: "conforme"
      },
      {
        item: "Rodamientos",
        resultado: "conforme"
      },
      {
        item: "Presostato",
        resultado: "conforme"
      },
      {
        item: "Ruido y vibración",
        resultado: "conforme"
      }
    ],
    mediciones: {
      presion_psi: 50,
      amperaje_a: 6.3
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_3/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_3/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1002",
        categoria: "mano de obra",
        monto: 379.39
      }
    ],
    conformidad: {
      firmado_por: "Conserje Olivos",
      cargo: "conserje",
      fecha: ISODate("2026-06-05T00:00:00Z")
    }
  },
  {
    id_orden: 4,
    id_equipo: 3,
    equipo: "Tablero eléctrico",
    edificio: "Residencial Los Olivos",
    proveedor: {
      id_proveedor: 4,
      razon_social: "ElectroMant Técnicos S.R.L.",
      ruc: "20534567894"
    },
    tipo_servicio: "Mantenimiento de tablero eléctrico",
    fecha_finalizacion: ISODate("2026-07-26T00:00:00Z"),
    tecnico: {
      nombre: "Raúl Chávez",
      telefono: "987005484"
    },
    checklist: [
      {
        item: "Ajuste de borneras",
        resultado: "conforme"
      },
      {
        item: "Termografía",
        resultado: "observado",
        observacion: "Se recomienda reemplazo en 3 meses"
      },
      {
        item: "Interruptores diferenciales",
        resultado: "conforme"
      },
      {
        item: "Puesta a tierra",
        resultado: "no aplica"
      }
    ],
    mediciones: {
      temperatura_max_c: 42,
      resistencia_tierra_ohm: 4.6
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_4/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_4/despues.jpg",
        descripcion: "Trabajo terminado"
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_4/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1003",
        categoria: "mano de obra",
        monto: 620.12
      },
      {
        comprobante: "F001-1004",
        categoria: "repuestos",
        monto: 162.67
      }
    ],
    conformidad: {
      firmado_por: "Conserje Olivos",
      cargo: "conserje",
      fecha: ISODate("2026-07-26T00:00:00Z")
    }
  },
  {
    id_orden: 5,
    id_equipo: 3,
    equipo: "Tablero eléctrico",
    edificio: "Residencial Los Olivos",
    proveedor: {
      id_proveedor: 4,
      razon_social: "ElectroMant Técnicos S.R.L.",
      ruc: "20534567894"
    },
    tipo_servicio: "Reparación correctiva",
    fecha_finalizacion: ISODate("2026-05-06T00:00:00Z"),
    tecnico: {
      nombre: "Raúl Chávez",
      telefono: "987006855"
    },
    checklist: [
      {
        item: "Diagnóstico de falla",
        resultado: "conforme"
      },
      {
        item: "Cambio de pieza",
        resultado: "conforme"
      },
      {
        item: "Prueba de funcionamiento",
        resultado: "conforme"
      }
    ],
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_5/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_5/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1005",
        categoria: "mano de obra",
        monto: 561.11
      }
    ],
    conformidad: {
      firmado_por: "Conserje Olivos",
      cargo: "conserje",
      fecha: ISODate("2026-05-06T00:00:00Z")
    }
  },
  {
    id_orden: 6,
    id_equipo: 4,
    equipo: "Ascensor",
    edificio: "Residencial Los Olivos",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-07-07T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987008226"
    },
    checklist: [
      {
        item: "Frenos",
        resultado: "conforme"
      },
      {
        item: "Cables de tracción",
        resultado: "conforme"
      },
      {
        item: "Puertas de cabina",
        resultado: "conforme"
      },
      {
        item: "Botonera",
        resultado: "conforme"
      },
      {
        item: "Prueba de paracaídas",
        resultado: "conforme"
      }
    ],
    mediciones: {
      nivelacion_mm: 3
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_6/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_6/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1006",
        categoria: "mano de obra",
        monto: 623.98
      },
      {
        comprobante: "F001-1007",
        categoria: "repuestos",
        monto: 320.06
      }
    ],
    conformidad: {
      firmado_por: "Conserje Olivos",
      cargo: "conserje",
      fecha: ISODate("2026-07-07T00:00:00Z")
    }
  },
  {
    id_orden: 7,
    id_equipo: 5,
    equipo: "Sistema contra incendios",
    edificio: "Residencial Los Olivos",
    proveedor: {
      id_proveedor: 3,
      razon_social: "Protección Contra Incendios del Perú S.A.C.",
      ruc: "20523698743"
    },
    tipo_servicio: "Inspección de sistema contra incendios",
    fecha_finalizacion: ISODate("2026-10-05T00:00:00Z"),
    tecnico: {
      nombre: "Miguel Torres",
      telefono: "987009597"
    },
    checklist: [
      {
        item: "Presión de red",
        resultado: "conforme"
      },
      {
        item: "Mangueras",
        resultado: "conforme"
      },
      {
        item: "Extintores",
        resultado: "conforme"
      },
      {
        item: "Señalización",
        resultado: "conforme"
      },
      {
        item: "Luces de emergencia",
        resultado: "conforme"
      }
    ],
    mediciones: {
      presion_red_psi: 90
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_7/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_7/despues.jpg",
        descripcion: "Trabajo terminado"
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_7/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1008",
        categoria: "mano de obra",
        monto: 1077.19
      }
    ],
    conformidad: {
      firmado_por: "Conserje Olivos",
      cargo: "conserje",
      fecha: ISODate("2026-10-05T00:00:00Z")
    }
  },
  {
    id_orden: 9,
    id_equipo: 6,
    equipo: "Cisterna",
    edificio: "Condominio Parque San Martín",
    proveedor: {
      id_proveedor: 5,
      razon_social: "Juan Pérez Gamarra",
      ruc: "10456789125"
    },
    tipo_servicio: "Reparación correctiva",
    fecha_finalizacion: ISODate("2026-09-17T00:00:00Z"),
    tecnico: {
      nombre: "Jorge Vílchez",
      telefono: "987012339"
    },
    checklist: [
      {
        item: "Diagnóstico de falla",
        resultado: "conforme"
      },
      {
        item: "Cambio de pieza",
        resultado: "conforme"
      },
      {
        item: "Prueba de funcionamiento",
        resultado: "conforme"
      }
    ],
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_9/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_9/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1009",
        categoria: "mano de obra",
        monto: 500.0
      },
      {
        comprobante: "F001-1010",
        categoria: "repuestos",
        monto: 212.19
      }
    ],
    conformidad: {
      firmado_por: "Conserje Martín",
      cargo: "conserje",
      fecha: ISODate("2026-09-17T00:00:00Z")
    }
  },
  {
    id_orden: 10,
    id_equipo: 7,
    equipo: "Bomba de agua",
    edificio: "Condominio Parque San Martín",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Reparación correctiva",
    fecha_finalizacion: ISODate("2026-07-18T00:00:00Z"),
    tecnico: {
      nombre: "Pedro Quispe",
      telefono: "987013710"
    },
    checklist: [
      {
        item: "Diagnóstico de falla",
        resultado: "no aplica"
      },
      {
        item: "Cambio de pieza",
        resultado: "no aplica"
      },
      {
        item: "Prueba de funcionamiento",
        resultado: "observado",
        observacion: "Se recomienda reemplazo en 3 meses"
      }
    ],
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_10/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_10/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1011",
        categoria: "mano de obra",
        monto: 351.15
      }
    ],
    conformidad: {
      firmado_por: "Conserje Martín",
      cargo: "conserje",
      fecha: ISODate("2026-07-18T00:00:00Z")
    }
  },
  {
    id_orden: 11,
    id_equipo: 7,
    equipo: "Bomba de agua",
    edificio: "Condominio Parque San Martín",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Revisión de bombas de agua",
    fecha_finalizacion: ISODate("2026-10-25T00:00:00Z"),
    tecnico: {
      nombre: "Pedro Quispe",
      telefono: "987015081"
    },
    checklist: [
      {
        item: "Sellos mecánicos",
        resultado: "conforme"
      },
      {
        item: "Rodamientos",
        resultado: "conforme"
      },
      {
        item: "Presostato",
        resultado: "conforme"
      },
      {
        item: "Ruido y vibración",
        resultado: "conforme"
      }
    ],
    mediciones: {
      presion_psi: 55,
      amperaje_a: 7.5
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_11/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_11/despues.jpg",
        descripcion: "Trabajo terminado"
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_11/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1012",
        categoria: "mano de obra",
        monto: 390.93
      },
      {
        comprobante: "F001-1013",
        categoria: "repuestos",
        monto: 206.43
      }
    ],
    conformidad: {
      firmado_por: "Conserje Martín",
      cargo: "conserje",
      fecha: ISODate("2026-10-25T00:00:00Z")
    }
  },
  {
    id_orden: 12,
    id_equipo: 8,
    equipo: "Tablero eléctrico",
    edificio: "Condominio Parque San Martín",
    proveedor: {
      id_proveedor: 4,
      razon_social: "ElectroMant Técnicos S.R.L.",
      ruc: "20534567894"
    },
    tipo_servicio: "Mantenimiento de tablero eléctrico",
    fecha_finalizacion: ISODate("2026-10-17T00:00:00Z"),
    tecnico: {
      nombre: "Raúl Chávez",
      telefono: "987016452"
    },
    checklist: [
      {
        item: "Ajuste de borneras",
        resultado: "conforme"
      },
      {
        item: "Termografía",
        resultado: "observado",
        observacion: "Requiere ajuste en próxima visita"
      },
      {
        item: "Interruptores diferenciales",
        resultado: "conforme"
      },
      {
        item: "Puesta a tierra",
        resultado: "conforme"
      }
    ],
    mediciones: {
      temperatura_max_c: 55,
      resistencia_tierra_ohm: 2.0
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_12/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_12/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1014",
        categoria: "mano de obra",
        monto: 508.29
      },
      {
        comprobante: "F001-1015",
        categoria: "repuestos",
        monto: 213.42
      }
    ],
    conformidad: {
      firmado_por: "Conserje Martín",
      cargo: "conserje",
      fecha: ISODate("2026-10-17T00:00:00Z")
    }
  },
  {
    id_orden: 13,
    id_equipo: 9,
    equipo: "Ascensor",
    edificio: "Condominio Parque San Martín",
    proveedor: {
      id_proveedor: 5,
      razon_social: "Juan Pérez Gamarra",
      ruc: "10456789125"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-10-14T00:00:00Z"),
    tecnico: {
      nombre: "Jorge Vílchez",
      telefono: "987017823"
    },
    checklist: [
      {
        item: "Frenos",
        resultado: "conforme"
      },
      {
        item: "Cables de tracción",
        resultado: "observado",
        observacion: "Requiere ajuste en próxima visita"
      },
      {
        item: "Puertas de cabina",
        resultado: "conforme"
      },
      {
        item: "Botonera",
        resultado: "conforme"
      },
      {
        item: "Prueba de paracaídas",
        resultado: "conforme"
      }
    ],
    mediciones: {
      nivelacion_mm: 5
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_13/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_13/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1016",
        categoria: "mano de obra",
        monto: 650.86
      },
      {
        comprobante: "F001-1017",
        categoria: "repuestos",
        monto: 386.16
      }
    ],
    conformidad: {
      firmado_por: "Conserje Martín",
      cargo: "conserje",
      fecha: ISODate("2026-10-14T00:00:00Z")
    }
  },
  {
    id_orden: 14,
    id_equipo: 9,
    equipo: "Ascensor",
    edificio: "Condominio Parque San Martín",
    proveedor: {
      id_proveedor: 5,
      razon_social: "Juan Pérez Gamarra",
      ruc: "10456789125"
    },
    tipo_servicio: "Reparación correctiva",
    fecha_finalizacion: ISODate("2026-06-22T00:00:00Z"),
    tecnico: {
      nombre: "Jorge Vílchez",
      telefono: "987019194"
    },
    checklist: [
      {
        item: "Diagnóstico de falla",
        resultado: "conforme"
      },
      {
        item: "Cambio de pieza",
        resultado: "conforme"
      },
      {
        item: "Prueba de funcionamiento",
        resultado: "conforme"
      }
    ],
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_14/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_14/despues.jpg",
        descripcion: "Trabajo terminado"
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_14/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1018",
        categoria: "mano de obra",
        monto: 704.0
      },
      {
        comprobante: "F001-1019",
        categoria: "repuestos",
        monto: 366.39
      }
    ],
    conformidad: {
      firmado_por: "Conserje Martín",
      cargo: "conserje",
      fecha: ISODate("2026-06-22T00:00:00Z")
    }
  },
  {
    id_orden: 17,
    id_equipo: 11,
    equipo: "Cisterna",
    edificio: "Torre Miraflores Park",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Limpieza y desinfección de cisterna",
    fecha_finalizacion: ISODate("2026-07-07T00:00:00Z"),
    tecnico: {
      nombre: "Pedro Quispe",
      telefono: "987023307"
    },
    checklist: [
      {
        item: "Vaciado",
        resultado: "conforme"
      },
      {
        item: "Limpieza de paredes",
        resultado: "conforme"
      },
      {
        item: "Desinfección con cloro",
        resultado: "no aplica"
      },
      {
        item: "Tapa hermética",
        resultado: "conforme"
      },
      {
        item: "Análisis de cloro residual",
        resultado: "conforme"
      }
    ],
    mediciones: {
      cloro_residual_ppm: 0.67
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_17/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_17/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1020",
        categoria: "mano de obra",
        monto: 481.54
      }
    ],
    conformidad: {
      firmado_por: "Conserje Park",
      cargo: "conserje",
      fecha: ISODate("2026-07-07T00:00:00Z")
    }
  },
  {
    id_orden: 18,
    id_equipo: 12,
    equipo: "Bomba de agua",
    edificio: "Torre Miraflores Park",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Revisión de bombas de agua",
    fecha_finalizacion: ISODate("2026-07-25T00:00:00Z"),
    tecnico: {
      nombre: "Pedro Quispe",
      telefono: "987024678"
    },
    checklist: [
      {
        item: "Sellos mecánicos",
        resultado: "conforme"
      },
      {
        item: "Rodamientos",
        resultado: "conforme"
      },
      {
        item: "Presostato",
        resultado: "conforme"
      },
      {
        item: "Ruido y vibración",
        resultado: "conforme"
      }
    ],
    mediciones: {
      presion_psi: 55,
      amperaje_a: 6.4
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_18/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_18/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1021",
        categoria: "mano de obra",
        monto: 402.64
      },
      {
        comprobante: "F001-1022",
        categoria: "repuestos",
        monto: 124.4
      }
    ],
    conformidad: {
      firmado_por: "Conserje Park",
      cargo: "conserje",
      fecha: ISODate("2026-07-25T00:00:00Z")
    }
  },
  {
    id_orden: 19,
    id_equipo: 13,
    equipo: "Tablero eléctrico",
    edificio: "Torre Miraflores Park",
    proveedor: {
      id_proveedor: 4,
      razon_social: "ElectroMant Técnicos S.R.L.",
      ruc: "20534567894"
    },
    tipo_servicio: "Reparación correctiva",
    fecha_finalizacion: ISODate("2026-08-10T00:00:00Z"),
    tecnico: {
      nombre: "Raúl Chávez",
      telefono: "987026049"
    },
    checklist: [
      {
        item: "Diagnóstico de falla",
        resultado: "conforme"
      },
      {
        item: "Cambio de pieza",
        resultado: "no aplica"
      },
      {
        item: "Prueba de funcionamiento",
        resultado: "conforme"
      }
    ],
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_19/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_19/despues.jpg",
        descripcion: "Trabajo terminado"
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_19/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1023",
        categoria: "mano de obra",
        monto: 612.4
      },
      {
        comprobante: "F001-1024",
        categoria: "repuestos",
        monto: 305.58
      }
    ],
    conformidad: {
      firmado_por: "Conserje Park",
      cargo: "conserje",
      fecha: ISODate("2026-08-10T00:00:00Z")
    }
  },
  {
    id_orden: 20,
    id_equipo: 13,
    equipo: "Tablero eléctrico",
    edificio: "Torre Miraflores Park",
    proveedor: {
      id_proveedor: 4,
      razon_social: "ElectroMant Técnicos S.R.L.",
      ruc: "20534567894"
    },
    tipo_servicio: "Mantenimiento de tablero eléctrico",
    fecha_finalizacion: ISODate("2026-06-24T00:00:00Z"),
    tecnico: {
      nombre: "Raúl Chávez",
      telefono: "987027420"
    },
    checklist: [
      {
        item: "Ajuste de borneras",
        resultado: "conforme"
      },
      {
        item: "Termografía",
        resultado: "conforme"
      },
      {
        item: "Interruptores diferenciales",
        resultado: "conforme"
      },
      {
        item: "Puesta a tierra",
        resultado: "no aplica"
      }
    ],
    mediciones: {
      temperatura_max_c: 38,
      resistencia_tierra_ohm: 3.1
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_20/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_20/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1025",
        categoria: "mano de obra",
        monto: 566.6
      }
    ],
    conformidad: {
      firmado_por: "Conserje Park",
      cargo: "conserje",
      fecha: ISODate("2026-06-24T00:00:00Z")
    }
  },
  {
    id_orden: 21,
    id_equipo: 14,
    equipo: "Ascensor",
    edificio: "Torre Miraflores Park",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Reparación correctiva",
    fecha_finalizacion: ISODate("2026-09-08T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987028791"
    },
    checklist: [
      {
        item: "Diagnóstico de falla",
        resultado: "no aplica"
      },
      {
        item: "Cambio de pieza",
        resultado: "observado",
        observacion: "Requiere ajuste en próxima visita"
      },
      {
        item: "Prueba de funcionamiento",
        resultado: "no aplica"
      }
    ],
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_21/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_21/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1026",
        categoria: "mano de obra",
        monto: 601.92
      }
    ],
    conformidad: {
      firmado_por: "Conserje Park",
      cargo: "conserje",
      fecha: ISODate("2026-09-08T00:00:00Z")
    }
  },
  {
    id_orden: 22,
    id_equipo: 15,
    equipo: "Sistema contra incendios",
    edificio: "Torre Miraflores Park",
    proveedor: {
      id_proveedor: 3,
      razon_social: "Protección Contra Incendios del Perú S.A.C.",
      ruc: "20523698743"
    },
    tipo_servicio: "Inspección de sistema contra incendios",
    fecha_finalizacion: ISODate("2026-08-20T00:00:00Z"),
    tecnico: {
      nombre: "Miguel Torres",
      telefono: "987030162"
    },
    checklist: [
      {
        item: "Presión de red",
        resultado: "conforme"
      },
      {
        item: "Mangueras",
        resultado: "conforme"
      },
      {
        item: "Extintores",
        resultado: "no aplica"
      },
      {
        item: "Señalización",
        resultado: "conforme"
      },
      {
        item: "Luces de emergencia",
        resultado: "conforme"
      }
    ],
    mediciones: {
      presion_red_psi: 90
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_22/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_22/despues.jpg",
        descripcion: "Trabajo terminado"
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_22/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1027",
        categoria: "mano de obra",
        monto: 1004.89
      },
      {
        comprobante: "F001-1028",
        categoria: "repuestos",
        monto: 447.61
      }
    ],
    conformidad: {
      firmado_por: "Conserje Park",
      cargo: "conserje",
      fecha: ISODate("2026-08-20T00:00:00Z")
    }
  },
  {
    id_orden: 23,
    id_equipo: 15,
    equipo: "Sistema contra incendios",
    edificio: "Torre Miraflores Park",
    proveedor: {
      id_proveedor: 3,
      razon_social: "Protección Contra Incendios del Perú S.A.C.",
      ruc: "20523698743"
    },
    tipo_servicio: "Inspección de sistema contra incendios",
    fecha_finalizacion: ISODate("2026-06-25T00:00:00Z"),
    tecnico: {
      nombre: "Miguel Torres",
      telefono: "987031533"
    },
    checklist: [
      {
        item: "Presión de red",
        resultado: "no aplica"
      },
      {
        item: "Mangueras",
        resultado: "conforme"
      },
      {
        item: "Extintores",
        resultado: "conforme"
      },
      {
        item: "Señalización",
        resultado: "conforme"
      },
      {
        item: "Luces de emergencia",
        resultado: "conforme"
      }
    ],
    mediciones: {
      presion_red_psi: 100
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_23/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_23/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1029",
        categoria: "mano de obra",
        monto: 832.93
      },
      {
        comprobante: "F001-1030",
        categoria: "repuestos",
        monto: 537.52
      }
    ],
    conformidad: {
      firmado_por: "Conserje Park",
      cargo: "conserje",
      fecha: ISODate("2026-06-25T00:00:00Z")
    }
  },
  {
    id_orden: 24,
    id_equipo: 16,
    equipo: "Cisterna",
    edificio: "Edificio Las Palmeras",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Limpieza y desinfección de cisterna",
    fecha_finalizacion: ISODate("2026-10-24T00:00:00Z"),
    tecnico: {
      nombre: "Pedro Quispe",
      telefono: "987032904"
    },
    checklist: [
      {
        item: "Vaciado",
        resultado: "conforme"
      },
      {
        item: "Limpieza de paredes",
        resultado: "conforme"
      },
      {
        item: "Desinfección con cloro",
        resultado: "conforme"
      },
      {
        item: "Tapa hermética",
        resultado: "conforme"
      },
      {
        item: "Análisis de cloro residual",
        resultado: "conforme"
      }
    ],
    mediciones: {
      cloro_residual_ppm: 0.76
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_24/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_24/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1031",
        categoria: "mano de obra",
        monto: 435.97
      }
    ],
    conformidad: {
      firmado_por: "Conserje Palmeras",
      cargo: "conserje",
      fecha: ISODate("2026-10-24T00:00:00Z")
    }
  },
  {
    id_orden: 26,
    id_equipo: 17,
    equipo: "Bomba de agua",
    edificio: "Edificio Las Palmeras",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Reparación correctiva",
    fecha_finalizacion: ISODate("2026-08-23T00:00:00Z"),
    tecnico: {
      nombre: "Pedro Quispe",
      telefono: "987035646"
    },
    checklist: [
      {
        item: "Diagnóstico de falla",
        resultado: "conforme"
      },
      {
        item: "Cambio de pieza",
        resultado: "conforme"
      },
      {
        item: "Prueba de funcionamiento",
        resultado: "conforme"
      }
    ],
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_26/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_26/despues.jpg",
        descripcion: "Trabajo terminado"
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_26/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1032",
        categoria: "mano de obra",
        monto: 363.86
      }
    ],
    conformidad: {
      firmado_por: "Conserje Palmeras",
      cargo: "conserje",
      fecha: ISODate("2026-08-23T00:00:00Z")
    }
  },
  {
    id_orden: 27,
    id_equipo: 18,
    equipo: "Tablero eléctrico",
    edificio: "Edificio Las Palmeras",
    proveedor: {
      id_proveedor: 4,
      razon_social: "ElectroMant Técnicos S.R.L.",
      ruc: "20534567894"
    },
    tipo_servicio: "Mantenimiento de tablero eléctrico",
    fecha_finalizacion: ISODate("2026-06-17T00:00:00Z"),
    tecnico: {
      nombre: "Raúl Chávez",
      telefono: "987037017"
    },
    checklist: [
      {
        item: "Ajuste de borneras",
        resultado: "observado",
        observacion: "Desgaste visible, programar cambio"
      },
      {
        item: "Termografía",
        resultado: "observado",
        observacion: "Desgaste visible, programar cambio"
      },
      {
        item: "Interruptores diferenciales",
        resultado: "conforme"
      },
      {
        item: "Puesta a tierra",
        resultado: "conforme"
      }
    ],
    mediciones: {
      temperatura_max_c: 38,
      resistencia_tierra_ohm: 5.3
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_27/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_27/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1033",
        categoria: "mano de obra",
        monto: 595.91
      }
    ],
    conformidad: {
      firmado_por: "Conserje Palmeras",
      cargo: "conserje",
      fecha: ISODate("2026-06-17T00:00:00Z")
    }
  },
  {
    id_orden: 28,
    id_equipo: 19,
    equipo: "Ascensor",
    edificio: "Edificio Las Palmeras",
    proveedor: {
      id_proveedor: 5,
      razon_social: "Juan Pérez Gamarra",
      ruc: "10456789125"
    },
    tipo_servicio: "Reparación correctiva",
    fecha_finalizacion: ISODate("2026-05-06T00:00:00Z"),
    tecnico: {
      nombre: "Jorge Vílchez",
      telefono: "987038388"
    },
    checklist: [
      {
        item: "Diagnóstico de falla",
        resultado: "conforme"
      },
      {
        item: "Cambio de pieza",
        resultado: "conforme"
      },
      {
        item: "Prueba de funcionamiento",
        resultado: "conforme"
      }
    ],
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_28/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_28/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1034",
        categoria: "mano de obra",
        monto: 677.5
      }
    ],
    conformidad: {
      firmado_por: "Conserje Palmeras",
      cargo: "conserje",
      fecha: ISODate("2026-05-06T00:00:00Z")
    }
  },
  {
    id_orden: 29,
    id_equipo: 19,
    equipo: "Ascensor",
    edificio: "Edificio Las Palmeras",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Reparación correctiva",
    fecha_finalizacion: ISODate("2026-05-14T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987039759"
    },
    checklist: [
      {
        item: "Diagnóstico de falla",
        resultado: "observado",
        observacion: "Desgaste visible, programar cambio"
      },
      {
        item: "Cambio de pieza",
        resultado: "conforme"
      },
      {
        item: "Prueba de funcionamiento",
        resultado: "conforme"
      }
    ],
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_29/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_29/despues.jpg",
        descripcion: "Trabajo terminado"
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_29/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1035",
        categoria: "mano de obra",
        monto: 615.4
      }
    ],
    conformidad: {
      firmado_por: "Conserje Palmeras",
      cargo: "conserje",
      fecha: ISODate("2026-05-14T00:00:00Z")
    }
  },
  {
    id_orden: 30,
    id_equipo: 20,
    equipo: "Sistema contra incendios",
    edificio: "Edificio Las Palmeras",
    proveedor: {
      id_proveedor: 3,
      razon_social: "Protección Contra Incendios del Perú S.A.C.",
      ruc: "20523698743"
    },
    tipo_servicio: "Inspección de sistema contra incendios",
    fecha_finalizacion: ISODate("2026-06-22T00:00:00Z"),
    tecnico: {
      nombre: "Miguel Torres",
      telefono: "987041130"
    },
    checklist: [
      {
        item: "Presión de red",
        resultado: "conforme"
      },
      {
        item: "Mangueras",
        resultado: "conforme"
      },
      {
        item: "Extintores",
        resultado: "conforme"
      },
      {
        item: "Señalización",
        resultado: "conforme"
      },
      {
        item: "Luces de emergencia",
        resultado: "conforme"
      }
    ],
    mediciones: {
      presion_red_psi: 100
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_30/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_30/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1036",
        categoria: "mano de obra",
        monto: 815.78
      }
    ],
    conformidad: {
      firmado_por: "Conserje Palmeras",
      cargo: "conserje",
      fecha: ISODate("2026-06-22T00:00:00Z")
    }
  },
  {
    id_orden: 31,
    id_equipo: 21,
    equipo: "Cisterna",
    edificio: "Condominio Villa Surco",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Reparación correctiva",
    fecha_finalizacion: ISODate("2026-07-22T00:00:00Z"),
    tecnico: {
      nombre: "Pedro Quispe",
      telefono: "987042501"
    },
    checklist: [
      {
        item: "Diagnóstico de falla",
        resultado: "conforme"
      },
      {
        item: "Cambio de pieza",
        resultado: "conforme"
      },
      {
        item: "Prueba de funcionamiento",
        resultado: "conforme"
      }
    ],
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_31/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_31/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1037",
        categoria: "mano de obra",
        monto: 536.6
      },
      {
        comprobante: "F001-1038",
        categoria: "repuestos",
        monto: 239.9
      }
    ],
    conformidad: {
      firmado_por: "Conserje Surco",
      cargo: "conserje",
      fecha: ISODate("2026-07-22T00:00:00Z")
    }
  },
  {
    id_orden: 33,
    id_equipo: 22,
    equipo: "Bomba de agua",
    edificio: "Condominio Villa Surco",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Revisión de bombas de agua",
    fecha_finalizacion: ISODate("2026-06-06T00:00:00Z"),
    tecnico: {
      nombre: "Pedro Quispe",
      telefono: "987045243"
    },
    checklist: [
      {
        item: "Sellos mecánicos",
        resultado: "observado",
        observacion: "Se recomienda reemplazo en 3 meses"
      },
      {
        item: "Rodamientos",
        resultado: "conforme"
      },
      {
        item: "Presostato",
        resultado: "conforme"
      },
      {
        item: "Ruido y vibración",
        resultado: "observado",
        observacion: "Desgaste visible, programar cambio"
      }
    ],
    mediciones: {
      presion_psi: 45,
      amperaje_a: 6.5
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_33/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_33/despues.jpg",
        descripcion: "Trabajo terminado"
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_33/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1039",
        categoria: "mano de obra",
        monto: 329.62
      }
    ],
    conformidad: {
      firmado_por: "Conserje Surco",
      cargo: "conserje",
      fecha: ISODate("2026-06-06T00:00:00Z")
    }
  },
  {
    id_orden: 34,
    id_equipo: 23,
    equipo: "Tablero eléctrico",
    edificio: "Condominio Villa Surco",
    proveedor: {
      id_proveedor: 4,
      razon_social: "ElectroMant Técnicos S.R.L.",
      ruc: "20534567894"
    },
    tipo_servicio: "Reparación correctiva",
    fecha_finalizacion: ISODate("2026-08-25T00:00:00Z"),
    tecnico: {
      nombre: "Raúl Chávez",
      telefono: "987046614"
    },
    checklist: [
      {
        item: "Diagnóstico de falla",
        resultado: "conforme"
      },
      {
        item: "Cambio de pieza",
        resultado: "observado",
        observacion: "Se recomienda reemplazo en 3 meses"
      },
      {
        item: "Prueba de funcionamiento",
        resultado: "conforme"
      }
    ],
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_34/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_34/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1040",
        categoria: "mano de obra",
        monto: 527.14
      }
    ],
    conformidad: {
      firmado_por: "Conserje Surco",
      cargo: "conserje",
      fecha: ISODate("2026-08-25T00:00:00Z")
    }
  },
  {
    id_orden: 35,
    id_equipo: 23,
    equipo: "Tablero eléctrico",
    edificio: "Condominio Villa Surco",
    proveedor: {
      id_proveedor: 5,
      razon_social: "Juan Pérez Gamarra",
      ruc: "10456789125"
    },
    tipo_servicio: "Mantenimiento de tablero eléctrico",
    fecha_finalizacion: ISODate("2026-09-14T00:00:00Z"),
    tecnico: {
      nombre: "Jorge Vílchez",
      telefono: "987047985"
    },
    checklist: [
      {
        item: "Ajuste de borneras",
        resultado: "conforme"
      },
      {
        item: "Termografía",
        resultado: "observado",
        observacion: "Se recomienda reemplazo en 3 meses"
      },
      {
        item: "Interruptores diferenciales",
        resultado: "conforme"
      },
      {
        item: "Puesta a tierra",
        resultado: "conforme"
      }
    ],
    mediciones: {
      temperatura_max_c: 42,
      resistencia_tierra_ohm: 3.0
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_35/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_35/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1041",
        categoria: "mano de obra",
        monto: 499.62
      },
      {
        comprobante: "F001-1042",
        categoria: "repuestos",
        monto: 220.26
      }
    ],
    conformidad: {
      firmado_por: "Conserje Surco",
      cargo: "conserje",
      fecha: ISODate("2026-09-14T00:00:00Z")
    }
  },
  {
    id_orden: 36,
    id_equipo: 24,
    equipo: "Ascensor",
    edificio: "Condominio Villa Surco",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-05-27T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987049356"
    },
    checklist: [
      {
        item: "Frenos",
        resultado: "conforme"
      },
      {
        item: "Cables de tracción",
        resultado: "conforme"
      },
      {
        item: "Puertas de cabina",
        resultado: "conforme"
      },
      {
        item: "Botonera",
        resultado: "no aplica"
      },
      {
        item: "Prueba de paracaídas",
        resultado: "conforme"
      }
    ],
    mediciones: {
      nivelacion_mm: 2
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_36/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_36/despues.jpg",
        descripcion: "Trabajo terminado"
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_36/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1043",
        categoria: "mano de obra",
        monto: 733.92
      },
      {
        comprobante: "F001-1044",
        categoria: "repuestos",
        monto: 271.53
      }
    ],
    conformidad: {
      firmado_por: "Conserje Surco",
      cargo: "conserje",
      fecha: ISODate("2026-05-27T00:00:00Z")
    }
  },
  {
    id_orden: 38,
    id_equipo: 25,
    equipo: "Sistema contra incendios",
    edificio: "Condominio Villa Surco",
    proveedor: {
      id_proveedor: 3,
      razon_social: "Protección Contra Incendios del Perú S.A.C.",
      ruc: "20523698743"
    },
    tipo_servicio: "Inspección de sistema contra incendios",
    fecha_finalizacion: ISODate("2026-07-27T00:00:00Z"),
    tecnico: {
      nombre: "Miguel Torres",
      telefono: "987052098"
    },
    checklist: [
      {
        item: "Presión de red",
        resultado: "observado",
        observacion: "Requiere ajuste en próxima visita"
      },
      {
        item: "Mangueras",
        resultado: "conforme"
      },
      {
        item: "Extintores",
        resultado: "conforme"
      },
      {
        item: "Señalización",
        resultado: "conforme"
      },
      {
        item: "Luces de emergencia",
        resultado: "conforme"
      }
    ],
    mediciones: {
      presion_red_psi: 90
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_38/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_38/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1045",
        categoria: "mano de obra",
        monto: 1035.23
      },
      {
        comprobante: "F001-1046",
        categoria: "repuestos",
        monto: 446.37
      }
    ],
    conformidad: {
      firmado_por: "Conserje Surco",
      cargo: "conserje",
      fecha: ISODate("2026-07-27T00:00:00Z")
    }
  }
]);

db.incidencias.insertMany([
  {
    codigo: "INC-2026-001",
    id_edificio: 4,
    edificio: "Edificio Las Palmeras",
    unidad: "202",
    reportado_por: {
      nombre: "Andrea Salas",
      rol: "residente"
    },
    categoria: "ascensor",
    descripcion: "El ascensor se detiene entre pisos y hace un ruido fuerte al frenar.",
    prioridad: "urgente",
    estado: "en atención",
    fecha_reporte: ISODate("2026-11-20T00:00:00Z"),
    id_equipo: 19,
    seguimiento: [
      {
        fecha: ISODate("2026-11-20T00:00:00Z"),
        estado: "abierta",
        comentario: "Incidencia registrada por residente",
        usuario: "Andrea Salas"
      },
      {
        fecha: ISODate("2026-11-21T00:00:00Z"),
        estado: "en atención",
        comentario: "Se coordinó la visita con el proveedor",
        usuario: "administración"
      }
    ],
    etiquetas: ["ruido", "detencion"],
    adjuntos: ["https://evidencias.condotrack.pe/incidencias/INC-2026-001.jpg"]
  },
  {
    codigo: "INC-2026-002",
    id_edificio: 2,
    edificio: "Condominio Parque San Martín",
    unidad: "101",
    reportado_por: {
      nombre: "Carlos Mendoza Ríos",
      rol: "propietario"
    },
    categoria: "ascensor",
    descripcion: "El ascensor está detenido desde ayer y hay adultos mayores en el piso 6.",
    prioridad: "urgente",
    estado: "en atención",
    fecha_reporte: ISODate("2026-11-27T00:00:00Z"),
    id_equipo: 9,
    seguimiento: [
      {
        fecha: ISODate("2026-11-27T00:00:00Z"),
        estado: "abierta",
        comentario: "Incidencia registrada por propietario",
        usuario: "Carlos Mendoza Ríos"
      },
      {
        fecha: ISODate("2026-11-28T00:00:00Z"),
        estado: "en atención",
        comentario: "Se coordinó la visita con el proveedor",
        usuario: "administración"
      }
    ],
    etiquetas: ["detencion"],
    id_orden: 39
  },
  {
    codigo: "INC-2026-003",
    id_edificio: 1,
    edificio: "Residencial Los Olivos",
    unidad: "303",
    reportado_por: {
      nombre: "Kevin Rojas",
      rol: "residente"
    },
    categoria: "agua",
    descripcion: "Baja presión de agua en las mañanas en los pisos altos.",
    prioridad: "alta",
    estado: "abierta",
    fecha_reporte: ISODate("2026-11-18T00:00:00Z"),
    id_equipo: 2,
    seguimiento: [
      {
        fecha: ISODate("2026-11-18T00:00:00Z"),
        estado: "abierta",
        comentario: "Incidencia registrada por residente",
        usuario: "Kevin Rojas"
      }
    ],
    etiquetas: ["presion"]
  },
  {
    codigo: "INC-2026-004",
    id_edificio: 3,
    edificio: "Torre Miraflores Park",
    unidad: "202",
    reportado_por: {
      nombre: "Lucía Paredes Vega",
      rol: "propietario"
    },
    categoria: "agua",
    descripcion: "El agua sale con olor a cloro y algo turbia después de la limpieza de la cisterna.",
    prioridad: "media",
    estado: "resuelta",
    fecha_reporte: ISODate("2026-07-09T00:00:00Z"),
    id_equipo: 11,
    seguimiento: [
      {
        fecha: ISODate("2026-07-09T00:00:00Z"),
        estado: "abierta",
        comentario: "Incidencia registrada por propietario",
        usuario: "Lucía Paredes Vega"
      },
      {
        fecha: ISODate("2026-07-10T00:00:00Z"),
        estado: "en atención",
        comentario: "Se coordinó la visita con el proveedor",
        usuario: "administración"
      },
      {
        fecha: ISODate("2026-07-12T00:00:00Z"),
        estado: "resuelta",
        comentario: "Trabajo realizado y verificado",
        usuario: "administración"
      }
    ],
    etiquetas: ["calidad_agua"],
    id_orden: 17,
    adjuntos: ["https://evidencias.condotrack.pe/incidencias/INC-2026-004.jpg"]
  },
  {
    codigo: "INC-2026-005",
    id_edificio: 5,
    edificio: "Condominio Villa Surco",
    unidad: "101",
    reportado_por: {
      nombre: "Sofía Gutiérrez",
      rol: "residente"
    },
    categoria: "seguridad",
    descripcion: "La luz de emergencia de la escalera no enciende.",
    prioridad: "alta",
    estado: "abierta",
    fecha_reporte: ISODate("2026-11-24T00:00:00Z"),
    id_equipo: 25,
    seguimiento: [
      {
        fecha: ISODate("2026-11-24T00:00:00Z"),
        estado: "abierta",
        comentario: "Incidencia registrada por residente",
        usuario: "Sofía Gutiérrez"
      }
    ],
    etiquetas: ["luz_emergencia"]
  },
  {
    codigo: "INC-2026-006",
    id_edificio: 2,
    edificio: "Condominio Parque San Martín",
    unidad: "E-23",
    reportado_por: {
      nombre: "Martín Céspedes",
      rol: "conserje"
    },
    categoria: "electricidad",
    descripcion: "Se disparó la llave general del sótano dos veces esta semana.",
    prioridad: "alta",
    estado: "abierta",
    fecha_reporte: ISODate("2026-11-22T00:00:00Z"),
    id_equipo: 8,
    seguimiento: [
      {
        fecha: ISODate("2026-11-22T00:00:00Z"),
        estado: "abierta",
        comentario: "Incidencia registrada por conserje",
        usuario: "Martín Céspedes"
      }
    ],
    etiquetas: ["corte_energia"]
  },
  {
    codigo: "INC-2026-007",
    id_edificio: 1,
    edificio: "Residencial Los Olivos",
    unidad: "101",
    reportado_por: {
      nombre: "Carlos Mendoza Ríos",
      rol: "propietario"
    },
    categoria: "otros",
    descripcion: "No se informó en el grupo cuánto costó la última reparación del ascensor.",
    prioridad: "baja",
    estado: "cerrada",
    fecha_reporte: ISODate("2026-07-15T00:00:00Z"),
    id_equipo: 4,
    seguimiento: [
      {
        fecha: ISODate("2026-07-15T00:00:00Z"),
        estado: "abierta",
        comentario: "Incidencia registrada por propietario",
        usuario: "Carlos Mendoza Ríos"
      },
      {
        fecha: ISODate("2026-07-16T00:00:00Z"),
        estado: "en atención",
        comentario: "Se coordinó la visita con el proveedor",
        usuario: "administración"
      },
      {
        fecha: ISODate("2026-07-18T00:00:00Z"),
        estado: "resuelta",
        comentario: "Trabajo realizado y verificado",
        usuario: "administración"
      },
      {
        fecha: ISODate("2026-07-19T00:00:00Z"),
        estado: "cerrada",
        comentario: "El residente confirmó la solución",
        usuario: "Carlos Mendoza Ríos"
      }
    ],
    etiquetas: ["transparencia"],
    id_orden: 6,
    adjuntos: ["https://evidencias.condotrack.pe/incidencias/INC-2026-007.jpg"]
  },
  {
    codigo: "INC-2026-008",
    id_edificio: 4,
    edificio: "Edificio Las Palmeras",
    unidad: "303",
    reportado_por: {
      nombre: "Diego Ramos",
      rol: "residente"
    },
    categoria: "agua",
    descripcion: "Hay una fuga de agua en el cuarto de bombas que moja el pasillo del sótano.",
    prioridad: "alta",
    estado: "resuelta",
    fecha_reporte: ISODate("2026-08-19T00:00:00Z"),
    id_equipo: 17,
    seguimiento: [
      {
        fecha: ISODate("2026-08-19T00:00:00Z"),
        estado: "abierta",
        comentario: "Incidencia registrada por residente",
        usuario: "Diego Ramos"
      },
      {
        fecha: ISODate("2026-08-20T00:00:00Z"),
        estado: "en atención",
        comentario: "Se coordinó la visita con el proveedor",
        usuario: "administración"
      },
      {
        fecha: ISODate("2026-08-22T00:00:00Z"),
        estado: "resuelta",
        comentario: "Trabajo realizado y verificado",
        usuario: "administración"
      }
    ],
    etiquetas: ["fuga"],
    id_orden: 26
  },
  {
    codigo: "INC-2026-009",
    id_edificio: 5,
    edificio: "Condominio Villa Surco",
    unidad: "202",
    reportado_por: {
      nombre: "Elena Gutiérrez Soto",
      rol: "propietario"
    },
    categoria: "limpieza",
    descripcion: "El lobby y la escalera necesitan limpieza antes de la inspección de los gabinetes contra incendios.",
    prioridad: "baja",
    estado: "cerrada",
    fecha_reporte: ISODate("2026-07-24T00:00:00Z"),
    id_equipo: 25,
    seguimiento: [
      {
        fecha: ISODate("2026-07-24T00:00:00Z"),
        estado: "abierta",
        comentario: "Incidencia registrada por propietario",
        usuario: "Elena Gutiérrez Soto"
      },
      {
        fecha: ISODate("2026-07-25T00:00:00Z"),
        estado: "en atención",
        comentario: "Se coordinó la visita con el proveedor",
        usuario: "administración"
      },
      {
        fecha: ISODate("2026-07-27T00:00:00Z"),
        estado: "resuelta",
        comentario: "Trabajo realizado y verificado",
        usuario: "administración"
      },
      {
        fecha: ISODate("2026-07-28T00:00:00Z"),
        estado: "cerrada",
        comentario: "El residente confirmó la solución",
        usuario: "Elena Gutiérrez Soto"
      }
    ],
    etiquetas: []
  },
  {
    codigo: "INC-2026-010",
    id_edificio: 3,
    edificio: "Torre Miraflores Park",
    unidad: "101",
    reportado_por: {
      nombre: "Valeria Núñez",
      rol: "residente"
    },
    categoria: "electricidad",
    descripcion: "Parpadean las luces del pasadizo del primer piso por las noches.",
    prioridad: "media",
    estado: "abierta",
    fecha_reporte: ISODate("2026-11-26T00:00:00Z"),
    id_equipo: 13,
    seguimiento: [
      {
        fecha: ISODate("2026-11-26T00:00:00Z"),
        estado: "abierta",
        comentario: "Incidencia registrada por residente",
        usuario: "Valeria Núñez"
      }
    ],
    etiquetas: ["iluminacion"],
    adjuntos: ["https://evidencias.condotrack.pe/incidencias/INC-2026-010.jpg"]
  },
  {
    codigo: "INC-2026-011",
    id_edificio: 2,
    edificio: "Condominio Parque San Martín",
    unidad: "303",
    reportado_por: {
      nombre: "Rosa Castillo Flores",
      rol: "propietario"
    },
    categoria: "seguridad",
    descripcion: "El extintor del lobby tiene la etiqueta vencida.",
    prioridad: "media",
    estado: "en atención",
    fecha_reporte: ISODate("2026-11-12T00:00:00Z"),
    id_equipo: 10,
    seguimiento: [
      {
        fecha: ISODate("2026-11-12T00:00:00Z"),
        estado: "abierta",
        comentario: "Incidencia registrada por propietario",
        usuario: "Rosa Castillo Flores"
      },
      {
        fecha: ISODate("2026-11-13T00:00:00Z"),
        estado: "en atención",
        comentario: "Se coordinó la visita con el proveedor",
        usuario: "administración"
      }
    ],
    etiquetas: ["extintor"],
    id_orden: 15
  },
  {
    codigo: "INC-2026-012",
    id_edificio: 4,
    edificio: "Edificio Las Palmeras",
    unidad: "101",
    reportado_por: {
      nombre: "Andrés Rojas Pinto",
      rol: "propietario"
    },
    categoria: "agua",
    descripcion: "Fuga en la tubería de rebose de la cisterna.",
    prioridad: "media",
    estado: "abierta",
    fecha_reporte: ISODate("2026-11-25T00:00:00Z"),
    id_equipo: 16,
    seguimiento: [
      {
        fecha: ISODate("2026-11-25T00:00:00Z"),
        estado: "abierta",
        comentario: "Incidencia registrada por propietario",
        usuario: "Andrés Rojas Pinto"
      }
    ],
    etiquetas: ["fuga"]
  }
]);

print("equipos: " + db.equipos.countDocuments());
print("reportes_servicio: " + db.reportes_servicio.countDocuments());
print("incidencias: " + db.incidencias.countDocuments());
