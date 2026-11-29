/* Pruebas de los 15 objetos de CondoTrack.
   Los resultados dependen de la fecha de ejecución, porque varios objetos usan GETDATE().
   Los resultados del informe corresponden a la ejecución del 29/11/2026. */
USE condotrack
GO
SET NOCOUNT ON;
GO

/* ============================ YANCE ABREGU, DEYBIS ============================ */
PRINT '#### 1. sp_reporte_gastos_edificio (2026, mínimo S/ 3000)';
EXEC sp_reporte_gastos_edificio @fecha_inicio = '2026-01-01', @fecha_fin = '2026-12-31', @monto_minimo = 3000;
PRINT '#### 1b. sp_reporte_gastos_edificio con fechas invertidas';
EXEC sp_reporte_gastos_edificio @fecha_inicio = '2026-12-31', @fecha_fin = '2026-01-01';
GO

PRINT '#### 2. fn_total_gastos_equipo (5 equipos con mayor gasto)';
SELECT TOP 5 q.id_equipo, q.nombre AS equipo, e.nombre AS edificio,
       dbo.fn_total_gastos_equipo(q.id_equipo) AS gasto_acumulado
FROM equipos q
JOIN areas_comunes a ON a.id_area = q.id_area
JOIN edificios e     ON e.id_edificio = a.id_edificio
ORDER BY gasto_acumulado DESC;
GO

PRINT '#### 3. Consulta: equipos sin mantenimiento culminado en los últimos 120 días';
SELECT e.nombre AS edificio, q.id_equipo, q.nombre AS equipo, q.estado,
       COALESCE(CONVERT(VARCHAR(10),
              (SELECT MAX(o.fecha_ejecucion) FROM ordenes_trabajo o
               WHERE o.id_equipo = q.id_equipo AND o.estado = 'culminada'), 23), 'Sin registro') AS ultimo_mantenimiento
FROM equipos q
JOIN areas_comunes a ON a.id_area = q.id_area
JOIN edificios e     ON e.id_edificio = a.id_edificio
WHERE NOT EXISTS (SELECT 1 FROM ordenes_trabajo o
                  WHERE o.id_equipo = q.id_equipo
                    AND o.estado = 'culminada'
                    AND o.fecha_ejecucion >= DATEADD(DAY, -120, CAST(GETDATE() AS DATE)))
ORDER BY ultimo_mantenimiento;
GO

/* ======================== SALAZAR MEJÍA, CLINT PATRICK ======================== */
PRINT '#### 4. sp_generar_alertas (15 días de anticipación)';
EXEC sp_generar_alertas @dias_anticipacion = 15;
SELECT TOP 5 id_alerta, fecha_generacion, estado, mensaje FROM alertas ORDER BY id_alerta DESC;
GO

PRINT '#### 5. tr_historial_estado_equipo';
UPDATE equipos SET estado = 'operativo' WHERE id_equipo = 4;
UPDATE equipos SET estado = 'fuera de servicio' WHERE id_equipo = 10;
SELECT id_historial, id_equipo, estado_anterior, estado_nuevo, fecha_cambio FROM historial_estado_equipos;
GO

PRINT '#### 6. Consulta: proveedores con costo promedio por orden mayor al promedio general';
SELECT pr.razon_social, pr.especialidad,
       COUNT(DISTINCT o.id_orden) AS ordenes_pagadas,
       CAST(SUM(p.monto) / COUNT(DISTINCT o.id_orden) AS DECIMAL(10,2)) AS costo_promedio_orden,
       (SELECT CAST(SUM(monto) / COUNT(DISTINCT id_orden) AS DECIMAL(10,2)) FROM pagos) AS promedio_general
FROM proveedores pr
JOIN ordenes_trabajo o ON o.id_proveedor = pr.id_proveedor
JOIN pagos p           ON p.id_orden = o.id_orden
GROUP BY pr.razon_social, pr.especialidad
HAVING SUM(p.monto) / COUNT(DISTINCT o.id_orden) >
       (SELECT SUM(monto) / COUNT(DISTINCT id_orden) FROM pagos)
ORDER BY costo_promedio_orden DESC;
GO

/* ===================== FERNÁNDEZ ROJAS, SEBASTIAN FACUNDO ===================== */
DECLARE @fecha DATE = DATEADD(DAY, 7, CAST(GETDATE() AS DATE));  -- una semana después de la ejecución
PRINT '#### 7. sp_registrar_orden_trabajo (orden correctiva para el ascensor 9)';
EXEC sp_registrar_orden_trabajo @id_equipo = 9, @id_proveedor = 1, @fecha_programada = @fecha;
PRINT '#### 7b. sp_registrar_orden_trabajo con equipo inexistente';
EXEC sp_registrar_orden_trabajo @id_equipo = 99, @id_proveedor = 1, @fecha_programada = @fecha;
PRINT '#### 7c. sp_registrar_orden_trabajo con plan que no corresponde al equipo';
EXEC sp_registrar_orden_trabajo @id_equipo = 9, @id_proveedor = 1, @fecha_programada = @fecha, @id_plan = 3;
GO

