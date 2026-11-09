---
id: compania-gas-arquitectura-referencia-iot-aws
lang: es
title: Arquitectura de referencia de IoT en AWS para una compañía de gas
cliente_display: Compañía de gas
cliente_publico: false
sector: Energía y Utilities
tecnologia:
- AWS
- AWS IoT Core
- AWS IoT Analytics
- AWS IoT Events
- Amazon Kinesis
- Amazon Athena
- Amazon EMR
- AWS Glue
- AWS Lambda
- Amazon Managed Workflows for Apache Airflow
- Amazon API Gateway
- Amazon EC2
- Elastic Load Balancing
- AWS Systems Manager
- Amazon CloudWatch
- Metabase
- MQTT
- LoRaWAN
- NB-IoT
- Modbus TCP
- Python
- Node.js
tipo_proyecto: Plataforma
importe_label: Plataforma
anio: 2025
partner:
- AWS
practica: Ingeniería y visualización
problema: Mi plataforma de datos es cara, lenta y vieja
familia: Tiempo real y arquitecturas de eventos
engagement: Proyecto
briefing: Logicalis diseñó y desplegó en AWS una arquitectura de referencia IoT para
  una compañía de gas, capaz de ingerir datos de dispositivos NB-IoT, LoRaWAN, MQTT
  y sensores conectados mediante Modbus TCP. La solución habilita el procesamiento
  y la consulta de datos en tiempo real y bajo demanda, el acceso asíncrono a mensajes
  y la generación de alertas por correo electrónico o SMS, integrando los datos IoT
  con una plataforma corporativa de analítica y data lake.
---

## Contexto y reto de negocio

Una compañía de gas necesitaba una arquitectura de referencia de IoT y diferentes mecanismos para consumir los datos de su plataforma IoT general.

## Solución

Logicalis construyó en AWS la arquitectura de referencia de IoT de la compañía. AWS IoT Core recibe los datos de dispositivos NB-IoT, LoRaWAN y MQTT nativos y de instrumentos de medida conectados por Modbus TCP. Desde ahí, los datos van a IoT Analytics y a una plataforma de analítica de datos con capas Staging, Bronze, Silver y Golden que también integra fuentes corporativas, y las reglas de IoT generan avisos por email o SMS con AWS IoT Events.

**Mecanismos de consumo de datos**

- Procesamiento y análisis en tiempo real de los datos procedentes de la plataforma de ingestión de datos de dispositivos, con las interfaces que expone el servicio IoT Analytics, y consulta de datos en tiempo real desde esa misma plataforma.
- Acceso asíncrono a los mensajes que AWS IoT Core enruta a Amazon Kinesis y consulta síncrona (bajo demanda) de datos desde la plataforma de ingestión de datos de dispositivos. Este mecanismo usa las API de IoT Core, IoT Analytics y Kinesis, expuestas a través del API Gateway general.
- Consulta síncrona de datos desde la plataforma de datos en el data lake. Este mecanismo usa consultas de tipo SQL en Amazon Athena que Metabase convierte en API. Todas las API se exponen en el API Gateway general.

## Valor entregado
