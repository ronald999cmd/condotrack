/* CondoTrack - Modelo físico (SQL Server)
   Criterio de tipos: NVARCHAR para texto libre con tildes (nombres, direcciones, descripciones);
   VARCHAR para códigos, estados, documentos, teléfonos y correos. */

IF DB_ID('condotrack') IS NULL CREATE DATABASE condotrack
GO
USE condotrack
GO

CREATE TABLE administradoras
(
  id_administradora INT           NOT NULL,
  razon_social      NVARCHAR(100) NOT NULL,
  ruc               VARCHAR(11)   NOT NULL,
  telefono          VARCHAR(15)   NULL,
  correo            VARCHAR(100)  NOT NULL,
  CONSTRAINT PK_administradoras PRIMARY KEY (id_administradora),
  CONSTRAINT UQ_administradoras_ruc UNIQUE (ruc),
  CONSTRAINT UQ_administradoras_correo UNIQUE (correo),
  CONSTRAINT CK_administradoras_ruc CHECK (ruc NOT LIKE '%[^0-9]%' AND LEN(ruc) = 11)
)
GO

CREATE TABLE usuarios
(
  id_usuario        INT           NOT NULL,
  nombre_usuario    VARCHAR(50)   NOT NULL,
  contrasena        VARCHAR(100)  NOT NULL,
  rol               VARCHAR(20)   NOT NULL,
  correo            VARCHAR(100)  NOT NULL,
  id_administradora INT           NULL,
  CONSTRAINT PK_usuarios PRIMARY KEY (id_usuario),
  CONSTRAINT UQ_usuarios_nombre_usuario UNIQUE (nombre_usuario),
  CONSTRAINT UQ_usuarios_correo UNIQUE (correo),
  CONSTRAINT CK_usuarios_rol CHECK (rol IN ('administrador', 'propietario', 'proveedor', 'residente', 'conserje'))
)
GO

CREATE TABLE propietarios
(
  id_propietario    INT           NOT NULL,
  nombres_apellidos NVARCHAR(100) NOT NULL,
  tipo_documento    VARCHAR(10)   NOT NULL,
  numero_documento  VARCHAR(15)   NOT NULL,
  telefono          VARCHAR(15)   NULL,
  correo            VARCHAR(100)  NOT NULL,
  id_usuario        INT           NULL,
  CONSTRAINT PK_propietarios PRIMARY KEY (id_propietario),
  CONSTRAINT UQ_propietarios_documento UNIQUE (tipo_documento, numero_documento),
  CONSTRAINT UQ_propietarios_correo UNIQUE (correo),
  CONSTRAINT CK_propietarios_tipo_documento CHECK (tipo_documento IN ('DNI', 'RUC', 'CE', 'PASAPORTE'))
)
GO

CREATE TABLE proveedores
(
  id_proveedor INT           NOT NULL,
  razon_social NVARCHAR(100) NOT NULL,
  ruc          VARCHAR(11)   NOT NULL,
  especialidad NVARCHAR(100) NOT NULL,
  telefono     VARCHAR(15)   NULL,
  correo       VARCHAR(100)  NOT NULL,
  calificacion DECIMAL(3,2)  NULL,
  id_usuario   INT           NULL,
  CONSTRAINT PK_proveedores PRIMARY KEY (id_proveedor),
  CONSTRAINT UQ_proveedores_ruc UNIQUE (ruc),
  CONSTRAINT UQ_proveedores_correo UNIQUE (correo),
  CONSTRAINT CK_proveedores_calificacion CHECK (calificacion BETWEEN 1 AND 5)
)
GO

CREATE TABLE edificios
(
  id_edificio       INT           NOT NULL,
  id_administradora INT           NOT NULL,
  nombre            NVARCHAR(100) NOT NULL,
  direccion         NVARCHAR(150) NOT NULL,
  distrito          NVARCHAR(100) NOT NULL,
  numero_unidades   INT           NOT NULL,
  fecha_registro    DATE          NOT NULL CONSTRAINT DF_edificios_fecha_registro DEFAULT (CAST(GETDATE() AS DATE)),
  CONSTRAINT PK_edificios PRIMARY KEY (id_edificio),
  CONSTRAINT UQ_edificios_direccion UNIQUE (direccion, distrito),
  CONSTRAINT CK_edificios_numero_unidades CHECK (numero_unidades > 0)
)
GO

