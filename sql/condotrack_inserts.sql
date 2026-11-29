USE condotrack
GO

INSERT INTO administradoras (id_administradora, razon_social, ruc, telefono, correo) VALUES
  (1, 'Gestión Integral de Condominios S.A.C.', '20601234561', '014456789', 'contacto@gicondominios.pe'),
  (2, 'Administra Perú E.I.R.L.', '20587654322', '016234510', 'admin@administraperu.pe'),
  (3, 'Vertical Habitat S.A.C.', '20612345673', '017118822', 'info@verticalhabitat.pe');
GO

INSERT INTO usuarios (id_usuario, nombre_usuario, contrasena, rol, correo, id_administradora) VALUES
  (1, 'gic_admin', '$2b$10$hA1', 'administrador', 'gic.admin@gicondominios.pe', 1),
  (2, 'ap_admin', '$2b$10$hB2', 'administrador', 'ap.admin@administraperu.pe', 2),
  (3, 'vh_admin', '$2b$10$hC3', 'administrador', 'vh.admin@verticalhabitat.pe', 3),
  (4, 'propietario01', '$2b$10$hP4', 'propietario', 'prop01@correo.pe', NULL),
  (5, 'propietario02', '$2b$10$hP5', 'propietario', 'prop02@correo.pe', NULL),
  (6, 'propietario03', '$2b$10$hP6', 'propietario', 'prop03@correo.pe', NULL),
  (7, 'propietario04', '$2b$10$hP7', 'propietario', 'prop04@correo.pe', NULL),
  (8, 'propietario05', '$2b$10$hP8', 'propietario', 'prop05@correo.pe', NULL),
  (9, 'propietario06', '$2b$10$hP9', 'propietario', 'prop06@correo.pe', NULL),
  (10, 'propietario07', '$2b$10$hP10', 'propietario', 'prop07@correo.pe', NULL),
  (11, 'propietario08', '$2b$10$hP11', 'propietario', 'prop08@correo.pe', NULL),
  (12, 'proveedor01', '$2b$10$hV12', 'proveedor', 'prov01@correo.pe', NULL),
  (13, 'proveedor02', '$2b$10$hV13', 'proveedor', 'prov02@correo.pe', NULL),
  (14, 'proveedor03', '$2b$10$hV14', 'proveedor', 'prov03@correo.pe', NULL),
  (15, 'proveedor04', '$2b$10$hV15', 'proveedor', 'prov04@correo.pe', NULL),
  (16, 'proveedor05', '$2b$10$hV16', 'proveedor', 'prov05@correo.pe', NULL);
GO

INSERT INTO propietarios (id_propietario, nombres_apellidos, tipo_documento, numero_documento, telefono, correo, id_usuario) VALUES
  (1, 'Carlos Mendoza Ríos', 'DNI', '45781236', '987654321', 'carlos.mendoza@correo.pe', 4),
  (2, 'Lucía Paredes Vega', 'DNI', '40125897', '986112233', 'lucia.paredes@correo.pe', 5),
  (3, 'Jorge Salinas Quispe', 'DNI', '42589631', '985443322', 'jorge.salinas@correo.pe', 6),
  (4, 'María Torres Huamán', 'DNI', '47851236', '984556677', 'maria.torres@correo.pe', 7),
  (5, 'Inversiones Lima Norte S.A.C.', 'RUC', '20555123459', '983221100', 'gerencia@limanorte.pe', 8),
  (6, 'Rosa Castillo Flores', 'DNI', '41236987', '982334455', 'rosa.castillo@correo.pe', 9),
  (7, 'Andrés Rojas Pinto', 'DNI', '46985231', '981778899', 'andres.rojas@correo.pe', 10),
  (8, 'Elena Gutiérrez Soto', 'CE', '001234567', '980665544', 'elena.gutierrez@correo.pe', 11);
GO

