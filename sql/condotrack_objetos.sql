USE condotrack
GO

/* ===================== Tabla de apoyo para el trigger histórico ===================== */
IF OBJECT_ID('historial_estado_equipos') IS NULL
CREATE TABLE historial_estado_equipos
(
  id_historial    INT IDENTITY(1,1) NOT NULL,
  id_equipo       INT               NOT NULL,
  estado_anterior VARCHAR(50)       NOT NULL,
  estado_nuevo    VARCHAR(50)       NOT NULL,
  fecha_cambio    DATETIME          NOT NULL DEFAULT GETDATE(),
  usuario_bd      NVARCHAR(128)     NOT NULL DEFAULT SUSER_SNAME(),
  CONSTRAINT PK_historial_estado_equipos PRIMARY KEY (id_historial),
  CONSTRAINT FK_equipos_TO_historial FOREIGN KEY (id_equipo) REFERENCES equipos (id_equipo)
)
GO

/* ============================ YANCE ABREGU, DEYBIS ============================ */

-- 1. SP reporte: gasto de mantenimiento por edificio en un periodo (HAVING + subconsulta + manejo de errores)
CREATE OR ALTER PROCEDURE sp_reporte_gastos_edificio
  @fecha_inicio DATE,
  @fecha_fin    DATE,
  @monto_minimo DECIMAL(12,2) = 0
AS
BEGIN
  SET NOCOUNT ON;
  BEGIN TRY
    IF @fecha_inicio > @fecha_fin
      THROW 50001, 'La fecha de inicio no puede ser mayor que la fecha de fin.', 1;

    SELECT e.id_edificio,
           e.nombre AS edificio,
           e.distrito,
           COUNT(DISTINCT o.id_orden) AS ordenes_pagadas,
           SUM(p.monto) AS total_gastado,
           CAST(SUM(p.monto) * 100.0 /
                (SELECT SUM(p2.monto) FROM pagos p2
                 WHERE p2.fecha BETWEEN @fecha_inicio AND @fecha_fin) AS DECIMAL(5,2)) AS porcentaje_del_total
    FROM edificios e
    JOIN areas_comunes a   ON a.id_edificio = e.id_edificio
    JOIN equipos q         ON q.id_area = a.id_area
    JOIN ordenes_trabajo o ON o.id_equipo = q.id_equipo
    JOIN pagos p           ON p.id_orden = o.id_orden
    WHERE p.fecha BETWEEN @fecha_inicio AND @fecha_fin
    GROUP BY e.id_edificio, e.nombre, e.distrito
    HAVING SUM(p.monto) >= @monto_minimo
    ORDER BY total_gastado DESC;
  END TRY
  BEGIN CATCH
    SELECT ERROR_NUMBER() AS numero_error, ERROR_MESSAGE() AS mensaje_error;
  END CATCH
END
GO

-- 2. Función escalar: gasto acumulado de un equipo
CREATE OR ALTER FUNCTION fn_total_gastos_equipo (@id_equipo INT)
RETURNS DECIMAL(12,2)
AS
BEGIN
  DECLARE @total DECIMAL(12,2);
  SELECT @total = ISNULL(SUM(p.monto), 0)
  FROM pagos p
  JOIN ordenes_trabajo o ON o.id_orden = p.id_orden
  WHERE o.id_equipo = @id_equipo;
  RETURN @total;
END
GO

-- 3. Consulta (ver archivo de pruebas): equipos sin mantenimiento culminado en los últimos 120 días

/* ======================== SALAZAR MEJÍA, CLINT PATRICK ======================== */

-- 4. SP con cursor e IF-ELSE: genera alertas de planes vencidos o por vencer
CREATE OR ALTER PROCEDURE sp_generar_alertas
  @dias_anticipacion INT = 15
