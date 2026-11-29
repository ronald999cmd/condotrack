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
      proxima_fecha: ISODate("2026-11-10T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      capacidad_litros: 10000,
      material: "polietileno"
    },
    ultimos_mantenimientos: [
      {
        id_orden: 4,
        fecha: ISODate("2026-05-11T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Limpieza y desinfección de cisterna",
        costo: 564.98
      }
    ],
    total_mantenimientos: 1,
    gasto_acumulado: 564.98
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
      proxima_fecha: ISODate("2026-12-04T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      potencia_hp: 1.5,
      caudal_l_min: 90
    },
    ultimos_mantenimientos: [
      {
        id_orden: 43,
        fecha: ISODate("2026-09-05T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Revisión de bombas de agua",
        costo: 515.37
      },
      {
        id_orden: 11,
        fecha: ISODate("2026-06-05T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Revisión de bombas de agua",
        costo: 412.99
      }
    ],
    total_mantenimientos: 2,
    gasto_acumulado: 928.36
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
      proxima_fecha: ISODate("2027-07-24T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      amperaje_a: 225,
      tension_v: 380
    },
    ultimos_mantenimientos: [
      {
        id_orden: 30,
        fecha: ISODate("2026-07-26T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "ElectroMant Técnicos S.R.L.",
        servicio: "Mantenimiento de tablero eléctrico",
        costo: 607.65
      },
      {
        id_orden: 2,
        fecha: ISODate("2026-05-04T00:00:00Z"),
        tipo: "correctivo",
        proveedor: "ElectroMant Técnicos S.R.L.",
        servicio: "Reparación correctiva",
        costo: 1125.44
      }
    ],
    total_mantenimientos: 2,
    gasto_acumulado: 1733.09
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
      proxima_fecha: ISODate("2026-10-14T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      capacidad_kg: 780,
      paradas: 10,
      velocidad_m_s: 1.0
    },
    ultimos_mantenimientos: [
      {
        id_orden: 48,
        fecha: ISODate("2026-09-15T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Ascensores Andinos S.A.C.",
        servicio: "Mantenimiento preventivo de ascensor",
        costo: 498.39
      },
      {
        id_orden: 36,
        fecha: ISODate("2026-08-14T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Ascensores Andinos S.A.C.",
        servicio: "Mantenimiento preventivo de ascensor",
        costo: 486.26
      },
      {
        id_orden: 25,
        fecha: ISODate("2026-07-16T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Ascensores Andinos S.A.C.",
        servicio: "Mantenimiento preventivo de ascensor",
        costo: 493.52
      }
    ],
    total_mantenimientos: 4,
    gasto_acumulado: 1899.03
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
        id_orden: 1,
        fecha: ISODate("2026-05-04T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Protección Contra Incendios del Perú S.A.C.",
        servicio: "Inspección de sistema contra incendios",
        costo: 962.38
      }
    ],
    total_mantenimientos: 1,
    gasto_acumulado: 962.38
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
        id_orden: 50,
        fecha: ISODate("2026-09-17T00:00:00Z"),
        tipo: "correctivo",
        proveedor: "Juan Pérez Gamarra",
        servicio: "Reparación correctiva",
        costo: 1065.46
      },
      {
        id_orden: 24,
        fecha: ISODate("2026-07-08T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Limpieza y desinfección de cisterna",
        costo: 538.32
      }
    ],
    total_mantenimientos: 2,
    gasto_acumulado: 1603.78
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
      proxima_fecha: ISODate("2026-11-16T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      potencia_hp: 1.5,
      caudal_l_min: 90
    },
    ultimos_mantenimientos: [
      {
        id_orden: 38,
        fecha: ISODate("2026-08-16T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Revisión de bombas de agua",
        costo: 362.95
      },
      {
        id_orden: 27,
        fecha: ISODate("2026-07-16T00:00:00Z"),
        tipo: "correctivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Reparación correctiva",
        costo: 606.68
      },
      {
        id_orden: 6,
        fecha: ISODate("2026-05-15T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Revisión de bombas de agua",
        costo: 508.91
      }
    ],
    total_mantenimientos: 3,
    gasto_acumulado: 1478.54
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
    ultimos_mantenimientos: [],
    total_mantenimientos: 0,
    gasto_acumulado: 0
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
      proxima_fecha: ISODate("2026-12-14T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      capacidad_kg: 630,
      paradas: 10,
      velocidad_m_s: 1.0
    },
    ultimos_mantenimientos: [
      {
        id_orden: 60,
        fecha: ISODate("2026-11-16T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Juan Pérez Gamarra",
        servicio: "Mantenimiento preventivo de ascensor",
        costo: 389.47
      },
      {
        id_orden: 54,
        fecha: ISODate("2026-10-14T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Ascensores Andinos S.A.C.",
        servicio: "Mantenimiento preventivo de ascensor",
        costo: 687.0
      },
      {
        id_orden: 49,
        fecha: ISODate("2026-09-14T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Ascensores Andinos S.A.C.",
        servicio: "Mantenimiento preventivo de ascensor",
        costo: 603.74
      }
    ],
    total_mantenimientos: 7,
    gasto_acumulado: 3852.06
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
      proxima_fecha: ISODate("2026-11-19T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      capacidad_litros: 10000,
      material: "polietileno"
    },
    ultimos_mantenimientos: [
      {
        id_orden: 7,
        fecha: ISODate("2026-05-19T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Limpieza y desinfección de cisterna",
        costo: 503.3
      }
    ],
    total_mantenimientos: 1,
    gasto_acumulado: 503.3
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
      proxima_fecha: ISODate("2027-01-24T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      potencia_hp: 1.5,
      caudal_l_min: 90
    },
    ultimos_mantenimientos: [
      {
        id_orden: 55,
        fecha: ISODate("2026-10-24T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Revisión de bombas de agua",
        costo: 352.98
      },
      {
        id_orden: 32,
        fecha: ISODate("2026-07-27T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Revisión de bombas de agua",
        costo: 570.49
      }
    ],
    total_mantenimientos: 2,
    gasto_acumulado: 923.47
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
      proxima_fecha: ISODate("2027-06-22T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      amperaje_a: 225,
      tension_v: 380
    },
    ultimos_mantenimientos: [
      {
        id_orden: 35,
        fecha: ISODate("2026-08-10T00:00:00Z"),
        tipo: "correctivo",
        proveedor: "ElectroMant Técnicos S.R.L.",
        servicio: "Reparación correctiva",
        costo: 959.25
      },
      {
        id_orden: 20,
        fecha: ISODate("2026-06-22T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "ElectroMant Técnicos S.R.L.",
        servicio: "Mantenimiento de tablero eléctrico",
        costo: 613.24
      }
    ],
    total_mantenimientos: 2,
    gasto_acumulado: 1572.49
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
        id_orden: 58,
        fecha: ISODate("2026-11-07T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Ascensores Andinos S.A.C.",
        servicio: "Mantenimiento preventivo de ascensor",
        costo: 415.56
      },
      {
        id_orden: 53,
        fecha: ISODate("2026-10-08T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Ascensores Andinos S.A.C.",
        servicio: "Mantenimiento preventivo de ascensor",
        costo: 438.31
      },
      {
        id_orden: 44,
        fecha: ISODate("2026-09-08T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Ascensores Andinos S.A.C.",
        servicio: "Mantenimiento preventivo de ascensor",
        costo: 390.9
      }
    ],
    total_mantenimientos: 7,
    gasto_acumulado: 3904.25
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
      proxima_fecha: ISODate("2026-12-25T00:00:00Z"),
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
        fecha: ISODate("2026-06-25T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Protección Contra Incendios del Perú S.A.C.",
        servicio: "Inspección de sistema contra incendios",
        costo: 905.98
      }
    ],
    total_mantenimientos: 1,
    gasto_acumulado: 905.98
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
        id_orden: 18,
        fecha: ISODate("2026-06-19T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Limpieza y desinfección de cisterna",
        costo: 476.58
      }
    ],
    total_mantenimientos: 1,
    gasto_acumulado: 476.58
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
        id_orden: 46,
        fecha: ISODate("2026-09-07T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Revisión de bombas de agua",
        costo: 478.55
      },
      {
        id_orden: 40,
        fecha: ISODate("2026-08-22T00:00:00Z"),
        tipo: "correctivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Reparación correctiva",
        costo: 699.23
      },
      {
        id_orden: 13,
        fecha: ISODate("2026-06-09T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Revisión de bombas de agua",
        costo: 397.85
      }
    ],
    total_mantenimientos: 3,
    gasto_acumulado: 1575.63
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
      proxima_fecha: ISODate("2027-06-15T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      amperaje_a: 225,
      tension_v: 380
    },
    ultimos_mantenimientos: [
      {
        id_orden: 16,
        fecha: ISODate("2026-06-16T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "ElectroMant Técnicos S.R.L.",
        servicio: "Mantenimiento de tablero eléctrico",
        costo: 675.74
      }
    ],
    total_mantenimientos: 1,
    gasto_acumulado: 675.74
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
      proxima_fecha: ISODate("2026-08-18T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      capacidad_kg: 780,
      paradas: 10,
      velocidad_m_s: 1.0
    },
    ultimos_mantenimientos: [
      {
        id_orden: 28,
        fecha: ISODate("2026-07-20T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Ascensores Andinos S.A.C.",
        servicio: "Mantenimiento preventivo de ascensor",
        costo: 432.25
      },
      {
        id_orden: 17,
        fecha: ISODate("2026-06-18T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Ascensores Andinos S.A.C.",
        servicio: "Mantenimiento preventivo de ascensor",
        costo: 672.66
      },
      {
        id_orden: 5,
        fecha: ISODate("2026-05-14T00:00:00Z"),
        tipo: "correctivo",
        proveedor: "Ascensores Andinos S.A.C.",
        servicio: "Reparación correctiva",
        costo: 732.9
      }
    ],
    total_mantenimientos: 4,
    gasto_acumulado: 2731.22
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
        id_orden: 10,
        fecha: ISODate("2026-06-04T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Protección Contra Incendios del Perú S.A.C.",
        servicio: "Inspección de sistema contra incendios",
        costo: 854.54
      }
    ],
    total_mantenimientos: 1,
    gasto_acumulado: 854.54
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
        id_orden: 51,
        fecha: ISODate("2026-09-22T00:00:00Z"),
        tipo: "correctivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Reparación correctiva",
        costo: 840.81
      },
      {
        id_orden: 29,
        fecha: ISODate("2026-07-21T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Limpieza y desinfección de cisterna",
        costo: 533.72
      }
    ],
    total_mantenimientos: 2,
    gasto_acumulado: 1374.53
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
      proxima_fecha: ISODate("2026-11-20T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      potencia_hp: 1.5,
      caudal_l_min: 90
    },
    ultimos_mantenimientos: [
      {
        id_orden: 39,
        fecha: ISODate("2026-08-20T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Revisión de bombas de agua",
        costo: 414.95
      },
      {
        id_orden: 8,
        fecha: ISODate("2026-05-20T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "HidroServicios Lima E.I.R.L.",
        servicio: "Revisión de bombas de agua",
        costo: 362.13
      }
    ],
    total_mantenimientos: 2,
    gasto_acumulado: 777.08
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
      proxima_fecha: ISODate("2027-09-12T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      amperaje_a: 225,
      tension_v: 380
    },
    ultimos_mantenimientos: [
      {
        id_orden: 47,
        fecha: ISODate("2026-09-14T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Juan Pérez Gamarra",
        servicio: "Mantenimiento de tablero eléctrico",
        costo: 557.08
      },
      {
        id_orden: 41,
        fecha: ISODate("2026-08-25T00:00:00Z"),
        tipo: "correctivo",
        proveedor: "ElectroMant Técnicos S.R.L.",
        servicio: "Reparación correctiva",
        costo: 1086.35
      }
    ],
    total_mantenimientos: 2,
    gasto_acumulado: 1643.43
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
      proxima_fecha: ISODate("2026-11-24T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      capacidad_kg: 630,
      paradas: 10,
      velocidad_m_s: 1.0
    },
    ultimos_mantenimientos: [
      {
        id_orden: 56,
        fecha: ISODate("2026-10-26T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Ascensores Andinos S.A.C.",
        servicio: "Mantenimiento preventivo de ascensor",
        costo: 493.18
      },
      {
        id_orden: 52,
        fecha: ISODate("2026-09-26T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Ascensores Andinos S.A.C.",
        servicio: "Mantenimiento preventivo de ascensor",
        costo: 472.46
      },
      {
        id_orden: 42,
        fecha: ISODate("2026-08-24T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Ascensores Andinos S.A.C.",
        servicio: "Mantenimiento preventivo de ascensor",
        costo: 677.88
      }
    ],
    total_mantenimientos: 6,
    gasto_acumulado: 2968.95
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
      proxima_fecha: ISODate("2027-01-27T00:00:00Z"),
      tipo_mantenimiento: "preventivo"
    },
    especificaciones: {
      gabinetes: 4,
      extintores: 9,
      ultima_prueba_hidrostatica: ISODate("2024-03-15T00:00:00Z")
    },
    ultimos_mantenimientos: [
      {
        id_orden: 33,
        fecha: ISODate("2026-07-27T00:00:00Z"),
        tipo: "preventivo",
        proveedor: "Protección Contra Incendios del Perú S.A.C.",
        servicio: "Inspección de sistema contra incendios",
        costo: 1091.67
      }
    ],
    total_mantenimientos: 1,
    gasto_acumulado: 1091.67
  }
]);

db.reportes_servicio.insertMany([
  {
    id_orden: 1,
    id_equipo: 5,
    equipo: "Sistema contra incendios",
    edificio: "Residencial Los Olivos",
    proveedor: {
      id_proveedor: 3,
      razon_social: "Protección Contra Incendios del Perú S.A.C.",
      ruc: "20523698743"
    },
    tipo_servicio: "Inspección de sistema contra incendios",
    fecha_finalizacion: ISODate("2026-05-04T00:00:00Z"),
    tecnico: {
      nombre: "Miguel Torres",
      telefono: "987001371"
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
        resultado: "observado",
        observacion: "Requiere ajuste en próxima visita"
      },
      {
        item: "Señalización",
        resultado: "conforme"
      },
      {
        item: "Luces de emergencia",
        resultado: "observado",
        observacion: "Desgaste visible, programar cambio"
      }
    ],
    mediciones: {
      presion_red_psi: 90
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_1/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_1/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1001",
        categoria: "mano de obra",
        monto: 962.38
      }
    ],
    conformidad: {
      firmado_por: "Conserje Olivos",
      cargo: "conserje",
      fecha: ISODate("2026-05-04T00:00:00Z")
    }
  },
  {
    id_orden: 2,
    id_equipo: 3,
    equipo: "Tablero eléctrico",
    edificio: "Residencial Los Olivos",
    proveedor: {
      id_proveedor: 4,
      razon_social: "ElectroMant Técnicos S.R.L.",
      ruc: "20534567894"
    },
    tipo_servicio: "Reparación correctiva",
    fecha_finalizacion: ISODate("2026-05-04T00:00:00Z"),
    tecnico: {
      nombre: "Raúl Chávez",
      telefono: "987002742"
    },
    checklist: [
      {
        item: "Diagnóstico de falla",
        resultado: "observado",
        observacion: "Requiere ajuste en próxima visita"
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
        comprobante: "F001-1002",
        categoria: "mano de obra",
        monto: 807.67
      },
      {
        comprobante: "F001-1003",
        categoria: "repuestos",
        monto: 317.77
      }
    ],
    conformidad: {
      firmado_por: "Conserje Olivos",
      cargo: "conserje",
      fecha: ISODate("2026-05-04T00:00:00Z")
    }
  },
  {
    id_orden: 3,
    id_equipo: 19,
    equipo: "Ascensor",
    edificio: "Edificio Las Palmeras",
    proveedor: {
      id_proveedor: 5,
      razon_social: "Juan Pérez Gamarra",
      ruc: "10456789125"
    },
    tipo_servicio: "Reparación correctiva",
    fecha_finalizacion: ISODate("2026-05-04T00:00:00Z"),
    tecnico: {
      nombre: "Jorge Vílchez",
      telefono: "987004113"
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
        url: "https://evidencias.condotrack.pe/orden_3/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_3/despues.jpg",
        descripcion: "Trabajo terminado"
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_3/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1004",
        categoria: "mano de obra",
        monto: 666.3
      },
      {
        comprobante: "F001-1005",
        categoria: "repuestos",
        monto: 227.11
      }
    ],
    conformidad: {
      firmado_por: "Conserje Palmeras",
      cargo: "conserje",
      fecha: ISODate("2026-05-04T00:00:00Z")
    }
  },
  {
    id_orden: 4,
    id_equipo: 1,
    equipo: "Cisterna",
    edificio: "Residencial Los Olivos",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Limpieza y desinfección de cisterna",
    fecha_finalizacion: ISODate("2026-05-11T00:00:00Z"),
    tecnico: {
      nombre: "Pedro Quispe",
      telefono: "987005484"
    },
    checklist: [
      {
        item: "Vaciado",
        resultado: "observado",
        observacion: "Se recomienda reemplazo en 3 meses"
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
      cloro_residual_ppm: 1.02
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
      }
    ],
    pagos: [
      {
        comprobante: "F001-1006",
        categoria: "mano de obra",
        monto: 564.98
      }
    ],
    conformidad: {
      firmado_por: "Conserje Olivos",
      cargo: "conserje",
      fecha: ISODate("2026-05-11T00:00:00Z")
    }
  },
  {
    id_orden: 5,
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
        resultado: "observado",
        observacion: "Desgaste visible, programar cambio"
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
        comprobante: "F001-1007",
        categoria: "mano de obra",
        monto: 573.02
      },
      {
        comprobante: "F001-1008",
        categoria: "repuestos",
        monto: 159.88
      }
    ],
    conformidad: {
      firmado_por: "Conserje Palmeras",
      cargo: "conserje",
      fecha: ISODate("2026-05-14T00:00:00Z")
    }
  },
  {
    id_orden: 6,
    id_equipo: 7,
    equipo: "Bomba de agua",
    edificio: "Condominio Parque San Martín",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Revisión de bombas de agua",
    fecha_finalizacion: ISODate("2026-05-15T00:00:00Z"),
    tecnico: {
      nombre: "Pedro Quispe",
      telefono: "987008226"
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
      amperaje_a: 6.7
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
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_6/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1009",
        categoria: "mano de obra",
        monto: 396.88
      },
      {
        comprobante: "F001-1010",
        categoria: "repuestos",
        monto: 112.03
      }
    ],
    conformidad: {
      firmado_por: "Conserje Martín",
      cargo: "conserje",
      fecha: ISODate("2026-05-15T00:00:00Z")
    }
  },
  {
    id_orden: 7,
    id_equipo: 11,
    equipo: "Cisterna",
    edificio: "Torre Miraflores Park",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Limpieza y desinfección de cisterna",
    fecha_finalizacion: ISODate("2026-05-19T00:00:00Z"),
    tecnico: {
      nombre: "Pedro Quispe",
      telefono: "987009597"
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
      cloro_residual_ppm: 0.56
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
      }
    ],
    pagos: [
      {
        comprobante: "F001-1011",
        categoria: "mano de obra",
        monto: 503.3
      }
    ],
    conformidad: {
      firmado_por: "Conserje Park",
      cargo: "conserje",
      fecha: ISODate("2026-05-19T00:00:00Z")
    }
  },
  {
    id_orden: 8,
    id_equipo: 22,
    equipo: "Bomba de agua",
    edificio: "Condominio Villa Surco",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Revisión de bombas de agua",
    fecha_finalizacion: ISODate("2026-05-20T00:00:00Z"),
    tecnico: {
      nombre: "Pedro Quispe",
      telefono: "987010968"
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
        resultado: "observado",
        observacion: "Desgaste visible, programar cambio"
      }
    ],
    mediciones: {
      presion_psi: 55,
      amperaje_a: 6.5
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_8/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_8/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1012",
        categoria: "mano de obra",
        monto: 362.13
      }
    ],
    conformidad: {
      firmado_por: "Conserje Surco",
      cargo: "conserje",
      fecha: ISODate("2026-05-20T00:00:00Z")
    }
  },
  {
    id_orden: 9,
    id_equipo: 24,
    equipo: "Ascensor",
    edificio: "Condominio Villa Surco",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-05-26T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987012339"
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
      nivelacion_mm: 2
    },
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
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_9/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1013",
        categoria: "mano de obra",
        monto: 387.22
      }
    ],
    conformidad: {
      firmado_por: "Conserje Surco",
      cargo: "conserje",
      fecha: ISODate("2026-05-26T00:00:00Z")
    }
  },
  {
    id_orden: 10,
    id_equipo: 20,
    equipo: "Sistema contra incendios",
    edificio: "Edificio Las Palmeras",
    proveedor: {
      id_proveedor: 3,
      razon_social: "Protección Contra Incendios del Perú S.A.C.",
      ruc: "20523698743"
    },
    tipo_servicio: "Inspección de sistema contra incendios",
    fecha_finalizacion: ISODate("2026-06-04T00:00:00Z"),
    tecnico: {
      nombre: "Miguel Torres",
      telefono: "987013710"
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
        comprobante: "F001-1014",
        categoria: "mano de obra",
        monto: 854.54
      }
    ],
    conformidad: {
      firmado_por: "Conserje Palmeras",
      cargo: "conserje",
      fecha: ISODate("2026-06-04T00:00:00Z")
    }
  },
  {
    id_orden: 11,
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
      telefono: "987015081"
    },
    checklist: [
      {
        item: "Sellos mecánicos",
        resultado: "conforme"
      },
      {
        item: "Rodamientos",
        resultado: "no aplica"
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
        url: "https://evidencias.condotrack.pe/orden_11/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_11/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1015",
        categoria: "mano de obra",
        monto: 412.99
      }
    ],
    conformidad: {
      firmado_por: "Conserje Olivos",
      cargo: "conserje",
      fecha: ISODate("2026-06-05T00:00:00Z")
    }
  },
  {
    id_orden: 12,
    id_equipo: 14,
    equipo: "Ascensor",
    edificio: "Torre Miraflores Park",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-06-08T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987016452"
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
      nivelacion_mm: 2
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
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_12/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1016",
        categoria: "mano de obra",
        monto: 499.21
      },
      {
        comprobante: "F001-1017",
        categoria: "repuestos",
        monto: 177.76
      }
    ],
    conformidad: {
      firmado_por: "Conserje Park",
      cargo: "conserje",
      fecha: ISODate("2026-06-08T00:00:00Z")
    }
  },
  {
    id_orden: 13,
    id_equipo: 17,
    equipo: "Bomba de agua",
    edificio: "Edificio Las Palmeras",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Revisión de bombas de agua",
    fecha_finalizacion: ISODate("2026-06-09T00:00:00Z"),
    tecnico: {
      nombre: "Pedro Quispe",
      telefono: "987017823"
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
      amperaje_a: 6.4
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
        comprobante: "F001-1018",
        categoria: "mano de obra",
        monto: 397.85
      }
    ],
    conformidad: {
      firmado_por: "Conserje Palmeras",
      cargo: "conserje",
      fecha: ISODate("2026-06-09T00:00:00Z")
    }
  },
  {
    id_orden: 14,
    id_equipo: 4,
    equipo: "Ascensor",
    edificio: "Residencial Los Olivos",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-06-14T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987019194"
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
      nivelacion_mm: 5
    },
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
      }
    ],
    pagos: [
      {
        comprobante: "F001-1019",
        categoria: "mano de obra",
        monto: 420.86
      }
    ],
    conformidad: {
      firmado_por: "Conserje Olivos",
      cargo: "conserje",
      fecha: ISODate("2026-06-14T00:00:00Z")
    }
  },
  {
    id_orden: 15,
    id_equipo: 9,
    equipo: "Ascensor",
    edificio: "Condominio Parque San Martín",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-06-15T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987020565"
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
        resultado: "no aplica"
      },
      {
        item: "Botonera",
        resultado: "conforme"
      },
      {
        item: "Prueba de paracaídas",
        resultado: "observado",
        observacion: "Se recomienda reemplazo en 3 meses"
      }
    ],
    mediciones: {
      nivelacion_mm: 3
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_15/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_15/despues.jpg",
        descripcion: "Trabajo terminado"
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_15/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1020",
        categoria: "mano de obra",
        monto: 440.58
      }
    ],
    conformidad: {
      firmado_por: "Conserje Martín",
      cargo: "conserje",
      fecha: ISODate("2026-06-15T00:00:00Z")
    }
  },
  {
    id_orden: 16,
    id_equipo: 18,
    equipo: "Tablero eléctrico",
    edificio: "Edificio Las Palmeras",
    proveedor: {
      id_proveedor: 4,
      razon_social: "ElectroMant Técnicos S.R.L.",
      ruc: "20534567894"
    },
    tipo_servicio: "Mantenimiento de tablero eléctrico",
    fecha_finalizacion: ISODate("2026-06-16T00:00:00Z"),
    tecnico: {
      nombre: "Raúl Chávez",
      telefono: "987021936"
    },
    checklist: [
      {
        item: "Ajuste de borneras",
        resultado: "no aplica"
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
      temperatura_max_c: 55,
      resistencia_tierra_ohm: 4.6
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_16/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_16/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1021",
        categoria: "mano de obra",
        monto: 506.35
      },
      {
        comprobante: "F001-1022",
        categoria: "repuestos",
        monto: 169.39
      }
    ],
    conformidad: {
      firmado_por: "Conserje Palmeras",
      cargo: "conserje",
      fecha: ISODate("2026-06-16T00:00:00Z")
    }
  },
  {
    id_orden: 17,
    id_equipo: 19,
    equipo: "Ascensor",
    edificio: "Edificio Las Palmeras",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-06-18T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987023307"
    },
    checklist: [
      {
        item: "Frenos",
        resultado: "conforme"
      },
      {
        item: "Cables de tracción",
        resultado: "no aplica"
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
        comprobante: "F001-1023",
        categoria: "mano de obra",
        monto: 465.83
      },
      {
        comprobante: "F001-1024",
        categoria: "repuestos",
        monto: 206.83
      }
    ],
    conformidad: {
      firmado_por: "Conserje Palmeras",
      cargo: "conserje",
      fecha: ISODate("2026-06-18T00:00:00Z")
    }
  },
  {
    id_orden: 18,
    id_equipo: 16,
    equipo: "Cisterna",
    edificio: "Edificio Las Palmeras",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Limpieza y desinfección de cisterna",
    fecha_finalizacion: ISODate("2026-06-19T00:00:00Z"),
    tecnico: {
      nombre: "Pedro Quispe",
      telefono: "987024678"
    },
    checklist: [
      {
        item: "Vaciado",
        resultado: "observado",
        observacion: "Requiere ajuste en próxima visita"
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
      cloro_residual_ppm: 0.92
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
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_18/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1025",
        categoria: "mano de obra",
        monto: 476.58
      }
    ],
    conformidad: {
      firmado_por: "Conserje Palmeras",
      cargo: "conserje",
      fecha: ISODate("2026-06-19T00:00:00Z")
    }
  },
  {
    id_orden: 19,
    id_equipo: 9,
    equipo: "Ascensor",
    edificio: "Condominio Parque San Martín",
    proveedor: {
      id_proveedor: 5,
      razon_social: "Juan Pérez Gamarra",
      ruc: "10456789125"
    },
    tipo_servicio: "Reparación correctiva",
    fecha_finalizacion: ISODate("2026-06-21T00:00:00Z"),
    tecnico: {
      nombre: "Jorge Vílchez",
      telefono: "987026049"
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
        resultado: "no aplica"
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
      }
    ],
    pagos: [
      {
        comprobante: "F001-1026",
        categoria: "mano de obra",
        monto: 649.37
      },
      {
        comprobante: "F001-1027",
        categoria: "repuestos",
        monto: 222.41
      }
    ],
    conformidad: {
      firmado_por: "Conserje Martín",
      cargo: "conserje",
      fecha: ISODate("2026-06-21T00:00:00Z")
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
    fecha_finalizacion: ISODate("2026-06-22T00:00:00Z"),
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
        resultado: "observado",
        observacion: "Desgaste visible, programar cambio"
      },
      {
        item: "Puesta a tierra",
        resultado: "conforme"
      }
    ],
    mediciones: {
      temperatura_max_c: 42,
      resistencia_tierra_ohm: 5.6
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
        comprobante: "F001-1028",
        categoria: "mano de obra",
        monto: 613.24
      }
    ],
    conformidad: {
      firmado_por: "Conserje Park",
      cargo: "conserje",
      fecha: ISODate("2026-06-22T00:00:00Z")
    }
  },
  {
    id_orden: 21,
    id_equipo: 24,
    equipo: "Ascensor",
    edificio: "Condominio Villa Surco",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-06-24T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987028791"
    },
    checklist: [
      {
        item: "Frenos",
        resultado: "observado",
        observacion: "Desgaste visible, programar cambio"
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
      nivelacion_mm: 5
    },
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
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_21/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1029",
        categoria: "mano de obra",
        monto: 421.72
      }
    ],
    conformidad: {
      firmado_por: "Conserje Surco",
      cargo: "conserje",
      fecha: ISODate("2026-06-24T00:00:00Z")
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
    fecha_finalizacion: ISODate("2026-06-25T00:00:00Z"),
    tecnico: {
      nombre: "Miguel Torres",
      telefono: "987030162"
    },
    checklist: [
      {
        item: "Presión de red",
        resultado: "no aplica"
      },
      {
        item: "Mangueras",
        resultado: "observado",
        observacion: "Se recomienda reemplazo en 3 meses"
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
      presion_red_psi: 110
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
      }
    ],
    pagos: [
      {
        comprobante: "F001-1030",
        categoria: "mano de obra",
        monto: 905.98
      }
    ],
    conformidad: {
      firmado_por: "Conserje Park",
      cargo: "conserje",
      fecha: ISODate("2026-06-25T00:00:00Z")
    }
  },
  {
    id_orden: 23,
    id_equipo: 14,
    equipo: "Ascensor",
    edificio: "Torre Miraflores Park",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-07-08T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987031533"
    },
    checklist: [
      {
        item: "Frenos",
        resultado: "no aplica"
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
        resultado: "observado",
        observacion: "Se recomienda reemplazo en 3 meses"
      }
    ],
    mediciones: {
      nivelacion_mm: 3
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
        comprobante: "F001-1031",
        categoria: "mano de obra",
        monto: 440.21
      },
      {
        comprobante: "F001-1032",
        categoria: "repuestos",
        monto: 132.29
      }
    ],
    conformidad: {
      firmado_por: "Conserje Park",
      cargo: "conserje",
      fecha: ISODate("2026-07-08T00:00:00Z")
    }
  },
  {
    id_orden: 24,
    id_equipo: 6,
    equipo: "Cisterna",
    edificio: "Condominio Parque San Martín",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Limpieza y desinfección de cisterna",
    fecha_finalizacion: ISODate("2026-07-08T00:00:00Z"),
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
      cloro_residual_ppm: 0.89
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
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_24/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1033",
        categoria: "mano de obra",
        monto: 538.32
      }
    ],
    conformidad: {
      firmado_por: "Conserje Martín",
      cargo: "conserje",
      fecha: ISODate("2026-07-08T00:00:00Z")
    }
  },
  {
    id_orden: 25,
    id_equipo: 4,
    equipo: "Ascensor",
    edificio: "Residencial Los Olivos",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-07-16T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987034275"
    },
    checklist: [
      {
        item: "Frenos",
        resultado: "observado",
        observacion: "Se recomienda reemplazo en 3 meses"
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
        resultado: "observado",
        observacion: "Se recomienda reemplazo en 3 meses"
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
        url: "https://evidencias.condotrack.pe/orden_25/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_25/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1034",
        categoria: "mano de obra",
        monto: 493.52
      }
    ],
    conformidad: {
      firmado_por: "Conserje Olivos",
      cargo: "conserje",
      fecha: ISODate("2026-07-16T00:00:00Z")
    }
  },
  {
    id_orden: 26,
    id_equipo: 9,
    equipo: "Ascensor",
    edificio: "Condominio Parque San Martín",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-07-15T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987035646"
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
      nivelacion_mm: 2
    },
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
      }
    ],
    pagos: [
      {
        comprobante: "F001-1035",
        categoria: "mano de obra",
        monto: 398.96
      }
    ],
    conformidad: {
      firmado_por: "Conserje Martín",
      cargo: "conserje",
      fecha: ISODate("2026-07-15T00:00:00Z")
    }
  },
  {
    id_orden: 27,
    id_equipo: 7,
    equipo: "Bomba de agua",
    edificio: "Condominio Parque San Martín",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Reparación correctiva",
    fecha_finalizacion: ISODate("2026-07-16T00:00:00Z"),
    tecnico: {
      nombre: "Pedro Quispe",
      telefono: "987037017"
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
        url: "https://evidencias.condotrack.pe/orden_27/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_27/despues.jpg",
        descripcion: "Trabajo terminado"
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_27/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1036",
        categoria: "mano de obra",
        monto: 481.84
      },
      {
        comprobante: "F001-1037",
        categoria: "repuestos",
        monto: 124.84
      }
    ],
    conformidad: {
      firmado_por: "Conserje Martín",
      cargo: "conserje",
      fecha: ISODate("2026-07-16T00:00:00Z")
    }
  },
  {
    id_orden: 28,
    id_equipo: 19,
    equipo: "Ascensor",
    edificio: "Edificio Las Palmeras",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-07-20T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987038388"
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
        resultado: "observado",
        observacion: "Se recomienda reemplazo en 3 meses"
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
        comprobante: "F001-1038",
        categoria: "mano de obra",
        monto: 432.25
      }
    ],
    conformidad: {
      firmado_por: "Conserje Palmeras",
      cargo: "conserje",
      fecha: ISODate("2026-07-20T00:00:00Z")
    }
  },
  {
    id_orden: 29,
    id_equipo: 21,
    equipo: "Cisterna",
    edificio: "Condominio Villa Surco",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Limpieza y desinfección de cisterna",
    fecha_finalizacion: ISODate("2026-07-21T00:00:00Z"),
    tecnico: {
      nombre: "Pedro Quispe",
      telefono: "987039759"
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
      cloro_residual_ppm: 0.55
    },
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
      }
    ],
    pagos: [
      {
        comprobante: "F001-1039",
        categoria: "mano de obra",
        monto: 533.72
      }
    ],
    conformidad: {
      firmado_por: "Conserje Surco",
      cargo: "conserje",
      fecha: ISODate("2026-07-21T00:00:00Z")
    }
  },
  {
    id_orden: 30,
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
      telefono: "987041130"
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
        resultado: "conforme"
      }
    ],
    mediciones: {
      temperatura_max_c: 42,
      resistencia_tierra_ohm: 4.2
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
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_30/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1040",
        categoria: "mano de obra",
        monto: 607.65
      }
    ],
    conformidad: {
      firmado_por: "Conserje Olivos",
      cargo: "conserje",
      fecha: ISODate("2026-07-26T00:00:00Z")
    }
  },
  {
    id_orden: 31,
    id_equipo: 24,
    equipo: "Ascensor",
    edificio: "Condominio Villa Surco",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-07-25T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987042501"
    },
    checklist: [
      {
        item: "Frenos",
        resultado: "conforme"
      },
      {
        item: "Cables de tracción",
        resultado: "observado",
        observacion: "Se recomienda reemplazo en 3 meses"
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
        resultado: "no aplica"
      }
    ],
    mediciones: {
      nivelacion_mm: 3
    },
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
        comprobante: "F001-1041",
        categoria: "mano de obra",
        monto: 407.07
      },
      {
        comprobante: "F001-1042",
        categoria: "repuestos",
        monto: 109.42
      }
    ],
    conformidad: {
      firmado_por: "Conserje Surco",
      cargo: "conserje",
      fecha: ISODate("2026-07-25T00:00:00Z")
    }
  },
  {
    id_orden: 32,
    id_equipo: 12,
    equipo: "Bomba de agua",
    edificio: "Torre Miraflores Park",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Revisión de bombas de agua",
    fecha_finalizacion: ISODate("2026-07-27T00:00:00Z"),
    tecnico: {
      nombre: "Pedro Quispe",
      telefono: "987043872"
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
        resultado: "observado",
        observacion: "Requiere ajuste en próxima visita"
      },
      {
        item: "Ruido y vibración",
        resultado: "observado",
        observacion: "Desgaste visible, programar cambio"
      }
    ],
    mediciones: {
      presion_psi: 50,
      amperaje_a: 7.1
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_32/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_32/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1043",
        categoria: "mano de obra",
        monto: 384.14
      },
      {
        comprobante: "F001-1044",
        categoria: "repuestos",
        monto: 186.35
      }
    ],
    conformidad: {
      firmado_por: "Conserje Park",
      cargo: "conserje",
      fecha: ISODate("2026-07-27T00:00:00Z")
    }
  },
  {
    id_orden: 33,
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
      telefono: "987045243"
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
      presion_red_psi: 110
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
        comprobante: "F001-1045",
        categoria: "mano de obra",
        monto: 859.23
      },
      {
        comprobante: "F001-1046",
        categoria: "repuestos",
        monto: 232.44
      }
    ],
    conformidad: {
      firmado_por: "Conserje Surco",
      cargo: "conserje",
      fecha: ISODate("2026-07-27T00:00:00Z")
    }
  },
  {
    id_orden: 34,
    id_equipo: 14,
    equipo: "Ascensor",
    edificio: "Torre Miraflores Park",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-08-06T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987046614"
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
        resultado: "observado",
        observacion: "Se recomienda reemplazo en 3 meses"
      }
    ],
    mediciones: {
      nivelacion_mm: 5
    },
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
        comprobante: "F001-1047",
        categoria: "mano de obra",
        monto: 445.36
      }
    ],
    conformidad: {
      firmado_por: "Conserje Park",
      cargo: "conserje",
      fecha: ISODate("2026-08-06T00:00:00Z")
    }
  },
  {
    id_orden: 35,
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
      telefono: "987047985"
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
        comprobante: "F001-1048",
        categoria: "mano de obra",
        monto: 766.6
      },
      {
        comprobante: "F001-1049",
        categoria: "repuestos",
        monto: 192.65
      }
    ],
    conformidad: {
      firmado_por: "Conserje Park",
      cargo: "conserje",
      fecha: ISODate("2026-08-10T00:00:00Z")
    }
  },
  {
    id_orden: 36,
    id_equipo: 4,
    equipo: "Ascensor",
    edificio: "Residencial Los Olivos",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-08-14T00:00:00Z"),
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
        comprobante: "F001-1050",
        categoria: "mano de obra",
        monto: 486.26
      }
    ],
    conformidad: {
      firmado_por: "Conserje Olivos",
      cargo: "conserje",
      fecha: ISODate("2026-08-14T00:00:00Z")
    }
  },
  {
    id_orden: 37,
    id_equipo: 9,
    equipo: "Ascensor",
    edificio: "Condominio Parque San Martín",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-08-14T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987050727"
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
        resultado: "observado",
        observacion: "Requiere ajuste en próxima visita"
      }
    ],
    mediciones: {
      nivelacion_mm: 3
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_37/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_37/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1051",
        categoria: "mano de obra",
        monto: 460.53
      }
    ],
    conformidad: {
      firmado_por: "Conserje Martín",
      cargo: "conserje",
      fecha: ISODate("2026-08-14T00:00:00Z")
    }
  },
  {
    id_orden: 38,
    id_equipo: 7,
    equipo: "Bomba de agua",
    edificio: "Condominio Parque San Martín",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Revisión de bombas de agua",
    fecha_finalizacion: ISODate("2026-08-16T00:00:00Z"),
    tecnico: {
      nombre: "Pedro Quispe",
      telefono: "987052098"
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
      amperaje_a: 7.3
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
        comprobante: "F001-1052",
        categoria: "mano de obra",
        monto: 362.95
      }
    ],
    conformidad: {
      firmado_por: "Conserje Martín",
      cargo: "conserje",
      fecha: ISODate("2026-08-16T00:00:00Z")
    }
  },
  {
    id_orden: 39,
    id_equipo: 22,
    equipo: "Bomba de agua",
    edificio: "Condominio Villa Surco",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Revisión de bombas de agua",
    fecha_finalizacion: ISODate("2026-08-20T00:00:00Z"),
    tecnico: {
      nombre: "Pedro Quispe",
      telefono: "987053469"
    },
    checklist: [
      {
        item: "Sellos mecánicos",
        resultado: "conforme"
      },
      {
        item: "Rodamientos",
        resultado: "observado",
        observacion: "Requiere ajuste en próxima visita"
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
      amperaje_a: 6.9
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_39/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_39/despues.jpg",
        descripcion: "Trabajo terminado"
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_39/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1053",
        categoria: "mano de obra",
        monto: 414.95
      }
    ],
    conformidad: {
      firmado_por: "Conserje Surco",
      cargo: "conserje",
      fecha: ISODate("2026-08-20T00:00:00Z")
    }
  },
  {
    id_orden: 40,
    id_equipo: 17,
    equipo: "Bomba de agua",
    edificio: "Edificio Las Palmeras",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Reparación correctiva",
    fecha_finalizacion: ISODate("2026-08-22T00:00:00Z"),
    tecnico: {
      nombre: "Pedro Quispe",
      telefono: "987054840"
    },
    checklist: [
      {
        item: "Diagnóstico de falla",
        resultado: "observado",
        observacion: "Desgaste visible, programar cambio"
      },
      {
        item: "Cambio de pieza",
        resultado: "observado",
        observacion: "Requiere ajuste en próxima visita"
      },
      {
        item: "Prueba de funcionamiento",
        resultado: "conforme"
      }
    ],
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_40/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_40/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1054",
        categoria: "mano de obra",
        monto: 523.21
      },
      {
        comprobante: "F001-1055",
        categoria: "repuestos",
        monto: 176.02
      }
    ],
    conformidad: {
      firmado_por: "Conserje Palmeras",
      cargo: "conserje",
      fecha: ISODate("2026-08-22T00:00:00Z")
    }
  },
  {
    id_orden: 41,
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
      telefono: "987056211"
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
        url: "https://evidencias.condotrack.pe/orden_41/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_41/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1056",
        categoria: "mano de obra",
        monto: 784.04
      },
      {
        comprobante: "F001-1057",
        categoria: "repuestos",
        monto: 302.31
      }
    ],
    conformidad: {
      firmado_por: "Conserje Surco",
      cargo: "conserje",
      fecha: ISODate("2026-08-25T00:00:00Z")
    }
  },
  {
    id_orden: 42,
    id_equipo: 24,
    equipo: "Ascensor",
    edificio: "Condominio Villa Surco",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-08-24T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987057582"
    },
    checklist: [
      {
        item: "Frenos",
        resultado: "observado",
        observacion: "Desgaste visible, programar cambio"
      },
      {
        item: "Cables de tracción",
        resultado: "conforme"
      },
      {
        item: "Puertas de cabina",
        resultado: "no aplica"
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
        url: "https://evidencias.condotrack.pe/orden_42/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_42/despues.jpg",
        descripcion: "Trabajo terminado"
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_42/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1058",
        categoria: "mano de obra",
        monto: 428.46
      },
      {
        comprobante: "F001-1059",
        categoria: "repuestos",
        monto: 249.42
      }
    ],
    conformidad: {
      firmado_por: "Conserje Surco",
      cargo: "conserje",
      fecha: ISODate("2026-08-24T00:00:00Z")
    }
  },
  {
    id_orden: 43,
    id_equipo: 2,
    equipo: "Bomba de agua",
    edificio: "Residencial Los Olivos",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Revisión de bombas de agua",
    fecha_finalizacion: ISODate("2026-09-05T00:00:00Z"),
    tecnico: {
      nombre: "Pedro Quispe",
      telefono: "987058953"
    },
    checklist: [
      {
        item: "Sellos mecánicos",
        resultado: "conforme"
      },
      {
        item: "Rodamientos",
        resultado: "observado",
        observacion: "Requiere ajuste en próxima visita"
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
      amperaje_a: 6.6
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_43/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_43/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1060",
        categoria: "mano de obra",
        monto: 361.27
      },
      {
        comprobante: "F001-1061",
        categoria: "repuestos",
        monto: 154.1
      }
    ],
    conformidad: {
      firmado_por: "Conserje Olivos",
      cargo: "conserje",
      fecha: ISODate("2026-09-05T00:00:00Z")
    }
  },
  {
    id_orden: 44,
    id_equipo: 14,
    equipo: "Ascensor",
    edificio: "Torre Miraflores Park",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-09-08T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987060324"
    },
    checklist: [
      {
        item: "Frenos",
        resultado: "observado",
        observacion: "Se recomienda reemplazo en 3 meses"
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
        resultado: "observado",
        observacion: "Desgaste visible, programar cambio"
      }
    ],
    mediciones: {
      nivelacion_mm: 5
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_44/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_44/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1062",
        categoria: "mano de obra",
        monto: 390.9
      }
    ],
    conformidad: {
      firmado_por: "Conserje Park",
      cargo: "conserje",
      fecha: ISODate("2026-09-08T00:00:00Z")
    }
  },
  {
    id_orden: 45,
    id_equipo: 14,
    equipo: "Ascensor",
    edificio: "Torre Miraflores Park",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Reparación correctiva",
    fecha_finalizacion: ISODate("2026-09-06T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987061695"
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
        url: "https://evidencias.condotrack.pe/orden_45/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_45/despues.jpg",
        descripcion: "Trabajo terminado"
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_45/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1063",
        categoria: "mano de obra",
        monto: 623.86
      },
      {
        comprobante: "F001-1064",
        categoria: "repuestos",
        monto: 340.79
      }
    ],
    conformidad: {
      firmado_por: "Conserje Park",
      cargo: "conserje",
      fecha: ISODate("2026-09-06T00:00:00Z")
    }
  },
  {
    id_orden: 46,
    id_equipo: 17,
    equipo: "Bomba de agua",
    edificio: "Edificio Las Palmeras",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Revisión de bombas de agua",
    fecha_finalizacion: ISODate("2026-09-07T00:00:00Z"),
    tecnico: {
      nombre: "Pedro Quispe",
      telefono: "987063066"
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
      presion_psi: 45,
      amperaje_a: 7.5
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_46/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_46/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1065",
        categoria: "mano de obra",
        monto: 379.44
      },
      {
        comprobante: "F001-1066",
        categoria: "repuestos",
        monto: 99.11
      }
    ],
    conformidad: {
      firmado_por: "Conserje Palmeras",
      cargo: "conserje",
      fecha: ISODate("2026-09-07T00:00:00Z")
    }
  },
  {
    id_orden: 47,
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
      telefono: "987064437"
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
      resistencia_tierra_ohm: 3.8
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_47/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_47/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1067",
        categoria: "mano de obra",
        monto: 557.08
      }
    ],
    conformidad: {
      firmado_por: "Conserje Surco",
      cargo: "conserje",
      fecha: ISODate("2026-09-14T00:00:00Z")
    }
  },
  {
    id_orden: 48,
    id_equipo: 4,
    equipo: "Ascensor",
    edificio: "Residencial Los Olivos",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-09-15T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987065808"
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
        resultado: "observado",
        observacion: "Desgaste visible, programar cambio"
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
        url: "https://evidencias.condotrack.pe/orden_48/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_48/despues.jpg",
        descripcion: "Trabajo terminado"
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_48/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1068",
        categoria: "mano de obra",
        monto: 498.39
      }
    ],
    conformidad: {
      firmado_por: "Conserje Olivos",
      cargo: "conserje",
      fecha: ISODate("2026-09-15T00:00:00Z")
    }
  },
  {
    id_orden: 49,
    id_equipo: 9,
    equipo: "Ascensor",
    edificio: "Condominio Parque San Martín",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-09-14T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987067179"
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
      nivelacion_mm: 2
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_49/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_49/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1069",
        categoria: "mano de obra",
        monto: 437.74
      },
      {
        comprobante: "F001-1070",
        categoria: "repuestos",
        monto: 166.0
      }
    ],
    conformidad: {
      firmado_por: "Conserje Martín",
      cargo: "conserje",
      fecha: ISODate("2026-09-14T00:00:00Z")
    }
  },
  {
    id_orden: 50,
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
      telefono: "987068550"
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
        url: "https://evidencias.condotrack.pe/orden_50/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_50/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1071",
        categoria: "mano de obra",
        monto: 801.93
      },
      {
        comprobante: "F001-1072",
        categoria: "repuestos",
        monto: 263.53
      }
    ],
    conformidad: {
      firmado_por: "Conserje Martín",
      cargo: "conserje",
      fecha: ISODate("2026-09-17T00:00:00Z")
    }
  },
  {
    id_orden: 51,
    id_equipo: 21,
    equipo: "Cisterna",
    edificio: "Condominio Villa Surco",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Reparación correctiva",
    fecha_finalizacion: ISODate("2026-09-22T00:00:00Z"),
    tecnico: {
      nombre: "Pedro Quispe",
      telefono: "987069921"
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
        url: "https://evidencias.condotrack.pe/orden_51/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_51/despues.jpg",
        descripcion: "Trabajo terminado"
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_51/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1073",
        categoria: "mano de obra",
        monto: 667.67
      },
      {
        comprobante: "F001-1074",
        categoria: "repuestos",
        monto: 173.14
      }
    ],
    conformidad: {
      firmado_por: "Conserje Surco",
      cargo: "conserje",
      fecha: ISODate("2026-09-22T00:00:00Z")
    }
  },
  {
    id_orden: 52,
    id_equipo: 24,
    equipo: "Ascensor",
    edificio: "Condominio Villa Surco",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-09-26T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987071292"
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
        resultado: "observado",
        observacion: "Desgaste visible, programar cambio"
      },
      {
        item: "Botonera",
        resultado: "conforme"
      },
      {
        item: "Prueba de paracaídas",
        resultado: "observado",
        observacion: "Requiere ajuste en próxima visita"
      }
    ],
    mediciones: {
      nivelacion_mm: 2
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_52/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_52/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1075",
        categoria: "mano de obra",
        monto: 472.46
      }
    ],
    conformidad: {
      firmado_por: "Conserje Surco",
      cargo: "conserje",
      fecha: ISODate("2026-09-26T00:00:00Z")
    }
  },
  {
    id_orden: 53,
    id_equipo: 14,
    equipo: "Ascensor",
    edificio: "Torre Miraflores Park",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-10-08T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987072663"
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
        resultado: "observado",
        observacion: "Desgaste visible, programar cambio"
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
        url: "https://evidencias.condotrack.pe/orden_53/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_53/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1076",
        categoria: "mano de obra",
        monto: 438.31
      }
    ],
    conformidad: {
      firmado_por: "Conserje Park",
      cargo: "conserje",
      fecha: ISODate("2026-10-08T00:00:00Z")
    }
  },
  {
    id_orden: 54,
    id_equipo: 9,
    equipo: "Ascensor",
    edificio: "Condominio Parque San Martín",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-10-14T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987074034"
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
        resultado: "no aplica"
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
        url: "https://evidencias.condotrack.pe/orden_54/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_54/despues.jpg",
        descripcion: "Trabajo terminado"
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_54/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1077",
        categoria: "mano de obra",
        monto: 443.06
      },
      {
        comprobante: "F001-1078",
        categoria: "repuestos",
        monto: 243.94
      }
    ],
    conformidad: {
      firmado_por: "Conserje Martín",
      cargo: "conserje",
      fecha: ISODate("2026-10-14T00:00:00Z")
    }
  },
  {
    id_orden: 55,
    id_equipo: 12,
    equipo: "Bomba de agua",
    edificio: "Torre Miraflores Park",
    proveedor: {
      id_proveedor: 2,
      razon_social: "HidroServicios Lima E.I.R.L.",
      ruc: "20512378962"
    },
    tipo_servicio: "Revisión de bombas de agua",
    fecha_finalizacion: ISODate("2026-10-24T00:00:00Z"),
    tecnico: {
      nombre: "Pedro Quispe",
      telefono: "987075405"
    },
    checklist: [
      {
        item: "Sellos mecánicos",
        resultado: "observado",
        observacion: "Desgaste visible, programar cambio"
      },
      {
        item: "Rodamientos",
        resultado: "conforme"
      },
      {
        item: "Presostato",
        resultado: "observado",
        observacion: "Desgaste visible, programar cambio"
      },
      {
        item: "Ruido y vibración",
        resultado: "no aplica"
      }
    ],
    mediciones: {
      presion_psi: 55,
      amperaje_a: 8.0
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_55/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_55/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1079",
        categoria: "mano de obra",
        monto: 352.98
      }
    ],
    conformidad: {
      firmado_por: "Conserje Park",
      cargo: "conserje",
      fecha: ISODate("2026-10-24T00:00:00Z")
    }
  },
  {
    id_orden: 56,
    id_equipo: 24,
    equipo: "Ascensor",
    edificio: "Condominio Villa Surco",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-10-26T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987076776"
    },
    checklist: [
      {
        item: "Frenos",
        resultado: "observado",
        observacion: "Requiere ajuste en próxima visita"
      },
      {
        item: "Cables de tracción",
        resultado: "observado",
        observacion: "Desgaste visible, programar cambio"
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
        url: "https://evidencias.condotrack.pe/orden_56/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_56/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1080",
        categoria: "mano de obra",
        monto: 493.18
      }
    ],
    conformidad: {
      firmado_por: "Conserje Surco",
      cargo: "conserje",
      fecha: ISODate("2026-10-26T00:00:00Z")
    }
  },
  {
    id_orden: 58,
    id_equipo: 14,
    equipo: "Ascensor",
    edificio: "Torre Miraflores Park",
    proveedor: {
      id_proveedor: 1,
      razon_social: "Ascensores Andinos S.A.C.",
      ruc: "20498765431"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-11-07T00:00:00Z"),
    tecnico: {
      nombre: "Luis Huamán",
      telefono: "987079518"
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
        resultado: "observado",
        observacion: "Desgaste visible, programar cambio"
      },
      {
        item: "Botonera",
        resultado: "observado",
        observacion: "Desgaste visible, programar cambio"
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
        url: "https://evidencias.condotrack.pe/orden_58/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_58/despues.jpg",
        descripcion: "Trabajo terminado"
      },
      {
        tipo: "informe",
        url: "https://evidencias.condotrack.pe/orden_58/informe.pdf",
        descripcion: "Informe técnico"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1081",
        categoria: "mano de obra",
        monto: 415.56
      }
    ],
    conformidad: {
      firmado_por: "Conserje Park",
      cargo: "conserje",
      fecha: ISODate("2026-11-07T00:00:00Z")
    }
  },
  {
    id_orden: 60,
    id_equipo: 9,
    equipo: "Ascensor",
    edificio: "Condominio Parque San Martín",
    proveedor: {
      id_proveedor: 5,
      razon_social: "Juan Pérez Gamarra",
      ruc: "10456789125"
    },
    tipo_servicio: "Mantenimiento preventivo de ascensor",
    fecha_finalizacion: ISODate("2026-11-16T00:00:00Z"),
    tecnico: {
      nombre: "Jorge Vílchez",
      telefono: "987082260"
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
      nivelacion_mm: 5
    },
    evidencias: [
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_60/antes.jpg",
        descripcion: "Estado inicial"
      },
      {
        tipo: "foto",
        url: "https://evidencias.condotrack.pe/orden_60/despues.jpg",
        descripcion: "Trabajo terminado"
      }
    ],
    pagos: [
      {
        comprobante: "F001-1082",
        categoria: "mano de obra",
        monto: 389.47
      }
    ],
    conformidad: {
      firmado_por: "Conserje Martín",
      cargo: "conserje",
      fecha: ISODate("2026-11-16T00:00:00Z")
    }
  }
]);