INSERT INTO proveedores (id_proveedor, razon_social, ruc, especialidad, telefono, correo, calificacion, id_usuario) VALUES
  (1, 'Ascensores Andinos S.A.C.', '20498765431', 'Ascensores', '014789654', 'servicio@ascensoresandinos.pe', 4.5, 12),
  (2, 'HidroServicios Lima E.I.R.L.', '20512378962', 'Cisternas y bombas', '015236987', 'ventas@hidroservicios.pe', 4.1, 13),
  (3, 'Protección Contra Incendios del Perú S.A.C.', '20523698743', 'Sistemas contra incendios', '016547823', 'pci@pciperu.pe', 3.8, 14),
  (4, 'ElectroMant Técnicos S.R.L.', '20534567894', 'Eléctrico', '017852369', 'contacto@electromant.pe', 4.7, 15),
  (5, 'Juan Pérez Gamarra', '10456789125', 'Mantenimiento general', '989123456', 'juan.perez.tecnico@correo.pe', 3.2, 16);
GO

INSERT INTO edificios (id_edificio, id_administradora, nombre, direccion, distrito, numero_unidades, fecha_registro) VALUES
  (1, 1, 'Residencial Los Olivos', 'Av. Universitaria 4520', 'Los Olivos', 24, '2026-03-10'),
  (2, 1, 'Condominio Parque San Martín', 'Jr. Cahuide 815', 'Pueblo Libre', 36, '2026-03-15'),
  (3, 2, 'Torre Miraflores Park', 'Calle Berlín 330', 'Miraflores', 18, '2026-04-02'),
  (4, 2, 'Edificio Las Palmeras', 'Av. Javier Prado Este 2150', 'San Borja', 30, '2026-04-20'),
  (5, 3, 'Condominio Villa Surco', 'Av. Caminos del Inca 1780', 'Santiago de Surco', 40, '2026-05-05');
GO

INSERT INTO unidades (id_unidad, numero, piso, tipo, area_m2, id_edificio) VALUES
  (1, '101', 1, 'departamento', 78.5, 1),
  (2, '202', 2, 'departamento', 92.0, 1),
  (3, '303', 3, 'departamento', 105.3, 1),
  (4, 'E-13', 0, 'cochera', 12.5, 1),
  (5, '101', 1, 'departamento', 78.5, 2),
  (6, '202', 2, 'departamento', 92.0, 2),
  (7, '303', 3, 'departamento', 105.3, 2),
  (8, 'E-23', 0, 'cochera', 12.5, 2),
  (9, '101', 1, 'departamento', 78.5, 3),
  (10, '202', 2, 'departamento', 92.0, 3),
  (11, '303', 3, 'departamento', 105.3, 3),
  (12, 'E-33', 0, 'cochera', 12.5, 3),
  (13, '101', 1, 'departamento', 78.5, 4),
  (14, '202', 2, 'departamento', 92.0, 4),
  (15, '303', 3, 'departamento', 105.3, 4),
  (16, 'E-43', 0, 'cochera', 12.5, 4),
  (17, '101', 1, 'departamento', 78.5, 5),
  (18, '202', 2, 'departamento', 92.0, 5),
  (19, '303', 3, 'departamento', 105.3, 5),
  (20, 'E-53', 0, 'cochera', 12.5, 5);
GO

INSERT INTO unidades_propietarios (id_unidad, id_propietario, fecha_inicio, fecha_fin) VALUES
  (1, 1, '2024-02-01', NULL),
  (2, 2, '2024-03-01', NULL),
  (3, 3, '2024-04-01', NULL),
  (4, 4, '2024-05-01', NULL),
  (5, 5, '2024-06-01', NULL),
  (6, 6, '2024-07-01', NULL),
  (7, 7, '2024-08-01', NULL),
  (8, 8, '2024-09-01', NULL),
  (9, 1, '2024-01-01', NULL),
  (10, 2, '2024-02-01', NULL),
  (11, 3, '2024-03-01', NULL),
  (12, 4, '2024-04-01', NULL),
  (13, 5, '2024-05-01', NULL),
  (14, 6, '2024-06-01', NULL),
  (15, 7, '2024-07-01', NULL),
  (16, 8, '2024-08-01', NULL),
  (17, 1, '2024-09-01', NULL),
  (18, 2, '2024-01-01', NULL),
  (19, 3, '2024-02-01', NULL),
  (20, 4, '2024-03-01', NULL),
  (1, 8, '2019-05-01', '2023-12-31');