AS
BEGIN
  SET NOCOUNT ON;
  DECLARE @id_plan INT, @proxima DATE, @frecuencia VARCHAR(50), @equipo VARCHAR(50),
          @id_alerta INT, @generadas INT = 0, @omitidas INT = 0,
          @hoy DATE = CAST(GETDATE() AS DATE), @mensaje VARCHAR(250);
  BEGIN TRY
    IF @dias_anticipacion < 0
      THROW 50002, 'Los días de anticipación no pueden ser negativos.', 1;

    BEGIN TRANSACTION;
    DECLARE cur_planes CURSOR LOCAL FOR
      SELECT pm.id_plan, pm.proxima_fecha, pm.frecuencia, q.nombre
      FROM planes_mantenimiento pm
      JOIN equipos q ON q.id_equipo = pm.id_equipo
      WHERE pm.proxima_fecha <= DATEADD(DAY, @dias_anticipacion, @hoy);
    OPEN cur_planes;
    FETCH NEXT FROM cur_planes INTO @id_plan, @proxima, @frecuencia, @equipo;
    WHILE @@FETCH_STATUS = 0
    BEGIN
      IF EXISTS (SELECT 1 FROM alertas WHERE id_plan = @id_plan AND estado = 'pendiente')
        SET @omitidas += 1;
      ELSE
      BEGIN
        IF @proxima < @hoy
          SET @mensaje = 'VENCIDO: mantenimiento ' + @frecuencia + ' de ' + @equipo + ' debió realizarse el ' + CONVERT(VARCHAR(10), @proxima, 23);
        ELSE
          SET @mensaje = 'Próximo: mantenimiento ' + @frecuencia + ' de ' + @equipo + ' programado para el ' + CONVERT(VARCHAR(10), @proxima, 23);
        SELECT @id_alerta = ISNULL(MAX(id_alerta), 0) + 1 FROM alertas;
        INSERT INTO alertas (id_alerta, fecha_generacion, estado, mensaje, id_plan)
        VALUES (@id_alerta, @hoy, 'pendiente', @mensaje, @id_plan);
        SET @generadas += 1;
      END
      FETCH NEXT FROM cur_planes INTO @id_plan, @proxima, @frecuencia, @equipo;
    END
    CLOSE cur_planes;
    DEALLOCATE cur_planes;
    COMMIT TRANSACTION;
    SELECT @generadas AS alertas_generadas, @omitidas AS planes_con_alerta_pendiente;
  END TRY
  BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
    IF CURSOR_STATUS('local', 'cur_planes') >= -1
    BEGIN
      IF CURSOR_STATUS('local', 'cur_planes') >= 0 CLOSE cur_planes;
      DEALLOCATE cur_planes;
    END
    SELECT ERROR_NUMBER() AS numero_error, ERROR_MESSAGE() AS mensaje_error;
  END CATCH
END
GO

-- 5. Trigger histórico: registra cada cambio de estado de un equipo
CREATE OR ALTER TRIGGER tr_historial_estado_equipo
ON equipos
AFTER UPDATE
AS
BEGIN
  SET NOCOUNT ON;
  IF UPDATE(estado)
    INSERT INTO historial_estado_equipos (id_equipo, estado_anterior, estado_nuevo)
    SELECT i.id_equipo, d.estado, i.estado
    FROM inserted i
    JOIN deleted d ON d.id_equipo = i.id_equipo
    WHERE i.estado <> d.estado;
END
GO

-- 6. Consulta (ver archivo de pruebas): proveedores con costo promedio por orden mayor al promedio general

/* ===================== FERNÁNDEZ ROJAS, SEBASTIAN FACUNDO ===================== */

-- 7. SP con IF-ELSE y transacción: registra una orden de trabajo validando los datos
CREATE OR ALTER PROCEDURE sp_registrar_orden_trabajo
  @id_equipo        INT,
  @id_proveedor     INT,
  @fecha_programada DATE,
  @id_plan          INT = NULL
