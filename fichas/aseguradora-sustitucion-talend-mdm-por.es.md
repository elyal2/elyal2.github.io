---
id: aseguradora-sustitucion-talend-mdm-por
lang: es
title: Sustitución de Talend MDM por servicios de AWS para una aseguradora
cliente_display: Aseguradora
cliente_publico: false
sector: Seguros
tecnologia:
- AWS
- Amazon API Gateway
- AWS Lambda
- Amazon SQS
- MySQL
- JBoss Fuse
- Talend MDM
tipo_proyecto: Plataforma
importe_label: Plataforma
anio: 2025
partner:
- AWS
practica: Ingeniería y visualización
problema: Mi plataforma de datos es cara, lenta y vieja
familia: Gobierno del dato, seguridad y compliance
engagement: Proyecto
briefing: Una aseguradora sustituyó su plataforma MDM on-premises por una solución
  desarrollada sobre AWS para gestionar los datos maestros de productos, proveedores
  y clientes. La arquitectura incorpora procesamiento modular y escalable, gestión
  de transacciones mediante colas, reintentos y colas de mensajes fallidos, garantizando
  una visión única de los datos, continuidad operativa y optimización de costes mediante
  un modelo de pago por uso.
---

## Contexto y reto de negocio

Una aseguradora utilizaba Talend MDM en modalidad on-premises, una herramienta que iba a perder el soporte y a suponer un incremento de coste por funcionalidades que la empresa no necesitaba. Para asegurar su continuidad operativa, necesitaba sustituirla.

## Solución

Logicalis desarrolló e implementó para el cliente una solución basada en servicios de Amazon Web Services (AWS).

- Se implementaron flujos de procesos orquestados para la inserción, modificación y eliminación de los datos maestros de productos, proveedores y clientes de la empresa.
- Los desarrollos incluyeron la gestión de todos los atributos, en especial de los identificadores de los datos maestros de los sistemas ERP, CRM y core de seguros de la empresa, con colas para gestionar las transacciones.
- En la arquitectura, Amazon API Gateway recibe las llamadas de los servicios web de JBoss Fuse y funciones AWS Lambda las procesan a través de colas Amazon SQS. Los registros procesados se almacenan en MySQL y el mensaje de salida se formatea según las reglas coincidentes antes de enviarse a JBoss Fuse. Los mensajes que fallan se reintentan y, tras 10 fallos, pasan a una cola dead-letter.

## Valor entregado

- Una única visión de los datos maestros, tanto para la operación como para la analítica y la toma de decisiones.
- Optimización de costes, al desarrollar y pagar por uso solo las funcionalidades que requieren los procesos de la empresa.
- Escalabilidad de la solución, con los procesos divididos en módulos.
- Continuidad operativa.