GO

INSERT INTO juntas_directivas (id_junta, periodo_gestion, presidente, fecha_constitucion, id_edificio, id_propietario) VALUES
  (1, '2026-2027', 'Carlos Mendoza Ríos', '2026-02-15', 1, 1),
  (2, '2026-2027', 'Lucía Paredes Vega', '2026-03-15', 2, 2),
  (3, '2026-2027', 'Jorge Salinas Quispe', '2026-04-15', 3, 3),
  (4, '2026-2027', 'María Torres Huamán', '2026-05-15', 4, 4),
  (5, '2026-2027', 'Inversiones Lima Norte S.A.C.', '2026-06-15', 5, 5);
GO

INSERT INTO areas_comunes (id_area, nombre, ubicacion, descripcion, id_edificio) VALUES
  (1, 'Sótano', 'Sótano 1', 'Zona de cisterna, bombas y tablero general', 1),
  (2, 'Azotea', 'Último piso', 'Cuarto de máquinas del ascensor', 1),
  (3, 'Lobby', 'Primer piso', 'Ingreso principal y gabinete contra incendios', 1),
  (4, 'Sótano', 'Sótano 1', 'Zona de cisterna, bombas y tablero general', 2),
  (5, 'Azotea', 'Último piso', 'Cuarto de máquinas del ascensor', 2),
  (6, 'Lobby', 'Primer piso', 'Ingreso principal y gabinete contra incendios', 2),
  (7, 'Sótano', 'Sótano 1', 'Zona de cisterna, bombas y tablero general', 3),
  (8, 'Azotea', 'Último piso', 'Cuarto de máquinas del ascensor', 3),
  (9, 'Lobby', 'Primer piso', 'Ingreso principal y gabinete contra incendios', 3),
  (10, 'Sótano', 'Sótano 1', 'Zona de cisterna, bombas y tablero general', 4),
  (11, 'Azotea', 'Último piso', 'Cuarto de máquinas del ascensor', 4),
  (12, 'Lobby', 'Primer piso', 'Ingreso principal y gabinete contra incendios', 4),
  (13, 'Sótano', 'Sótano 1', 'Zona de cisterna, bombas y tablero general', 5),
  (14, 'Azotea', 'Último piso', 'Cuarto de máquinas del ascensor', 5),
  (15, 'Lobby', 'Primer piso', 'Ingreso principal y gabinete contra incendios', 5);
GO