AS
BEGIN
  SET NOCOUNT ON;
  DECLARE @id_orden INT;
  BEGIN TRY
    BEGIN TRANSACTION;
    IF NOT EXISTS (SELECT 1 FROM equipos WHERE id_equipo = @id_equipo)
      THROW 50010, 'El equipo indicado no existe.', 1;
    ELSE IF NOT EXISTS (SELECT 1 FROM proveedores WHERE id_proveedor = @id_proveedor)
      THROW 50011, 'El proveedor indicado no existe.', 1;
    ELSE IF @fecha_programada < CAST(GETDATE() AS DATE)
      THROW 50012, 'La fecha programada no puede ser anterior a hoy.', 1;

    IF @id_plan IS NOT NULL
       AND NOT EXISTS (SELECT 1 FROM planes_mantenimiento WHERE id_plan = @id_plan AND id_equipo = @id_equipo)
      THROW 50013, 'El plan no corresponde al equipo indicado.', 1;

    SELECT @id_orden = ISNULL(MAX(id_orden), 0) + 1 FROM ordenes_trabajo;
    INSERT INTO ordenes_trabajo (id_orden, fecha_programada, fecha_ejecucion, estado, id_equipo, id_plan, id_proveedor)
    VALUES (@id_orden, @fecha_programada, NULL, 'pendiente', @id_equipo, @id_plan, @id_proveedor);

    IF @id_plan IS NULL
      UPDATE equipos SET estado = 'en mantenimiento'
      WHERE id_equipo = @id_equipo AND estado = 'operativo';

    COMMIT TRANSACTION;
    SELECT o.id_orden, o.fecha_programada, o.estado,
           CASE WHEN o.id_plan IS NULL THEN 'correctivo' ELSE 'preventivo' END AS tipo,
           q.nombre AS equipo, q.estado AS estado_equipo, pr.razon_social AS proveedor
    FROM ordenes_trabajo o
    JOIN equipos q      ON q.id_equipo = o.id_equipo
    JOIN proveedores pr ON pr.id_proveedor = o.id_proveedor
    WHERE o.id_orden = @id_orden;
  END TRY
  BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
    SELECT ERROR_NUMBER() AS numero_error, ERROR_MESSAGE() AS mensaje_error;
  END CATCH
END
GO

-- 8. Función de tabla: historial completo de mantenimiento de un equipo
CREATE OR ALTER FUNCTION fn_historial_equipo (@id_equipo INT)
RETURNS TABLE
AS
RETURN
(
  SELECT o.id_orden,
         o.fecha_programada,
         o.fecha_ejecucion,
         o.estado,
         CASE WHEN o.id_plan IS NULL THEN 'correctivo' ELSE 'preventivo' END AS tipo,
         pr.razon_social AS proveedor,
         ts.nombre AS servicio,
         (SELECT ISNULL(SUM(p.monto), 0) FROM pagos p WHERE p.id_orden = o.id_orden) AS costo
  FROM ordenes_trabajo o
  JOIN proveedores pr          ON pr.id_proveedor = o.id_proveedor
  LEFT JOIN servicios s        ON s.id_orden = o.id_orden
  LEFT JOIN tipos_servicios ts ON ts.id_tipo_servicio = s.id_tipo_servicio
  WHERE o.id_equipo = @id_equipo
)
GO

-- 9. Consulta (ver archivo de pruebas): ranking de proveedores con al menos 3 órdenes culminadas

/* ======================== ESLAVA ARCE, RONALD SANTIAGO ======================== */

-- 10. SP reporte: equipos críticos por fallas correctivas (HAVING + subconsulta + manejo de errores)
CREATE OR ALTER PROCEDURE sp_reporte_equipos_criticos
  @min_correctivas INT = 2
AS
BEGIN
  SET NOCOUNT ON;
  BEGIN TRY
    IF @min_correctivas < 1
      THROW 50020, 'El mínimo de órdenes correctivas debe ser al menos 1.', 1;

    SELECT e.nombre AS edificio,
           q.id_equipo,
           q.nombre AS equipo,
           q.estado,
           COUNT(o.id_orden) AS ordenes_correctivas,
           (SELECT COUNT(*) FROM ordenes_trabajo o2 WHERE o2.id_equipo = q.id_equipo) AS ordenes_totales,
           SUM(c.costo) AS costo_correctivo,
           MAX(o.fecha_programada) AS ultima_falla
    FROM equipos q
    JOIN areas_comunes a   ON a.id_area = q.id_area
    JOIN edificios e       ON e.id_edificio = a.id_edificio
    JOIN ordenes_trabajo o ON o.id_equipo = q.id_equipo AND o.id_plan IS NULL
    CROSS APPLY (SELECT ISNULL(SUM(p.monto), 0) AS costo FROM pagos p WHERE p.id_orden = o.id_orden) c
    GROUP BY e.nombre, q.id_equipo, q.nombre, q.estado
    HAVING COUNT(o.id_orden) >= @min_correctivas
    ORDER BY ordenes_correctivas DESC, costo_correctivo DESC;
  END TRY
  BEGIN CATCH
    SELECT ERROR_NUMBER() AS numero_error, ERROR_MESSAGE() AS mensaje_error;
  END CATCH
END
GO