db.incidencias.insertMany([
  {
    codigo: "INC-2026-001",
    id_edificio: 1,
    edificio: "Residencial Los Olivos",
    unidad: "202",
    reportado_por: {
      nombre: "Andrea Salas",
      rol: "residente"
    },
    categoria: "ascensor",
    descripcion: "El ascensor se detiene entre pisos y hace un ruido fuerte al frenar.",
    prioridad: "urgente",
    estado: "en atención",
    fecha_reporte: ISODate("2026-11-19T00:00:00Z"),
    id_equipo: 4,
    seguimiento: [
      {
        fecha: ISODate("2026-11-19T00:00:00Z"),
        estado: "abierta",
        comentario: "Incidencia registrada por residente",
        usuario: "Andrea Salas"
      },
      {
        fecha: ISODate("2026-11-20T00:00:00Z"),
        estado: "en atención",
        comentario: "Se coordinó la visita con el proveedor",
        usuario: "administración"
      }
    ],
    etiquetas: ["ruido", "detencion"],
    id_orden: 61,
    adjuntos: ["https://evidencias.condotrack.pe/incidencias/INC-2026-001.jpg"]
  },
  {
    codigo: "INC-2026-002",
    id_edificio: 2,
    edificio: "Condominio Parque San Martín",
    unidad: "202",
    reportado_por: {
      nombre: "Rosa Castillo Flores",
      rol: "propietario"
    },
    categoria: "ascensor",
    descripcion: "El ascensor se detuvo dos veces esta semana y hay adultos mayores en el piso 6.",
    prioridad: "alta",
    estado: "abierta",
    fecha_reporte: ISODate("2026-11-27T00:00:00Z"),
    id_equipo: 9,
    seguimiento: [
      {
        fecha: ISODate("2026-11-27T00:00:00Z"),
        estado: "abierta",
        comentario: "Incidencia registrada por propietario",
        usuario: "Rosa Castillo Flores"
      }
    ],
    etiquetas: ["detencion"]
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
    fecha_reporte: ISODate("2026-05-20T00:00:00Z"),
    id_equipo: 11,
    seguimiento: [
      {
        fecha: ISODate("2026-05-20T00:00:00Z"),
        estado: "abierta",
        comentario: "Incidencia registrada por propietario",
        usuario: "Lucía Paredes Vega"
      },
      {
        fecha: ISODate("2026-05-21T00:00:00Z"),
        estado: "en atención",
        comentario: "Se coordinó la visita con el proveedor",
        usuario: "administración"
      },
      {
        fecha: ISODate("2026-05-23T00:00:00Z"),
        estado: "resuelta",
        comentario: "Trabajo realizado y verificado",
        usuario: "administración"
      }
    ],
    etiquetas: ["calidad_agua"],
    id_orden: 7,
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
    unidad: "E-24",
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
    descripcion: "No se informó en el grupo cuánto costó el último mantenimiento del ascensor.",
    prioridad: "baja",
    estado: "cerrada",
    fecha_reporte: ISODate("2026-07-17T00:00:00Z"),
    id_equipo: 4,
    seguimiento: [
      {
        fecha: ISODate("2026-07-17T00:00:00Z"),
        estado: "abierta",
        comentario: "Incidencia registrada por propietario",
        usuario: "Carlos Mendoza Ríos"
      },
      {
        fecha: ISODate("2026-07-18T00:00:00Z"),
        estado: "en atención",
        comentario: "Se coordinó la visita con el proveedor",
        usuario: "administración"
      },
      {
        fecha: ISODate("2026-07-20T00:00:00Z"),
        estado: "resuelta",
        comentario: "Trabajo realizado y verificado",
        usuario: "administración"
      },
      {
        fecha: ISODate("2026-07-21T00:00:00Z"),
        estado: "cerrada",
        comentario: "El residente confirmó la solución",
        usuario: "Carlos Mendoza Ríos"
      }
    ],
    etiquetas: ["transparencia"],
    id_orden: 25,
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
    id_orden: 40
  },
  {
    codigo: "INC-2026-009",
    id_edificio: 5,
    edificio: "Condominio Villa Surco",
    unidad: "303",
    reportado_por: {
      nombre: "Jorge Salinas Quispe",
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
        usuario: "Jorge Salinas Quispe"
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
        usuario: "Jorge Salinas Quispe"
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
      nombre: "Andrés Rojas Pinto",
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
        usuario: "Andrés Rojas Pinto"
      },
      {
        fecha: ISODate("2026-11-13T00:00:00Z"),
        estado: "en atención",
        comentario: "Se coordinó la visita con el proveedor",
        usuario: "administración"
      }
    ],
    etiquetas: ["extintor"],
    id_orden: 59
  },
  {
    codigo: "INC-2026-012",
    id_edificio: 4,
    edificio: "Edificio Las Palmeras",
    unidad: "303",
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
