use("condotrack");
const hoy = new Date("2026-11-29T00:00:00Z");

// ===================== YANCE ABREGU, DEYBIS =====================
print("#### M1. Equipos con el plan de mantenimiento vencido");
printjson(db.equipos.find(
  { "plan.proxima_fecha": { $lt: hoy } },
  { _id: 1, nombre: 1, estado: 1, "ubicacion.edificio": 1, "plan.frecuencia": 1, "plan.proxima_fecha": 1 }
).sort({ "plan.proxima_fecha": 1 }).toArray());

print("#### M2. Gasto acumulado de mantenimiento por edificio");
printjson(db.equipos.aggregate([
  { $group: {
      _id: "$ubicacion.edificio",
      equipos: { $sum: 1 },
      gasto_total: { $sum: "$gasto_acumulado" },
      equipo_mas_costoso: { $max: "$gasto_acumulado" } } },
  { $project: { _id: 0, edificio: "$_id", equipos: 1, gasto_total: { $round: ["$gasto_total", 2] }, equipo_mas_costoso: 1 } },
  { $sort: { gasto_total: -1 } }
]).toArray());

// ===================== SALAZAR MEJÍA, CLINT PATRICK =====================
print("#### M3. Incidencias abiertas o en atención de prioridad alta o urgente");
printjson(db.incidencias.aggregate([
  { $match: { estado: { $in: ["abierta", "en atención"] }, prioridad: { $in: ["alta", "urgente"] } } },
  { $addFields: { nivel_prioridad: { $indexOfArray: [["baja", "media", "alta", "urgente"], "$prioridad"] } } },
  { $sort: { nivel_prioridad: -1, fecha_reporte: 1 } },
  { $project: { _id: 0, codigo: 1, edificio: 1, categoria: 1, prioridad: 1, estado: 1, fecha_reporte: 1 } }
]).toArray());

print("#### M4. Resumen de incidencias por categoría");
printjson(db.incidencias.aggregate([
  { $group: {
      _id: "$categoria",
      total: { $sum: 1 },
      pendientes: { $sum: { $cond: [{ $in: ["$estado", ["abierta", "en atención"]] }, 1, 0] } },
      urgentes: { $sum: { $cond: [{ $eq: ["$prioridad", "urgente"] }, 1, 0] } } } },
  { $project: { _id: 0, categoria: "$_id", total: 1, pendientes: 1, urgentes: 1 } },
  { $sort: { total: -1, categoria: 1 } }
]).toArray());

// ===================== FERNÁNDEZ ROJAS, SEBASTIAN FACUNDO =====================
print("#### M5. Reportes de servicio con observaciones en el checklist");
printjson(db.reportes_servicio.find(
  { checklist: { $elemMatch: { resultado: "observado" } } },
  { _id: 0, id_orden: 1, equipo: 1, edificio: 1, "proveedor.razon_social": 1,
    checklist: { $elemMatch: { resultado: "observado" } } }
).sort({ id_orden: 1 }).toArray());

print("#### M6. Monto facturado por proveedor según los reportes de servicio");
printjson(db.reportes_servicio.aggregate([
  { $unwind: "$pagos" },
  { $group: {
      _id: "$proveedor.razon_social",
      servicios: { $addToSet: "$id_orden" },
      mano_de_obra: { $sum: { $cond: [{ $eq: ["$pagos.categoria", "mano de obra"] }, "$pagos.monto", 0] } },
      repuestos: { $sum: { $cond: [{ $eq: ["$pagos.categoria", "repuestos"] }, "$pagos.monto", 0] } },
      total: { $sum: "$pagos.monto" } } },
  { $project: { _id: 0, proveedor: "$_id", servicios: { $size: "$servicios" },
      mano_de_obra: { $round: ["$mano_de_obra", 2] }, repuestos: { $round: ["$repuestos", 2] }, total: { $round: ["$total", 2] } } },
  { $sort: { total: -1 } }
]).toArray());

// ===================== ESLAVA ARCE, RONALD SANTIAGO =====================
print("#### M7. Equipos con mantenimientos correctivos recientes");
printjson(db.equipos.aggregate([
  { $project: {
      _id: 1, nombre: 1, estado: 1, edificio: "$ubicacion.edificio",
      correctivos: { $filter: { input: "$ultimos_mantenimientos", as: "m", cond: { $eq: ["$$m.tipo", "correctivo"] } } } } },
  { $match: { "correctivos.0": { $exists: true } } },
  { $project: { _id: 1, nombre: 1, estado: 1, edificio: 1,
      cantidad_correctivos: { $size: "$correctivos" },
      costo_correctivo: { $round: [{ $sum: "$correctivos.costo" }, 2] },
      ultimo_correctivo: { $max: "$correctivos.fecha" } } },
  { $sort: { cantidad_correctivos: -1, costo_correctivo: -1 } }
]).toArray());

print("#### M8. Atender una incidencia: cambiar su estado y agregar el seguimiento");
printjson(db.incidencias.updateOne(
  { codigo: "INC-2026-003", estado: "abierta" },
  { $set: { estado: "en atención" },
    $push: { seguimiento: { fecha: hoy, estado: "en atención", comentario: "Se programó la revisión de la bomba de agua con HidroServicios Lima", usuario: "administración" } } }
));
printjson(db.incidencias.findOne({ codigo: "INC-2026-003" }, { _id: 0, codigo: 1, estado: 1, seguimiento: 1 }));

// ===================== GAVILAN ÁVILA, DARIKSON JHAFET =====================
print("#### M9. Incidencias pendientes con el estado y el plan del equipo relacionado");
printjson(db.incidencias.aggregate([
  { $match: { estado: { $in: ["abierta", "en atención"] }, id_equipo: { $exists: true } } },
  { $lookup: { from: "equipos", localField: "id_equipo", foreignField: "_id", as: "equipo" } },
  { $unwind: "$equipo" },
  { $project: { _id: 0, codigo: 1, edificio: 1, prioridad: 1, estado: 1,
      equipo: "$equipo.nombre", estado_equipo: "$equipo.estado",
      proximo_mantenimiento: "$equipo.plan.proxima_fecha",
      plan_vencido: { $lt: ["$equipo.plan.proxima_fecha", hoy] },
      nivel_prioridad: { $indexOfArray: [["baja", "media", "alta", "urgente"], "$prioridad"] } } },
  { $sort: { plan_vencido: -1, nivel_prioridad: -1 } }
]).toArray());

print("#### M10. Búsqueda de texto: incidencias que mencionan fugas");
printjson(db.incidencias.find(
  { $text: { $search: "fuga fugas" } },
  { _id: 0, codigo: 1, edificio: 1, descripcion: 1, estado: 1, relevancia: { $meta: "textScore" } }
).sort({ relevancia: { $meta: "textScore" } }).toArray());