INSERT INTO equipos (id_equipo, nombre, tipo, marca_modelo, fecha_instalacion, estado, id_area) VALUES
  (1, 'Cisterna', 'Agua', 'Rotoplas RTP-10000', '2019-02-10', 'operativo', 1),
  (2, 'Bomba de agua', 'Agua', 'Pedrollo CPm 620', '2020-06-18', 'operativo', 1),
  (3, 'Tablero eléctrico', 'Eléctrico', 'Schneider Prisma', '2018-11-05', 'operativo', 1),
  (4, 'Ascensor', 'Transporte vertical', 'Schindler 3300', '2019-08-22', 'fuera de servicio', 2),
  (5, 'Sistema contra incendios', 'Seguridad', 'Tyco Gabinete Clase III', '2021-01-14', 'operativo', 3),
  (6, 'Cisterna', 'Agua', 'Rotoplas RTP-10000', '2019-02-10', 'operativo', 4),
  (7, 'Bomba de agua', 'Agua', 'Pedrollo CPm 620', '2020-06-18', 'operativo', 4),
  (8, 'Tablero eléctrico', 'Eléctrico', 'Schneider Prisma', '2018-11-05', 'operativo', 4),
  (9, 'Ascensor', 'Transporte vertical', 'Schindler 3300', '2019-08-22', 'operativo', 5),
  (10, 'Sistema contra incendios', 'Seguridad', 'Tyco Gabinete Clase III', '2021-01-14', 'en mantenimiento', 6),
  (11, 'Cisterna', 'Agua', 'Rotoplas RTP-10000', '2019-02-10', 'operativo', 7),
  (12, 'Bomba de agua', 'Agua', 'Pedrollo CPm 620', '2020-06-18', 'operativo', 7),
  (13, 'Tablero eléctrico', 'Eléctrico', 'Schneider Prisma', '2018-11-05', 'operativo', 7),
  (14, 'Ascensor', 'Transporte vertical', 'Schindler 3300', '2019-08-22', 'operativo', 8),
  (15, 'Sistema contra incendios', 'Seguridad', 'Tyco Gabinete Clase III', '2021-01-14', 'operativo', 9),
  (16, 'Cisterna', 'Agua', 'Rotoplas RTP-10000', '2019-02-10', 'operativo', 10),
  (17, 'Bomba de agua', 'Agua', 'Pedrollo CPm 620', '2020-06-18', 'operativo', 10),
  (18, 'Tablero eléctrico', 'Eléctrico', 'Schneider Prisma', '2018-11-05', 'operativo', 10),
  (19, 'Ascensor', 'Transporte vertical', 'Schindler 3300', '2019-08-22', 'operativo', 11),
  (20, 'Sistema contra incendios', 'Seguridad', 'Tyco Gabinete Clase III', '2021-01-14', 'operativo', 12),
  (21, 'Cisterna', 'Agua', 'Rotoplas RTP-10000', '2019-02-10', 'operativo', 13),
  (22, 'Bomba de agua', 'Agua', 'Pedrollo CPm 620', '2020-06-18', 'operativo', 13),
  (23, 'Tablero eléctrico', 'Eléctrico', 'Schneider Prisma', '2018-11-05', 'operativo', 13),
  (24, 'Ascensor', 'Transporte vertical', 'Schindler 3300', '2019-08-22', 'en mantenimiento', 14),
  (25, 'Sistema contra incendios', 'Seguridad', 'Tyco Gabinete Clase III', '2021-01-14', 'operativo', 15);
GO

INSERT INTO planes_mantenimiento (id_plan, frecuencia, proxima_fecha, tipo_mantenimiento, id_equipo) VALUES
  (1, 'semestral', '2026-10-21', 'preventivo', 1),
  (2, 'trimestral', '2026-12-19', 'preventivo', 2),
  (3, 'anual', '2027-01-02', 'preventivo', 3),
  (4, 'mensual', '2026-12-19', 'preventivo', 4),
  (5, 'semestral', '2026-11-02', 'preventivo', 5),
  (6, 'semestral', '2027-01-08', 'preventivo', 6),
  (7, 'trimestral', '2026-10-18', 'preventivo', 7),
  (8, 'anual', '2026-10-10', 'preventivo', 8),
  (9, 'mensual', '2027-01-14', 'preventivo', 9),
  (10, 'semestral', '2026-10-18', 'preventivo', 10),
  (11, 'semestral', '2026-10-19', 'preventivo', 11),
  (12, 'trimestral', '2027-01-10', 'preventivo', 12),
  (13, 'anual', '2026-12-27', 'preventivo', 13),
  (14, 'mensual', '2026-12-06', 'preventivo', 14),
  (15, 'semestral', '2027-01-04', 'preventivo', 15),
  (16, 'semestral', '2026-12-19', 'preventivo', 16),
  (17, 'trimestral', '2026-12-07', 'preventivo', 17),
  (18, 'anual', '2027-01-12', 'preventivo', 18),
  (19, 'mensual', '2026-10-18', 'preventivo', 19),
  (20, 'semestral', '2026-12-03', 'preventivo', 20),
  (21, 'semestral', '2027-01-19', 'preventivo', 21),
  (22, 'trimestral', '2026-10-20', 'preventivo', 22),
  (23, 'anual', '2026-10-16', 'preventivo', 23),
  (24, 'mensual', '2027-01-22', 'preventivo', 24),
  (25, 'semestral', '2026-12-14', 'preventivo', 25);
GO

