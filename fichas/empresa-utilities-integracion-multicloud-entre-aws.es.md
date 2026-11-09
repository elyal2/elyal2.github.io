---
id: empresa-utilities-integracion-multicloud-entre-aws
lang: es
title: Integración multicloud entre AWS y Azure con Confluent
cliente_display: Empresa de utilities
cliente_publico: false
sector: Energía y Utilities
tecnologia:
- Confluent
- Confluent Cloud
- Confluent Replicator
- Apache Kafka
- AWS
- Amazon S3
- Microsoft Azure
- Azure Blob Storage
tipo_proyecto: Plataforma
importe_label: Plataforma
anio: 2025
partner:
- Microsoft
- AWS
practica: Data Apps
familia: Tiempo real y arquitecturas de eventos
engagement: Proyecto
briefing: Una empresa de utilities con aplicaciones distribuidas entre AWS y Azure
  necesitaba mantener los datos cerca de las aplicaciones consumidoras para reducir
  la latencia y los riesgos asociados a las conexiones. La solución utiliza Confluent
  como integrador multicloud, trasladando datos entre Amazon S3 y Azure Blob Storage,
  y replicando información entre clústeres de Confluent Cloud y Apache Kafka on-premises.
---

## Contexto y reto de negocio

Una empresa de utilities, con aplicaciones en AWS y en Azure, necesitaba mantener la información cerca de las aplicaciones que la explotan, para disminuir las latencias y los riesgos en las conexiones.

## Solución

La solución utiliza Confluent como integrador multicloud entre AWS y Azure.

- Un conector Amazon S3 Source recoge en AWS los datos de las aplicaciones y los lleva a Confluent, y un conector Azure Blob Storage Sink los entrega en Azure a las aplicaciones de destino.
- Confluent Replicator replica los datos de un clúster de Confluent Cloud a otro y de un clúster on-premises de Apache Kafka a Confluent Cloud. En los dos casos, un Connect worker conecta el Replicator con el clúster de origen.

## Valor entregado