-- 11. SP con cursor e IF-ELSE: recalcula la calificación de cada proveedor según su cumplimiento
CREATE OR ALTER PROCEDURE sp_actualizar_calificacion_proveedores
AS
BEGIN
  SET NOCOUNT ON;
  DECLARE @id_proveedor INT, @anterior DECIMAL(10,2), @total INT, @culminadas INT,
          @tasa DECIMAL(5,2), @nueva DECIMAL(10,2);
  DECLARE @cambios TABLE (id_proveedor INT, ordenes INT, culminadas INT, cumplimiento DECIMAL(5,2),
                          calificacion_anterior DECIMAL(10,2), calificacion_nueva DECIMAL(10,2));
  BEGIN TRY
    BEGIN TRANSACTION;
    DECLARE cur_prov CURSOR LOCAL FOR
      SELECT id_proveedor, calificacion FROM proveedores;
    OPEN cur_prov;
    FETCH NEXT FROM cur_prov INTO @id_proveedor, @anterior;
    WHILE @@FETCH_STATUS = 0
    BEGIN
      SELECT @total = COUNT(*),
             @culminadas = SUM(CASE WHEN estado = 'culminada' THEN 1 ELSE 0 END)
      FROM ordenes_trabajo WHERE id_proveedor = @id_proveedor;

      IF @total = 0
        SET @nueva = @anterior;
      ELSE
      BEGIN
        SET @tasa = @culminadas * 1.0 / @total;
        IF @tasa >= 0.90      SET @nueva = 5.00;
        ELSE IF @tasa >= 0.75 SET @nueva = 4.00;
        ELSE IF @tasa >= 0.50 SET @nueva = 3.00;
        ELSE                  SET @nueva = 2.00;
      END

      UPDATE proveedores SET calificacion = @nueva WHERE id_proveedor = @id_proveedor;
      INSERT INTO @cambios VALUES (@id_proveedor, @total, ISNULL(@culminadas, 0),
                                   CASE WHEN @total = 0 THEN 0 ELSE @culminadas * 100.0 / @total END,
                                   @anterior, @nueva);
      FETCH NEXT FROM cur_prov INTO @id_proveedor, @anterior;
    END
    CLOSE cur_prov;
    DEALLOCATE cur_prov;
    COMMIT TRANSACTION;

    SELECT c.id_proveedor, pr.razon_social, c.ordenes, c.culminadas, c.cumplimiento AS cumplimiento_pct,
           c.calificacion_anterior, c.calificacion_nueva
    FROM @cambios c JOIN proveedores pr ON pr.id_proveedor = c.id_proveedor
    ORDER BY c.calificacion_nueva DESC, c.cumplimiento DESC;
  END TRY
  BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
    IF CURSOR_STATUS('local', 'cur_prov') >= -1
    BEGIN
      IF CURSOR_STATUS('local', 'cur_prov') >= 0 CLOSE cur_prov;
      DEALLOCATE cur_prov;
    END
    SELECT ERROR_NUMBER() AS numero_error, ERROR_MESSAGE() AS mensaje_error;
  END CATCH
END
GO

-- 12. Trigger de control: impide registrar pagos inválidos
CREATE OR ALTER TRIGGER tr_control_pagos
ON pagos
AFTER INSERT, UPDATE
AS
BEGIN
  SET NOCOUNT ON;
  IF EXISTS (SELECT 1 FROM inserted WHERE monto <= 0)
  BEGIN
    ROLLBACK TRANSACTION;
    THROW 50030, 'El monto del pago debe ser mayor que cero.', 1;
  END
  IF EXISTS (SELECT 1 FROM inserted i
             JOIN ordenes_trabajo o ON o.id_orden = i.id_orden
             WHERE o.estado <> 'culminada')
  BEGIN
    ROLLBACK TRANSACTION;
    THROW 50031, 'Solo se pueden registrar pagos de órdenes de trabajo culminadas.', 1;
  END
END
GO

/* ======================= GAVILAN ÁVILA, DARIKSON JHAFET ======================= */

-- 13. Consulta (ver archivo de pruebas): planes de mantenimiento vencidos y días de atraso

-- 14. SP reporte: gastos por mes y categoría de una administradora (HAVING + subconsulta + manejo de errores)
CREATE OR ALTER PROCEDURE sp_reporte_gastos_categoria
  @id_administradora INT,
  @anio              INT,
  @monto_minimo      DECIMAL(12,2) = 0