INSERT INTO ordenes_trabajo (id_orden, fecha_programada, fecha_ejecucion, estado, id_equipo, id_plan, id_proveedor) VALUES
  (1, '2026-11-11', NULL, 'en proceso', 1, 1, 2),
  (2, '2026-07-08', '2026-07-10', 'culminada', 1, 1, 2),
  (3, '2026-06-03', '2026-06-05', 'culminada', 2, 2, 2),
  (4, '2026-07-24', '2026-07-26', 'culminada', 3, 3, 4),
  (5, '2026-05-04', '2026-05-06', 'culminada', 3, NULL, 4),
  (6, '2026-07-05', '2026-07-07', 'culminada', 4, 4, 1),
  (7, '2026-10-03', '2026-10-05', 'culminada', 5, 5, 3),
  (8, '2026-11-11', NULL, 'en proceso', 5, 5, 3),
  (9, '2026-09-15', '2026-09-17', 'culminada', 6, NULL, 5),
  (10, '2026-07-16', '2026-07-18', 'culminada', 7, NULL, 2),
  (11, '2026-10-23', '2026-10-25', 'culminada', 7, 7, 2),
  (12, '2026-10-15', '2026-10-17', 'culminada', 8, 8, 4),
  (13, '2026-10-12', '2026-10-14', 'culminada', 9, 9, 5),
  (14, '2026-06-20', '2026-06-22', 'culminada', 9, NULL, 5),
  (15, '2026-11-10', NULL, 'pendiente', 10, 10, 3),
  (16, '2026-11-16', NULL, 'pendiente', 11, 11, 2),
  (17, '2026-07-05', '2026-07-07', 'culminada', 11, 11, 2),
  (18, '2026-07-23', '2026-07-25', 'culminada', 12, 12, 2),
  (19, '2026-08-08', '2026-08-10', 'culminada', 13, NULL, 4),
  (20, '2026-06-22', '2026-06-24', 'culminada', 13, 13, 4),
  (21, '2026-09-06', '2026-09-08', 'culminada', 14, NULL, 1),
  (22, '2026-08-18', '2026-08-20', 'culminada', 15, 15, 3),
  (23, '2026-06-23', '2026-06-25', 'culminada', 15, 15, 3),
  (24, '2026-10-22', '2026-10-24', 'culminada', 16, 16, 2),
  (25, '2026-11-25', NULL, 'en proceso', 17, 17, 2),
  (26, '2026-08-21', '2026-08-23', 'culminada', 17, NULL, 2),
  (27, '2026-06-15', '2026-06-17', 'culminada', 18, 18, 4),
  (28, '2026-05-04', '2026-05-06', 'culminada', 19, NULL, 5),
  (29, '2026-05-12', '2026-05-14', 'culminada', 19, NULL, 1),
  (30, '2026-06-20', '2026-06-22', 'culminada', 20, 20, 3),
  (31, '2026-07-20', '2026-07-22', 'culminada', 21, NULL, 2),
  (32, '2026-11-16', NULL, 'en proceso', 21, 21, 2),
  (33, '2026-06-04', '2026-06-06', 'culminada', 22, 22, 2),
  (34, '2026-08-23', '2026-08-25', 'culminada', 23, NULL, 4),
  (35, '2026-09-12', '2026-09-14', 'culminada', 23, 23, 5),
  (36, '2026-05-25', '2026-05-27', 'culminada', 24, 24, 1),
  (37, '2026-11-03', NULL, 'en proceso', 25, 25, 3),
  (38, '2026-07-25', '2026-07-27', 'culminada', 25, 25, 3);
GO

INSERT INTO tipos_servicios (id_tipo_servicio, nombre) VALUES
  (1, 'Mantenimiento preventivo de ascensor'),
  (2, 'Limpieza y desinfección de cisterna'),
  (3, 'Revisión de bombas de agua'),
  (4, 'Inspección de sistema contra incendios'),
  (5, 'Mantenimiento de tablero eléctrico'),
  (6, 'Reparación correctiva');
GO

