IF DB_ID('condotrack') IS NULL CREATE DATABASE condotrack
GO
USE condotrack 
GO 

CREATE TABLE administradoras
(
  id_administradora INT           NOT NULL,
  razon_social      NVARCHAR(100) NOT NULL,
  ruc               VARCHAR(11)   NOT NULL,
  telefono          VARCHAR(15)  ,
  correo            NVARCHAR(100) NOT NULL,
  CONSTRAINT PK_administradoras PRIMARY KEY (id_administradora)
)
GO
 
ALTER TABLE administradoras
  ADD CONSTRAINT UQ_administradoras_ruc UNIQUE (ruc)
GO
 
ALTER TABLE administradoras
  ADD CONSTRAINT UQ_administradoras_correo UNIQUE (correo)
GO
 
CREATE TABLE alertas
(
  id_alerta        INT          NOT NULL,
  fecha_generacion DATE         NOT NULL,
  estado           VARCHAR(50)  NOT NULL,
  mensaje          VARCHAR(250) NOT NULL,
  id_plan          INT          NOT NULL,
  CONSTRAINT PK_alertas PRIMARY KEY (id_alerta)
)
GO
 
CREATE TABLE areas_comunes
(
  id_area     INT           NOT NULL,
  nombre      VARCHAR(100)  NOT NULL,
  ubicacion   NVARCHAR(100) NOT NULL,
  descripcion VARCHAR(500)  NOT NULL,
  id_edificio INT           NOT NULL,
  CONSTRAINT PK_areas_comunes PRIMARY KEY (id_area)
)
GO
 
CREATE TABLE edificios
(
  id_edificio       INT           NOT NULL,
  id_administradora INT           NOT NULL,
  nombre            VARCHAR(100)  NOT NULL,
  direccion         NVARCHAR(100) NOT NULL,
  distrito          VARCHAR(100)  NOT NULL,
  numero_unidades   INT           NOT NULL,
  fecha_registro    DATE          NOT NULL,
  CONSTRAINT PK_edificios PRIMARY KEY (id_edificio)
)
GO
 
ALTER TABLE edificios
  ADD CONSTRAINT UQ_edificios_direccion UNIQUE (direccion)
GO
 
CREATE TABLE equipos
(
  id_equipo         INT           NOT NULL,
  nombre            VARCHAR(50)   NOT NULL,
  tipo              VARCHAR(100)  NOT NULL,
  marca_modelo      NVARCHAR(100) NOT NULL,
  fecha_instalacion DATE          NOT NULL,
  estado            VARCHAR(50)   NOT NULL,
  id_area           INT           NOT NULL,
  CONSTRAINT PK_equipos PRIMARY KEY (id_equipo)
)
GO
 
CREATE TABLE juntas_directivas
(
  id_junta           INT          NOT NULL,
  periodo_gestion    VARCHAR(50)  NOT NULL,
  presidente         VARCHAR(100) NOT NULL,
  fecha_constitucion DATE         NOT NULL,
  id_edificio        INT          NOT NULL,
  id_propietario     INT          NOT NULL,
  CONSTRAINT PK_juntas_directivas PRIMARY KEY (id_junta)
)
GO
 
CREATE TABLE ordenes_trabajo
(
  id_orden         INT         NOT NULL,
  fecha_programada DATE        NOT NULL,
  fecha_ejecucion  DATE       ,
  estado           VARCHAR(50) NOT NULL,
  id_equipo        INT         NOT NULL,
  id_plan          INT        ,
  id_proveedor     INT         NOT NULL,
  CONSTRAINT PK_ordenes_trabajo PRIMARY KEY (id_orden)
)
GO
 
CREATE TABLE pagos
(
  id_pago     INT           NOT NULL,
  monto       DECIMAL(10,2) NOT NULL,
  fecha       DATE          NOT NULL,
  comprobante VARCHAR(50)   NOT NULL,
  categoria   VARCHAR(100)  NOT NULL,
  id_orden    INT           NOT NULL,
  CONSTRAINT PK_pagos PRIMARY KEY (id_pago)
)
GO
 