PRINT '#### 8. fn_historial_equipo (ascensor 19)';
SELECT * FROM dbo.fn_historial_equipo(19) ORDER BY fecha_programada;
GO

PRINT '#### 9. Consulta: ranking de proveedores con al menos 3 órdenes culminadas';
SELECT RANK() OVER (ORDER BY COUNT(o.id_orden) DESC) AS puesto,
       pr.razon_social, pr.especialidad,
       COUNT(o.id_orden) AS ordenes_culminadas,
       SUM(c.costo) AS monto_facturado,
       CAST(AVG(DATEDIFF(DAY, o.fecha_programada, o.fecha_ejecucion) * 1.0) AS DECIMAL(5,2)) AS dias_promedio_ejecucion
FROM proveedores pr
JOIN ordenes_trabajo o ON o.id_proveedor = pr.id_proveedor AND o.estado = 'culminada'
CROSS APPLY (SELECT ISNULL(SUM(p.monto), 0) AS costo FROM pagos p WHERE p.id_orden = o.id_orden) c
GROUP BY pr.razon_social, pr.especialidad
HAVING COUNT(o.id_orden) >= 3
ORDER BY puesto, monto_facturado DESC;
GO

/* ======================== ESLAVA ARCE, RONALD SANTIAGO ======================== */
PRINT '#### 10. sp_reporte_equipos_criticos (mínimo 2 correctivas)';
EXEC sp_reporte_equipos_criticos @min_correctivas = 2;
PRINT '#### 10b. sp_reporte_equipos_criticos con mínimo inválido';
EXEC sp_reporte_equipos_criticos @min_correctivas = 0;
GO

PRINT '#### 11. sp_actualizar_calificacion_proveedores';
EXEC sp_actualizar_calificacion_proveedores;
GO

PRINT '#### 12. tr_control_pagos: pago de una orden en proceso';
BEGIN TRY
  INSERT INTO pagos (id_pago, monto, fecha, comprobante, categoria, id_orden)
  VALUES (999, 300.00, CAST(GETDATE() AS DATE), 'F001-9999', 'mano de obra', 61);
END TRY
BEGIN CATCH
  SELECT ERROR_NUMBER() AS numero_error, ERROR_MESSAGE() AS mensaje_error;
END CATCH
PRINT '#### 12b. Restricción CK_pagos_monto: pago con monto negativo';
BEGIN TRY
  INSERT INTO pagos (id_pago, monto, fecha, comprobante, categoria, id_orden)
  VALUES (999, -50.00, CAST(GETDATE() AS DATE), 'F001-9999', 'repuestos', 1);
END TRY
BEGIN CATCH
  SELECT ERROR_NUMBER() AS numero_error, ERROR_MESSAGE() AS mensaje_error;
END CATCH
SELECT COUNT(*) AS pagos_registrados FROM pagos;
GO

/* ======================= GAVILAN ÁVILA, DARIKSON JHAFET ======================= */
PRINT '#### 13. Consulta: planes de mantenimiento vencidos y días de atraso';
SELECT e.nombre AS edificio, q.nombre AS equipo, pm.frecuencia, pm.proxima_fecha,
       DATEDIFF(DAY, pm.proxima_fecha, CAST(GETDATE() AS DATE)) AS dias_atraso,
       CASE WHEN EXISTS (SELECT 1 FROM ordenes_trabajo o
                         WHERE o.id_plan = pm.id_plan AND o.estado IN ('pendiente', 'en proceso'))
            THEN 'Orden en curso' ELSE 'Sin orden asignada' END AS situacion
FROM planes_mantenimiento pm
JOIN equipos q       ON q.id_equipo = pm.id_equipo
JOIN areas_comunes a ON a.id_area = q.id_area
JOIN edificios e     ON e.id_edificio = a.id_edificio
WHERE pm.proxima_fecha < CAST(GETDATE() AS DATE)
ORDER BY dias_atraso DESC;
GO

PRINT '#### 14. sp_reporte_gastos_categoria (administradora 1, 2026, mínimo S/ 500)';
EXEC sp_reporte_gastos_categoria @id_administradora = 1, @anio = 2026, @monto_minimo = 500;
PRINT '#### 14b. sp_reporte_gastos_categoria con administradora inexistente';
EXEC sp_reporte_gastos_categoria @id_administradora = 9, @anio = 2026;
GO

PRINT '#### 15. sp_actualizar_estado_alertas';
EXEC sp_actualizar_estado_alertas;
SELECT estado, COUNT(*) AS alertas FROM alertas GROUP BY estado ORDER BY estado;
GO