INSERT INTO servicios (id_servicio, descripcion_trabajo, evidencia, fecha_finalizacion, id_orden, id_tipo_servicio) VALUES
  (1, 'Vaciado, limpieza, desinfección con cloro y análisis de agua', 'evidencias/orden_2.jpg', '2026-07-10', 2, 2),
  (2, 'Revisión de sellos, rodamientos y presostato', 'evidencias/orden_3.jpg', '2026-06-05', 3, 3),
  (3, 'Ajuste de borneras, termografía y limpieza de tablero', 'evidencias/orden_4.jpg', '2026-07-26', 4, 5),
  (4, 'Cambio de piezas averiadas', 'evidencias/orden_5.jpg', '2026-05-06', 5, 6),
  (5, 'Ajuste de frenos, lubricación de guías y prueba de seguridad', 'evidencias/orden_6.jpg', '2026-07-07', 6, 1),
  (6, 'Prueba de presión de gabinetes y recarga de extintores', 'evidencias/orden_7.jpg', '2026-10-05', 7, 4),
  (7, 'Cambio de piezas averiadas', 'evidencias/orden_9.jpg', '2026-09-17', 9, 6),
  (8, 'Cambio de piezas averiadas', 'evidencias/orden_10.jpg', '2026-07-18', 10, 6),
  (9, 'Revisión de sellos, rodamientos y presostato', 'evidencias/orden_11.jpg', '2026-10-25', 11, 3),
  (10, 'Ajuste de borneras, termografía y limpieza de tablero', 'evidencias/orden_12.jpg', '2026-10-17', 12, 5),
  (11, 'Ajuste de frenos, lubricación de guías y prueba de seguridad', 'evidencias/orden_13.jpg', '2026-10-14', 13, 1),
  (12, 'Cambio de piezas averiadas', 'evidencias/orden_14.jpg', '2026-06-22', 14, 6),
  (13, 'Vaciado, limpieza, desinfección con cloro y análisis de agua', 'evidencias/orden_17.jpg', '2026-07-07', 17, 2),
  (14, 'Revisión de sellos, rodamientos y presostato', 'evidencias/orden_18.jpg', '2026-07-25', 18, 3),
  (15, 'Cambio de piezas averiadas', 'evidencias/orden_19.jpg', '2026-08-10', 19, 6),
  (16, 'Ajuste de borneras, termografía y limpieza de tablero', 'evidencias/orden_20.jpg', '2026-06-24', 20, 5),
  (17, 'Cambio de piezas averiadas', 'evidencias/orden_21.jpg', '2026-09-08', 21, 6),
  (18, 'Prueba de presión de gabinetes y recarga de extintores', 'evidencias/orden_22.jpg', '2026-08-20', 22, 4),
  (19, 'Prueba de presión de gabinetes y recarga de extintores', 'evidencias/orden_23.jpg', '2026-06-25', 23, 4),
  (20, 'Vaciado, limpieza, desinfección con cloro y análisis de agua', 'evidencias/orden_24.jpg', '2026-10-24', 24, 2),
  (21, 'Cambio de piezas averiadas', 'evidencias/orden_26.jpg', '2026-08-23', 26, 6),
  (22, 'Ajuste de borneras, termografía y limpieza de tablero', 'evidencias/orden_27.jpg', '2026-06-17', 27, 5),
  (23, 'Cambio de piezas averiadas', 'evidencias/orden_28.jpg', '2026-05-06', 28, 6),
  (24, 'Cambio de piezas averiadas', 'evidencias/orden_29.jpg', '2026-05-14', 29, 6),
  (25, 'Prueba de presión de gabinetes y recarga de extintores', 'evidencias/orden_30.jpg', '2026-06-22', 30, 4),
  (26, 'Cambio de piezas averiadas', 'evidencias/orden_31.jpg', '2026-07-22', 31, 6),
  (27, 'Revisión de sellos, rodamientos y presostato', 'evidencias/orden_33.jpg', '2026-06-06', 33, 3),
  (28, 'Cambio de piezas averiadas', 'evidencias/orden_34.jpg', '2026-08-25', 34, 6),
  (29, 'Ajuste de borneras, termografía y limpieza de tablero', 'evidencias/orden_35.jpg', '2026-09-14', 35, 5),
  (30, 'Ajuste de frenos, lubricación de guías y prueba de seguridad', 'evidencias/orden_36.jpg', '2026-05-27', 36, 1),
  (31, 'Prueba de presión de gabinetes y recarga de extintores', 'evidencias/orden_38.jpg', '2026-07-27', 38, 4);
