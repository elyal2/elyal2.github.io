---
id: organizacion-sanitaria-analisis-causa-raiz-remediacion
lang: es
title: Análisis de causa raíz y remediación de incidentes de firewall con IA
cliente_display: Organización sanitaria
cliente_publico: false
sector: Salud
tecnologia:
- Fortinet
- Beats
- Elasticsearch
- AWX
- Grafana
tipo_proyecto: Plataforma
importe_label: Plataforma
anio: 2025
practica: Data Apps
problema: Operamos a ciegas y las incidencias nos pillan
familia: Observabilidad y AIOps
engagement: Proyecto
briefing: Una organización sanitaria implementó una solución para detectar y correlacionar
  errores de firewall, enriqueciendo los incidentes con cambios recientes de configuración
  y documentación oficial del fabricante. AWX automatiza el envío de configuraciones
  a Elasticsearch, mientras un proceso de análisis proporciona a la IA los logs y
  configuraciones relevantes para identificar la causa raíz y proponer opciones de
  remediación con su impacto. Grafana ofrece una capa de visualización estratégica.
---

## Contexto y reto de negocio

Una organización sanitaria necesitaba detectar, correlacionar y enriquecer los errores de firewall, contextualizándolos con la documentación oficial actualizada del fabricante.

## Solución

- El firewall Fortinet envía sus logs a Elasticsearch a través de Beats.
- AWX envía a Elasticsearch los ficheros de configuración cuando se producen cambios.
- Un proceso analiza los logs y, ante errores no clasificados, verifica si ha habido modificaciones de configuración.
- En caso afirmativo, contextualiza el incidente con la información oficial del fabricante y envía a la IA tanto una ventana de logs como los ficheros de configuración.
- Grafana se emplea como capa de visualización estratégica.

## Valor entregado

- Ante errores no clasificados en los que ha cambiado la configuración, la IA, con base en unos parámetros definidos, informa de la causa raíz y sugiere opciones de remediación y su impacto.