CREATE TABLE unidades
(
  id_unidad   INT          NOT NULL,
  numero      VARCHAR(20)  NOT NULL,
  piso        INT          NOT NULL,
  tipo        VARCHAR(20)  NOT NULL,
  area_m2     DECIMAL(8,2) NOT NULL,
  id_edificio INT          NOT NULL,
  CONSTRAINT PK_unidades PRIMARY KEY (id_unidad),
  CONSTRAINT UQ_unidades_numero UNIQUE (id_edificio, numero),
  CONSTRAINT CK_unidades_tipo CHECK (tipo IN ('departamento', 'local', 'cochera')),
  CONSTRAINT CK_unidades_area CHECK (area_m2 > 0)
)
GO

CREATE TABLE unidades_propietarios
(
  id_unidad      INT  NOT NULL,
  id_propietario INT  NOT NULL,
  fecha_inicio   DATE NOT NULL,
  fecha_fin      DATE NULL,
  CONSTRAINT PK_unidades_propietarios PRIMARY KEY (id_unidad, id_propietario, fecha_inicio),
  CONSTRAINT CK_unidades_propietarios_fechas CHECK (fecha_fin IS NULL OR fecha_fin >= fecha_inicio)
)
GO

CREATE TABLE juntas_directivas
(
  id_junta           INT         NOT NULL,
  id_edificio        INT         NOT NULL,
  periodo_gestion    VARCHAR(20) NOT NULL,
  fecha_constitucion DATE        NOT NULL,
  CONSTRAINT PK_juntas_directivas PRIMARY KEY (id_junta),
  CONSTRAINT UQ_juntas_directivas_periodo UNIQUE (id_edificio, periodo_gestion)
)
GO

CREATE TABLE miembros_junta
(
  id_junta       INT         NOT NULL,
  id_propietario INT         NOT NULL,
  cargo          VARCHAR(20) NOT NULL,
  CONSTRAINT PK_miembros_junta PRIMARY KEY (id_junta, id_propietario),
  CONSTRAINT CK_miembros_junta_cargo CHECK (cargo IN ('presidente', 'vicepresidente', 'secretario', 'tesorero', 'vocal'))
)
GO

-- Cada junta tiene como máximo un presidente
CREATE UNIQUE INDEX UX_miembros_junta_presidente ON miembros_junta (id_junta) WHERE cargo = 'presidente'
GO

CREATE TABLE areas_comunes
(
  id_area     INT           NOT NULL,
  nombre      NVARCHAR(100) NOT NULL,
  ubicacion   NVARCHAR(100) NOT NULL,
  descripcion NVARCHAR(250) NULL,
  id_edificio INT           NOT NULL,
  CONSTRAINT PK_areas_comunes PRIMARY KEY (id_area)
)
GO

CREATE TABLE equipos
(
  id_equipo         INT           NOT NULL,
  nombre            NVARCHAR(50)  NOT NULL,
  tipo              NVARCHAR(50)  NOT NULL,
  marca_modelo      NVARCHAR(100) NULL,
  fecha_instalacion DATE          NOT NULL,
  estado            VARCHAR(20)   NOT NULL CONSTRAINT DF_equipos_estado DEFAULT ('operativo'),
  id_area           INT           NOT NULL,
  CONSTRAINT PK_equipos PRIMARY KEY (id_equipo),
  CONSTRAINT CK_equipos_estado CHECK (estado IN ('operativo', 'en mantenimiento', 'fuera de servicio'))
)
GO

CREATE TABLE planes_mantenimiento
(
  id_plan            INT         NOT NULL,
  frecuencia         VARCHAR(20) NOT NULL,
  proxima_fecha      DATE        NOT NULL,
  tipo_mantenimiento VARCHAR(20) NOT NULL CONSTRAINT DF_planes_tipo DEFAULT ('preventivo'),
  id_equipo          INT         NOT NULL,
  CONSTRAINT PK_planes_mantenimiento PRIMARY KEY (id_plan),
  CONSTRAINT CK_planes_frecuencia CHECK (frecuencia IN ('mensual', 'trimestral', 'semestral', 'anual')),
  CONSTRAINT CK_planes_tipo CHECK (tipo_mantenimiento IN ('preventivo', 'predictivo'))
)
GO