GO

INSERT INTO pagos (id_pago, monto, fecha, comprobante, categoria, id_orden) VALUES
  (1, 504.39, '2026-07-10', 'F001-1001', 'mano de obra', 2),
  (2, 379.39, '2026-06-05', 'F001-1002', 'mano de obra', 3),
  (3, 620.12, '2026-07-26', 'F001-1003', 'mano de obra', 4),
  (4, 162.67, '2026-07-26', 'F001-1004', 'repuestos', 4),
  (5, 561.11, '2026-05-06', 'F001-1005', 'mano de obra', 5),
  (6, 623.98, '2026-07-07', 'F001-1006', 'mano de obra', 6),
  (7, 320.06, '2026-07-07', 'F001-1007', 'repuestos', 6),
  (8, 1077.19, '2026-10-05', 'F001-1008', 'mano de obra', 7),
  (9, 500.0, '2026-09-17', 'F001-1009', 'mano de obra', 9),
  (10, 212.19, '2026-09-17', 'F001-1010', 'repuestos', 9),
  (11, 351.15, '2026-07-18', 'F001-1011', 'mano de obra', 10),
  (12, 390.93, '2026-10-25', 'F001-1012', 'mano de obra', 11),
  (13, 206.43, '2026-10-25', 'F001-1013', 'repuestos', 11),
  (14, 508.29, '2026-10-17', 'F001-1014', 'mano de obra', 12),
  (15, 213.42, '2026-10-17', 'F001-1015', 'repuestos', 12),
  (16, 650.86, '2026-10-14', 'F001-1016', 'mano de obra', 13),
  (17, 386.16, '2026-10-14', 'F001-1017', 'repuestos', 13),
  (18, 704.0, '2026-06-22', 'F001-1018', 'mano de obra', 14),
  (19, 366.39, '2026-06-22', 'F001-1019', 'repuestos', 14),
  (20, 481.54, '2026-07-07', 'F001-1020', 'mano de obra', 17),
  (21, 402.64, '2026-07-25', 'F001-1021', 'mano de obra', 18),
  (22, 124.4, '2026-07-25', 'F001-1022', 'repuestos', 18),
  (23, 612.4, '2026-08-10', 'F001-1023', 'mano de obra', 19),
  (24, 305.58, '2026-08-10', 'F001-1024', 'repuestos', 19),
  (25, 566.6, '2026-06-24', 'F001-1025', 'mano de obra', 20),
  (26, 601.92, '2026-09-08', 'F001-1026', 'mano de obra', 21),
  (27, 1004.89, '2026-08-20', 'F001-1027', 'mano de obra', 22),
  (28, 447.61, '2026-08-20', 'F001-1028', 'repuestos', 22),
  (29, 832.93, '2026-06-25', 'F001-1029', 'mano de obra', 23),
  (30, 537.52, '2026-06-25', 'F001-1030', 'repuestos', 23),
  (31, 435.97, '2026-10-24', 'F001-1031', 'mano de obra', 24),
  (32, 363.86, '2026-08-23', 'F001-1032', 'mano de obra', 26),
  (33, 595.91, '2026-06-17', 'F001-1033', 'mano de obra', 27),
  (34, 677.5, '2026-05-06', 'F001-1034', 'mano de obra', 28),
  (35, 615.4, '2026-05-14', 'F001-1035', 'mano de obra', 29),
  (36, 815.78, '2026-06-22', 'F001-1036', 'mano de obra', 30),
  (37, 536.6, '2026-07-22', 'F001-1037', 'mano de obra', 31),
  (38, 239.9, '2026-07-22', 'F001-1038', 'repuestos', 31),
  (39, 329.62, '2026-06-06', 'F001-1039', 'mano de obra', 33),
  (40, 527.14, '2026-08-25', 'F001-1040', 'mano de obra', 34),
  (41, 499.62, '2026-09-14', 'F001-1041', 'mano de obra', 35),
  (42, 220.26, '2026-09-14', 'F001-1042', 'repuestos', 35),
  (43, 733.92, '2026-05-27', 'F001-1043', 'mano de obra', 36),
  (44, 271.53, '2026-05-27', 'F001-1044', 'repuestos', 36),
  (45, 1035.23, '2026-07-27', 'F001-1045', 'mano de obra', 38),
  (46, 446.37, '2026-07-27', 'F001-1046', 'repuestos', 38);
