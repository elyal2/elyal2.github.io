---
id: corporacion-infraestructuras-centro-excelencia-data-analytics
lang: es
title: Centro de Excelencia de Data & Analytics para una corporación de infraestructuras
cliente_display: Corporación de infraestructuras
cliente_publico: false
sector: Logística y Transporte
tecnologia:
- Microsoft Azure
- Azure Data Factory
- Power BI
- Azure Data Lake
- Azure DevOps
- Azure Key Vault
- SQL Server
- Databricks
- SAP
- Jira
- Excel
tipo_proyecto: Transversal
importe_label: Transversal
anio: 2025
partner:
- Microsoft
practica: Servicios gestionados y CoE
familia: Business Intelligence y planificación
engagement: Servicio gestionado
briefing: Logicalis opera un Centro de Excelencia de Data & Analytics para gestionar
  de extremo a extremo la evolución y construcción de soluciones informacionales,
  desde la toma de requisitos y priorización hasta la implementación, pruebas, documentación
  y validación. La solución integra datos de SAP, Excel, TXT, Jira y otras fuentes
  mediante Azure Data Factory y Azure Data Lake, con transformación en SQL Server
  y explotación mediante Power BI, apoyándose también en Azure DevOps y Databricks.
---

## Contexto y reto de negocio

Una corporación de infraestructuras necesitaba un servicio que se ocupara de todas las acciones necesarias para construir nuevos elementos informacionales y evolucionar los existentes.

Los datos de origen proceden de su ERP (SAP, Excel y TXT), de su herramienta ITSM (Jira) y de otras fuentes, como bases de datos y Excel.

## Solución

Logicalis presta este servicio como Centro de Excelencia de Data & Analytics y realiza estas tareas:

- Toma de requerimientos funcionales de cada solución o evolutivo.
- Recomendación de la opción más adecuada para cubrir la necesidad.
- Entrega de la valoración del esfuerzo (en horas o jornadas) y de la fecha de entrega.
- Recepción de la aprobación o el rechazo y de la priorización del cliente.
- Participación en las reuniones de priorización, si el cliente lo requiere.
- Ajuste de la fecha tras la priorización.
- Implementación de la solución y pruebas unitarias.
- Elaboración de la documentación de la solución y de las pruebas realizadas.
- Plan de despliegue, si se considera necesario.
- Atención a la validación o el rechazo del cliente.

Estas actividades cubren tanto la construcción de los procesos de ingesta basados en Azure Data Factory como la de los cuadros de mando e informes basados en Power BI.

**Arquitectura en Azure**

- Los datos de esas fuentes llegan como ficheros de origen a Azure Data Lake, de donde los recoge Azure Data Factory.
- Azure Data Factory alimenta un histórico de tres años de datos procesados, también en Azure Data Lake, y SQL Server, con Azure Key Vault en las dos conexiones.
- En SQL Server, los datos pasan de ODS a STG y de ahí a DW.
- Power BI se conecta a SQL Server.
- La plataforma incluye también Azure DevOps y Databricks.

**Volumen de horas**

- 5.280 horas en el tercero de tres periodos anuales, sin cifra en los dos primeros.

## Valor entregado