CREATE TABLE planes_mantenimiento
(
  id_plan            INT         NOT NULL,
  frecuencia         VARCHAR(50) NOT NULL,
  proxima_fecha      DATE        NOT NULL,
  tipo_mantenimiento VARCHAR(50) NOT NULL,
  id_equipo          INT         NOT NULL,
  CONSTRAINT PK_planes_mantenimiento PRIMARY KEY (id_plan)
)
GO
 
CREATE TABLE propietarios
(
  id_propietario    INT           NOT NULL,
  nombres_apellidos VARCHAR(100)  NOT NULL,
  tipo_documento    VARCHAR(50)   NOT NULL,
  numero_documento  VARCHAR(15)   NOT NULL,
  telefono          VARCHAR(15)   NOT NULL,
  correo            NVARCHAR(100) NOT NULL,
  id_usuario        INT          ,
  CONSTRAINT PK_propietarios PRIMARY KEY (id_propietario)
)
GO
 
ALTER TABLE propietarios
  ADD CONSTRAINT UQ_propietarios_correo UNIQUE (correo)
GO
 
CREATE TABLE proveedores
(
  id_proveedor INT           NOT NULL,
  razon_social NVARCHAR(100) NOT NULL,
  ruc          VARCHAR(11)   NOT NULL,
  especialidad VARCHAR(100)  NOT NULL,
  telefono     VARCHAR(15)  ,
  correo       NVARCHAR(100) NOT NULL,
  calificacion DECIMAL(10,2) NOT NULL,
  id_usuario   INT          ,
  CONSTRAINT PK_proveedores PRIMARY KEY (id_proveedor)
)
GO
 
ALTER TABLE proveedores
  ADD CONSTRAINT UQ_proveedores_ruc UNIQUE (ruc)
GO
 
ALTER TABLE proveedores
  ADD CONSTRAINT UQ_proveedores_correo UNIQUE (correo)
GO
 
CREATE TABLE servicios
(
  id_servicio         INT          NOT NULL,
  descripcion_trabajo VARCHAR(100) NOT NULL,
  evidencia           VARCHAR(100) NOT NULL,
  fecha_finalizacion  DATE         NOT NULL,
  id_orden            INT          NOT NULL,
  id_tipo_servicio    INT          NOT NULL,
  CONSTRAINT PK_servicios PRIMARY KEY (id_servicio)
)
GO
 
CREATE TABLE tipos_servicios
(
  id_tipo_servicio INT          NOT NULL,
  nombre           VARCHAR(100) NOT NULL,
  CONSTRAINT PK_tipos_servicios PRIMARY KEY (id_tipo_servicio)
)
GO
 
CREATE TABLE unidades
(
  id_unidad   INT           NOT NULL,
  numero      VARCHAR(20)   NOT NULL,
  piso        INT           NOT NULL,
  tipo        VARCHAR(50)   NOT NULL,
  area_m2     DECIMAL(10,2) NOT NULL,
  id_edificio INT           NOT NULL,
  CONSTRAINT PK_unidades PRIMARY KEY (id_unidad)
)
GO
 
CREATE TABLE unidades_propietarios
(
  id_unidad      INT  NOT NULL,
  id_propietario INT  NOT NULL,
  fecha_inicio   DATE NOT NULL,
  fecha_fin      DATE,
  CONSTRAINT PK_unidades_propietarios PRIMARY KEY (id_unidad, id_propietario)
)
GO
 
CREATE TABLE usuarios
(
  id_usuario        INT           NOT NULL,
  nombre_usuario    VARCHAR(100)  NOT NULL,
  contrasena        VARCHAR(100)  NOT NULL,
  rol               VARCHAR(100)  NOT NULL,
  correo            NVARCHAR(100) NOT NULL,
  id_administradora INT          ,
  CONSTRAINT PK_usuarios PRIMARY KEY (id_usuario)
)
GO
 
ALTER TABLE usuarios
  ADD CONSTRAINT UQ_usuarios_nombre_usuario UNIQUE (nombre_usuario)
GO
 
ALTER TABLE usuarios
  ADD CONSTRAINT UQ_usuarios_correo UNIQUE (correo)
GO
 