GO

INSERT INTO alertas (id_alerta, fecha_generacion, estado, mensaje, id_plan) VALUES
  (1, '2026-11-25', 'pendiente', 'Mantenimiento semestral del equipo 1 (Cisterna) programado para 2026-10-21', 1),
  (2, '2026-11-25', 'pendiente', 'Mantenimiento semestral del equipo 5 (Sistema contra incendios) programado para 2026-11-02', 5),
  (3, '2026-11-25', 'atendida', 'Mantenimiento trimestral del equipo 7 (Bomba de agua) programado para 2026-10-18', 7),
  (4, '2026-11-25', 'pendiente', 'Mantenimiento anual del equipo 8 (Tablero eléctrico) programado para 2026-10-10', 8),
  (5, '2026-11-25', 'pendiente', 'Mantenimiento semestral del equipo 10 (Sistema contra incendios) programado para 2026-10-18', 10),
  (6, '2026-11-25', 'atendida', 'Mantenimiento semestral del equipo 11 (Cisterna) programado para 2026-10-19', 11),
  (7, '2026-11-25', 'pendiente', 'Mantenimiento mensual del equipo 14 (Ascensor) programado para 2026-12-06', 14),
  (8, '2026-11-25', 'pendiente', 'Mantenimiento trimestral del equipo 17 (Bomba de agua) programado para 2026-12-07', 17),
  (9, '2026-11-25', 'atendida', 'Mantenimiento mensual del equipo 19 (Ascensor) programado para 2026-10-18', 19),
  (10, '2026-11-25', 'pendiente', 'Mantenimiento semestral del equipo 20 (Sistema contra incendios) programado para 2026-12-03', 20),
  (11, '2026-11-25', 'pendiente', 'Mantenimiento trimestral del equipo 22 (Bomba de agua) programado para 2026-10-20', 22),
  (12, '2026-11-25', 'atendida', 'Mantenimiento anual del equipo 23 (Tablero eléctrico) programado para 2026-10-16', 23),
  (13, '2026-11-25', 'pendiente', 'Mantenimiento semestral del equipo 25 (Sistema contra incendios) programado para 2026-12-14', 25);
GO

SELECT 'administradoras' tabla, COUNT(*) filas FROM administradoras UNION ALL
SELECT 'usuarios',COUNT(*) FROM usuarios UNION ALL SELECT 'propietarios',COUNT(*) FROM propietarios UNION ALL
SELECT 'proveedores',COUNT(*) FROM proveedores UNION ALL SELECT 'edificios',COUNT(*) FROM edificios UNION ALL
SELECT 'unidades',COUNT(*) FROM unidades UNION ALL SELECT 'unidades_propietarios',COUNT(*) FROM unidades_propietarios UNION ALL
SELECT 'juntas_directivas',COUNT(*) FROM juntas_directivas UNION ALL SELECT 'areas_comunes',COUNT(*) FROM areas_comunes UNION ALL
SELECT 'equipos',COUNT(*) FROM equipos UNION ALL SELECT 'planes_mantenimiento',COUNT(*) FROM planes_mantenimiento UNION ALL
SELECT 'ordenes_trabajo',COUNT(*) FROM ordenes_trabajo UNION ALL SELECT 'tipos_servicios',COUNT(*) FROM tipos_servicios UNION ALL
SELECT 'servicios',COUNT(*) FROM servicios UNION ALL SELECT 'pagos',COUNT(*) FROM pagos UNION ALL SELECT 'alertas',COUNT(*) FROM alertas
GO