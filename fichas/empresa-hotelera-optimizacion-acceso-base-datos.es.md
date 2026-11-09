---
id: empresa-hotelera-optimizacion-acceso-base-datos
lang: es
title: Optimización del acceso a base de datos entre Oracle OCI y Azure
cliente_display: Empresa hotelera
cliente_publico: false
sector: Turismo y Hostelería
tecnologia:
- Confluent
- Apache Kafka
- Oracle Database
- Oracle Cloud Infrastructure
- MongoDB
- Red Hat OpenShift
- Microsoft Azure
tipo_proyecto: Plataforma
importe_label: Plataforma
anio: 2025
practica: Data Apps
problema: Mi plataforma de datos es cara, lenta y vieja
familia: Tiempo real y arquitecturas de eventos
briefing: Se diseñó una arquitectura de desacoplamiento para acercar los datos a las
  aplicaciones desplegadas en Azure y reducir el tráfico entre nubes. Confluent replica
  los datos de Oracle OCI hacia MongoDB en Azure, que actúa como caché para las aplicaciones
  sobre Red Hat OpenShift. El piloto permite optimizar los procesos de lectura, reducir
  la dependencia de Oracle y extender progresivamente el modelo al resto de aplicaciones.
---

## Contexto y reto de negocio

Una empresa hotelera tenía sus aplicaciones en Azure, pero estas leían los datos de una base de datos Oracle en Oracle OCI, lo que generaba tráfico entre las dos nubes. La empresa necesitaba:

- Acercar los datos a las aplicaciones para que los procesos de lectura fueran locales en Azure y reducir así el tráfico entre nubes.
- Reducir las necesidades de OCPU de Oracle OCI y, con ello, los costes de nube.
- Empezar a desacoplar las aplicaciones de Oracle.

## Solución

La arquitectura usa Confluent (Apache Kafka) para llevar los datos de la base de datos Oracle en Oracle OCI a MongoDB, en Azure. MongoDB hace de caché y las aplicaciones, en Red Hat OpenShift sobre Azure, leen de él.

- Quick win: identificación de una aplicación o proceso especialmente pesado en lectura para desacoplarlo de Oracle.
- Análisis de si MongoDB es el repositorio de datos ideal para usarlo como caché.
- Implantación de la mejora en formato piloto.
- Extensión del modelo al resto de aplicaciones y definición del modelo de datos que se mantiene en la nube.

## Valor entregado

- El modelo de datos en la nube permite optimizar al máximo la arquitectura de aplicación y minimizar los costes de Oracle Cloud.