ALTER TABLE edificios
  ADD CONSTRAINT FK_administradoras_TO_edificios
    FOREIGN KEY (id_administradora)
    REFERENCES administradoras (id_administradora)
GO
 
ALTER TABLE juntas_directivas
  ADD CONSTRAINT FK_edificios_TO_juntas_directivas
    FOREIGN KEY (id_edificio)
    REFERENCES edificios (id_edificio)
GO
 
ALTER TABLE unidades
  ADD CONSTRAINT FK_edificios_TO_unidades
    FOREIGN KEY (id_edificio)
    REFERENCES edificios (id_edificio)
GO
 
ALTER TABLE areas_comunes
  ADD CONSTRAINT FK_edificios_TO_areas_comunes
    FOREIGN KEY (id_edificio)
    REFERENCES edificios (id_edificio)
GO
 
ALTER TABLE equipos
  ADD CONSTRAINT FK_areas_comunes_TO_equipos
    FOREIGN KEY (id_area)
    REFERENCES areas_comunes (id_area)
GO
 
ALTER TABLE planes_mantenimiento
  ADD CONSTRAINT FK_equipos_TO_planes_mantenimiento
    FOREIGN KEY (id_equipo)
    REFERENCES equipos (id_equipo)
GO
 
ALTER TABLE ordenes_trabajo
  ADD CONSTRAINT FK_equipos_TO_ordenes_trabajo
    FOREIGN KEY (id_equipo)
    REFERENCES equipos (id_equipo)
GO
 
ALTER TABLE ordenes_trabajo
  ADD CONSTRAINT FK_planes_mantenimiento_TO_ordenes_trabajo
    FOREIGN KEY (id_plan)
    REFERENCES planes_mantenimiento (id_plan)
GO
 
ALTER TABLE alertas
  ADD CONSTRAINT FK_planes_mantenimiento_TO_alertas
    FOREIGN KEY (id_plan)
    REFERENCES planes_mantenimiento (id_plan)
GO
 
ALTER TABLE ordenes_trabajo
  ADD CONSTRAINT FK_proveedores_TO_ordenes_trabajo
    FOREIGN KEY (id_proveedor)
    REFERENCES proveedores (id_proveedor)
GO
 
ALTER TABLE servicios
  ADD CONSTRAINT FK_ordenes_trabajo_TO_servicios
    FOREIGN KEY (id_orden)
    REFERENCES ordenes_trabajo (id_orden)
GO
 
ALTER TABLE pagos
  ADD CONSTRAINT FK_ordenes_trabajo_TO_pagos
    FOREIGN KEY (id_orden)
    REFERENCES ordenes_trabajo (id_orden)
GO
 
ALTER TABLE usuarios
  ADD CONSTRAINT FK_administradoras_TO_usuarios
    FOREIGN KEY (id_administradora)
    REFERENCES administradoras (id_administradora)
GO
 
ALTER TABLE unidades_propietarios
  ADD CONSTRAINT FK_unidades_TO_unidades_propietarios
    FOREIGN KEY (id_unidad)
    REFERENCES unidades (id_unidad)
GO
 
ALTER TABLE unidades_propietarios
  ADD CONSTRAINT FK_propietarios_TO_unidades_propietarios
    FOREIGN KEY (id_propietario)
    REFERENCES propietarios (id_propietario)
GO
 
ALTER TABLE propietarios
  ADD CONSTRAINT FK_usuarios_TO_propietarios
    FOREIGN KEY (id_usuario)
    REFERENCES usuarios (id_usuario)
GO
 
ALTER TABLE proveedores
  ADD CONSTRAINT FK_usuarios_TO_proveedores
    FOREIGN KEY (id_usuario)
    REFERENCES usuarios (id_usuario)
GO
 
ALTER TABLE juntas_directivas
  ADD CONSTRAINT FK_propietarios_TO_juntas_directivas
    FOREIGN KEY (id_propietario)
    REFERENCES propietarios (id_propietario)
GO
 
ALTER TABLE servicios
  ADD CONSTRAINT FK_tipos_servicios_TO_servicios
    FOREIGN KEY (id_tipo_servicio)
    REFERENCES tipos_servicios (id_tipo_servicio)
GO