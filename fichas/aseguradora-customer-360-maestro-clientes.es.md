---
id: aseguradora-customer-360-maestro-clientes
lang: es
title: Customer 360 y maestro de clientes en Snowflake y AWS para una aseguradora
cliente_display: Aseguradora
cliente_publico: false
sector: Seguros
tecnologia:
- Snowflake
- AWS
- dbt
- AWS DMS
- AWS Lambda
- AWS Glue
- Amazon S3
- Amazon API Gateway
- Amazon Cognito
- AWS Amplify
- Streamlit
- Active Directory
- MySQL
- SQL Server
- Navision
- Zoho CRM
- DBeaver
tipo_proyecto: Plataforma
importe_label: Plataforma
anio: 2025
partner:
- AWS
- Snowflake
practica: Ingeniería y visualización
problema: Mi plataforma de datos es cara, lenta y vieja
familia: Gobierno del dato, seguridad y compliance
briefing: Logicalis diseñó un Customer 360 sobre Snowflake y AWS para centralizar
  el maestro de clientes y ofrecer una visión integral de personas, pólizas, siniestros,
  facturas y recibos. La solución integra fuentes corporativas y canales digitales
  mediante replicación CDC, cargas automatizadas y controles de calidad de datos,
  proporcionando información casi en tiempo real y coherente. Las API y distintas
  opciones de front-end facilitan el acceso seguro, la integración con otras aplicaciones
  y el desarrollo de casos de uso de analítica avanzada y personalización.
---

## Contexto y reto de negocio

Una aseguradora necesitaba una comprensión holística de sus clientes, de forma que la información disponible cubriera todas las áreas posibles de conocimiento sobre ellos. Su ciclo de contratación y relación con el cliente (preventa, venta y posventa) se apoyaba en diferentes aplicaciones y plataformas (ERP, CRM, portal web...), y los datos maestros podían llegar por diferentes canales de entrada.

Necesitaba también habilitar un maestro de clientes que proporcionara el golden record de los datos de identificación, contactabilidad, GDPR y marcas/signos, y cambiar su core asegurador a una plataforma moderna en la nube.

Además, quería aplicar técnicas analíticas y análisis avanzados para ofrecer a los clientes la mejor oferta personalizada y la mejor experiencia de servicio.

## Solución

Logicalis diseñó un Customer 360 sobre Snowflake y AWS. Una única cuenta de Snowflake reúne el maestro de clientes y la visión 360, cada uno con sus capas RAW, STAGING y CONSUMPTION, y la visión 360 obtiene del maestro los datos de los clientes mediante vistas.

- El modelo del Customer 360 parte de la persona (datos identificativos y adicionales, privacidad y consentimiento, contactabilidad, unidades familiares y relaciones entre personas, usabilidad y preferencias, y marcas, señales e indicadores), que participa en simulaciones y cotizaciones (datos identificativos y adicionales, coberturas y garantías, y ratios de conversión) y en pólizas (datos adicionales de la participación, coberturas y garantías, suplementos, contactabilidad, y marcas, señales e indicadores). De cada póliza cuelgan sus siniestros y prestaciones (datos identificativos, historia de resolución y nivel de satisfacción) y, a partir de los datos identificativos de la participación, sus facturas (situación de facturación y situación e historia de impagos). De cada factura, a través de sus pagos y abonos, cuelgan sus recibos (desglose de conceptos, situación e historia).
- AWS DMS replica mediante CDC los cambios del ERP (MySQL) y de Navision (SQL Server), que llegan al maestro de clientes y a la visión 360 en cuanto se producen. El canal cliente y Zoho CRM entran mediante llamada API o exportación periódica en CSV. Los datos de clientes y de no clientes van a buckets distintos de Amazon S3, y desde ahí AWS Lambda, lanzado por eventos, y AWS Glue cargan los de clientes en el maestro y los de no clientes en la visión 360.
- dbt aplica un marco de calidad de datos (utilidad, precisión, validez, singularidad, integridad, coherencia y actualidad) con comprobaciones de origen, destino, validez y actualización, pruebas unitarias y documentación con dbt\_expectations, integración continua en dbt Cloud con dbt audit\_helper y pruebas con macros de dbt\_utils. También crea y mantiene el datamart de la visión 360.
- Las API SQL de Snowflake se recubren y publican como API REST en Amazon API Gateway. Amazon Cognito protege el acceso de los usuarios, federados con Active Directory mediante AD Connector o cliente VPN a través de un nodo frontera, y los consumidores de datos se conectan de forma segura a las API, también desde herramientas de consulta SQL (DBeaver, JDBC, ODBC).
- La capa front admite tres opciones: una app de Streamlit que interactúa con Snowflake, una aplicación web alojada en las instalaciones del cliente que consume las API publicadas en API Gateway, o AWS Amplify Hosting a través de API Gateway.

## Valor entregado

- Abstrae al negocio de la complejidad de un ciclo de contratación y relación con el cliente que se apoya en diferentes aplicaciones y plataformas.
- Garantiza la coherencia y la calidad de la información, especialmente en los datos maestros.
- Mejora la disponibilidad de los datos, que llegan casi en tiempo real, y permite la integración con otras aplicaciones mediante estándares abiertos de mercado.
- Habilita nuevos casos de uso para la analítica avanzada y la democratización de los datos.