CREATE TABLE ordenes_trabajo
(
  id_orden         INT         NOT NULL,
  tipo             VARCHAR(20) NOT NULL,
  fecha_programada DATE        NOT NULL,
  fecha_ejecucion  DATE        NULL,
  estado           VARCHAR(20) NOT NULL CONSTRAINT DF_ordenes_estado DEFAULT ('pendiente'),
  id_equipo        INT         NOT NULL,
  id_plan          INT         NULL,
  id_proveedor     INT         NOT NULL,
  CONSTRAINT PK_ordenes_trabajo PRIMARY KEY (id_orden),
  CONSTRAINT CK_ordenes_tipo CHECK (tipo IN ('preventivo', 'correctivo')),
  CONSTRAINT CK_ordenes_estado CHECK (estado IN ('pendiente', 'en proceso', 'culminada', 'cancelada')),
  CONSTRAINT CK_ordenes_plan CHECK ((tipo = 'preventivo' AND id_plan IS NOT NULL) OR (tipo = 'correctivo' AND id_plan IS NULL)),
  CONSTRAINT CK_ordenes_fechas CHECK (fecha_ejecucion IS NULL OR fecha_ejecucion >= fecha_programada),
  CONSTRAINT CK_ordenes_culminada CHECK (estado <> 'culminada' OR fecha_ejecucion IS NOT NULL)
)
GO

CREATE TABLE tipos_servicios
(
  id_tipo_servicio INT           NOT NULL,
  nombre           NVARCHAR(100) NOT NULL,
  CONSTRAINT PK_tipos_servicios PRIMARY KEY (id_tipo_servicio),
  CONSTRAINT UQ_tipos_servicios_nombre UNIQUE (nombre)
)
GO

CREATE TABLE servicios
(
  id_servicio         INT           NOT NULL,
  descripcion_trabajo NVARCHAR(250) NOT NULL,
  evidencia           VARCHAR(250)  NOT NULL,
  fecha_finalizacion  DATE          NOT NULL,
  id_orden            INT           NOT NULL,
  id_tipo_servicio    INT           NOT NULL,
  CONSTRAINT PK_servicios PRIMARY KEY (id_servicio)
)
GO

CREATE TABLE pagos
(
  id_pago     INT           NOT NULL,
  monto       DECIMAL(10,2) NOT NULL,
  fecha       DATE          NOT NULL,
  comprobante VARCHAR(20)   NOT NULL,
  categoria   VARCHAR(20)   NOT NULL,
  id_orden    INT           NOT NULL,
  CONSTRAINT PK_pagos PRIMARY KEY (id_pago),
  CONSTRAINT UQ_pagos_comprobante UNIQUE (comprobante),
  CONSTRAINT CK_pagos_monto CHECK (monto > 0),
  CONSTRAINT CK_pagos_categoria CHECK (categoria IN ('mano de obra', 'repuestos', 'otros'))
)
GO

CREATE TABLE alertas
(
  id_alerta        INT           NOT NULL,
  fecha_generacion DATE          NOT NULL CONSTRAINT DF_alertas_fecha DEFAULT (CAST(GETDATE() AS DATE)),
  estado           VARCHAR(20)   NOT NULL CONSTRAINT DF_alertas_estado DEFAULT ('pendiente'),
  mensaje          NVARCHAR(250) NOT NULL,
  id_plan          INT           NOT NULL,
  CONSTRAINT PK_alertas PRIMARY KEY (id_alerta),
  CONSTRAINT CK_alertas_estado CHECK (estado IN ('pendiente', 'en atención', 'vencida', 'atendida'))
)
GO

CREATE TABLE historial_estado_equipos
(
  id_historial    INT IDENTITY(1,1) NOT NULL,
  id_equipo       INT               NOT NULL,
  estado_anterior VARCHAR(20)       NOT NULL,
  estado_nuevo    VARCHAR(20)       NOT NULL,
  fecha_cambio    DATETIME          NOT NULL CONSTRAINT DF_historial_fecha DEFAULT (GETDATE()),
  usuario_bd      NVARCHAR(128)     NOT NULL CONSTRAINT DF_historial_usuario DEFAULT (SUSER_SNAME()),
  CONSTRAINT PK_historial_estado_equipos PRIMARY KEY (id_historial)
)
GO