AS
BEGIN
  SET NOCOUNT ON;
  BEGIN TRY
    IF NOT EXISTS (SELECT 1 FROM administradoras WHERE id_administradora = @id_administradora)
      THROW 50040, 'La administradora indicada no existe.', 1;
    IF @anio < 2000 OR @anio > YEAR(GETDATE())
      THROW 50041, 'El año indicado no es válido.', 1;

    SELECT MONTH(p.fecha) AS mes,
           p.categoria,
           COUNT(*) AS cantidad_pagos,
           SUM(p.monto) AS total,
           CAST(SUM(p.monto) * 100.0 /
                (SELECT SUM(p2.monto)
                 FROM pagos p2
                 JOIN ordenes_trabajo o2 ON o2.id_orden = p2.id_orden
                 JOIN equipos q2         ON q2.id_equipo = o2.id_equipo
                 JOIN areas_comunes a2   ON a2.id_area = q2.id_area
                 JOIN edificios e2       ON e2.id_edificio = a2.id_edificio
                 WHERE e2.id_administradora = @id_administradora
                   AND YEAR(p2.fecha) = @anio) AS DECIMAL(5,2)) AS porcentaje_anual
    FROM pagos p
    JOIN ordenes_trabajo o ON o.id_orden = p.id_orden
    JOIN equipos q         ON q.id_equipo = o.id_equipo
    JOIN areas_comunes a   ON a.id_area = q.id_area
    JOIN edificios e       ON e.id_edificio = a.id_edificio
    WHERE e.id_administradora = @id_administradora
      AND YEAR(p.fecha) = @anio
    GROUP BY MONTH(p.fecha), p.categoria
    HAVING SUM(p.monto) >= @monto_minimo
    ORDER BY mes, total DESC;
  END TRY
  BEGIN CATCH
    SELECT ERROR_NUMBER() AS numero_error, ERROR_MESSAGE() AS mensaje_error;
  END CATCH
END
GO

-- 15. SP con cursor e IF-ELSE: actualiza el estado de las alertas pendientes
CREATE OR ALTER PROCEDURE sp_actualizar_estado_alertas
AS
BEGIN
  SET NOCOUNT ON;
  DECLARE @id_alerta INT, @id_plan INT, @proxima DATE, @hoy DATE = CAST(GETDATE() AS DATE),
          @en_atencion INT = 0, @vencidas INT = 0, @sin_cambio INT = 0;
  BEGIN TRY
    BEGIN TRANSACTION;
    DECLARE cur_alertas CURSOR LOCAL FOR
      SELECT a.id_alerta, a.id_plan, pm.proxima_fecha
      FROM alertas a
      JOIN planes_mantenimiento pm ON pm.id_plan = a.id_plan
      WHERE a.estado = 'pendiente';
    OPEN cur_alertas;
    FETCH NEXT FROM cur_alertas INTO @id_alerta, @id_plan, @proxima;
    WHILE @@FETCH_STATUS = 0
    BEGIN
      IF EXISTS (SELECT 1 FROM ordenes_trabajo
                 WHERE id_plan = @id_plan AND estado IN ('pendiente', 'en proceso'))
      BEGIN
        UPDATE alertas SET estado = 'en atención' WHERE id_alerta = @id_alerta;
        SET @en_atencion += 1;
      END
      ELSE IF @proxima < @hoy
      BEGIN
        UPDATE alertas SET estado = 'vencida' WHERE id_alerta = @id_alerta;
        SET @vencidas += 1;
      END
      ELSE
        SET @sin_cambio += 1;
      FETCH NEXT FROM cur_alertas INTO @id_alerta, @id_plan, @proxima;
    END
    CLOSE cur_alertas;
    DEALLOCATE cur_alertas;
    COMMIT TRANSACTION;
    SELECT @en_atencion AS pasaron_a_en_atencion, @vencidas AS pasaron_a_vencida, @sin_cambio AS siguen_pendientes;
  END TRY
  BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
    IF CURSOR_STATUS('local', 'cur_alertas') >= -1
    BEGIN
      IF CURSOR_STATUS('local', 'cur_alertas') >= 0 CLOSE cur_alertas;
      DEALLOCATE cur_alertas;
    END
    SELECT ERROR_NUMBER() AS numero_error, ERROR_MESSAGE() AS mensaje_error;
  END CATCH
END
GO

SELECT name, type_desc FROM sys.objects
WHERE type IN ('P', 'FN', 'IF', 'TR') ORDER BY type_desc, name;
GO
