---
id: empresa-hosteleria-triaje-respuesta-correos-azure
lang: es
title: Triaje y respuesta de correos con Azure OpenAI para una empresa de hostelería
cliente_display: Empresa de hostelería
cliente_publico: false
sector: Turismo y Hostelería
tecnologia:
- Microsoft Azure
- Azure OpenAI
- Databricks
- Delta Lake
- Azure Data Factory
- Azure Machine Learning
- Azure Data Explorer
- Semantic Kernel
- Azure Functions
- Salesforce
tipo_proyecto: Vertical
importe_label: Vertical
anio: 2025
partner:
- Microsoft
- Databricks
practica: Data Science e IA
problema: La atención al cliente está saturada
familia: Asistentes y agentes conversacionales
engagement: Proyecto
briefing: Una empresa de hostelería implantó una solución de inteligencia artificial
  para automatizar el triaje de correos, asistir a los agentes con respuestas sugeridas
  y gestionar respuestas desatendidas en determinadas colas. La arquitectura integra
  procesamiento y preparación de datos, búsqueda semántica mediante embeddings, clasificación
  y generación personalizada de respuestas. El proyecto reduce los tiempos de atención,
  mejora la calidad de las respuestas y eleva la satisfacción del cliente.
---

## Contexto y reto de negocio

Una empresa de hostelería recibía un alto volumen de correos electrónicos con peticiones de usuarios finales y necesitaba mejorar con tecnología las capacidades de sus agentes para poder dar salida al trabajo. También necesitaba asegurar que se recibían todas las peticiones de sus clientes, porque muchas se perdían en la conversación con el chatbot. Con ello buscaba mejorar la satisfacción del cliente y hacer más eficiente el servicio que se le presta.

## Solución

Para cumplir estos objetivos, el proyecto se organiza en cuatro fases:

- Fase 1 · Triaje: la solución recoge los mensajes que llegan y los encola en la bandeja de Salesforce correcta, sin asistencia humana.
- Fase 2 · Respuesta sugerida en la cola 2: se incorpora un asistente que, cuando el correo llega al agente, le sugiere la respuesta al cliente.
- Fase 3: se amplía el alcance de la fase 2 y la respuesta sugerida al cliente se aplica a todas las colas.
- Fase 4: en algunas colas, las respuestas se envían de forma desatendida, es decir, el cliente recibe una respuesta generada por la IA sin que intervenga ningún agente.

**Arquitectura**

Azure Data Factory recoge los orígenes (la base de conocimiento e información del bot, los correos etiquetados por cola de aplicación y los datos para entrenamientos futuros) y Databricks los preprocesa en capas Bronze, Silver y Gold sobre Delta Lake. Los datos preprocesados pasan a Azure Machine Learning. Desde ahí, Azure OpenAI obtiene los embeddings y se guardan en Azure Data Explorer. Semantic Kernel trabaja con Azure Data Explorer por similitud de coseno con embeddings específicos y genera, comprueba y despliega el prompt. Azure Machine Learning alimenta además un clasificador con entrenamiento, test y Model Registry. Semantic Kernel y el clasificador se conectan cada uno a su Azure Function, que recibe el correo del cliente y devuelve una respuesta personalizada. La arquitectura admite como ampliación el prompting en tiempo real con el cliente.

## Valor entregado

La solución aporta estas mejoras:

- Reducción del tiempo medio de respuesta al cliente.
- Incremento del grado de satisfacción con el servicio de atención al cliente.
- Incremento del porcentaje de correos con una respuesta correcta que resuelve el caso planteado.
- Automatización del envío de correos en formato desatendido.