/* ============================ Claves foráneas ============================ */
ALTER TABLE usuarios              ADD CONSTRAINT FK_administradoras_TO_usuarios      FOREIGN KEY (id_administradora) REFERENCES administradoras (id_administradora)
ALTER TABLE propietarios          ADD CONSTRAINT FK_usuarios_TO_propietarios         FOREIGN KEY (id_usuario)        REFERENCES usuarios (id_usuario)
ALTER TABLE proveedores           ADD CONSTRAINT FK_usuarios_TO_proveedores          FOREIGN KEY (id_usuario)        REFERENCES usuarios (id_usuario)
ALTER TABLE edificios             ADD CONSTRAINT FK_administradoras_TO_edificios     FOREIGN KEY (id_administradora) REFERENCES administradoras (id_administradora)
ALTER TABLE unidades              ADD CONSTRAINT FK_edificios_TO_unidades            FOREIGN KEY (id_edificio)       REFERENCES edificios (id_edificio)
ALTER TABLE unidades_propietarios ADD CONSTRAINT FK_unidades_TO_unidades_propietarios FOREIGN KEY (id_unidad)        REFERENCES unidades (id_unidad)
ALTER TABLE unidades_propietarios ADD CONSTRAINT FK_propietarios_TO_unidades_propietarios FOREIGN KEY (id_propietario) REFERENCES propietarios (id_propietario)
ALTER TABLE juntas_directivas     ADD CONSTRAINT FK_edificios_TO_juntas_directivas   FOREIGN KEY (id_edificio)       REFERENCES edificios (id_edificio)
ALTER TABLE miembros_junta        ADD CONSTRAINT FK_juntas_TO_miembros_junta         FOREIGN KEY (id_junta)          REFERENCES juntas_directivas (id_junta)
ALTER TABLE miembros_junta        ADD CONSTRAINT FK_propietarios_TO_miembros_junta   FOREIGN KEY (id_propietario)    REFERENCES propietarios (id_propietario)
ALTER TABLE areas_comunes         ADD CONSTRAINT FK_edificios_TO_areas_comunes       FOREIGN KEY (id_edificio)       REFERENCES edificios (id_edificio)
ALTER TABLE equipos               ADD CONSTRAINT FK_areas_comunes_TO_equipos         FOREIGN KEY (id_area)           REFERENCES areas_comunes (id_area)
ALTER TABLE planes_mantenimiento  ADD CONSTRAINT FK_equipos_TO_planes_mantenimiento  FOREIGN KEY (id_equipo)         REFERENCES equipos (id_equipo)
ALTER TABLE ordenes_trabajo       ADD CONSTRAINT FK_equipos_TO_ordenes_trabajo       FOREIGN KEY (id_equipo)         REFERENCES equipos (id_equipo)
ALTER TABLE ordenes_trabajo       ADD CONSTRAINT FK_planes_TO_ordenes_trabajo        FOREIGN KEY (id_plan)           REFERENCES planes_mantenimiento (id_plan)
ALTER TABLE ordenes_trabajo       ADD CONSTRAINT FK_proveedores_TO_ordenes_trabajo   FOREIGN KEY (id_proveedor)      REFERENCES proveedores (id_proveedor)
ALTER TABLE servicios             ADD CONSTRAINT FK_ordenes_trabajo_TO_servicios     FOREIGN KEY (id_orden)          REFERENCES ordenes_trabajo (id_orden)
ALTER TABLE servicios             ADD CONSTRAINT FK_tipos_servicios_TO_servicios     FOREIGN KEY (id_tipo_servicio)  REFERENCES tipos_servicios (id_tipo_servicio)
ALTER TABLE pagos                 ADD CONSTRAINT FK_ordenes_trabajo_TO_pagos         FOREIGN KEY (id_orden)          REFERENCES ordenes_trabajo (id_orden)
ALTER TABLE alertas               ADD CONSTRAINT FK_planes_TO_alertas                FOREIGN KEY (id_plan)           REFERENCES planes_mantenimiento (id_plan)
ALTER TABLE historial_estado_equipos ADD CONSTRAINT FK_equipos_TO_historial          FOREIGN KEY (id_equipo)         REFERENCES equipos (id_equipo)
GO

SELECT name AS tabla FROM sys.tables ORDER BY name
GO
