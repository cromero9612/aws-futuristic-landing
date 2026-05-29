import type { Question } from '../types';

export const questions: Question[] = [
  // ─── CLF-C02: Cloud Practitioner ───────────────────────────────────────────
  {
    id: 'clf-001', certId: 'clf', domain: 'Cloud Concepts', difficulty: 'easy',
    question: '¿Cuál es el beneficio principal del modelo de precios de "pago por uso" en AWS?',
    options: [
      'Los clientes pagan una tarifa fija mensual independientemente del uso',
      'Los clientes pagan solo por los recursos que consumen, sin compromisos previos',
      'AWS ofrece descuentos automáticos del 50% para todos los servicios',
      'Los clientes reciben créditos gratuitos ilimitados el primer año'
    ],
    correctIndex: 1,
    explanation: 'El modelo pay-as-you-go de AWS permite a las organizaciones convertir gastos de capital (CapEx) en gastos operativos (OpEx), pagando únicamente por los recursos consumidos sin compromisos previos ni contratos a largo plazo.',
  },
  {
    id: 'clf-002', certId: 'clf', domain: 'Security & Compliance', difficulty: 'easy',
    question: '¿Qué describe el modelo de Responsabilidad Compartida de AWS?',
    options: [
      'AWS es responsable de todo, incluyendo los datos del cliente',
      'El cliente es responsable de todo, AWS solo provee el hardware',
      'AWS es responsable de la seguridad "de" la nube; el cliente de la seguridad "en" la nube',
      'La responsabilidad se divide en partes iguales entre AWS y el cliente'
    ],
    correctIndex: 2,
    explanation: 'AWS gestiona la seguridad de la infraestructura subyacente (hardware, software, redes, instalaciones). El cliente gestiona lo que despliega en esa infraestructura: sistemas operativos, aplicaciones, datos, IAM, cifrado y configuraciones de red.',
  },
  {
    id: 'clf-003', certId: 'clf', domain: 'Cloud Technology', difficulty: 'easy',
    question: '¿Cuál es la diferencia entre una Availability Zone (AZ) y una Region en AWS?',
    options: [
      'Una Region y una AZ son términos intercambiables',
      'Una Region es un datacenter individual; una AZ es un grupo de Regions',
      'Una Region es una ubicación geográfica con múltiples AZs aisladas; una AZ es un datacenter o grupo de datacenters',
      'Una AZ abarca múltiples continentes; una Region es local a un país'
    ],
    correctIndex: 2,
    explanation: 'Una AWS Region es una ubicación geográfica (ej. us-east-1) que contiene múltiples Availability Zones. Cada AZ es uno o más datacenters con energía, red y conectividad redundantes, físicamente separados entre sí para aislar fallas.',
  },
  {
    id: 'clf-004', certId: 'clf', domain: 'Security & Compliance', difficulty: 'easy',
    question: '¿Qué servicio de AWS permite gestionar identidades y controlar el acceso a recursos?',
    options: ['Amazon EC2', 'AWS IAM (Identity and Access Management)', 'Amazon S3', 'AWS CloudTrail'],
    correctIndex: 1,
    explanation: 'AWS IAM permite crear y gestionar usuarios, grupos y roles de AWS, y usar permisos para permitir o denegar el acceso a servicios y recursos de AWS.',
  },
  {
    id: 'clf-005', certId: 'clf', domain: 'Billing & Pricing', difficulty: 'easy',
    question: '¿Cuál es el beneficio de las Reserved Instances comparadas con las On-Demand?',
    options: [
      'Las Reserved Instances son más costosas pero tienen mayor rendimiento',
      'Las Reserved Instances ofrecen descuentos de hasta 75% a cambio de un compromiso de 1-3 años',
      'Las Reserved Instances solo están disponibles para instancias t2.micro',
      'Las Reserved Instances no requieren ningún pago anticipado'
    ],
    correctIndex: 1,
    explanation: 'Las Reserved Instances ofrecen descuentos significativos (hasta 72-75%) sobre el precio On-Demand a cambio de comprometerse a usar una instancia durante 1 o 3 años. Son ideales para cargas de trabajo predecibles.',
  },
  {
    id: 'clf-006', certId: 'clf', domain: 'Cloud Technology', difficulty: 'easy',
    question: '¿Cuál servicio de AWS proporciona cómputo sin servidor (serverless)?',
    options: ['Amazon EC2', 'AWS Lambda', 'Amazon RDS', 'Amazon ECS'],
    correctIndex: 1,
    explanation: 'AWS Lambda permite ejecutar código sin aprovisionar ni gestionar servidores. Solo pagas por el tiempo de cómputo consumido. Lambda escala automáticamente y admite múltiples lenguajes de programación.',
  },
  {
    id: 'clf-007', certId: 'clf', domain: 'Cloud Concepts', difficulty: 'easy',
    question: '¿Cuál es el principal beneficio de la elasticidad en la nube?',
    options: [
      'Los recursos nunca fallan en la nube',
      'Se pueden aumentar o reducir recursos automáticamente según la demanda',
      'AWS garantiza latencia cero para todas las aplicaciones',
      'Los datos se replican automáticamente a todos los continentes'
    ],
    correctIndex: 1,
    explanation: 'La elasticidad permite que los sistemas escalen automáticamente (hacia arriba o hacia abajo) en respuesta a cambios de demanda, pagando solo por lo que se usa. Esto elimina la necesidad de aprovisionar capacidad en exceso.',
  },
  {
    id: 'clf-008', certId: 'clf', domain: 'Cloud Technology', difficulty: 'easy',
    question: '¿Qué servicio de AWS se usa para almacenar objetos como imágenes, videos y backups?',
    options: ['Amazon EBS', 'Amazon S3', 'Amazon RDS', 'Amazon EFS'],
    correctIndex: 1,
    explanation: 'Amazon S3 (Simple Storage Service) es un servicio de almacenamiento de objetos que ofrece escalabilidad, disponibilidad de datos, seguridad y rendimiento. Permite almacenar y recuperar cualquier cantidad de datos desde cualquier lugar.',
  },
  {
    id: 'clf-009', certId: 'clf', domain: 'Billing & Pricing', difficulty: 'easy',
    question: '¿Qué herramienta de AWS permite visualizar y gestionar costos y uso de servicios?',
    options: ['AWS CloudTrail', 'AWS Cost Explorer', 'Amazon CloudWatch', 'AWS Trusted Advisor'],
    correctIndex: 1,
    explanation: 'AWS Cost Explorer es una herramienta que permite visualizar, comprender y gestionar los costos y el uso de AWS a lo largo del tiempo. Ofrece informes con gráficas y permite crear pronósticos de gastos.',
  },
  {
    id: 'clf-010', certId: 'clf', domain: 'Security & Compliance', difficulty: 'medium',
    question: '¿Cuál es el propósito del servicio AWS CloudTrail?',
    options: [
      'Monitorear el rendimiento de aplicaciones en tiempo real',
      'Registrar y auditar todas las llamadas a la API de AWS realizadas en la cuenta',
      'Proveer un CDN global para acelerar contenido estático',
      'Gestionar los certificados SSL de los sitios web'
    ],
    correctIndex: 1,
    explanation: 'AWS CloudTrail registra automáticamente todas las llamadas a la API realizadas en tu cuenta de AWS, incluyendo acciones desde la consola, AWS CLI, SDKs y servicios. Es esencial para auditoría, seguridad y cumplimiento normativo.',
  },

  // ─── AIF-C01: AI Practitioner ───────────────────────────────────────────────
  {
    id: 'aif-001', certId: 'aif', domain: 'Fundamentals of Generative AI', difficulty: 'easy',
    question: '¿Qué es un Foundation Model (FM) en el contexto de IA generativa?',
    options: [
      'Un modelo simple diseñado para una sola tarea específica',
      'Un modelo grande preentrenado en datos masivos que puede adaptarse a múltiples tareas',
      'Una base de datos de reglas expertas para sistemas de IA',
      'Un modelo que solo funciona con datos numéricos'
    ],
    correctIndex: 1,
    explanation: 'Los Foundation Models son modelos de ML de gran escala preentrenados en cantidades masivas de datos. Son "fundacionales" porque pueden adaptarse a una amplia variedad de tareas (texto, código, imágenes) mediante fine-tuning o prompting.',
  },
  {
    id: 'aif-002', certId: 'aif', domain: 'Applications of Foundation Models', difficulty: 'easy',
    question: '¿Cuál servicio de AWS permite acceder a Foundation Models de múltiples proveedores sin gestionar infraestructura?',
    options: ['Amazon SageMaker', 'Amazon Bedrock', 'AWS Lambda', 'Amazon Comprehend'],
    correctIndex: 1,
    explanation: 'Amazon Bedrock es un servicio totalmente administrado que ofrece acceso a FMs de proveedores como Anthropic (Claude), Meta (Llama), Amazon (Titan) y otros, mediante una API unificada sin necesidad de gestionar infraestructura.',
  },
  {
    id: 'aif-003', certId: 'aif', domain: 'Fundamentals of Generative AI', difficulty: 'medium',
    question: '¿Qué es el "prompt engineering" en el contexto de los LLMs?',
    options: [
      'El proceso de entrenar un modelo desde cero con nuevos datos',
      'La práctica de diseñar y optimizar las instrucciones de entrada para obtener mejores respuestas del modelo',
      'La técnica de comprimir modelos para hacerlos más eficientes',
      'El proceso de evaluar la precisión de un modelo con datasets de prueba'
    ],
    correctIndex: 1,
    explanation: 'El prompt engineering es la disciplina de diseñar entradas (prompts) efectivas para guiar a los LLMs hacia respuestas deseadas. Técnicas como few-shot prompting, chain-of-thought y role prompting permiten mejorar significativamente la calidad de las salidas.',
  },
  {
    id: 'aif-004', certId: 'aif', domain: 'Applications of Foundation Models', difficulty: 'medium',
    question: '¿Qué es RAG (Retrieval-Augmented Generation)?',
    options: [
      'Una técnica para reducir el tamaño de los modelos de IA',
      'Un patrón que combina recuperación de información de una base de conocimiento con generación de texto por un LLM',
      'Un método para hacer fine-tuning de modelos con datos privados',
      'Una arquitectura de red neuronal para procesamiento de imágenes'
    ],
    correctIndex: 1,
    explanation: 'RAG es un patrón arquitectónico que mejora las respuestas de los LLMs recuperando información relevante de una base de conocimiento externa (documentos, bases de datos) y proporcionándola como contexto al modelo, reduciendo alucinaciones y mejorando la precisión.',
  },
  {
    id: 'aif-005', certId: 'aif', domain: 'Guidelines for Responsible AI', difficulty: 'medium',
    question: '¿Qué problema describe el término "alucinación" en los LLMs?',
    options: [
      'Cuando el modelo genera respuestas demasiado largas',
      'Cuando el modelo genera información factualmente incorrecta con aparente confianza',
      'Cuando el modelo no puede procesar solicitudes de imágenes',
      'Cuando el modelo produce respuestas con sesgo hacia ciertos grupos'
    ],
    correctIndex: 1,
    explanation: 'Las alucinaciones en LLMs ocurren cuando el modelo genera texto que suena plausible pero es factualmente incorrecto o inventado. Es un desafío crítico para aplicaciones de IA responsable, especialmente en contextos donde la precisión es crucial.',
  },
  {
    id: 'aif-006', certId: 'aif', domain: 'AI & ML Fundamentals', difficulty: 'easy',
    question: '¿Cuál es la diferencia entre Machine Learning supervisado y no supervisado?',
    options: [
      'El supervisado no requiere datos; el no supervisado requiere millones de ejemplos',
      'El supervisado usa datos etiquetados para aprender; el no supervisado encuentra patrones en datos sin etiquetar',
      'El supervisado solo funciona con texto; el no supervisado funciona con imágenes',
      'No hay diferencia, son términos intercambiables'
    ],
    correctIndex: 1,
    explanation: 'En ML supervisado, el modelo aprende de datos etiquetados (input→output conocido) para predecir outputs en datos nuevos. En no supervisado, el modelo descubre patrones y estructuras en datos sin etiquetas (clustering, reducción de dimensionalidad).',
  },
  {
    id: 'aif-007', certId: 'aif', domain: 'Security & Governance', difficulty: 'medium',
    question: '¿Cuál servicio de AWS ayuda a detectar y proteger datos sensibles (PII) en S3?',
    options: ['AWS GuardDuty', 'Amazon Macie', 'AWS Inspector', 'Amazon Comprehend'],
    correctIndex: 1,
    explanation: 'Amazon Macie es un servicio de seguridad de datos que usa ML para descubrir, clasificar y proteger datos sensibles como PII (información de identificación personal) almacenados en Amazon S3.',
  },
  {
    id: 'aif-008', certId: 'aif', domain: 'Fundamentals of Generative AI', difficulty: 'hard',
    question: '¿Qué técnica permite adaptar un Foundation Model preentrenado a un dominio específico con pocos datos de entrenamiento?',
    options: [
      'Transfer learning masivo requiriendo millones de ejemplos',
      'Fine-tuning: ajustar los pesos del modelo con datos específicos del dominio',
      'Solo es posible mediante RAG, no entrenando el modelo',
      'Los FMs no pueden adaptarse a dominios específicos'
    ],
    correctIndex: 1,
    explanation: 'El fine-tuning adapta un FM preentrenado actualizando sus parámetros con un conjunto de datos específico del dominio. Técnicas como PEFT (Parameter-Efficient Fine-Tuning) y LoRA permiten hacerlo eficientemente con pocos recursos.',
  },
  {
    id: 'aif-009', certId: 'aif', domain: 'Applications of Foundation Models', difficulty: 'medium',
    question: '¿Qué son los "Agents for Amazon Bedrock"?',
    options: [
      'Empleados de AWS que supervisan el funcionamiento de los modelos',
      'Sistemas que permiten a los FMs planificar y ejecutar tareas multi-paso usando herramientas externas',
      'Algoritmos de compresión para hacer los modelos más pequeños',
      'Evaluadores automáticos de la calidad de las respuestas'
    ],
    correctIndex: 1,
    explanation: 'Los Agents de Amazon Bedrock son sistemas que permiten a los FMs razonar, planificar y ejecutar secuencias de acciones usando herramientas (APIs, bases de datos, código) para completar tareas complejas de forma autónoma.',
  },
  {
    id: 'aif-010', certId: 'aif', domain: 'Guidelines for Responsible AI', difficulty: 'medium',
    question: '¿Cuál de las siguientes NO es una dimensión del "Responsible AI" según AWS?',
    options: [
      'Fairness (equidad) y eliminación de sesgos',
      'Maximización de ganancias independientemente del impacto social',
      'Explainability (explicabilidad) de las decisiones del modelo',
      'Privacy y seguridad de los datos de entrenamiento'
    ],
    correctIndex: 1,
    explanation: 'El Responsible AI de AWS se enfoca en: fairness, explicabilidad, privacidad, robustez, gobernanza y transparencia. Maximizar ganancias sin considerar el impacto social es contrario a los principios de IA responsable.',
  },

  // ─── SAA-C03: Solutions Architect Associate ──────────────────────────────────
  {
    id: 'saa-001', certId: 'saa', domain: 'Design Resilient Architectures', difficulty: 'medium',
    question: 'Un arquitecto necesita diseñar una base de datos con replicación automática entre regiones y baja latencia de lectura global. ¿Cuál es la mejor solución?',
    options: [
      'Amazon RDS MySQL con Multi-AZ deployment',
      'Amazon Aurora Global Database con cluster primario en una región y secundarios en hasta 5 regiones',
      'DynamoDB con tablas replicadas manualmente',
      'Amazon Redshift con cross-region snapshots'
    ],
    correctIndex: 1,
    explanation: 'Aurora Global Database replica datos de una región primaria a secundarias con latencia típica de <1 segundo. Permite lecturas desde regiones locales y puede promover una región secundaria a primaria en <1 minuto para DR.',
  },
  {
    id: 'saa-002', certId: 'saa', domain: 'Design Secure Architectures', difficulty: 'medium',
    question: '¿Cuál es la diferencia principal entre un Security Group y una Network ACL en AWS?',
    options: [
      'No hay diferencia, son equivalentes',
      'Security Groups son stateful y actúan a nivel de instancia; NACLs son stateless y actúan a nivel de subred',
      'Security Groups actúan a nivel de subred; NACLs a nivel de instancia',
      'Security Groups solo permiten tráfico entrante; NACLs solo el saliente'
    ],
    correctIndex: 1,
    explanation: 'Security Groups son stateful (el tráfico de retorno se permite automáticamente) y se asocian a instancias/ENIs. Las NACLs son stateless (requieren reglas explícitas para entrada y salida) y actúan a nivel de subred, evaluándose en orden de número de regla.',
  },
  {
    id: 'saa-003', certId: 'saa', domain: 'Design High-Performing Architectures', difficulty: 'medium',
    question: 'Una aplicación necesita procesar millones de mensajes por segundo con múltiples consumidores independientes. ¿Qué servicio es más apropiado?',
    options: [
      'Amazon SQS Standard Queue',
      'Amazon SNS con múltiples subscriptores',
      'Amazon Kinesis Data Streams',
      'Amazon MQ'
    ],
    correctIndex: 2,
    explanation: 'Kinesis Data Streams puede ingestar millones de records/segundo y permite múltiples consumidores que procesan los mismos datos de forma independiente. Los datos se retienen hasta 365 días, ideal para streaming y análisis en tiempo real.',
  },
  {
    id: 'saa-004', certId: 'saa', domain: 'Design Cost-Optimized Architectures', difficulty: 'medium',
    question: '¿En qué escenario son las Spot Instances la opción más apropiada?',
    options: [
      'Base de datos de producción que requiere alta disponibilidad',
      'Servidor web que necesita responder a usuarios 24/7',
      'Procesamiento batch de datos que puede interrumpirse y reanudarse',
      'Active Directory que requiere uptime del 99.99%'
    ],
    correctIndex: 2,
    explanation: 'Las Spot Instances ofrecen hasta 90% de descuento pero pueden ser interrumpidas con 2 minutos de aviso. Son ideales para workloads tolerantes a interrupciones: batch processing, análisis de datos, rendering, CI/CD y cargas stateless.',
  },
  {
    id: 'saa-005', certId: 'saa', domain: 'Design Resilient Architectures', difficulty: 'hard',
    question: 'Una empresa tiene una aplicación de e-commerce que experimenta picos de tráfico impredecibles. ¿Cuál arquitectura garantiza alta disponibilidad y escala automáticamente?',
    options: [
      'Instancias EC2 de gran tamaño con EBS en una sola AZ',
      'ALB + Auto Scaling Group en múltiples AZs + RDS Multi-AZ + ElastiCache',
      'Instancias reservadas con capacidad fija predeterminada',
      'Servidor único con gran cantidad de RAM y CPU'
    ],
    correctIndex: 1,
    explanation: 'La arquitectura canónica HA incluye: ALB distribuyendo tráfico, ASG ajustando capacidad EC2 en múltiples AZs, RDS Multi-AZ para failover automático de BD, y ElastiCache para reducir carga en BD. Esta combinación elimina SPOFs y escala con la demanda.',
  },
  {
    id: 'saa-006', certId: 'saa', domain: 'Design Secure Architectures', difficulty: 'medium',
    question: '¿Cuál es el propósito de una VPC Endpoint Gateway?',
    options: [
      'Conectar dos VPCs mediante una conexión de red privada',
      'Permitir acceso privado a S3 y DynamoDB sin tráfico a través de internet',
      'Crear una VPN site-to-site con el datacenter on-premises',
      'Configurar un NAT Gateway para subredes privadas'
    ],
    correctIndex: 1,
    explanation: 'Un VPC Endpoint Gateway permite que instancias en subredes privadas accedan a S3 y DynamoDB directamente a través de la red de AWS sin requerir Internet Gateway, NAT Gateway ni traversal por internet público. Mejora seguridad y reduce costos.',
  },
  {
    id: 'saa-007', certId: 'saa', domain: 'Design High-Performing Architectures', difficulty: 'easy',
    question: '¿Cuándo deberías usar S3 Transfer Acceleration?',
    options: [
      'Para transferencias dentro de la misma región',
      'Para transferencias de archivos pequeños (<1MB)',
      'Para acelerar uploads a S3 desde ubicaciones geográficamente distantes usando edge locations de CloudFront',
      'Para sincronizar datos entre dos buckets de S3'
    ],
    correctIndex: 2,
    explanation: 'S3 Transfer Acceleration usa las edge locations de CloudFront para enrutar transferencias por el backbone optimizado de AWS en lugar de internet público. Es ideal cuando usuarios están lejos del bucket S3 (diferente región/continente).',
  },
  {
    id: 'saa-008', certId: 'saa', domain: 'Design Resilient Architectures', difficulty: 'medium',
    question: '¿Cuál servicio de Route 53 usa para dirigir el tráfico al endpoint con la menor latencia para el usuario?',
    options: [
      'Simple Routing Policy',
      'Weighted Routing Policy',
      'Latency Routing Policy',
      'Geolocation Routing Policy'
    ],
    correctIndex: 2,
    explanation: 'La Latency Routing Policy de Route 53 mide la latencia entre los usuarios finales y las regiones AWS configuradas, dirigiendo el tráfico a la región con menor latencia. Es diferente a Geolocation (que se basa en ubicación geográfica, no en latencia real).',
  },
  {
    id: 'saa-009', certId: 'saa', domain: 'Design Cost-Optimized Architectures', difficulty: 'medium',
    question: '¿Cuál clase de almacenamiento de S3 es más rentable para datos que se acceden con frecuencia impredecible?',
    options: [
      'S3 Standard',
      'S3 Intelligent-Tiering',
      'S3 Glacier',
      'S3 One Zone-IA'
    ],
    correctIndex: 1,
    explanation: 'S3 Intelligent-Tiering mueve automáticamente objetos entre capas de acceso frecuente e infrecuente basándose en patrones de uso. No hay cargos por recuperación y es ideal cuando los patrones de acceso son desconocidos o cambiantes.',
  },
  {
    id: 'saa-010', certId: 'saa', domain: 'Design Secure Architectures', difficulty: 'hard',
    question: 'Una empresa necesita que su aplicación en EC2 acceda a Secrets Manager sin exponer credenciales en el código. ¿Cuál es la solución más segura?',
    options: [
      'Hardcodear las credenciales en las variables de entorno de EC2',
      'Almacenar las credenciales en un archivo de configuración en S3',
      'Asignar un IAM Role a la instancia EC2 con permisos para acceder a Secrets Manager',
      'Crear un usuario IAM con keys de acceso y distribuirlas manualmente'
    ],
    correctIndex: 2,
    explanation: 'Un IAM Role asignado a la instancia EC2 permite que la aplicación obtenga credenciales temporales automáticamente via Instance Metadata Service (IMDS). No se requiere gestionar ni rotar credenciales manualmente. Es la práctica de seguridad recomendada.',
  },

  // ─── DVA-C02: Developer Associate ───────────────────────────────────────────
  {
    id: 'dva-001', certId: 'dva', domain: 'Development with AWS Services', difficulty: 'medium',
    question: '¿Cuál es el límite máximo de ejecución de una función AWS Lambda?',
    options: ['5 minutos', '10 minutos', '15 minutos', '60 minutos'],
    correctIndex: 2,
    explanation: 'El timeout máximo de AWS Lambda es 15 minutos (900 segundos). Para procesos de larga duración, considera Step Functions, ECS Tasks o EC2. Lambda está optimizado para workloads cortos y event-driven.',
  },
  {
    id: 'dva-002', certId: 'dva', domain: 'Development with AWS Services', difficulty: 'medium',
    question: '¿Qué tipo de DynamoDB permite especificar exactamente cuántas RCUs y WCUs necesitas?',
    options: [
      'DynamoDB On-Demand Mode',
      'DynamoDB Provisioned Mode',
      'DynamoDB Standard Mode',
      'DynamoDB Adaptive Mode'
    ],
    correctIndex: 1,
    explanation: 'En Provisioned Mode defines RCUs (Read Capacity Units) y WCUs (Write Capacity Units) específicas. En On-Demand, DynamoDB escala automáticamente pero puede ser más costoso. Provisioned + Auto Scaling es ideal para workloads predecibles.',
  },
  {
    id: 'dva-003', certId: 'dva', domain: 'Security', difficulty: 'medium',
    question: '¿Qué servicio de AWS se usa para autenticación de usuarios y federación de identidad en aplicaciones web?',
    options: ['AWS IAM', 'Amazon Cognito', 'AWS STS', 'AWS Directory Service'],
    correctIndex: 1,
    explanation: 'Amazon Cognito proporciona autenticación, autorización y gestión de usuarios para aplicaciones web y móviles. User Pools gestionan usuarios; Identity Pools proveen credenciales AWS temporales. Soporta federación con Google, Facebook, SAML y OIDC.',
  },
  {
    id: 'dva-004', certId: 'dva', domain: 'Deployment', difficulty: 'medium',
    question: '¿Qué estrategia de deployment de CodeDeploy minimiza el downtime enviando tráfico gradualmente a nuevas instancias?',
    options: [
      'In-place deployment (all at once)',
      'Blue/Green deployment',
      'Canary deployment',
      'Rolling deployment'
    ],
    correctIndex: 1,
    explanation: 'Blue/Green deployment crea un nuevo environment (Green) con la nueva versión y redirige el tráfico del environment actual (Blue). Permite rollback instantáneo simplemente redirigiendo el tráfico de vuelta. Con ALB/CodeDeploy, el proceso es automático.',
  },
  {
    id: 'dva-005', certId: 'dva', domain: 'Troubleshooting & Optimization', difficulty: 'medium',
    question: '¿Qué es AWS X-Ray y para qué se usa?',
    options: [
      'Un servicio de escaneo de seguridad de código',
      'Un servicio de trazado distribuido que ayuda a analizar y depurar aplicaciones distribuidas',
      'Una herramienta de análisis de costos de Lambda',
      'Un servicio de testing de carga para APIs'
    ],
    correctIndex: 1,
    explanation: 'AWS X-Ray permite rastrear requests a través de microservicios y sistemas distribuidos, creando mapas de servicio visuales. Ayuda a identificar cuellos de botella, errores y latencia en arquitecturas complejas con múltiples servicios.',
  },
  {
    id: 'dva-006', certId: 'dva', domain: 'Development with AWS Services', difficulty: 'hard',
    question: '¿Cuál es la diferencia entre SQS Standard Queue y SQS FIFO Queue?',
    options: [
      'Standard garantiza orden y exactly-once delivery; FIFO no garantiza nada',
      'FIFO garantiza orden y exactly-once processing; Standard entrega best-effort con posible duplicación y sin orden garantizado',
      'Son idénticos en funcionalidad pero difieren en precio',
      'Standard soporta hasta 10 mensajes/segundo; FIFO es ilimitado'
    ],
    correctIndex: 1,
    explanation: 'SQS FIFO garantiza el orden de mensajes (First-In-First-Out) y exactly-once processing. Standard Queue ofrece throughput nearly unlimited y entrega al menos una vez pero sin garantía de orden ni unicidad. FIFO tiene límite de 3000 mensajes/seg con batching.',
  },
  {
    id: 'dva-007', certId: 'dva', domain: 'Security', difficulty: 'medium',
    question: '¿Cuál servicio de AWS almacena y rota automáticamente credenciales de base de datos?',
    options: [
      'AWS Parameter Store (SSM)',
      'AWS Secrets Manager',
      'AWS KMS',
      'Amazon Cognito'
    ],
    correctIndex: 1,
    explanation: 'AWS Secrets Manager almacena secretos (contraseñas BD, API keys, tokens) y los rota automáticamente. Integra nativamente con RDS, Redshift y DocumentDB para rotación automática sin downtime. Parameter Store es más económico pero sin rotación automática.',
  },
  {
    id: 'dva-008', certId: 'dva', domain: 'Deployment', difficulty: 'medium',
    question: '¿Qué es AWS SAM (Serverless Application Model)?',
    options: [
      'Un servicio para monitorear aplicaciones serverless',
      'Un framework IaC que simplifica el deployment de aplicaciones serverless con sintaxis abreviada sobre CloudFormation',
      'Una herramienta de testing de Lambda functions',
      'Un SDK para conectar Lambda con otros servicios AWS'
    ],
    correctIndex: 1,
    explanation: 'AWS SAM es un framework open-source que extiende CloudFormation para simplificar la definición de recursos serverless (Lambda, API Gateway, DynamoDB). SAM transforma sus plantillas en CloudFormation y permite testing local con sam local.',
  },
  {
    id: 'dva-009', certId: 'dva', domain: 'Troubleshooting & Optimization', difficulty: 'hard',
    question: 'Una Lambda function tiene alta latencia en las primeras invocaciones después de un período de inactividad. ¿Cómo se soluciona este problema?',
    options: [
      'Aumentar el memory asignado a la función',
      'Configurar Provisioned Concurrency para mantener instancias pre-inicializadas',
      'Usar un runtime compilado en lugar de interpretado',
      'Reducir el tamaño del deployment package'
    ],
    correctIndex: 1,
    explanation: 'El "cold start" ocurre cuando Lambda inicializa una nueva instancia. Provisioned Concurrency mantiene un número de instancias pre-inicializadas, eliminando cold starts. Es útil para APIs con SLAs estrictos de latencia.',
  },
  {
    id: 'dva-010', certId: 'dva', domain: 'Development with AWS Services', difficulty: 'medium',
    question: '¿Qué es un DynamoDB Global Secondary Index (GSI)?',
    options: [
      'Una copia de la tabla en otra región',
      'Un índice con partition key y sort key diferentes a los de la tabla principal, que permite queries adicionales',
      'Una caché automática para queries frecuentes',
      'Una forma de encriptar datos específicos en la tabla'
    ],
    correctIndex: 1,
    explanation: 'Un GSI permite queries con attributes diferentes al partition key principal. Tiene su propia partition key y sort key opcional, se actualiza asíncronamente y puede tener diferentes RCUs/WCUs que la tabla base. Es eventual consistency por default.',
  },

  // ─── SOA-C02: SysOps Administrator ──────────────────────────────────────────
  {
    id: 'soa-001', certId: 'soa', domain: 'Monitoring & Reporting', difficulty: 'medium',
    question: '¿Qué herramienta de AWS permite crear dashboards centralizados de recursos en múltiples cuentas y regiones?',
    options: ['Amazon CloudWatch', 'AWS Config', 'AWS Systems Manager', 'AWS Organizations'],
    correctIndex: 0,
    explanation: 'Amazon CloudWatch permite crear dashboards con métricas de múltiples cuentas y regiones en una vista unificada. También soporta métricas personalizadas, logs, alarmas y eventos. Es el servicio principal de monitoreo operacional en AWS.',
  },
  {
    id: 'soa-002', certId: 'soa', domain: 'Security & Compliance', difficulty: 'medium',
    question: '¿Qué servicio de AWS detecta automáticamente actividad sospechosa y amenazas de seguridad usando ML?',
    options: ['AWS Inspector', 'Amazon GuardDuty', 'AWS Security Hub', 'Amazon Macie'],
    correctIndex: 1,
    explanation: 'Amazon GuardDuty es un servicio de detección de amenazas que analiza continuamente VPC Flow Logs, CloudTrail y DNS logs usando ML para identificar comportamientos anómalos, accesos no autorizados y posibles compromisos.',
  },
  {
    id: 'soa-003', certId: 'soa', domain: 'Reliability & Continuity', difficulty: 'hard',
    question: '¿Cuál es la diferencia entre RTO y RPO en disaster recovery?',
    options: [
      'RTO es el tiempo máximo de inactividad aceptable; RPO es la máxima pérdida de datos aceptable',
      'RTO mide la pérdida de datos; RPO mide el tiempo de recuperación',
      'Son sinónimos que describen el mismo concepto',
      'RTO aplica a bases de datos; RPO aplica a aplicaciones'
    ],
    correctIndex: 0,
    explanation: 'RTO (Recovery Time Objective) es el tiempo máximo que el sistema puede estar inactivo. RPO (Recovery Point Objective) es la máxima cantidad de datos que se pueden perder (expresado en tiempo desde el último backup). Juntos definen los requerimientos de DR.',
  },
  {
    id: 'soa-004', certId: 'soa', domain: 'Deployment & Provisioning', difficulty: 'medium',
    question: '¿Cuál servicio de AWS permite gestionar parches del sistema operativo a escala en instancias EC2?',
    options: ['AWS Config', 'AWS Systems Manager Patch Manager', 'Amazon Inspector', 'AWS CloudFormation'],
    correctIndex: 1,
    explanation: 'Systems Manager Patch Manager automatiza el proceso de parchear instancias EC2 y on-premises, soportando Windows y Linux. Define patch baselines, maintenance windows y puede reportar el compliance de parches.',
  },
  {
    id: 'soa-005', certId: 'soa', domain: 'Monitoring & Reporting', difficulty: 'medium',
    question: '¿Qué métrica de CloudWatch necesitas monitorear para detectar que una instancia EC2 está quedándose sin memoria RAM?',
    options: [
      'CPUUtilization',
      'MemoryUtilization (métrica personalizada via CloudWatch Agent)',
      'NetworkIn/NetworkOut',
      'DiskReadOps'
    ],
    correctIndex: 1,
    explanation: 'CloudWatch no incluye métricas de memoria RAM por defecto (es una limitación del hypervisor). Debes instalar el CloudWatch Agent en la instancia, que enviará métricas personalizadas incluyendo MemoryUtilization, DiskUsed, etc.',
  },
  {
    id: 'soa-006', certId: 'soa', domain: 'Networking & Content Delivery', difficulty: 'medium',
    question: '¿Cuál es la diferencia entre NAT Gateway y NAT Instance?',
    options: [
      'Son equivalentes, solo difieren en precio',
      'NAT Gateway es gestionado por AWS, escala automáticamente y tiene alta disponibilidad; NAT Instance es una EC2 autogestionada',
      'NAT Instance es la opción recomendada para producción; NAT Gateway es para desarrollo',
      'NAT Gateway soporta IPv6; NAT Instance solo IPv4'
    ],
    correctIndex: 1,
    explanation: 'NAT Gateway es un servicio administrado que escala hasta 45 Gbps, es altamente disponible dentro de una AZ, y no requiere gestión. NAT Instance es una EC2 que actúas como NAT, requiriendo deshabilitar source/destination check y gestión manual.',
  },
  {
    id: 'soa-007', certId: 'soa', domain: 'Security & Compliance', difficulty: 'medium',
    question: '¿Qué hace AWS Config en el contexto de compliance?',
    options: [
      'Previene activamente violaciones de seguridad en tiempo real',
      'Registra el historial de configuración de recursos y evalúa si cumplen reglas definidas',
      'Gestiona usuarios y permisos de IAM automáticamente',
      'Encripta automáticamente todos los recursos de AWS'
    ],
    correctIndex: 1,
    explanation: 'AWS Config registra continuamente los cambios de configuración de recursos AWS y evalúa si cumplen las reglas definidas (Config Rules). Permite auditar el historial de cambios, detectar drift de configuración y notificar incumplimientos.',
  },
  {
    id: 'soa-008', certId: 'soa', domain: 'Cost & Performance', difficulty: 'easy',
    question: '¿Qué servicio de AWS provee recomendaciones de optimización de costos, seguridad y performance?',
    options: ['AWS Cost Explorer', 'AWS Trusted Advisor', 'AWS Compute Optimizer', 'Amazon Detective'],
    correctIndex: 1,
    explanation: 'AWS Trusted Advisor analiza tu entorno AWS y provee recomendaciones en 5 categorías: Cost Optimization, Performance, Security, Fault Tolerance y Service Limits. El número de checks disponibles depende del nivel de soporte contratado.',
  },
  {
    id: 'soa-009', certId: 'soa', domain: 'Reliability & Continuity', difficulty: 'hard',
    question: 'Una empresa necesita una estrategia DR con RPO de 1 hora y RTO de 4 horas. ¿Cuál estrategia es la más cost-effective?',
    options: [
      'Multi-Site Active-Active',
      'Warm Standby',
      'Backup and Restore',
      'Pilot Light'
    ],
    correctIndex: 2,
    explanation: 'Con RPO de 1h y RTO de 4h, Backup and Restore puede ser suficiente: backups cada hora a S3, y recuperación en ~4h. Pilot Light (infraestructura mínima activa) y Warm Standby (entorno reducido activo) son más costosos pero con RTOs menores. Multi-Site es el más caro con RPO/RTO mínimos.',
  },
  {
    id: 'soa-010', certId: 'soa', domain: 'Deployment & Provisioning', difficulty: 'medium',
    question: '¿Qué es un CloudFormation StackSet?',
    options: [
      'Un template de CloudFormation reutilizable',
      'Un conjunto de Stacks que se despliegan en múltiples cuentas y regiones desde un solo template',
      'Un grupo de recursos relacionados dentro de un Stack',
      'Una herramienta para importar recursos existentes a CloudFormation'
    ],
    correctIndex: 1,
    explanation: 'CloudFormation StackSets extiende la funcionalidad de Stacks permitiendo crear, actualizar y eliminar stacks en múltiples cuentas y regiones AWS con una sola operación, ideal para organizaciones con múltiples cuentas.',
  },

  // ─── DEA-C01: Data Engineer Associate ───────────────────────────────────────
  {
    id: 'dea-001', certId: 'dea', domain: 'Data Ingestion & Transformation', difficulty: 'medium',
    question: '¿Cuál es la diferencia entre Kinesis Data Streams y Kinesis Data Firehose?',
    options: [
      'Son idénticos en funcionalidad',
      'Streams permite procesamiento personalizado con múltiples consumidores; Firehose entrega automáticamente a destinos como S3, Redshift o OpenSearch',
      'Firehose es para datos en tiempo real; Streams es para procesamiento batch',
      'Streams solo soporta JSON; Firehose soporta cualquier formato'
    ],
    correctIndex: 1,
    explanation: 'Kinesis Data Streams es un servicio de streaming donde tú gestionas consumidores (Lambda, KCL apps) con retención configurable. Firehose es un servicio totalmente gestionado que captura, transforma y entrega datos automáticamente a S3, Redshift, OpenSearch sin gestionar consumidores.',
  },
  {
    id: 'dea-002', certId: 'dea', domain: 'Storage & Data Management', difficulty: 'medium',
    question: '¿Cuándo deberías usar Amazon Redshift en lugar de RDS para analítica?',
    options: [
      'Para transacciones OLTP de alta frecuencia',
      'Para consultas analíticas complejas (OLAP) sobre petabytes de datos históricos',
      'Para almacenar datos NoSQL con acceso por key',
      'Para caching de resultados de consultas frecuentes'
    ],
    correctIndex: 1,
    explanation: 'Redshift es un data warehouse columnar optimizado para OLAP: consultas analíticas complejas sobre grandes volúmenes de datos históricos. RDS está optimizado para OLTP: transacciones frecuentes de lectura/escritura. Redshift usa almacenamiento columnar y procesamiento paralelo masivo (MPP).',
  },
  {
    id: 'dea-003', certId: 'dea', domain: 'Data Operations & Support', difficulty: 'medium',
    question: '¿Qué servicio de AWS permite ejecutar consultas SQL directamente sobre datos en S3 sin cargarlos en una base de datos?',
    options: ['Amazon RDS', 'Amazon Athena', 'AWS Glue', 'Amazon EMR'],
    correctIndex: 1,
    explanation: 'Amazon Athena es un servicio de consulta interactivo serverless que permite ejecutar SQL sobre datos en S3 directamente. Usa el Glue Data Catalog como metastore. Pagas solo por los datos escaneados en cada consulta.',
  },
  {
    id: 'dea-004', certId: 'dea', domain: 'Data Ingestion & Transformation', difficulty: 'medium',
    question: '¿Qué es AWS Glue en el contexto de data engineering?',
    options: [
      'Un servicio de almacenamiento de objetos similar a S3',
      'Un servicio ETL serverless con Data Catalog para descubrimiento y transformación de datos',
      'Un servicio de streaming de datos similar a Kinesis',
      'Una herramienta de visualización de datos como QuickSight'
    ],
    correctIndex: 1,
    explanation: 'AWS Glue es un servicio ETL serverless que incluye: Data Catalog (inventario de metadatos), crawlers (descubrimiento automático de esquemas), jobs ETL (Spark o Python), y Glue Studio (interfaz visual). Es el backbone de los data lakes en AWS.',
  },
  {
    id: 'dea-005', certId: 'dea', domain: 'Security & Governance', difficulty: 'medium',
    question: '¿Qué servicio permite gestionar permisos granulares de acceso a datos en un data lake de S3?',
    options: ['AWS IAM solo', 'AWS Lake Formation', 'Amazon Macie', 'AWS Glue'],
    correctIndex: 1,
    explanation: 'AWS Lake Formation permite definir permisos granulares (tabla, columna, fila) sobre el data lake. Complementa IAM con control de acceso a nivel de datos, incluyendo column-level security y row-level filtering sobre datos catalogados en Glue.',
  },
  {
    id: 'dea-006', certId: 'dea', domain: 'Storage & Data Management', difficulty: 'hard',
    question: '¿Cuál es la ventaja principal del formato de archivo Parquet para analytics?',
    options: [
      'Es el único formato que soporta Athena',
      'Almacenamiento columnar que reduce costos de lectura en Athena y mejora performance de consultas analíticas',
      'Permite transacciones ACID en S3',
      'Es el único formato compatible con Redshift Spectrum'
    ],
    correctIndex: 1,
    explanation: 'Parquet es un formato columnar que permite leer solo las columnas necesarias para una consulta (column pruning), reduciendo los datos escaneados en Athena (y por tanto el costo). También comprime mejor que CSV/JSON, reduciendo almacenamiento y latencia.',
  },
  {
    id: 'dea-007', certId: 'dea', domain: 'Data Ingestion & Transformation', difficulty: 'medium',
    question: '¿Qué herramienta de AWS facilita la migración de bases de datos relacionales a AWS con mínimo downtime?',
    options: ['AWS Snowball', 'AWS Database Migration Service (DMS)', 'AWS DataSync', 'Amazon AppFlow'],
    correctIndex: 1,
    explanation: 'AWS DMS migra bases de datos con mínimo downtime usando replicación continua de cambios (CDC). Soporta migraciones homogéneas (Oracle→Oracle) y heterogéneas (Oracle→Aurora), y puede convertir el schema con AWS Schema Conversion Tool (SCT).',
  },
  {
    id: 'dea-008', certId: 'dea', domain: 'Data Operations & Support', difficulty: 'medium',
    question: '¿Qué servicio de AWS permite crear visualizaciones y dashboards de Business Intelligence sobre datos en AWS?',
    options: ['Amazon Athena', 'Amazon QuickSight', 'AWS Glue Studio', 'Amazon Redshift'],
    correctIndex: 1,
    explanation: 'Amazon QuickSight es el servicio de BI serverless de AWS. Conecta con Redshift, Athena, S3, RDS y otras fuentes. Incluye SPICE (in-memory engine para consultas rápidas), ML Insights para detección de anomalías y puede embeberse en aplicaciones.',
  },
  {
    id: 'dea-009', certId: 'dea', domain: 'Storage & Data Management', difficulty: 'medium',
    question: '¿Cuál es la diferencia entre S3 y EFS para almacenamiento de datos en data lakes?',
    options: [
      'S3 es más rápido; EFS es para backups',
      'S3 es almacenamiento de objetos escalable a petabytes ideal para data lake; EFS es file system NFS para acceso concurrente desde múltiples EC2',
      'EFS soporta consultas SQL; S3 no',
      'Son intercambiables en todos los casos de uso'
    ],
    correctIndex: 1,
    explanation: 'S3 es el estándar para data lakes: durabilidad 11 nines, acceso por URL, integración nativa con Athena/Glue/Redshift. EFS provee un filesystem NFS que múltiples instancias pueden montar simultáneamente, ideal para analytics que requieren acceso file-system compartido.',
  },
  {
    id: 'dea-010', certId: 'dea', domain: 'Data Ingestion & Transformation', difficulty: 'hard',
    question: '¿Qué es el patrón de arquitectura "Lambda Architecture" en big data?',
    options: [
      'Una arquitectura que solo usa AWS Lambda functions',
      'Un patrón que combina batch processing (alta precisión) con stream processing (baja latencia) para análisis en tiempo real e histórico',
      'Una arquitectura serverless sin servidores de bases de datos',
      'Un patrón donde Lambda reemplaza completamente a Kinesis'
    ],
    correctIndex: 1,
    explanation: 'Lambda Architecture (no relacionada con AWS Lambda) combina: Batch Layer (procesa todos los datos históricos con alta precisión), Speed Layer (procesa datos recientes en tiempo real) y Serving Layer (combina ambos para consultas). Kappa Architecture es una simplificación usando solo streaming.',
  },

  // ─── MLA-C01: ML Engineer Associate ─────────────────────────────────────────
  {
    id: 'mla-001', certId: 'mla', domain: 'ML Model Development', difficulty: 'medium',
    question: '¿Qué es SageMaker Autopilot?',
    options: [
      'Un servicio para hacer deploy automático de modelos',
      'Un AutoML que automáticamente entrena, evalúa y selecciona el mejor modelo para un dataset dado',
      'Una herramienta de monitoreo de modelos en producción',
      'Un servicio para procesar imágenes automáticamente'
    ],
    correctIndex: 1,
    explanation: 'SageMaker Autopilot es un AutoML que automáticamente explora diferentes algoritmos, realiza feature engineering, entrena múltiples modelos con diferentes hiperparámetros y selecciona el mejor. Genera notebooks explicando cada decisión tomada.',
  },
  {
    id: 'mla-002', certId: 'mla', domain: 'Deployment & Inference', difficulty: 'medium',
    question: '¿Qué es un SageMaker Endpoint y cuándo usarías Multi-Model Endpoints?',
    options: [
      'Un Endpoint es una BD; Multi-Model es para múltiples bases de datos',
      'Un Endpoint expone un modelo para inferencia en tiempo real; Multi-Model Endpoints hospedan miles de modelos en un solo endpoint para optimizar costos',
      'Multi-Model Endpoints solo sirven para batch inference',
      'Son idénticos en funcionalidad y precio'
    ],
    correctIndex: 1,
    explanation: 'Un SageMaker Endpoint provee una API HTTPS para inferencia en tiempo real. Multi-Model Endpoints (MME) permiten hospedar múltiples modelos en la misma infraestructura, cargando/descargando modelos dinámicamente. Reducen costos cuando tienes muchos modelos con tráfico variable.',
  },
  {
    id: 'mla-003', certId: 'mla', domain: 'Data Preparation', difficulty: 'medium',
    question: '¿Cuál es el propósito del SageMaker Feature Store?',
    options: [
      'Almacenar los modelos entrenados y sus versiones',
      'Un repositorio centralizado de features ML para compartir entre equipos y modelos, garantizando consistencia entre entrenamiento e inferencia',
      'Una herramienta de visualización de datos de entrenamiento',
      'Un servicio para almacenar los resultados de inferencia'
    ],
    correctIndex: 1,
    explanation: 'Feature Store es un repositorio centralizado con dos stores: Online (baja latencia para inferencia en tiempo real) y Offline (histórico para entrenamiento). Garantiza que las mismas features se usen en entrenamiento e inferencia, eliminando el training-serving skew.',
  },
  {
    id: 'mla-004', certId: 'mla', domain: 'MLOps & Monitoring', difficulty: 'medium',
    question: '¿Qué es el "model drift" y cómo lo detecta SageMaker?',
    options: [
      'Cuando el modelo se mueve a otra región AWS',
      'El degradación del rendimiento del modelo cuando la distribución de datos en producción cambia respecto al entrenamiento; SageMaker Model Monitor lo detecta comparando estadísticas',
      'Cuando el modelo genera predicciones aleatorias',
      'Un problema de red que afecta la latencia del endpoint'
    ],
    correctIndex: 1,
    explanation: 'Model drift ocurre cuando los datos de producción cambian respecto a los de entrenamiento (data drift) o cuando el rendimiento del modelo decae (concept drift). SageMaker Model Monitor captura predicciones, compara estadísticas con una baseline y alerta cuando se detectan violaciones.',
  },
  {
    id: 'mla-005', certId: 'mla', domain: 'ML Model Development', difficulty: 'hard',
    question: '¿Cuándo usarías SageMaker Distributed Training?',
    options: [
      'Para modelos que caben en una sola instancia GPU',
      'Para entrenar modelos grandes que no caben en una GPU o para acelerar entrenamiento distribuyendo datos entre múltiples instancias',
      'Solo para modelos de procesamiento de lenguaje natural',
      'Cuando quieres reducir los costos de entrenamiento a la mitad'
    ],
    correctIndex: 1,
    explanation: 'Distributed Training en SageMaker soporta data parallelism (distribuir el dataset entre instancias) y model parallelism (distribuir el modelo cuando no cabe en una GPU). SageMaker Distributed Training Libraries optimizan la comunicación entre nodos para eficiencia.',
  },
  {
    id: 'mla-006', certId: 'mla', domain: 'Data Preparation', difficulty: 'medium',
    question: '¿Qué es SageMaker Ground Truth y para qué se usa?',
    options: [
      'Un servicio para validar la precisión de modelos existentes',
      'Un servicio de data labeling que combina human labelers con ML para etiquetar datos de entrenamiento eficientemente',
      'Un benchmark de modelos contra datasets estándar de la industria',
      'Un servicio de monitoreo de la calidad de datos en S3'
    ],
    correctIndex: 1,
    explanation: 'Ground Truth automatiza el proceso de labeling usando Active Learning: un modelo ML etiqueta datos de alta confianza automáticamente, enviando solo los casos difíciles a humanos (workforce pública via Mechanical Turk o privada). Reduce costos de labeling significativamente.',
  },
  {
    id: 'mla-007', certId: 'mla', domain: 'MLOps & Monitoring', difficulty: 'medium',
    question: '¿Qué es SageMaker Pipelines y cómo se relaciona con MLOps?',
    options: [
      'Una herramienta para crear pipelines de datos ETL similar a Glue',
      'Un servicio de CI/CD específico para ML que automatiza pasos de data prep, training, evaluación y deployment',
      'Una red de pipes virtuales para transferir datos entre servicios',
      'Un servicio de streaming similar a Kinesis pero para ML'
    ],
    correctIndex: 1,
    explanation: 'SageMaker Pipelines es un servicio de CI/CD para ML que permite definir, automatizar y rastrear workflows completos de ML (procesamiento → entrenamiento → evaluación → registro → deployment). Integra con Model Registry para control de versiones y aprobaciones.',
  },
  {
    id: 'mla-008', certId: 'mla', domain: 'Deployment & Inference', difficulty: 'hard',
    question: '¿Qué estrategia usarías para realizar A/B testing de dos versiones de un modelo en producción?',
    options: [
      'Desplegar ambos modelos en endpoints separados y balancear el tráfico con ALB',
      'Usar SageMaker Endpoint con producción variants para distribuir el tráfico entre modelos con pesos configurables',
      'Hacer deploy de un modelo a la vez, comparar métricas y cambiar manualmente',
      'A/B testing no es posible en SageMaker'
    ],
    correctIndex: 1,
    explanation: 'SageMaker soporta Production Variants en un endpoint, permitiendo distribuir tráfico entre múltiples modelos con pesos (ej. 90% modelo A, 10% modelo B). Puedes monitorear métricas por variant y ajustar pesos gradualmente, ideal para despliegues seguros.',
  },
  {
    id: 'mla-009', certId: 'mla', domain: 'ML Model Development', difficulty: 'medium',
    question: '¿Qué es SageMaker Clarify y por qué es importante?',
    options: [
      'Un servicio para clarificar las instrucciones de entrenamiento al equipo',
      'Una herramienta que detecta bias en datos y modelos, y proporciona explicaciones de predicciones (explainability)',
      'Una interfaz simplificada de SageMaker para principiantes',
      'Un servicio de documentación automática de modelos'
    ],
    correctIndex: 1,
    explanation: 'SageMaker Clarify detecta bias estadístico en datos y modelos (pre-training y post-training), y genera explicaciones de predicciones usando SHAP values. Es fundamental para cumplir requerimientos de IA responsable y regulaciones como GDPR.',
  },
  {
    id: 'mla-010', certId: 'mla', domain: 'Data Preparation', difficulty: 'medium',
    question: '¿Qué es SageMaker Data Wrangler?',
    options: [
      'Un servicio para migrar datos de on-premises a AWS',
      'Una herramienta visual para explorar, transformar y preparar datos para ML sin escribir código',
      'Un servicio de streaming de datos para ML en tiempo real',
      'Una herramienta de control de versiones para datasets'
    ],
    correctIndex: 1,
    explanation: 'SageMaker Data Wrangler es una herramienta visual low-code para preparación de datos ML. Permite importar datos de S3/Athena/Redshift, aplicar 300+ transformaciones built-in, visualizar distribuciones y detectar imbalances, y exportar el pipeline a Glue o Pipelines.',
  },

  // ─── SAP-C02: Solutions Architect Professional ───────────────────────────────
  {
    id: 'sap-001', certId: 'sap', domain: 'Design for Organizational Complexity', difficulty: 'hard',
    question: '¿Qué es AWS Control Tower y cuándo se usa?',
    options: [
      'Un servicio de monitoreo de tráfico de red',
      'Un servicio para configurar y gobernar automáticamente un multi-account AWS environment con best practices y guardrails',
      'Una herramienta de cost management para accounts individuales',
      'Un servicio de deployment de aplicaciones multi-región'
    ],
    correctIndex: 1,
    explanation: 'AWS Control Tower automatiza el setup de un Landing Zone multi-cuenta con guardrails preventivos (SCPs) y detectivos (Config rules). Gestiona organizaciones, baseline de seguridad, logging centralizado y provisioning de nuevas cuentas via Account Factory.',
  },
  {
    id: 'sap-002', certId: 'sap', domain: 'Migration Planning', difficulty: 'hard',
    question: '¿Cuáles son las "6 R" de la migración a la nube?',
    options: [
      'Rehost, Replatform, Repurchase, Refactor, Retire, Retain',
      'Replace, Rebuild, Redesign, Relocate, Remove, Reuse',
      'Restore, Replicate, Resize, Reroute, Repair, Reconfigure',
      'Review, Realize, Relocate, Reshape, Renew, Redeploy'
    ],
    correctIndex: 0,
    explanation: 'Las 6 R: Rehost (lift-and-shift), Replatform (lift-tinker-shift, ej. RDS), Repurchase (mover a SaaS), Refactor/Re-architect (re-diseñar para cloud-native), Retire (eliminar lo innecesario) y Retain (mantener on-premises). Cada aplicación puede tener una estrategia diferente.',
  },
  {
    id: 'sap-003', certId: 'sap', domain: 'Design New Solutions', difficulty: 'hard',
    question: 'Para una arquitectura Active-Active multi-región con base de datos global, ¿cuál combinación de servicios es más apropiada?',
    options: [
      'EC2 + RDS Multi-AZ en cada región independiente',
      'Route 53 Latency Routing + ALB + Aurora Global Database + DynamoDB Global Tables',
      'CloudFront + S3 + Lambda@Edge solamente',
      'Direct Connect + VPN + RDS cross-region read replicas'
    ],
    correctIndex: 1,
    explanation: 'Active-Active multi-región requiere: Route 53 para routing inteligente, ALB/ECS para cómputo regional, Aurora Global Database (replicación sub-segundo, failover <1min) o DynamoDB Global Tables (replicación multi-región automática). Combinados proveen HA global real.',
  },
  {
    id: 'sap-004', certId: 'sap', domain: 'Design for Organizational Complexity', difficulty: 'hard',
    question: '¿Qué es AWS RAM (Resource Access Manager) y cuándo es útil?',
    options: [
      'Un servicio de monitoreo de RAM de instancias EC2',
      'Un servicio para compartir recursos de AWS (subredes, Transit Gateways, Route 53) entre cuentas de la organización sin necesidad de duplicarlos',
      'Una herramienta de reporting de acceso y autenticación',
      'Un servicio de backup automático de recursos críticos'
    ],
    correctIndex: 1,
    explanation: 'AWS RAM permite compartir recursos como subredes VPC, Transit Gateway Attachments, Route 53 Resolver Rules, License Manager configurations entre cuentas AWS. Elimina la necesidad de duplicar infraestructura y facilita arquitecturas multi-cuenta.',
  },
  {
    id: 'sap-005', certId: 'sap', domain: 'Cost Control', difficulty: 'hard',
    question: '¿Cuál es la diferencia entre AWS Savings Plans y Reserved Instances?',
    options: [
      'Son idénticos en descuentos y flexibilidad',
      'Savings Plans ofrecen mayor flexibilidad (no atados a tipo/región específica) y aplican automáticamente a múltiples servicios; RIs son más rígidas pero pueden ofrecer mayor descuento en casos específicos',
      'Reserved Instances son más nuevas y reemplazan completamente a Savings Plans',
      'Savings Plans solo aplican a Lambda; RIs solo a EC2'
    ],
    correctIndex: 1,
    explanation: 'Savings Plans (Compute y EC2 Instance) comprometen un spend/hora (ej. $10/h) con descuentos automáticos. Compute SP aplica a EC2, Fargate y Lambda sin restricción de familia/región. EC2 SP es más restrictivo pero con mayor descuento. RIs son por instancia específica.',
  },
  {
    id: 'sap-006', certId: 'sap', domain: 'Design New Solutions', difficulty: 'hard',
    question: '¿Cuándo usarías AWS Global Accelerator en lugar de CloudFront?',
    options: [
      'Para servir contenido estático cacheado globalmente',
      'Para aplicaciones TCP/UDP no-HTTP (gaming, VoIP) o cuando necesitas IPs estáticas anycast con routing inteligente para aplicaciones dinámicas',
      'Global Accelerator y CloudFront son idénticos en funcionalidad',
      'Global Accelerator es más barato para todos los casos de uso'
    ],
    correctIndex: 1,
    explanation: 'CloudFront es un CDN que cachea contenido HTTP/HTTPS en edge locations. Global Accelerator provee IPs estáticas anycast que dirigen tráfico TCP/UDP al endpoint AWS más saludable mediante la red backbone de AWS. Ideal para gaming, IoT, VoIP y APIs dinámicas globales.',
  },
  {
    id: 'sap-007', certId: 'sap', domain: 'Migration Planning', difficulty: 'hard',
    question: '¿Qué servicio AWS se usa para mover petabytes de datos a AWS cuando el ancho de banda de red es insuficiente?',
    options: ['AWS DataSync', 'AWS Snowball Edge', 'S3 Transfer Acceleration', 'AWS Direct Connect'],
    correctIndex: 1,
    explanation: 'AWS Snowball Edge es un dispositivo físico con almacenamiento y cómputo que AWS envía físicamente. Cargas tus datos localmente y devuelves el dispositivo. Snowball Edge Storage Optimized tiene ~80TB útiles. Para exabytes: Snowmobile (un camión completo).',
  },
  {
    id: 'sap-008', certId: 'sap', domain: 'Design for Organizational Complexity', difficulty: 'hard',
    question: '¿Qué son las Service Control Policies (SCPs) en AWS Organizations?',
    options: [
      'Políticas IAM que se aplican a usuarios individuales',
      'Políticas que definen los límites máximos de permisos para cuentas y OUs de la organización, incluyendo el root',
      'Reglas de CloudWatch para monitorear el uso de servicios',
      'Configuraciones de billing para controlar el gasto por servicio'
    ],
    correctIndex: 1,
    explanation: 'Las SCPs definen los permisos máximos (guardrails) para cuentas member, incluyendo el usuario root de cada cuenta. No otorgan permisos directamente; los IAM policies deben existir adicionalmente. Permiten implementar controles de seguridad que ni el root puede evadir.',
  },
  {
    id: 'sap-009', certId: 'sap', domain: 'Design New Solutions', difficulty: 'hard',
    question: '¿Cuál es el patrón de "Event Sourcing" y cómo se implementa en AWS?',
    options: [
      'Un patrón donde los eventos se eliminan después de procesarse',
      'Un patrón donde el estado del sistema se determina por el historial completo de eventos inmutables; implementado con EventBridge + Kinesis + DynamoDB Streams',
      'Un servicio específico de AWS para gestión de eventos',
      'Un patrón solo aplicable a aplicaciones de gaming'
    ],
    correctIndex: 1,
    explanation: 'Event Sourcing almacena cada cambio de estado como un evento inmutable en lugar del estado actual. El estado actual se recalcula reproduciendo eventos. En AWS: Kinesis/EventBridge como event stream, DynamoDB/S3 como event store, Lambda como processors.',
  },
  {
    id: 'sap-010', certId: 'sap', domain: 'Cost Control', difficulty: 'medium',
    question: '¿Qué es AWS Compute Optimizer y cómo ayuda a reducir costos?',
    options: [
      'Un servicio para optimizar el código de las aplicaciones',
      'Un servicio que analiza métricas históricas de CloudWatch para recomendar el tipo y tamaño óptimo de EC2, Lambda, ECS y EBS',
      'Una herramienta para reservar capacidad EC2 con anticipación',
      'Un servicio de auto-scaling predictivo'
    ],
    correctIndex: 1,
    explanation: 'Compute Optimizer usa ML para analizar CloudWatch metrics históricas y recomendar el tipo/tamaño óptimo de recursos, identificando instancias over-provisioned (costosas) o under-provisioned (con problemas de performance). Soporta EC2, Auto Scaling groups, Lambda y EBS.',
  },

  // ─── DOP-C02: DevOps Engineer Professional ───────────────────────────────────
  {
    id: 'dop-001', certId: 'dop', domain: 'SDLC Automation', difficulty: 'hard',
    question: '¿Cuál es la diferencia entre Blue/Green y Canary deployments en CodeDeploy?',
    options: [
      'Son equivalentes, solo difieren en la terminología',
      'Blue/Green cambia todo el tráfico instantáneamente al nuevo environment; Canary envía un porcentaje pequeño del tráfico primero, luego incrementa gradualmente',
      'Canary usa instancias separadas; Blue/Green actualiza in-place',
      'Blue/Green es solo para EC2; Canary es solo para Lambda'
    ],
    correctIndex: 1,
    explanation: 'Blue/Green: crea nuevo environment (Green), cambia todo el tráfico de una vez, permite rollback rápido. Canary: introduce la nueva versión a un % del tráfico (ej. 10%), monitorea métricas, y si es exitoso, incrementa gradualmente. Canary reduce blast radius de deployments fallidos.',
  },
  {
    id: 'dop-002', certId: 'dop', domain: 'Configuration Management & IaC', difficulty: 'hard',
    question: '¿Cuál es el propósito de CloudFormation Drift Detection?',
    options: [
      'Detectar cuando los templates de CloudFormation tienen errores de sintaxis',
      'Identificar cuando el estado actual de los recursos difiere del estado definido en el Stack (cambios manuales fuera de CloudFormation)',
      'Monitorear el rendimiento de los deployments de CloudFormation',
      'Comparar templates de CloudFormation entre diferentes versiones'
    ],
    correctIndex: 1,
    explanation: 'Drift Detection detecta cuando los recursos de un Stack han sido modificados fuera de CloudFormation (por consola, CLI, etc.). Identifica el estado esperado (Stack) vs. actual (recurso real), permitiendo remediar desviaciones y mantener IaC como fuente de verdad.',
  },
  {
    id: 'dop-003', certId: 'dop', domain: 'Monitoring & Logging', difficulty: 'hard',
    question: '¿Cómo implementarías alertas automáticas cuando una metric de CloudWatch cruza un threshold?',
    options: [
      'Revisando manualmente los dashboards cada hora',
      'CloudWatch Alarm → SNS Topic → Lambda para notificar o auto-remediar; o CloudWatch Alarm → EventBridge → SSM Run Command',
      'Config Rules que generan alertas automáticamente',
      'X-Ray que monitorea thresholds y notifica'
    ],
    correctIndex: 1,
    explanation: 'El patrón es: CloudWatch Alarm (detecta threshold) → SNS (distribuye notificaciones) → Lambda (auto-remediation) o email/PagerDuty. También: CloudWatch Alarm → EventBridge → SSM Automation Runbooks para respuesta automática a incidentes.',
  },
  {
    id: 'dop-004', certId: 'dop', domain: 'SDLC Automation', difficulty: 'hard',
    question: '¿Qué es el patrón de Feature Flags y cómo se implementa en AWS?',
    options: [
      'Banderas visuales en el código para marcar features completadas',
      'Interruptores de configuración que activan/desactivan features sin deployments; implementados con AppConfig o Systems Manager Parameter Store',
      'Tags de CloudFormation para identificar recursos de nuevas features',
      'Un servicio AWS específico de control de versiones'
    ],
    correctIndex: 1,
    explanation: 'Feature Flags permiten controlar la visibilidad de features sin deployments. AWS AppConfig permite crear, validar y desplegar configuraciones (feature flags) con rollout gradual y rollback automático si hay errores. También puede usarse SSM Parameter Store para casos simples.',
  },
  {
    id: 'dop-005', certId: 'dop', domain: 'High Availability & Fault Tolerance', difficulty: 'hard',
    question: '¿Cuál es el propósito del "Chaos Engineering" y cómo se practica en AWS?',
    options: [
      'Introducir errores intencionalmente en producción para validar la resiliencia del sistema',
      'Una metodología de desarrollo ágil sin planificación',
      'Un servicio AWS para testing de carga',
      'Una estrategia para reducir la complejidad del código'
    ],
    correctIndex: 0,
    explanation: 'Chaos Engineering inyecta fallas controladas (terminar instancias, bloquear red, introducir latencia) para verificar que el sistema mantiene su comportamiento esperado. En AWS: GameDays, AWS Fault Injection Simulator (FIS), terminación aleatoria de instancias. El objetivo es descubrir debilidades antes de que lo hagan los incidentes reales.',
  },
  {
    id: 'dop-006', certId: 'dop', domain: 'Policies & Standards', difficulty: 'hard',
    question: '¿Cuál es la diferencia entre AWS Config Rules y AWS Service Control Policies (SCPs)?',
    options: [
      'Son idénticos en funcionalidad y propósito',
      'Config Rules detectan y reportan incumplimientos (detective); SCPs previenen acciones no permitidas proactivamente (preventive)',
      'SCPs detectan incumplimientos; Config Rules los previenen',
      'Config Rules son para EC2; SCPs para todos los servicios'
    ],
    correctIndex: 1,
    explanation: 'Config Rules son controles detective: verifican si los recursos cumplen políticas y alertan/auto-remedian cuando no. SCPs son controles preventivos: bloquean acciones antes de que ocurran (IAM deny). Juntos forman una estrategia de defense-in-depth en Organizations.',
  },
  {
    id: 'dop-007', certId: 'dop', domain: 'Incident & Event Response', difficulty: 'hard',
    question: '¿Cómo implementarías auto-remediation cuando una instancia EC2 falla los health checks de Systems Manager?',
    options: [
      'Revisar manualmente y reiniciar la instancia',
      'EventBridge Rule (SSM State Change) → Lambda → SSM Run Command para ejecutar runbook de remediation automática',
      'Config Rule que reinicia instancias automáticamente',
      'Auto Scaling Group que reemplaza instancias según CloudWatch metrics'
    ],
    correctIndex: 1,
    explanation: 'El patrón de auto-remediation: EventBridge capta el evento SSM de compliance change → Lambda evalúa el tipo de falla → SSM Automation Runbook ejecuta los pasos de remediation (diagnóstico, reinicio, escalation). Systems Manager Incident Manager gestiona el workflow completo.',
  },
  {
    id: 'dop-008', certId: 'dop', domain: 'Configuration Management & IaC', difficulty: 'hard',
    question: '¿Qué son los CloudFormation StackSets y cuándo se usan?',
    options: [
      'Colecciones de templates relacionados dentro de una misma cuenta',
      'Extensiones de Stacks que permiten desplegar el mismo template en múltiples cuentas y regiones simultáneamente con una sola operación',
      'Una forma de versionar templates de CloudFormation',
      'Grupos de recursos físicamente ubicados en el mismo datacenter'
    ],
    correctIndex: 1,
    explanation: 'StackSets permite desplegar stacks en múltiples cuentas y regiones desde una cuenta Administrator. Con Organizations integration, puede auto-desplegar stacks en nuevas cuentas automáticamente. Ideal para baseline de seguridad, logging centralizado o guardrails de compliance.',
  },
  {
    id: 'dop-009', certId: 'dop', domain: 'SDLC Automation', difficulty: 'medium',
    question: '¿Qué estrategia de testing incluye pruebas de infraestructura antes de deployment a producción?',
    options: [
      'Solo pruebas unitarias del código de aplicación',
      'Pipeline con: unit tests → integration tests → infraestructura como código testing (cfn-lint, cfn-nag) → staging deployment → smoke tests → production canary',
      'Manual testing por QA antes de cada deployment',
      'Testing solo en producción con feature flags'
    ],
    correctIndex: 1,
    explanation: 'Un DevOps pipeline robusto incluye: linting/SAST del código, unit tests, testing de IaC (cfn-lint para sintaxis, cfn-nag para seguridad), deployment a staging, integration tests, performance tests, y finalmente production con canary deployment y rollback automático.',
  },
  {
    id: 'dop-010', certId: 'dop', domain: 'Monitoring & Logging', difficulty: 'hard',
    question: '¿Cómo implementarías logging centralizado en una arquitectura multi-cuenta?',
    options: [
      'Revisar CloudWatch Logs en cada cuenta individualmente',
      'CloudWatch Logs en cada cuenta → Kinesis Data Firehose cross-account → S3 Log Archive account → Athena para consultas centralizadas',
      'CloudTrail con un trail individual por cuenta',
      'ElasticSearch en cada cuenta por separado'
    ],
    correctIndex: 1,
    explanation: 'Logging centralizado multi-cuenta: CloudWatch Logs Subscriptions envían logs a Kinesis Data Firehose vía cross-account roles → S3 bucket en cuenta de Log Archive (sin modificación posible por otras cuentas) → Athena o OpenSearch para análisis centralizado. CloudTrail Organization Trail simplifica auditoría.',
  },

  // ─── ANS-C01: Advanced Networking ───────────────────────────────────────────
  {
    id: 'ans-001', certId: 'ans', domain: 'Network Design', difficulty: 'hard',
    question: '¿Cuál es el propósito del AWS Transit Gateway y cómo difiere de VPC Peering?',
    options: [
      'Son equivalentes; Transit Gateway es solo la versión más nueva',
      'VPC Peering es point-to-point (no transitivo); Transit Gateway actúa como hub central que conecta miles de VPCs y on-premises con routing transitivo',
      'Transit Gateway solo conecta VPCs en la misma región; VPC Peering es cross-region',
      'VPC Peering es gestionado; Transit Gateway requiere configuración manual'
    ],
    correctIndex: 1,
    explanation: 'VPC Peering conecta dos VPCs sin soporte transitivo (A↔B y B↔C no significa A↔C). Transit Gateway actúa como hub central (hub-and-spoke) permitiendo conectar miles de VPCs, VPNs y Direct Connect con routing transitivo. Simplifica enormemente la topología de red.',
  },
  {
    id: 'ans-002', certId: 'ans', domain: 'Network Implementation', difficulty: 'hard',
    question: '¿Cuál es la diferencia entre Direct Connect y Site-to-Site VPN?',
    options: [
      'Son idénticos en performance y seguridad',
      'Direct Connect es una conexión física dedicada privada con bandwidth garantizado y baja latencia; VPN va cifrada sobre internet público con latencia variable',
      'VPN es más rápido; Direct Connect es más seguro',
      'Direct Connect solo soporta IPv4; VPN soporta IPv6'
    ],
    correctIndex: 1,
    explanation: 'Direct Connect provee conexión física dedicada (1Gbps-100Gbps) a AWS con bandwidth consistente y latencia predecible, sin traversar internet público. Site-to-Site VPN usa internet público con cifrado IPSec (hasta 1.25 Gbps por túnel). DX tiene mayor costo inicial pero menor latencia.',
  },
  {
    id: 'ans-003', certId: 'ans', domain: 'Network Security', difficulty: 'hard',
    question: '¿Qué es AWS Network Firewall y cómo difiere de los Security Groups y NACLs?',
    options: [
      'Es otro nombre para los Security Groups',
      'Network Firewall es un firewall stateful gestionado que soporta filtering por dominio, IPS/IDS y reglas Suricata; SGs/NACLs son más básicos y no inspeccionan el payload',
      'NACLs son más avanzados que Network Firewall',
      'Network Firewall solo funciona con Direct Connect'
    ],
    correctIndex: 1,
    explanation: 'AWS Network Firewall es un servicio de firewall stateful gestionado que permite: filtrado por dominio/URL (ej. bloquear dominios maliciosos), IPS/IDS con reglas Suricata, inspección de tráfico cifrado (TLS inspection). SGs y NACLs solo filtran por IP/puerto sin inspección de payload.',
  },
  {
    id: 'ans-004', certId: 'ans', domain: 'Network Management & Optimization', difficulty: 'hard',
    question: '¿Qué es VPC Flow Logs y para qué se utiliza?',
    options: [
      'Un servicio para monitorear el rendimiento de las aplicaciones web',
      'Registros de tráfico de red (IP, puerto, protocolo, bytes, acción) que fluye a través de VPC, subredes o ENIs; usado para troubleshooting y análisis de seguridad',
      'Logs de las instancias EC2 del sistema operativo',
      'Un servicio de monitoreo del ancho de banda de Direct Connect'
    ],
    correctIndex: 1,
    explanation: 'VPC Flow Logs captura información de tráfico IP incluyendo: IPs source/destination, puertos, protocolo, bytes, packets, y si fue ACCEPT o REJECT. Se almacena en CloudWatch Logs o S3. Esencial para troubleshooting de conectividad y análisis de seguridad/forensics.',
  },
  {
    id: 'ans-005', certId: 'ans', domain: 'Network Design', difficulty: 'hard',
    question: '¿Qué es AWS PrivateLink y cuándo se usa?',
    options: [
      'Un servicio VPN privado para empleados remotos',
      'Permite acceso privado a servicios AWS y de terceros sin requerir internet público, usando VPC Endpoints; el tráfico permanece en la red de AWS',
      'Una conexión dedicada similar a Direct Connect',
      'Un servicio de DNS privado para VPCs'
    ],
    correctIndex: 1,
    explanation: 'AWS PrivateLink crea VPC Interface Endpoints que permiten acceder a servicios AWS (S3, EC2 API, etc.) o servicios de terceros (del Marketplace) sin exponer tráfico a internet. Se crea una ENI privada en la VPC con DNS privado que resuelve al servicio. Más seguro que internet gateway o NAT.',
  },
  {
    id: 'ans-006', certId: 'ans', domain: 'Network Implementation', difficulty: 'hard',
    question: '¿Qué es BGP y cómo se usa con AWS Direct Connect?',
    options: [
      'Border Gateway Protocol: protocolo de routing dinámico que intercambia rutas entre ASes; AWS usa BGP en Direct Connect para anunciar prefijos y aprender rutas del cliente',
      'Basic Gateway Protocol: un protocolo propietario de AWS',
      'Un protocolo de seguridad para cifrar tráfico en Direct Connect',
      'BGP no se usa en AWS, que usa solo rutas estáticas'
    ],
    correctIndex: 0,
    explanation: 'BGP (Border Gateway Protocol) es el protocolo de routing inter-dominio de internet. En Direct Connect, AWS establece sesiones BGP con el cliente sobre interfaces virtuales (VIFs). BGP anuncia los CIDR de AWS al cliente y viceversa, permitiendo routing dinámico y failover automático.',
  },
  {
    id: 'ans-007', certId: 'ans', domain: 'Network Design', difficulty: 'hard',
    question: '¿Cuál es la ventaja de una arquitectura hub-and-spoke con Transit Gateway vs. full mesh VPC Peering?',
    options: [
      'Full mesh VPC Peering escala mejor para grandes cantidades de VPCs',
      'Transit Gateway simplifica la topología reduciendo conexiones de n*(n-1)/2 (full mesh) a n (una por VPC al TGW), permite routing centralizado y es más fácil de gestionar',
      'No hay ventaja real, depende de las preferencias del equipo',
      'VPC Peering tiene mayor ancho de banda que Transit Gateway'
    ],
    correctIndex: 1,
    explanation: 'Con n VPCs, full mesh requiere n*(n-1)/2 peerings (10 VPCs = 45 conexiones). Transit Gateway requiere solo n conexiones (10 VPCs = 10 attachments). El TGW también permite routing centralizado, inspection con Network Firewall, y soporta multicast, simplificando enormemente la gestión.',
  },
  {
    id: 'ans-008', certId: 'ans', domain: 'Network Management & Optimization', difficulty: 'hard',
    question: '¿Qué es el Reachability Analyzer en AWS?',
    options: [
      'Una herramienta para medir la latencia de red entre instancias',
      'Un servicio que verifica la conectividad entre dos recursos sin enviar tráfico real, analizando la configuración de red (SGs, NACLs, route tables) para identificar bloqueos',
      'Un monitor de ancho de banda de Direct Connect',
      'Un servicio de análisis de tráfico de CloudFront'
    ],
    correctIndex: 1,
    explanation: 'VPC Reachability Analyzer verifica la reachability entre dos endpoints (instancias, gateways, etc.) analizando la configuración de red sin enviar tráfico. Identifica exactamente qué Security Group, NACL o route table está bloqueando la conectividad. Ideal para troubleshooting de red.',
  },
  {
    id: 'ans-009', certId: 'ans', domain: 'Network Security', difficulty: 'hard',
    question: '¿Cuándo usarías AWS Shield Advanced sobre Shield Standard?',
    options: [
      'Shield Standard protege solo EC2; Shield Advanced protege todos los servicios',
      'Shield Advanced provee protección DDoS mejorada con equipo de respuesta (DRT), reportes detallados, protección financiera y detección avanzada de ataques L3-L7 para aplicaciones críticas',
      'Shield Standard requiere configuración manual; Shield Advanced es automático',
      'Son idénticos, solo difieren en precio'
    ],
    correctIndex: 1,
    explanation: 'Shield Standard: protección automática básica DDoS L3/L4 gratuita. Shield Advanced: protección avanzada L3-L7, acceso 24/7 al DRT (DDoS Response Team), detección más granular, reportes forenses post-ataque, protección de costos por ataques y visibilidad en Security Hub. Recomendado para aplicaciones críticas.',
  },
  {
    id: 'ans-010', certId: 'ans', domain: 'Network Design', difficulty: 'hard',
    question: '¿Qué es un "VIF" (Virtual Interface) en el contexto de Direct Connect?',
    options: [
      'Una interfaz virtual de red en una instancia EC2',
      'Una interfaz lógica sobre la conexión física de DX que puede ser Private (acceso a VPCs), Public (acceso a servicios AWS públicos) o Transit (acceso a Transit Gateway)',
      'Un tipo de túnel VPN alternativo a IPSec',
      'Una interfaz de red virtual para contenedores ECS'
    ],
    correctIndex: 1,
    explanation: 'Un Virtual Interface (VIF) es una interfaz lógica BGP sobre la conexión física DX. Private VIF: accede a recursos en VPC (usa direcciones privadas). Public VIF: accede a servicios AWS públicos (S3, EC2 API) sin internet. Transit VIF: conecta al Transit Gateway para múltiples VPCs.',
  },

  // ─── SCS-C02: Security Specialty ────────────────────────────────────────────
  {
    id: 'scs-001', certId: 'scs', domain: 'Identity & Access Management', difficulty: 'hard',
    question: '¿Qué son los Permission Boundaries en IAM y cuándo se usan?',
    options: [
      'Los límites físicos de las regiones de AWS',
      'Políticas gestionadas que definen el máximo de permisos que una entidad IAM puede tener, incluso si sus políticas de identidad otorgan más',
      'Restricciones de red que limitan qué servicios pueden comunicarse',
      'Políticas de SCPs que aplican a nivel de organización'
    ],
    correctIndex: 1,
    explanation: 'Permission Boundaries limitan el máximo de permisos efectivos de un usuario/rol, sin otorgar permisos por sí solos. Útiles para delegar la creación de roles/usuarios a developers o equipos con la garantía de que no podrán crear entidades con más permisos que los definidos en el boundary.',
  },
  {
    id: 'scs-002', certId: 'scs', domain: 'Data Protection', difficulty: 'hard',
    question: '¿Cuál es la diferencia entre SSE-S3, SSE-KMS y SSE-C para cifrado de objetos en S3?',
    options: [
      'Son idénticos en seguridad, solo difieren en quién gestiona las claves',
      'SSE-S3: AWS gestiona las claves con AES-256; SSE-KMS: claves en KMS con audit trail y control granular; SSE-C: el cliente provee y gestiona sus propias claves en cada request',
      'SSE-C es el más débil; SSE-KMS el más seguro',
      'Solo SSE-KMS está disponible para compliance regulatorio'
    ],
    correctIndex: 1,
    explanation: 'SSE-S3: AWS maneja todo (rotación, claves), sin visibilidad. SSE-KMS: claves en KMS con CloudTrail audit (quién usó qué clave cuándo), rotación automática y control de acceso granular; permite separar duties. SSE-C: cliente envía su clave en cada request, S3 cifra/descifra y no almacena la clave.',
  },
  {
    id: 'scs-003', certId: 'scs', domain: 'Threat Detection & Incident Response', difficulty: 'hard',
    question: '¿Cuál es el propósito de Amazon Detective?',
    options: [
      'Un servicio para prevenir ataques de seguridad en tiempo real',
      'Un servicio que analiza y correlaciona automáticamente datos de GuardDuty, CloudTrail y VPC Flow Logs para facilitar investigaciones de seguridad con visualizaciones y ML',
      'Una herramienta de escaneo de vulnerabilidades de instancias EC2',
      'Un servicio de monitoreo de cumplimiento normativo'
    ],
    correctIndex: 1,
    explanation: 'Amazon Detective facilita investigaciones de seguridad correlacionando automáticamente datos de GuardDuty, CloudTrail y VPC Flow Logs con grafos de comportamiento basados en ML. Permite investigar "quién, qué, cuándo, dónde" de un incidente con visualizaciones interactivas.',
  },
  {
    id: 'scs-004', certId: 'scs', domain: 'Infrastructure Security', difficulty: 'hard',
    question: '¿Cómo implementarías una arquitectura de "defense in depth" para una aplicación web en AWS?',
    options: [
      'Usando solo Security Groups robustos',
      'CloudFront + WAF (L7) + Shield Advanced (DDoS) + ALB + Security Groups (L4) + NACLs (L3) + Network Firewall + aplicación con principio de menor privilegio + data encryption',
      'Una instancia EC2 con firewall del sistema operativo configruado',
      'Solo Route 53 con health checks y failover automático'
    ],
    correctIndex: 1,
    explanation: 'Defense in depth aplica múltiples capas: CloudFront (edge caching + WAF), Shield (DDoS L3/L4), WAF (filtrado L7: SQL injection, XSS), ALB (load balancing), Security Groups (stateful L4), NACLs (stateless L3), Network Firewall (IPS/IDS), IAM con least privilege, y KMS para datos. Ninguna capa es suficiente sola.',
  },
  {
    id: 'scs-005', certId: 'scs', domain: 'Security Logging & Monitoring', difficulty: 'hard',
    question: '¿Cómo garantizarías que los logs de CloudTrail no puedan ser alterados o eliminados?',
    options: [
      'Almacenando los logs en un bucket S3 en la misma cuenta',
      'Habilitando CloudTrail Log File Integrity Validation + enviando logs a un bucket S3 en una cuenta de Log Archive separada con S3 Object Lock (WORM)',
      'Comprimiendo los logs con ZIP para que sean inmutables',
      'Usando CloudTrail Insights para detectar cambios'
    ],
    correctIndex: 1,
    explanation: 'Para logs CloudTrail tamper-proof: (1) Log File Integrity Validation genera un hash chain verificable de cada log. (2) Bucket en cuenta de Log Archive separada (atacantes que comprometan la cuenta principal no pueden eliminar evidencia). (3) S3 Object Lock en modo Compliance garantiza que ni el root puede borrar los objetos.',
  },
  {
    id: 'scs-006', certId: 'scs', domain: 'Identity & Access Management', difficulty: 'hard',
    question: '¿Qué es ABAC (Attribute-Based Access Control) en IAM y cómo difiere de RBAC?',
    options: [
      'ABAC y RBAC son lo mismo con diferente nombre',
      'RBAC asigna permisos basados en roles fijos; ABAC usa tags/attributes de recursos y usuarios para determinar acceso dinámicamente, escalando mejor en organizaciones grandes',
      'ABAC es menos seguro que RBAC por ser más flexible',
      'ABAC solo aplica a S3; RBAC aplica a todos los servicios'
    ],
    correctIndex: 1,
    explanation: 'RBAC (Role-Based): permisos basados en roles predefinidos, requiere un rol por cada combinación de acceso. ABAC (Attribute-Based): políticas que comparan tags del recurso con tags del usuario (ej. department=Finance puede acceder a recursos con tag department=Finance). Escala sin necesidad de crear nuevos roles.',
  },
  {
    id: 'scs-007', certId: 'scs', domain: 'Data Protection', difficulty: 'hard',
    question: '¿Cuándo deberías usar AWS CloudHSM en lugar de AWS KMS?',
    options: [
      'CloudHSM es siempre preferible a KMS por ser más seguro',
      'CloudHSM provee HSMs dedicados (FIPS 140-2 Level 3) bajo control exclusivo del cliente; requerido cuando regulaciones exigen control completo de las claves o para offload de operaciones criptográficas de aplicaciones',
      'KMS usa HSMs; CloudHSM es software-only',
      'CloudHSM es más económico que KMS para todos los casos'
    ],
    correctIndex: 1,
    explanation: 'KMS es multi-tenant (hardware compartido, FIPS 140-2 Level 2). CloudHSM provee HSMs físicos dedicados exclusivamente a tu tenant (FIPS 140-2 Level 3). Úsalo cuando: regulaciones requieren control exclusivo del HSM, necesitas custom crypto operations, offload SSL/TLS de servidores web, o cumplimiento PKCS#11.',
  },
  {
    id: 'scs-008', certId: 'scs', domain: 'Management & Security Governance', difficulty: 'hard',
    question: '¿Qué es AWS Security Hub y cómo se integra con otros servicios de seguridad?',
    options: [
      'Un servicio de firewall centralizado',
      'Agrega y prioriza hallazgos de seguridad de GuardDuty, Inspector, Macie, Config, IAM Access Analyzer y partners en un único panel, evaluando el posture contra frameworks como CIS, NIST',
      'Una alternativa a IAM para gestión de identidades',
      'Un servicio de VPN para conectar datacenters'
    ],
    correctIndex: 1,
    explanation: 'Security Hub centraliza y normaliza hallazgos de seguridad de múltiples servicios AWS y partners de terceros en formato ASFF (Amazon Security Finding Format). Evalúa tu posture de seguridad contra standards (CIS Benchmarks, AWS Foundational Security Standard, PCI-DSS) con scores de cumplimiento.',
  },
  {
    id: 'scs-009', certId: 'scs', domain: 'Infrastructure Security', difficulty: 'hard',
    question: '¿Cómo funciona AWS WAF y qué tipos de ataques mitiga?',
    options: [
      'WAF es un firewall de red que filtra tráfico por IP y puerto',
      'WAF opera a nivel de aplicación (L7) inspeccionando HTTP/HTTPS, mitigando SQLi, XSS, LFI, RFI, bot traffic, y puede bloquear por geo, IP, rate limiting y regex sobre body/headers',
      'WAF solo protege contra DDoS volumétrico',
      'WAF requiere agentes instalados en instancias EC2'
    ],
    correctIndex: 1,
    explanation: 'AWS WAF (Web Application Firewall) opera en L7 sobre CloudFront, ALB, API Gateway o AppSync. Protege contra: SQL Injection, Cross-Site Scripting (XSS), Path Traversal, HTTP floods (rate limiting), bot traffic (Bot Control), credential stuffing. Se configura con Web ACLs, reglas managed y custom.',
  },
  {
    id: 'scs-010', certId: 'scs', domain: 'Threat Detection & Incident Response', difficulty: 'hard',
    question: '¿Cuál es el papel de AWS Inspector en una estrategia de seguridad?',
    options: [
      'Inspector monitorea tráfico de red en tiempo real',
      'Inspector escanea automáticamente instancias EC2, imágenes de contenedor ECR y funciones Lambda buscando vulnerabilidades de software (CVEs) y configuraciones inseguras',
      'Inspector gestiona las políticas de IAM y permisos',
      'Inspector es equivalente a GuardDuty pero para redes'
    ],
    correctIndex: 1,
    explanation: 'Amazon Inspector escanea automáticamente y continuamente EC2 (vía SSM Agent), imágenes ECR y Lambda functions para detectar: vulnerabilidades de software (CVEs del NVD), exposiciones de red no intencionadas, y desvíos de best practices. Genera findings con severidad y rutas de remediación.',
  },

  // ─── MLS-C01: Machine Learning Specialty ────────────────────────────────────
  {
    id: 'mls-001', certId: 'mls', domain: 'Modeling', difficulty: 'hard',
    question: '¿Cuándo deberías usar XGBoost en lugar de una red neuronal profunda?',
    options: [
      'XGBoost siempre supera a las redes neuronales',
      'XGBoost frecuentemente supera a DNN en datos tabulares estructurados con menos datos; DNNs son superiores para imágenes, texto y audio con grandes datasets',
      'Las redes neuronales son siempre preferibles por ser más modernas',
      'XGBoost solo funciona con clasificación binaria'
    ],
    correctIndex: 1,
    explanation: 'XGBoost (Gradient Boosting) tiende a superar a DNN en datos tabulares con datasets moderados, es más interpretable y requiere menos tuning. DNN sobresale en datos no estructurados (imágenes, texto, audio) con grandes datasets donde puede aprender representaciones complejas automáticamente.',
  },
  {
    id: 'mls-002', certId: 'mls', domain: 'Exploratory Data Analysis', difficulty: 'hard',
    question: '¿Qué es el "training-serving skew" y cómo se previene?',
    options: [
      'Diferencias en el performance del modelo entre diferentes GPUs',
      'Discrepancias entre el pipeline de features en entrenamiento vs. inferencia que causan degradación del modelo; se previene con Feature Store y pipelines compartidos',
      'La diferencia de velocidad entre training e inference',
      'Un problema de overfit específico de modelos de NLP'
    ],
    correctIndex: 1,
    explanation: 'Training-serving skew ocurre cuando las features calculadas en entrenamiento difieren de las calculadas en producción (diferentes normalizaciones, missing value handling, etc.). Se previene usando Feature Store (misma definición de features online/offline) o pipelines de transformación unificados.',
  },
  {
    id: 'mls-003', certId: 'mls', domain: 'Modeling', difficulty: 'hard',
    question: '¿Qué métrica es más apropiada para evaluar un modelo de clasificación con clases muy desbalanceadas?',
    options: [
      'Accuracy (precisión global)',
      'F1-Score, AUC-ROC o Precision-Recall AUC, ya que accuracy puede ser engañosa con clases desbalanceadas',
      'MSE (Mean Squared Error)',
      'R² score'
    ],
    correctIndex: 1,
    explanation: 'Con clases desbalanceadas (ej. 99% clase A, 1% clase B), un modelo que siempre predice A tiene 99% accuracy pero es inútil. F1-Score balancea precision y recall. AUC-ROC mide la capacidad discriminativa. Para detección de fraude/enfermedades raras, Precision-Recall AUC es preferible al ROC.',
  },
  {
    id: 'mls-004', certId: 'mls', domain: 'Data Engineering', difficulty: 'hard',
    question: '¿Qué es el Feature Engineering y cuál es su impacto en el rendimiento de los modelos?',
    options: [
      'El proceso de seleccionar el algoritmo de ML adecuado',
      'El proceso de transformar datos crudos en representaciones que los algoritmos de ML puedan usar mejor; a menudo tiene mayor impacto en el rendimiento que el algoritmo elegido',
      'La técnica de comprimir el modelo para deployment',
      'El proceso de dividir datos en train/validation/test sets'
    ],
    correctIndex: 1,
    explanation: 'Feature Engineering (normalización, encoding, interaction features, binning, lag features, embeddings) transforma datos crudos en representaciones útiles para el modelo. Estudios muestran que features bien diseñadas frecuentemente tienen mayor impacto que cambiar el algoritmo. Es considerado el aspecto más importante del ML práctico.',
  },
  {
    id: 'mls-005', certId: 'mls', domain: 'Modeling', difficulty: 'hard',
    question: '¿Qué es el problema de "vanishing gradients" en redes neuronales profundas y cómo se mitiga?',
    options: [
      'Cuando los gradientes se vuelven muy grandes y el training falla',
      'Cuando los gradientes se vuelven extremadamente pequeños al propagarse hacia atrás, impidiendo el aprendizaje en capas tempranas; se mitiga con ReLU, normalización por lotes, conexiones residuales y aprendizaje por transferencia',
      'Un problema de overfitting específico de CNNs',
      'La pérdida de datos durante el preprocessing'
    ],
    correctIndex: 1,
    explanation: 'Vanishing gradients: durante backpropagation, los gradientes se multiplican repetidamente por valores <1, haciéndose negligibles en capas tempranas. La red falla en aprender representaciones early. Soluciones: activaciones ReLU (no squashing), Batch Normalization, skip connections (ResNet), gradient clipping.',
  },
  {
    id: 'mls-006', certId: 'mls', domain: 'ML Implementation & Operations', difficulty: 'hard',
    question: '¿Cuál es la diferencia entre batch inference y real-time inference, y cuándo usar cada una?',
    options: [
      'Batch inference es siempre más rápida',
      'Real-time (online): respuesta en ms para predicciones individuales on-demand; Batch: procesa grandes volúmenes de datos offline de forma económica; Elegir según si el resultado se necesita sincrónicamente o puede esperar',
      'Son idénticos con diferente nombre',
      'Batch inference requiere GPUs; real-time solo CPU'
    ],
    correctIndex: 1,
    explanation: 'Real-time: SageMaker Endpoints, Lambda + modelo embebido; latencia <100ms; costoso por ser 24/7. Batch: SageMaker Batch Transform, EMR; procesa millones de records, resultados en horas; muy económico. Usa real-time para recomendaciones en vivo, batch para scoring nocturno de toda la base de clientes.',
  },
  {
    id: 'mls-007', certId: 'mls', domain: 'Exploratory Data Analysis', difficulty: 'hard',
    question: '¿Qué técnicas se usan para manejar datos faltantes (missing values) en un dataset de ML?',
    options: [
      'Siempre eliminar las filas con datos faltantes',
      'Depende del mecanismo de faltante: imputación (media, mediana, KNN, MICE), indicador binario de faltante, o eliminación cuando el % de faltantes es bajo y el mecanismo es MCAR',
      'Reemplazar siempre con el valor 0',
      'Los algoritmos de ML manejan automáticamente los missing values'
    ],
    correctIndex: 1,
    explanation: 'Missing data tiene tres mecanismos: MCAR (Missing Completely At Random): eliminación o imputación simple. MAR (Missing At Random): imputación múltiple, KNN, MICE. MNAR (Missing Not At Random): más complejo, puede requerir modelos específicos. Siempre crear un indicador binario de missingness como feature adicional.',
  },
  {
    id: 'mls-008', certId: 'mls', domain: 'Modeling', difficulty: 'hard',
    question: '¿Qué es la "regularización" en ML y por qué es importante?',
    options: [
      'El proceso de normalizar los features de entrada',
      'Técnicas que penalizan la complejidad del modelo para prevenir overfitting: L1 (Lasso, produce sparsity), L2 (Ridge, distribuye pesos uniformemente), Dropout (en redes neuronales)',
      'Un método para acelerar el entrenamiento del modelo',
      'La normalización de los labels de salida'
    ],
    correctIndex: 1,
    explanation: 'Regularización previene overfitting añadiendo un término de penalización a la función de loss. L1 (Lasso): ||w||₁, genera sparsity (feature selection implícita). L2 (Ridge): ||w||₂², distribuye pesos, mejor cuando todos los features contribuyen. Dropout: aleatoriamente desactiva neuronas durante training, fuerza redundancia.',
  },
  {
    id: 'mls-009', certId: 'mls', domain: 'Data Engineering', difficulty: 'hard',
    question: '¿Cuál es el propósito del "train/validation/test split" en ML?',
    options: [
      'Dividir el dataset solo para procesar más rápido',
      'Train: entrenar el modelo; Validation: ajustar hiperparámetros y detectar overfitting; Test: evaluación final imparcial del rendimiento generalizable; nunca usar el test set durante desarrollo',
      'Son tres copias idénticas del dataset para verificar reproducibilidad',
      'Se usa solo cuando el dataset es muy grande'
    ],
    correctIndex: 1,
    explanation: 'La división correcta previene data leakage: Train (~70%): aprendizaje. Validation (~15%): tuning de hiperparámetros, early stopping, selección de modelos. Test (~15%): evaluación final ÚNICA, simula datos reales nunca vistos. Mirar el test set durante desarrollo introduce sesgo optimista en la evaluación.',
  },
  {
    id: 'mls-010', certId: 'mls', domain: 'ML Implementation & Operations', difficulty: 'hard',
    question: '¿Qué es el "concept drift" y cómo se detecta en producción?',
    options: [
      'Cuando el código del modelo contiene errores lógicos',
      'Cuando la relación estadística entre features y el target cambia con el tiempo (el modelo se vuelve obsoleto); se detecta monitoreando métricas de negocio, distribuciones de predicciones y performance en datos etiquetados recientes',
      'Un problema de red que afecta la latencia del endpoint',
      'La diferencia entre el modelo en staging y producción'
    ],
    correctIndex: 1,
    explanation: 'Concept drift: la distribución P(Y|X) cambia (ej. comportamiento de fraude evoluciona). Detección: (1) Monitorear métricas de negocio (conversion rate, tasa de falsos positivos). (2) SageMaker Model Monitor para statistical drift. (3) Feedback loops con labels reales. Estrategia: reentrenamiento periódico o continuo.',
  },

  // ─── CLF-C02: Preguntas Adicionales (Escenarios Reales) ─────────────────────
  {
    id: 'clf-011', certId: 'clf', domain: 'Cloud Concepts', difficulty: 'medium',
    question: 'Una empresa de retail quiere migrar su aplicación web on-premises a AWS. El equipo de TI está preocupado por el tiempo necesario para aprovisionar nuevos servidores durante picos de tráfico (Black Friday). ¿Qué ventaja de AWS resuelve directamente esta preocupación?',
    options: [
      'AWS garantiza que los servidores nunca fallen',
      'La elasticidad permite aumentar o reducir la capacidad de cómputo en minutos según la demanda',
      'AWS proporciona servidores físicos dedicados para cada cliente',
      'Los precios de AWS son fijos independientemente del uso'
    ],
    correctIndex: 1,
    explanation: 'La elasticidad de AWS permite escalar recursos en minutos (vs semanas en on-premises) para manejar picos de demanda como Black Friday, y luego reducirlos cuando el tráfico baja. Esto elimina la necesidad de mantener capacidad sobredimensionada todo el año para manejar picos ocasionales.',
  },
  {
    id: 'clf-012', certId: 'clf', domain: 'Security & Compliance', difficulty: 'medium',
    question: 'Una empresa quiere cumplir con regulaciones de seguridad que requieren registrar QUIÉN accedió a los recursos de AWS y CUÁNDO. ¿Qué servicio proporciona esta funcionalidad?',
    options: ['Amazon CloudWatch (monitoreo de métricas)', 'AWS CloudTrail (registro de llamadas API)', 'AWS Trusted Advisor (recomendaciones)', 'Amazon GuardDuty (detección de amenazas)'],
    correctIndex: 1,
    explanation: 'AWS CloudTrail registra todas las llamadas API en tu cuenta, incluyendo quién las hizo (identidad IAM), desde dónde (IP), cuándo y qué acción se realizó. Es el servicio clave para auditoría de seguridad y cumplimiento normativo.',
  },
  {
    id: 'clf-013', certId: 'clf', domain: 'Cloud Technology', difficulty: 'medium',
    question: 'Una startup almacena archivos multimedia en Amazon S3. Después de 6 meses, los archivos raramente se acceden pero se deben conservar por 5 años por regulación. ¿Qué solución reduce el costo de almacenamiento al mínimo?',
    options: [
      'Mantener los archivos en S3 Standard',
      'Crear una política de ciclo de vida S3 que mueva los archivos a S3 Glacier Deep Archive después de 6 meses',
      'Eliminar los archivos y guardar solo un backup en cinta física',
      'Duplicar los archivos en dos buckets S3 estándar para redundancia'
    ],
    correctIndex: 1,
    explanation: 'S3 Glacier Deep Archive es la clase de almacenamiento más económica de AWS (~$0.00099/GB/mes vs ~$0.023/GB/mes de Standard). Las Lifecycle Policies automatizan la transición de objetos cuando cumplen cierta antigüedad. Ideal para datos de cumplimiento normativo raramente accedidos.',
  },
  {
    id: 'clf-014', certId: 'clf', domain: 'Cloud Technology', difficulty: 'medium',
    question: 'Una empresa tiene su sitio web estático (HTML, CSS, JS) alojado en un servidor on-premises. Quieren reducir costos, eliminar la gestión del servidor y mejorar la disponibilidad global. ¿Qué combinación de servicios AWS es la MEJOR solución?',
    options: [
      'Amazon EC2 (servidor web) + Amazon RDS (base de datos)',
      'Amazon S3 (hosting estático) + Amazon CloudFront (CDN global)',
      'AWS Lambda + Amazon DynamoDB',
      'AWS Elastic Beanstalk + Amazon Aurora'
    ],
    correctIndex: 1,
    explanation: 'S3 Static Website Hosting permite alojar sitios web estáticos sin gestionar servidores, con alta disponibilidad y costo mínimo. CloudFront como CDN global distribuye el contenido desde edge locations cercanas a los usuarios, mejorando el rendimiento y reduciendo la latencia.',
  },
  {
    id: 'clf-015', certId: 'clf', domain: 'Billing & Pricing', difficulty: 'medium',
    question: 'Una empresa analiza su factura de AWS y descubre que está pagando instancias EC2 On-Demand para servidores de producción que llevan 2 años corriendo continuamente. ¿Qué cambio le daría el MAYOR ahorro de costos inmediato?',
    options: [
      'Migrar a instancias más pequeñas (rightsizing)',
      'Comprar Reserved Instances de 1 año para esas instancias de producción estables',
      'Migrar a Spot Instances para producción',
      'Habilitar auto-scaling para apagar instancias por la noche'
    ],
    correctIndex: 1,
    explanation: 'Reserved Instances para cargas de trabajo estables 24/7 ofrecen hasta 40-72% de descuento vs On-Demand. Si esas instancias llevan 2 años corriendo continuamente, el ROI de las RIs es inmediato. Spot es inadecuado para producción crítica (se interrumpen), y auto-scaling reduciría disponibilidad.',
  },
  {
    id: 'clf-016', certId: 'clf', domain: 'Cloud Concepts', difficulty: 'hard',
    question: 'Según el AWS Well-Architected Framework, una empresa tiene una base de datos RDS con una sola instancia sin replicas. Un fallo de hardware causó 4 horas de downtime. ¿Qué pilar del Well-Architected Framework NO se cumplió y qué solución implementar?',
    options: [
      'Performance Efficiency — migrar a Aurora Serverless',
      'Reliability — habilitar RDS Multi-AZ para failover automático en < 2 minutos',
      'Cost Optimization — usar Reserved Instances para RDS',
      'Operational Excellence — crear más runbooks de operaciones'
    ],
    correctIndex: 1,
    explanation: 'Reliability requiere eliminar Single Points of Failure (SPOF). Una instancia RDS sin Multi-AZ es un SPOF. Con Multi-AZ, AWS mantiene una réplica síncrona en otra AZ y hace failover automático en 60-120 segundos si la primaria falla, sin cambios en el connection string de la aplicación.',
  },
  {
    id: 'clf-017', certId: 'clf', domain: 'Security & Compliance', difficulty: 'hard',
    question: 'El equipo de seguridad encontró que un usuario IAM tiene permisos de AdministratorAccess y usa las mismas credenciales desde hace 3 años. ¿Cuáles son las TRES mejores prácticas de seguridad que se están violando?',
    options: [
      'No usar MFA, no rotar access keys, y tener permisos excesivos vs principio de mínimo privilegio',
      'No usar CloudTrail, no tener backup de las credenciales, y no usar VPC',
      'No usar Reserved Instances, no tener Multi-AZ, y no usar CloudFront',
      'No usar S3 versioning, no tener EC2 snapshots, y no usar Auto Scaling'
    ],
    correctIndex: 0,
    explanation: 'Las tres violaciones críticas: (1) Sin MFA: cualquiera que obtenga las credenciales tiene acceso total. (2) Access keys de 3 años sin rotación: mayor riesgo de compromiso. (3) AdministratorAccess viola el principio de mínimo privilegio — el usuario solo debe tener los permisos necesarios para su rol. AWS recomienda MFA, rotación de keys cada 90 días, y menor privilegio.',
  },
  {
    id: 'clf-018', certId: 'clf', domain: 'Cloud Technology', difficulty: 'hard',
    question: 'Una empresa quiere que su arquitectura AWS sobreviva la pérdida completa de una Availability Zone sin interrumpir el servicio. ¿Qué diseño garantiza esto?',
    options: [
      'Desplegar todo en una sola AZ con backups en S3',
      'Usar múltiples instancias EC2 en la misma AZ con ALB',
      'Desplegar instancias EC2 en mínimo 2 AZs con un ALB, Auto Scaling Group y RDS Multi-AZ',
      'Usar CloudFront y S3 exclusivamente, sin EC2'
    ],
    correctIndex: 2,
    explanation: 'Para sobrevivir la pérdida de una AZ: ALB distribuye tráfico entre AZs, ASG repone instancias en las AZs saludables, y RDS Multi-AZ hace failover automático a la AZ secundaria. Esta combinación asegura que si una AZ completa falla, el tráfico continúa sin interrupción.',
  },
  {
    id: 'clf-019', certId: 'clf', domain: 'Billing & Pricing', difficulty: 'hard',
    question: 'Una empresa usa AWS Organizations con 5 cuentas hijas. La cuenta de producción compró Reserved Instances de EC2. ¿Cómo funcionan estas RIs para las demás cuentas?',
    options: [
      'Las RIs solo aplican a la cuenta que las compró',
      'Las RIs se comparten automáticamente entre todas las cuentas de la organización via consolidated billing',
      'Las RIs deben ser transferidas manualmente a cada cuenta que las necesite',
      'Las RIs no funcionan en Organizations, solo en cuentas standalone'
    ],
    correctIndex: 1,
    explanation: 'Con Consolidated Billing en AWS Organizations, las Reserved Instances y Savings Plans se comparten automáticamente entre todas las cuentas member. Si la cuenta de producción tiene una RI de m5.large no utilizada, cualquier otra cuenta que use una m5.large On-Demand recibirá el descuento automáticamente.',
  },
  {
    id: 'clf-020', certId: 'clf', domain: 'Cloud Technology', difficulty: 'hard',
    question: 'Una empresa quiere ejecutar una tarea de procesamiento de datos que tarda 2 horas, puede ser interrumpida y reiniciada, y buscan el menor costo posible. ¿Qué opción de compra de EC2 es la MÁS económica?',
    options: [
      'On-Demand Instances',
      'Reserved Instances de 1 año',
      'Spot Instances',
      'Dedicated Hosts'
    ],
    correctIndex: 2,
    explanation: 'Spot Instances ofrecen hasta 90% de descuento vs On-Demand al usar capacidad EC2 no utilizada. Son ideales para cargas tolerantes a interrupciones como batch processing, análisis de datos, rendering y trabajos de ML que pueden usar checkpointing. Cuando AWS necesita la capacidad, la instancia se interrumpe con 2 minutos de aviso.',
  },

  // ─── AIF-C01: Preguntas Adicionales ──────────────────────────────────────────
  {
    id: 'aif-011', certId: 'aif', domain: 'Applications of Foundation Models', difficulty: 'medium',
    question: 'Una empresa de servicios financieros quiere implementar un chatbot que responda preguntas sobre sus productos usando sus propios documentos internos (PDFs, políticas). El chatbot no debe inventar información. ¿Qué arquitectura es la más apropiada con Amazon Bedrock?',
    options: [
      'Fine-tuning del modelo con todos los documentos de la empresa',
      'RAG con Amazon Bedrock Knowledge Bases: indexar documentos en vectores y recuperar contexto relevante antes de generar respuesta',
      'Crear un bot de respuestas predefinidas con Amazon Lex',
      'Usar el modelo base de Bedrock sin configuración adicional'
    ],
    correctIndex: 1,
    explanation: 'RAG con Knowledge Bases es la solución correcta: los documentos se indexan como embeddings vectoriales. Cuando el usuario pregunta, el sistema recupera los fragmentos más relevantes y los inyecta como contexto al LLM. Esto reduce alucinaciones porque el modelo genera respuestas basadas en documentos reales, y es más fácil de actualizar que fine-tuning.',
  },
  {
    id: 'aif-012', certId: 'aif', domain: 'Fundamentals of Generative AI', difficulty: 'medium',
    question: 'Un desarrollador aumenta el parámetro "temperatura" de 0.1 a 0.9 al invocar Claude en Amazon Bedrock. ¿Qué efecto tiene esto en las respuestas?',
    options: [
      'Las respuestas serán más cortas y concisas',
      'Las respuestas serán más veloces pero menos precisas',
      'Las respuestas serán más creativas y variadas pero potencialmente menos precisas para tareas factuales',
      'La temperatura no afecta las respuestas, solo el costo por token'
    ],
    correctIndex: 2,
    explanation: 'La temperatura controla la "creatividad" del modelo. Temperatura 0 = respuestas deterministas y conservadoras. Temperatura alta (0.8-1.0) = más aleatoriedad, creatividad y variedad en las respuestas, pero mayor riesgo de imprecisión factual. Para tareas como Q&A factual, usa temperatura baja. Para generación creativa de contenido, temperatura alta.',
  },
  {
    id: 'aif-013', certId: 'aif', domain: 'Guidelines for Responsible AI', difficulty: 'medium',
    question: 'Una empresa detecta que su modelo de contratación en Amazon SageMaker rechaza candidatos de ciertos grupos demográficos con mayor frecuencia que otros. ¿Qué servicio de AWS ayuda a detectar y reportar este tipo de bias?',
    options: [
      'Amazon GuardDuty (detecta amenazas de seguridad)',
      'Amazon Macie (detecta PII en S3)',
      'Amazon SageMaker Clarify (detecta bias en datos y modelos)',
      'AWS Trusted Advisor (recomendaciones de costos y seguridad)'
    ],
    correctIndex: 2,
    explanation: 'SageMaker Clarify detecta bias estadístico tanto en los datos de entrenamiento (pre-training bias) como en las predicciones del modelo (post-training bias). Genera reportes con métricas de fairness por grupos demográficos y puede identificar qué features influyen más en las predicciones (explainability).',
  },
  {
    id: 'aif-014', certId: 'aif', domain: 'Security & Governance', difficulty: 'hard',
    question: 'Una empresa healthcare implementa un chatbot con Amazon Bedrock para ayudar a pacientes. Debe bloquear respuestas que incluyan diagnósticos médicos específicos y redactar cualquier PII (nombres, números de seguro) en los logs. ¿Qué servicio de Bedrock configurar?',
    options: [
      'Amazon Macie para escanear los outputs',
      'IAM policies para restringir tipos de preguntas',
      'Guardrails for Amazon Bedrock con PII redaction y denied topics configurados',
      'AWS WAF para filtrar el tráfico HTTPS al endpoint'
    ],
    correctIndex: 2,
    explanation: 'Guardrails for Bedrock permite: (1) Denied topics: bloquear diagnósticos médicos específicos. (2) Sensitive information filters/PII redaction: enmascara automáticamente nombres, SSN, etc. en inputs y outputs. (3) Content filters para contenido dañino. Se aplica automáticamente a todas las invocaciones del modelo sin modificar el código de la aplicación.',
  },
  {
    id: 'aif-015', certId: 'aif', domain: 'AI & ML Fundamentals', difficulty: 'hard',
    question: 'Un data scientist entrena un modelo de clasificación con accuracy de 99% en el training set pero solo 62% en el test set. ¿Qué problema describe esto y qué técnicas AWS ayudan a resolverlo?',
    options: [
      'Underfitting — agregar más neuronas al modelo con SageMaker Autopilot',
      'Overfitting — usar regularización (L1/L2), dropout, o SageMaker Automatic Model Tuning con validación cruzada',
      'Data drift — usar SageMaker Model Monitor',
      'Concept drift — reentrenar el modelo con datos más recientes'
    ],
    correctIndex: 1,
    explanation: 'Overfitting ocurre cuando el modelo memoriza el training set (99% accuracy) pero no generaliza (62% en test). Soluciones: regularización L1 (Lasso) / L2 (Ridge) para penalizar complejidad, dropout en redes neuronales, early stopping, y más datos de entrenamiento. SageMaker HPO con cross-validation ayuda a encontrar hiperparámetros que eviten overfitting.',
  },
  {
    id: 'aif-016', certId: 'aif', domain: 'Applications of Foundation Models', difficulty: 'hard',
    question: 'Un equipo quiere construir un agente con Amazon Bedrock que pueda: buscar información en la web, consultar una base de datos interna y enviar emails de follow-up. ¿Qué componente de Bedrock Agents permite definir estas capacidades externas?',
    options: [
      'Knowledge Bases (solo para documentos en S3)',
      'Action Groups con OpenAPI schema que define las herramientas/APIs disponibles para el agente',
      'Model fine-tuning con ejemplos de las acciones deseadas',
      'Guardrails para definir qué acciones puede realizar el agente'
    ],
    correctIndex: 1,
    explanation: 'Action Groups en Bedrock Agents definen las herramientas/APIs que el agente puede usar. Se especifican con un schema OpenAPI (Swagger) que describe cada función disponible y sus parámetros. El agente decide qué action group invocar según la intención del usuario. Lambda implementa la lógica real de cada acción.',
  },
  {
    id: 'aif-017', certId: 'aif', domain: 'Fundamentals of Generative AI', difficulty: 'hard',
    question: '¿Cuál es la diferencia técnica entre el "context window" y los "tokens" en un LLM, y qué limitación impone el context window?',
    options: [
      'Son sinónimos: tokens y context window son lo mismo',
      'Tokens son las unidades mínimas de texto procesadas; el context window es el máximo de tokens que el modelo puede procesar en una sola invocación. Conversaciones largas que excedan el context window perderán información.',
      'El context window solo limita la longitud de la respuesta, no del input',
      'Los tokens son palabras completas; el context window es el tamaño máximo en bytes'
    ],
    correctIndex: 1,
    explanation: 'Un token ≈ 0.75 palabras en inglés (4 caracteres). El context window es el máximo total de tokens (input + output) que el modelo puede procesar. Por ejemplo, Claude 3.5 tiene 200K tokens ≈ 150K palabras ≈ 300 páginas. Si una conversación excede el context window, el modelo "olvida" el historial antiguo, lo que requiere estrategias como summarization o sliding window.',
  },

  // ─── SAA-C03: Preguntas Adicionales (Escenarios Avanzados) ──────────────────
  {
    id: 'saa-011', certId: 'saa', domain: 'Design Resilient Architectures', difficulty: 'medium',
    question: 'Una aplicación web tiene un ALB que distribuye tráfico a instancias EC2 en us-east-1a y us-east-1b. Los health checks fallan en us-east-1a. ¿Qué ocurre automáticamente?',
    options: [
      'El ALB falla completamente hasta que us-east-1a se recupere',
      'El ALB deja de enviar tráfico a instancias no saludables en us-east-1a y envía todo el tráfico a us-east-1b',
      'El ALB envía el 50% del tráfico a cada AZ independientemente del estado',
      'AWS notifica al administrador pero no toma acción automática'
    ],
    correctIndex: 1,
    explanation: 'ALB realiza health checks periódicos a todas las instancias registradas. Cuando una instancia falla (status: unhealthy), el ALB automáticamente deja de enviarle tráfico y lo redistribuye entre las instancias saludables en otras AZs. No requiere intervención manual.',
  },
  {
    id: 'saa-012', certId: 'saa', domain: 'Design Secure Architectures', difficulty: 'medium',
    question: 'Una empresa necesita que sus instancias EC2 en subnets privadas puedan acceder a S3 para descargar paquetes de software, sin usar internet ni NAT Gateway (para reducir costos). ¿Qué solución implementar?',
    options: [
      'Mover las instancias a subnets públicas con IP pública',
      'Crear un VPC Gateway Endpoint para S3',
      'Usar Direct Connect para conectar la VPC con S3',
      'Descargar los paquetes manualmente y subirlos a las instancias con SCP'
    ],
    correctIndex: 1,
    explanation: 'VPC Gateway Endpoint para S3 (y DynamoDB) es completamente gratuito y permite que recursos en subnets privadas accedan a S3 a través de la red privada de AWS, sin salir a internet ni usar NAT Gateway. Solo requiere añadir la ruta en la route table de las subnets privadas y opcionalmente una endpoint policy.',
  },
  {
    id: 'saa-013', certId: 'saa', domain: 'Design High-Performing Architectures', difficulty: 'hard',
    question: 'Una API REST tiene latencia alta porque cada request consulta una base de datos RDS MySQL. El 80% de las queries son lecturas del mismo conjunto de 500 registros de configuración que cambian raramente. ¿Cuál es la solución más efectiva?',
    options: [
      'Añadir más RDS Read Replicas para distribuir las lecturas',
      'Migrar a DynamoDB para menor latencia',
      'Implementar Amazon ElastiCache (Redis) para cachear los 500 registros; la API primero busca en caché, luego en RDS solo si cache miss',
      'Aumentar la clase de instancia de RDS'
    ],
    correctIndex: 2,
    explanation: 'ElastiCache Redis para caching de sesión/configuración reduce la latencia de milisegundos a microsegundos. Con un hit rate alto (80% de lecturas son los mismos datos), la mayoría de requests se sirven desde caché sin consultar RDS. El patrón Cache-Aside: buscar en caché → si miss, ir a RDS y poblar el caché con TTL apropiado.',
  },
  {
    id: 'saa-014', certId: 'saa', domain: 'Design Secure Architectures', difficulty: 'hard',
    question: 'Una empresa tiene múltiples cuentas AWS en Organizations. Quiere que NINGUNA cuenta pueda deshabilitar AWS GuardDuty, incluso los administradores de cada cuenta. ¿Cómo implementar esto?',
    options: [
      'IAM Policy en cada cuenta con Deny en guardduty:DeleteDetector',
      'SCP (Service Control Policy) en la OU o Root que deniegue guardduty:DeleteDetector y guardduty:DisassociateFromMasterAccount',
      'CloudWatch Event rule que reactive GuardDuty automáticamente si se deshabilita',
      'AWS Config rule que alerte cuando GuardDuty se deshabilite'
    ],
    correctIndex: 1,
    explanation: 'SCPs son los únicos controles que ni los administradores de cuentas member pueden evadir. Una SCP en el Root OU con Effect: Deny para guardduty:DeleteDetector y acciones relacionadas aplica a TODA la organización. Las IAM policies solo funcionan dentro de una cuenta; un admin puede modificarlas.',
  },
  {
    id: 'saa-015', certId: 'saa', domain: 'Design Cost-Optimized Architectures', difficulty: 'hard',
    question: 'Una empresa tiene un pipeline de análisis de datos que procesa 10TB de logs de S3 diariamente usando instancias EC2. El proceso tarda 4 horas y puede reiniciarse desde checkpoints. Los costos de EC2 On-Demand son muy altos. ¿Cuál es la solución más económica?',
    options: [
      'Migrar a Reserved Instances de 3 años para el pipeline',
      'Usar AWS Spot Fleet con diversificación de tipos de instancia y estrategia de Spot más barato',
      'Reducir la frecuencia del procesamiento a semanal',
      'Usar Lambda para reemplazar EC2 en el procesamiento'
    ],
    correctIndex: 1,
    explanation: 'Spot Fleet con múltiples tipos de instancia (diversificación) maximiza la disponibilidad de Spot mientras minimiza el costo (hasta 90% menos que On-Demand). Con checkpointing cada hora, si una instancia Spot es interrumpida, el proceso reinicia desde el último checkpoint con pérdida mínima de trabajo. Esta es la arquitectura estándar para batch processing en AWS.',
  },
  {
    id: 'saa-016', certId: 'saa', domain: 'Design Resilient Architectures', difficulty: 'hard',
    question: 'Una empresa de e-commerce necesita una base de datos que: soporte 1 millón de operaciones de escritura por segundo, escale horizontalmente, tenga latencia de milisegundos, y funcione globalmente con multi-master. ¿Qué servicio AWS cumple todos estos requisitos?',
    options: [
      'Amazon RDS MySQL con Multi-AZ y Read Replicas',
      'Amazon Aurora con Aurora Global Database',
      'Amazon DynamoDB Global Tables con modo On-Demand',
      'Amazon Redshift con Redshift Spectrum'
    ],
    correctIndex: 2,
    explanation: 'DynamoDB Global Tables: (1) Escala horizontal ilimitada — soporta millones de operaciones/segundo. (2) Single-digit ms latency — DynamoDB puede lograrlo; Aurora no puede para ese volumen. (3) Multi-master multi-región — Global Tables permite escrituras en cualquier región. (4) On-Demand elimina la gestión de capacidad. RDS/Aurora no escala a ese nivel de escrituras.',
  },
  {
    id: 'saa-017', certId: 'saa', domain: 'Design High-Performing Architectures', difficulty: 'hard',
    question: 'Una empresa de medios quiere distribuir contenido de video bajo demanda a usuarios globales con mínima latencia. El contenido es estático una vez subido. ¿Cuál es la arquitectura AWS más eficiente?',
    options: [
      'EC2 en múltiples regiones con Route 53 latency-based routing',
      'S3 en us-east-1 + CloudFront con comportamientos de caché por tipo de archivo',
      'ALB con instancias EC2 distribuyendo los videos en streaming',
      'Direct Connect desde cada región con S3 Transfer Acceleration'
    ],
    correctIndex: 1,
    explanation: 'S3 + CloudFront es la arquitectura estándar para distribución global de contenido estático: S3 almacena el video (durabilidad 11 nines, bajo costo), CloudFront cachea el contenido en 400+ edge locations globalmente. El usuario descarga desde el edge location más cercano. Sin servidores que gestionar, escala automáticamente y tiene TTL configurables para maximizar el cache hit rate.',
  },

  // ─── DVA-C02: Preguntas Adicionales ──────────────────────────────────────────
  {
    id: 'dva-011', certId: 'dva', domain: 'Development with AWS Services', difficulty: 'medium',
    question: 'Una función Lambda necesita acceder a un secreto de base de datos en AWS Secrets Manager. El equipo nota que cada invocación hace una llamada a Secrets Manager, lo que añade latencia. ¿Cuál es la mejor práctica para optimizar esto?',
    options: [
      'Hardcodear el secreto en las variables de entorno de Lambda',
      'Inicializar el cliente de Secrets Manager y cachear el secreto fuera del handler (en el initialization code), usando lru_cache o una variable global',
      'Llamar a Secrets Manager dentro del handler en cada invocación',
      'Usar Parameter Store en lugar de Secrets Manager para menor latencia'
    ],
    correctIndex: 1,
    explanation: 'El código fuera del handler de Lambda se ejecuta UNA VEZ durante el cold start y se reutiliza en invocaciones calientes (warm). Cachear el secreto en una variable global + lru_cache significa que solo se llama a Secrets Manager en el cold start o cuando el caché expira. Esto reduce la latencia y el número de llamadas a Secrets Manager.',
  },
  {
    id: 'dva-012', certId: 'dva', domain: 'Deployment', difficulty: 'medium',
    question: 'Un equipo usa CodeDeploy para desplegar una nueva versión de su aplicación en EC2. Quieren que el deployment se detenga automáticamente y haga rollback si el porcentaje de instancias con errores supera el 20%. ¿Qué configurar?',
    options: [
      'Crear un CloudWatch Alarm que termine las instancias con errores',
      'Configurar un Deployment Group con Alarm-based rollback usando CloudWatch alarms en las métricas de error',
      'Usar Blue/Green deployment que siempre crea un ambiente nuevo',
      'Añadir un hook AfterInstall que verifique los errores manualmente'
    ],
    correctIndex: 1,
    explanation: 'CodeDeploy soporta automatic rollback basado en CloudWatch Alarms. Configuras una alarma que se dispara si las métricas de error (ej. HTTP 5xx rate > 20%) superan el umbral. CodeDeploy detecta que la alarma se disparó durante el deployment y hace rollback automático a la versión anterior.',
  },
  {
    id: 'dva-013', certId: 'dva', domain: 'Security', difficulty: 'hard',
    question: 'Una función Lambda en una VPC necesita llamar a la API de DynamoDB y a un servicio externo en internet. El equipo de seguridad prohíbe que la Lambda tenga acceso directo a internet. ¿Cuál es la configuración de red correcta?',
    options: [
      'Colocar Lambda en una subred pública con IP pública directa',
      'Lambda en subred privada + VPC Gateway Endpoint para DynamoDB (gratuito) + NAT Gateway para el servicio externo',
      'Lambda fuera de VPC para que pueda acceder a todo sin restricciones',
      'Lambda en subred privada + Interface Endpoint para DynamoDB + VPN para el servicio externo'
    ],
    correctIndex: 1,
    explanation: 'Arquitectura correcta: Gateway Endpoint para DynamoDB (tráfico nunca sale de la red AWS, es gratuito). NAT Gateway en subred pública para el tráfico a internet (el servicio externo). Lambda en subred privada. Security Group de Lambda permite outbound a ambos destinos. Esta configuración cumple la restricción de seguridad y minimiza costos.',
  },
  {
    id: 'dva-014', certId: 'dva', domain: 'Development with AWS Services', difficulty: 'hard',
    question: 'Una aplicación usa DynamoDB en modo provisioned con 100 WCU. Durante picos cortos, la aplicación experimenta ProvisionedThroughputExceededException. El patrón de escritura tiene bursts impredecibles pero el promedio diario está dentro de los 100 WCU. ¿Cuál es la solución más económica sin cambiar a On-Demand?',
    options: [
      'Aumentar las WCU a 500 para cubrir los picos',
      'Cambiar a DynamoDB On-Demand (más caro para uso predecible)',
      'Implementar exponential backoff con jitter en el cliente y usar SQS como buffer para suavizar los picos de escritura',
      'Distribuir las escrituras en múltiples tablas DynamoDB'
    ],
    correctIndex: 2,
    explanation: 'La solución correcta combina: (1) SQS como buffer — las escrituras se encolan en SQS, una Lambda lee a velocidad constante (dentro de las 100 WCU). (2) Exponential backoff con jitter — reintentos con espera exponencial + aleatoriedad para evitar thundering herd. Esto maneja los picos sin pagar por capacidad extra o On-Demand innecesariamente.',
  },
  {
    id: 'dva-015', certId: 'dva', domain: 'Troubleshooting & Optimization', difficulty: 'hard',
    question: 'Una función Lambda tiene 1-2 segundos de cold start que es inaceptable para una API REST de producción con SLA de latencia < 200ms. La función usa Java 11. ¿Cuál es la solución más efectiva?',
    options: [
      'Aumentar la memoria de Lambda a 10GB',
      'Habilitar Lambda SnapStart para Java 11 (o superior)',
      'Migrar el código de Java a Python para evitar el JVM cold start',
      'Usar Provisioned Concurrency para mantener instancias calientes'
    ],
    correctIndex: 1,
    explanation: 'Lambda SnapStart (Java 11+) toma un snapshot del estado inicializado de la función (JVM + código cargado) y lo reutiliza en nuevas ejecuciones. Reduce el cold start de Java de 1-2 segundos a < 100ms. Provisioned Concurrency también funciona pero tiene costo continuo incluso sin invocaciones. SnapStart es más económico para funciones Java.',
  },

  // ─── SCS-C02: Preguntas Adicionales ──────────────────────────────────────────
  {
    id: 'scs-011', certId: 'scs', domain: 'Threat Detection & Incident Response', difficulty: 'medium',
    question: 'GuardDuty generó el finding "UnauthorizedAccess:EC2/SSHBruteForce" en una instancia de producción. ¿Cuál es la secuencia correcta de respuesta?',
    options: [
      'Ignorar si la instancia no muestra signos de compromiso y monitorear',
      'Terminar la instancia inmediatamente para detener el ataque',
      'Aislar la instancia (nuevo SG que bloquee tráfico) → crear snapshot forense → investigar logs → determinar si hubo compromiso → remediar',
      'Cambiar la contraseña SSH de la instancia'
    ],
    correctIndex: 2,
    explanation: 'Proceso de IR: Contain → Collect Evidence → Analyze → Remediate. (1) Aísla: nuevo SG vacío previene más actividad maliciosa sin perder la instancia. (2) Snapshot EBS para análisis forense posterior. (3) Analiza VPC Flow Logs, CloudTrail, OS logs para determinar si el ataque tuvo éxito. (4) Remediar según hallazgos. Nunca terminar inmediatamente — destruye evidencia.',
  },
  {
    id: 'scs-012', certId: 'scs', domain: 'Data Protection', difficulty: 'hard',
    question: 'Una empresa necesita cifrar datos antes de enviarlos a S3 usando una clave KMS. Por regulación, la clave NUNCA debe salir del HSM de la empresa (no el de AWS). ¿Qué solución cumple este requisito?',
    options: [
      'SSE-S3 (Server-Side Encryption con clave gestionada por AWS)',
      'SSE-KMS con AWS Managed Keys',
      'SSE-KMS con Customer Managed Keys (CMK)',
      'SSE-C (Customer-Provided Keys) o cifrado en el cliente con AWS Encryption SDK usando su propio HSM'
    ],
    correctIndex: 3,
    explanation: 'Si la clave NUNCA debe salir del HSM de la empresa: SSE-C (la empresa envía la clave a AWS en cada request, pero AWS no la almacena) o Client-side encryption con AWS Encryption SDK (cifrar antes de enviar a S3, la clave nunca va a AWS). CloudHSM de AWS también sería válido si el HSM es de la empresa en AWS, pero el enunciado dice el HSM de la empresa, sugiriendo on-premises.',
  },
  {
    id: 'scs-013', certId: 'scs', domain: 'Identity & Access Management', difficulty: 'hard',
    question: 'Un usuario IAM en la Cuenta A necesita acceder a un bucket S3 en la Cuenta B. El administrador de la Cuenta A le dio permiso, pero el bucket sigue siendo inaccesible. ¿Cuál es el problema más probable?',
    options: [
      'No se puede acceder a S3 cross-account por diseño de AWS',
      'La política del bucket S3 en la Cuenta B no tiene una Allow para la Cuenta A o el usuario específico',
      'El usuario IAM no tiene MFA habilitado',
      'S3 requiere VPC Endpoints para acceso cross-account'
    ],
    correctIndex: 1,
    explanation: 'Para acceso cross-account a S3, AMBAS políticas deben permitirlo: (1) Identity policy del usuario en la Cuenta A debe tener s3:GetObject para el bucket de B. (2) Bucket policy en la Cuenta B debe explícitamente permitir el acceso desde la Cuenta A o el principal específico. Si falta cualquiera de las dos, el acceso se deniega.',
  },
  {
    id: 'scs-014', certId: 'scs', domain: 'Security Logging & Monitoring', difficulty: 'hard',
    question: 'Un atacante obtuvo acceso temporal a la consola AWS y eliminó todos los logs de CloudTrail. ¿Qué configuración PREVENTIVA habría impedido esto?',
    options: [
      'Habilitar MFA Delete en CloudTrail (no existe esta funcionalidad)',
      'CloudTrail con destino a un bucket S3 de una cuenta separada de logging con S3 Object Lock (WORM)',
      'Usar CloudWatch Logs en lugar de S3 para almacenar los logs de CloudTrail',
      'Configurar una SCP que deniegue cloudtrail:DeleteTrail'
    ],
    correctIndex: 1,
    explanation: 'La defensa en profundidad: (1) Bucket S3 en cuenta de logging separada — el atacante comprometió la cuenta A, pero no tiene acceso a la cuenta de logging. (2) S3 Object Lock en modo WORM (Write Once Read Many) — incluso el root de la cuenta de logging no puede modificar/eliminar los objetos dentro del período de retención configurado.',
  },

  // ─── DOP-C02: Preguntas Adicionales ──────────────────────────────────────────
  {
    id: 'dop-011', certId: 'dop', domain: 'SDLC Automation', difficulty: 'medium',
    question: 'Un equipo DevOps quiere que cada PR a la rama main dispare automáticamente: (1) Análisis de seguridad estático con CodeGuru, (2) Tests unitarios en CodeBuild, y (3) Despliegue a staging si los tests pasan. ¿Qué servicio orquesta este flujo?',
    options: [
      'AWS Lambda con triggers de GitHub',
      'Amazon CodePipeline con múltiples stages y acciones paralelas/secuenciales',
      'AWS CloudFormation StackSets',
      'Amazon EventBridge con reglas de GitHub'
    ],
    correctIndex: 1,
    explanation: 'CodePipeline orquesta el SDLC completo: Source stage (CodeCommit/GitHub) → Security stage (CodeGuru Reviewer) + Build stage (CodeBuild tests en paralelo) → Deploy stage (CodeDeploy a staging, solo si los stages anteriores pasan). Las acciones pueden ser secuenciales o paralelas dentro de un stage.',
  },
  {
    id: 'dop-012', certId: 'dop', domain: 'Configuration Management & IaC', difficulty: 'hard',
    question: 'Un equipo actualizó un CloudFormation stack de producción y accidentalmente eliminó un Security Group crítico. ¿Cómo prevenir esto en el futuro?',
    options: [
      'Hacer un backup manual del template antes de cada actualización',
      'Usar Stack Policy que impida reemplazar o eliminar el Security Group + Change Sets para revisar cambios antes de aplicar',
      'Usar CloudTrail para revertir el cambio manualmente',
      'Marcar el Security Group con un tag "doNotDelete" en AWS'
    ],
    correctIndex: 1,
    explanation: 'Stack Policies en CloudFormation permiten definir qué recursos NO pueden ser modificados o eliminados (ej: {"Effect": "Deny", "Principal": "*", "Action": "Update:Delete", "Resource": "LogicalResourceId/CriticalSecurityGroup"}). Change Sets permiten visualizar exactamente qué cambios se aplicarán antes de ejecutarlos, evitando sorpresas destructivas.',
  },
  {
    id: 'dop-013', certId: 'dop', domain: 'Monitoring & Logging', difficulty: 'hard',
    question: 'Un microservicio tiene alta latencia intermitente. Los logs muestran que el problema ocurre en el 2% de los requests. ¿Qué herramienta AWS permite identificar EXACTAMENTE qué llamada (DynamoDB, S3, otro servicio) introduce el cuello de botella en esos requests específicos?',
    options: [
      'CloudWatch Metrics con percentile statistics (p99)',
      'AWS X-Ray: tracing distribuido que captura la duración de cada segmento (DynamoDB, S3, etc.) por request individual',
      'CloudWatch Logs Insights con queries de latencia',
      'VPC Flow Logs para analizar el tráfico de red'
    ],
    correctIndex: 1,
    explanation: 'X-Ray captura trazas de requests individuales a través de todos los servicios. Puedes filtrar trazas con latencia alta (>p95) y ver exactamente en qué segmento (Lambda, DynamoDB GetItem, S3 GetObject) se gasta el tiempo. Incluso muestra "AWS service time" vs "application time" por llamada. CloudWatch Metrics solo muestra promedios agregados.',
  },

  // ─── SOA-C02: Preguntas Adicionales ──────────────────────────────────────────
  {
    id: 'soa-011', certId: 'soa', domain: 'Monitoring & Reporting', difficulty: 'medium',
    question: 'Un SysAdmin configura una CloudWatch Alarm para CPU > 80% en una instancia EC2, pero la alarma nunca se dispara aunque el servidor está lento. Al investigar, descubre que la CPU del OS está al 30% pero la memoria al 95%. ¿Cuál es el problema?',
    options: [
      'La alarma de CloudWatch no funciona para instancias EC2',
      'Las métricas de memoria no se reportan por default — requieren el CloudWatch Agent instalado en la instancia',
      'El umbral del 80% es demasiado alto y debe ajustarse',
      'CloudWatch solo monitorea disco, no CPU ni memoria'
    ],
    correctIndex: 1,
    explanation: 'CloudWatch recopila métricas de hipervisor por defecto (CPU, red, disco I/O) pero NO puede ver dentro del OS. Memoria RAM, swap, disco utilizado (vs disponible), procesos del OS — todas estas métricas requieren el CloudWatch Agent instalado dentro de la instancia. El agente las publica como custom metrics en el namespace CWAgent.',
  },
  {
    id: 'soa-012', certId: 'soa', domain: 'Deployment & Provisioning', difficulty: 'hard',
    question: 'Un equipo de SysOps detectó que varias instancias EC2 tienen configuraciones que difieren del CloudFormation template (alguien hizo cambios manuales). ¿Cómo detectar y remediar este "configuration drift"?',
    options: [
      'Terminar todas las instancias y relanzarlas desde el template',
      'CloudFormation Drift Detection identifica los recursos con configuración diferente al template; luego usar Change Sets o Import para realinear',
      'AWS Config con rule para verificar que las instancias coinciden con el template',
      'AWS Systems Manager Session Manager para verificar manualmente cada instancia'
    ],
    correctIndex: 1,
    explanation: 'CloudFormation Drift Detection compara el estado actual del recurso con el estado esperado del template. Muestra las propiedades específicas que difieren. Para remediar: (1) Si el cambio manual es incorrecto → actualizar el recurso para volver al estado del template. (2) Si el cambio manual es correcto → actualizar el template para reflejar la nueva configuración deseada.',
  },

  // ─── DEA-C01: Preguntas Adicionales ──────────────────────────────────────────
  {
    id: 'dea-011', certId: 'dea', domain: 'Data Ingestion & Transformation', difficulty: 'medium',
    question: 'Un sistema de IoT genera 50,000 eventos por segundo que deben almacenarse en S3 en formato Parquet y estar disponibles en Amazon Redshift para análisis casi en tiempo real (latencia máxima 5 minutos). ¿Qué arquitectura usar?',
    options: [
      'Escribir directamente a Redshift desde los dispositivos IoT',
      'IoT → Kinesis Data Firehose (transformación a Parquet con Lambda + buffer de 5 min) → S3 → Redshift Spectrum para queries',
      'IoT → SQS → Lambda → S3 (CSV) → Glue ETL → Redshift',
      'IoT → SNS → múltiples consumidores Lambda que escriben a S3 y Redshift en paralelo'
    ],
    correctIndex: 1,
    explanation: 'Kinesis Firehose es la solución ideal: ingesta 50K eventos/seg, transforma a Parquet con Lambda, y entrega a S3 con buffer de 5 minutos (cumple el SLA). Redshift Spectrum puede consultar los datos en S3 directamente sin importarlos, dando análisis near-real-time. No requiere gestión de código de consumer ni infraestructura adicional.',
  },
  {
    id: 'dea-012', certId: 'dea', domain: 'Storage & Data Management', difficulty: 'hard',
    question: 'Un data lake en S3 tiene consultas Athena que escanean 5TB por query y cuestan $25 cada una. El equipo de analytics ejecuta 100 queries diarias. ¿Qué combinación de cambios tiene el MAYOR impacto en reducir el costo de Athena?',
    options: [
      'Aumentar el tamaño de la instancia del cluster Athena (Athena es serverless, no tiene cluster)',
      'Convertir datos de CSV a Parquet (70-85% menos datos escaneados) + particionamiento por fecha (solo escanea particiones del filtro WHERE)',
      'Comprar Reserved Capacity para Athena',
      'Reducir el número de queries ejecutando solo las más importantes'
    ],
    correctIndex: 1,
    explanation: 'Parquet es columnar y comprimido: si solo necesitas 5 columnas de 100, Athena solo lee esas 5 columnas. Particionamiento: WHERE date = \'2024-01\' escanea solo esa partición (ej. 15GB) en lugar de los 5TB totales. Resultado típico: 95-99% menos datos escaneados = 95-99% menos costo. De $2500/día a potencialmente $25/día.',
  },

  // ─── MLA-C01: Preguntas Adicionales ──────────────────────────────────────────
  {
    id: 'mla-011', certId: 'mla', domain: 'Data Preparation', difficulty: 'medium',
    question: 'Un equipo de ML nota que su modelo tiene buen rendimiento en training pero pobre en producción. Al investigar, descubren que el feature "precio_promedio" se calcula como la media del training set cuando es NULL en training, pero se usa 0 en producción. ¿Cómo llamar a este problema y cómo evitarlo?',
    options: [
      'Overfitting — añadir regularización al modelo',
      'Training-Serving Skew — usar SageMaker Feature Store para garantizar la misma lógica de transformación en training y serving',
      'Data drift — usar SageMaker Model Monitor para detectar cambios en la distribución',
      'Underfitting — entrenar por más épocas'
    ],
    correctIndex: 1,
    explanation: 'Training-Serving Skew ocurre cuando los datos se procesan diferente entre entrenamiento e inferencia. Feature Store garantiza consistencia: los mismos features calculados de la misma forma se usan en ambos contextos. También es buena práctica compartir el código de transformación entre el pipeline de training y el de serving.',
  },
  {
    id: 'mla-012', certId: 'mla', domain: 'Deployment & Inference', difficulty: 'hard',
    question: 'Un modelo SageMaker en producción necesita servir predicciones para 1 millón de solicitudes diarias de forma transaccional (cada una independiente, latencia < 50ms) Y también hacer predicciones sobre un dataset de 100 millones de registros históricos overnight. ¿Cómo configurar los endpoints?',
    options: [
      'Un solo endpoint real-time para ambos casos de uso',
      'Real-time Endpoint (con auto-scaling para las 1M solicitudes diarias) + Batch Transform Job (para los 100M registros overnight)',
      'Dos endpoints real-time en paralelo para mejor rendimiento',
      'Lambda + modelo en contenedor para tiempo real; Glue para el procesamiento batch'
    ],
    correctIndex: 1,
    explanation: 'Dos modos distintos para dos patrones distintos: Real-time Endpoint para solicitudes transaccionales (bajo latencia, auto-scaling). Batch Transform para el dataset masivo overnight (procesa millones de registros eficientemente en paralelo, cobra solo mientras dura el job). Usar un endpoint real-time para 100M registros sería costoso e ineficiente.',
  },

  // ─── SAP-C02: Preguntas Adicionales ──────────────────────────────────────────
  {
    id: 'sap-011', certId: 'sap', domain: 'Design for Organizational Complexity', difficulty: 'hard',
    question: 'Una empresa enterprise tiene 200 cuentas AWS. La cuenta de networking centraliza Transit Gateway y Direct Connect. Los equipos de desarrollo necesitan crear VPCs que automáticamente se conecten al TGW central. ¿Cómo automatizar esto a escala?',
    options: [
      'Enviar un ticket al equipo de red para cada nueva VPC',
      'AWS Service Catalog: el equipo de red publica un producto CloudFormation que crea la VPC + TGW attachment automáticamente; los equipos lo consumen con self-service',
      'Dar a todos los equipos permisos de administrador en la cuenta de networking',
      'Usar AWS Config para detectar VPCs sin TGW attachment y notificar al equipo'
    ],
    correctIndex: 1,
    explanation: 'Service Catalog permite que el equipo de red (plataforma) defina un "producto" aprobado (template CloudFormation) que crea la VPC con configuración estándar, TGW attachment, DNS options, etc. Los equipos de dev consumen el producto vía self-service sin necesitar permisos directos en la cuenta de networking. Governance + autonomía.',
  },
  {
    id: 'sap-012', certId: 'sap', domain: 'Design New Solutions', difficulty: 'hard',
    question: 'Una plataforma de trading financiero requiere RTO < 1 minuto y RPO < 5 segundos globalmente. Actualmente usa Aurora MySQL single-region. ¿Qué arquitectura de base de datos cumple estos requisitos?',
    options: [
      'Aurora MySQL Multi-AZ (misma región, RTO ~30 segundos)',
      'Aurora Global Database con write forwarding deshabilitado, automated managed planned failover < 1 minuto',
      'RDS PostgreSQL con Read Replicas cross-region',
      'DynamoDB Global Tables (no es un motor relacional compatible con el sistema actual)'
    ],
    correctIndex: 1,
    explanation: 'Aurora Global Database: replicación con latencia < 1 segundo entre regiones (cumple RPO < 5s). Managed planned failover promueve la región secundaria a primaria en < 1 minuto (cumple RTO < 1 min). La región secundaria puede recibir tráfico de lectura mientras es standby. Es la única solución Aurora que cumple ambos requisitos.',
  },

  // ─── ANS-C01: Preguntas Adicionales ──────────────────────────────────────────
  {
    id: 'ans-011', certId: 'ans', domain: 'Network Design', difficulty: 'hard',
    question: 'Una empresa tiene 30 VPCs y quiere que todas puedan comunicarse entre sí, con on-premises via Direct Connect, y que el tráfico entre VPCs pase por un Network Firewall central para inspección. ¿Cómo diseñar esto con TGW?',
    options: [
      'VPC Peering entre todas las VPCs + Network Firewall en cada VPC',
      'Transit Gateway + 3 route tables (Spoke-RT, Firewall-RT, OnPrem-RT) + Inspection VPC con Network Firewall + appliance mode habilitado en el attachment de inspección',
      'Direct Connect Gateway + Network Firewall distribuido en cada AZ',
      'AWS Network Firewall gestionado por AWS automáticamente sin TGW'
    ],
    correctIndex: 1,
    explanation: 'Arquitectura TGW + Inspection VPC: (1) Spoke VPCs asociadas a Spoke-RT con ruta default → TGW (no tiene rutas directas entre spokes). (2) Inspection VPC con Network Firewall, asociada a Firewall-RT. (3) Spoke-RT: default → Inspection VPC. Firewall-RT: rutas a cada Spoke VPC. (4) Appliance mode ON para mantener flujos simétricos en el NW Firewall.',
  },
  {
    id: 'ans-012', certId: 'ans', domain: 'Network Implementation', difficulty: 'hard',
    question: 'Tienes Direct Connect activo/pasivo: DX-1 (principal) y DX-2 (failover). Quieres que el tráfico de regreso desde AWS use preferentemente DX-1. ¿Qué técnica BGP implementas en los anuncios desde AWS hacia tu red?',
    options: [
      'Configurar Local Preference más alto en DX-1 para tráfico entrante a AWS',
      'Configurar MED (Multi-Exit Discriminator) más bajo en DX-1 — AWS prefiere el MED más bajo para enviar tráfico de vuelta',
      'AS-PATH prepending en DX-1 para que sea menos preferido',
      'BGP communities 7224:9300 en DX-2 para desactivarlo'
    ],
    correctIndex: 1,
    explanation: 'Para tráfico SALIENTE de AWS hacia on-prem (outbound de AWS = inbound a tu red): AWS usa sus tablas de routing BGP. MED más bajo en DX-1 hace que AWS lo prefiera para enviar tráfico de vuelta. MED es sugerencia que das a tu AS neighbor (AWS) sobre cuál enlace preferir para tráfico entrante a tu red.',
  },

  // ─── MLS-C01: Preguntas Adicionales ──────────────────────────────────────────
  {
    id: 'mls-011', certId: 'mls', domain: 'Modeling', difficulty: 'hard',
    question: 'Un modelo XGBoost tiene AUC-ROC de 0.92 en validación pero 0.71 en producción después de 3 meses. ¿Cuál es la causa más probable y qué solución implementar en AWS?',
    options: [
      'El modelo tiene un bug — reescribir el código de entrenamiento',
      'Concept drift o data drift — implementar SageMaker Model Monitor para detección continua + retrain pipeline automático con datos recientes',
      'El dataset de validación era incorrecto — hacer más validación manual',
      'XGBoost no es adecuado para datos en producción, migrar a redes neuronales'
    ],
    correctIndex: 1,
    explanation: 'La degradación gradual (92% → 71% en 3 meses) es un síntoma clásico de concept drift o data drift: la distribución de los datos reales cambió vs el training set. Solución: SageMaker Model Monitor crea baselines y detecta estadísticamente cuándo la distribución de features cambia. Al detectar drift, dispara un pipeline de reentrenamiento con datos recientes vía EventBridge.',
  },
  {
    id: 'mls-012', certId: 'mls', domain: 'ML Implementation & Operations', difficulty: 'hard',
    question: 'Un modelo de deep learning en PyTorch necesita entrenarse con un dataset de 100GB. El entrenamiento en una sola instancia ml.p3.2xlarge tarda 48 horas. ¿Cómo reducir el tiempo a ~6 horas?',
    options: [
      'Usar una instancia más grande: ml.p3.16xlarge (8x más GPU)',
      'Distributed training con SageMaker Data Parallelism Library en 8 instancias ml.p3.2xlarge',
      'Compilar el modelo con SageMaker Neo para mayor velocidad de inferencia (no ayuda en training)',
      'Reducir el dataset a 12.5GB para que el training sea 8x más rápido'
    ],
    correctIndex: 1,
    explanation: 'SageMaker Distributed Data Parallelism (SMDDP) divide el dataset entre 8 instancias. Cada GPU procesa 1/8 del batch, calcula gradientes, los sincroniza con AllReduce eficiente entre GPUs. Resultado aproximado: 8x más rápido (48h → ~6h). SMDDP implementa AllReduce optimizado para AWS Network con menor overhead vs PyTorch DDP estándar.',
  },

  // ── ANS-C01 additional questions ──────────────────────────────────────────
  {
    id: 'ans-013',
    certId: 'ans',
    domain: 'Network Design',
    difficulty: 'hard',
    question: 'Una empresa necesita conectar 50 VPCs en diferentes regiones con enrutamiento centralizado y políticas de seguridad uniformes. ¿Cuál es la arquitectura más escalable?',
    options: [
      'VPC Peering mesh entre todas las VPCs con tablas de ruta manuales',
      'AWS Transit Gateway con peering entre regiones y adjuntos de VPC en cada región',
      'AWS Site-to-Site VPN entre cada par de VPCs usando instancias EC2 como concentradores',
      'AWS Direct Connect con conexiones dedicadas a cada VPC individualmente'
    ],
    correctIndex: 1,
    explanation: 'Transit Gateway (TGW) actúa como hub centralizado. El TGW Peering entre regiones extiende la conectividad globalmente. Con 50 VPCs, el peering mesh requeriría n(n-1)/2 = 1225 conexiones de peering, totalmente inmanejable. TGW escala a miles de adjuntos con una sola tabla de rutas centralizada.',
  },
  {
    id: 'ans-014',
    certId: 'ans',
    domain: 'Hybrid Connectivity',
    difficulty: 'hard',
    question: 'Tiene Direct Connect con un Virtual Interface público y privado. El tráfico hacia S3 desde on-premises está tomando la ruta pública de Internet en lugar de Direct Connect. ¿Qué debe configurar?',
    options: [
      'Agregar una ruta estática en el router on-premises apuntando al prefijo de S3 via Direct Connect',
      'Crear un VPC Endpoint Gateway para S3 y anunciar el prefijo via BGP en el Public VIF',
      'Migrar a un Virtual Interface privado y usar un VPC Gateway Endpoint para S3',
      'Configurar AWS Global Accelerator para enrutar tráfico S3 por la red de AWS'
    ],
    correctIndex: 1,
    explanation: 'El Public VIF anuncia prefijos públicos de AWS incluyendo S3. Debe verificar que su router on-premises recibe y prefiere esas rutas BGP sobre las rutas de Internet. AWS anuncia automáticamente prefijos de servicios públicos (incluyendo S3) via el Public VIF — si el tráfico va por Internet, el problema es que el router no está usando esas rutas BGP recibidas.',
  },
  {
    id: 'ans-015',
    certId: 'ans',
    domain: 'Network Security',
    difficulty: 'medium',
    question: 'Necesita inspeccionar todo el tráfico Este-Oeste entre VPCs y Norte-Sur hacia Internet en una arquitectura hub-and-spoke. ¿Cuál es el diseño correcto?',
    options: [
      'Desplegar Network Firewall en cada VPC spoke y usar NACLs para el tráfico Este-Oeste',
      'Desplegar AWS Network Firewall en una VPC de inspección centralizada adjunta al Transit Gateway con rutas de retorno',
      'Usar Security Groups en modo stateful en cada instancia para inspeccionar el tráfico',
      'Configurar GuardDuty con VPC Flow Logs para detectar tráfico malicioso automáticamente'
    ],
    correctIndex: 1,
    explanation: 'La arquitectura de inspección centralizada usa una VPC dedicada con AWS Network Firewall. El TGW enruta todo el tráfico a través de esta VPC antes de llegar al destino (appliance mode en TGW para flujos simétricos). Esto permite una política de seguridad uniforme sin duplicar firewalls en cada spoke.',
  },
  {
    id: 'ans-016',
    certId: 'ans',
    domain: 'DNS and Content Delivery',
    difficulty: 'hard',
    question: 'Una aplicación global necesita enrutar usuarios al endpoint más saludable y con menor latencia entre 4 regiones AWS. ¿Qué combinación de Route 53 policies usar?',
    options: [
      'Simple routing con un registro A multi-valor',
      'Latency routing con health checks en cada endpoint regional',
      'Geolocation routing con failover a us-east-1 como región primaria global',
      'Weighted routing con pesos iguales para distribución uniforme'
    ],
    correctIndex: 1,
    explanation: 'Latency-based routing mide la latencia entre el resolvedor del usuario y cada región AWS, devolviendo el endpoint más cercano en términos de latencia de red. Los health checks asociados excluyen endpoints no saludables automáticamente. Esta combinación (latency + health checks) es el estándar para aplicaciones globales activo-activo.',
  },
  {
    id: 'ans-017',
    certId: 'ans',
    domain: 'Network Performance',
    difficulty: 'medium',
    question: 'Su aplicación necesita transferir 5TB diarios entre us-east-1 y eu-west-1 con máximo ancho de banda y mínima latencia. ¿Qué solución AWS utiliza la red troncal global de AWS?',
    options: [
      'S3 Transfer Acceleration con CloudFront edge locations',
      'AWS Global Accelerator con endpoints en ambas regiones',
      'VPN Site-to-Site con IKEv2 y múltiples túneles ECMP',
      'Direct Connect con conexión hosted de 10Gbps'
    ],
    correctIndex: 1,
    explanation: 'AWS Global Accelerator usa la red troncal global de AWS (no el Internet público) para enrutar tráfico. Los anycast IPs permiten que los usuarios entren a la red AWS en el edge más cercano, luego el tráfico viaja internamente con menor latencia y jitter que Internet. Para transferencias inter-región, Global Accelerator mejora significativamente el throughput efectivo.',
  },
  {
    id: 'ans-018',
    certId: 'ans',
    domain: 'VPC Design',
    difficulty: 'hard',
    question: 'Tiene una VPC con subnets privadas que necesita acceso saliente a Internet sin exponer IPs privadas, y también necesita acceso privado a servicios AWS sin pasar por Internet. ¿Cuál es la configuración correcta?',
    options: [
      'NAT Gateway en subnet pública + VPC Endpoints para servicios AWS en subnets privadas',
      'Internet Gateway + Security Groups restrictivos para controlar el tráfico de salida',
      'NAT Instance en subnet pública con IP Elástica + rutas en tabla de rutas privada',
      'VPC Peering a una VPC con Internet Gateway + VPC Endpoints en la VPC origen'
    ],
    correctIndex: 0,
    explanation: 'NAT Gateway permite tráfico saliente IPv4 sin exponer las IPs privadas (SNAT). Los VPC Interface Endpoints (PrivateLink) y Gateway Endpoints (S3/DynamoDB) mantienen el tráfico hacia servicios AWS dentro de la red de AWS sin pasar por el NAT Gateway, reduciendo costos y latencia. Esta es la arquitectura best-practice para subnets privadas.',
  },
  {
    id: 'ans-019',
    certId: 'ans',
    domain: 'Hybrid Connectivity',
    difficulty: 'hard',
    question: 'Necesita Direct Connect de alta disponibilidad con dos conexiones a dos ubicaciones DX distintas. ¿Cómo configura el failover automático con BGP?',
    options: [
      'Configurar ambas conexiones en Active/Active con pesos BGP iguales y prefijos idénticos',
      'Usar BGP AS_PATH prepending en la conexión secundaria para que la primaria sea preferida, con failover automático',
      'Configurar una como VIF privado y otra como VIF público para separar el tráfico',
      'Implementar BFD (Bidirectional Forwarding Detection) solo en la conexión primaria'
    ],
    correctIndex: 1,
    explanation: 'BGP AS_PATH prepending agrega artificialmente ASNs al path de la conexión secundaria, haciéndola menos preferida. Si la primaria falla, BGP converge automáticamente a la secundaria. BFD acelera la detección de fallos de BGP de ~90 segundos a <1 segundo. AWS recomienda BFD en ambas conexiones para failover rápido.',
  },
  {
    id: 'ans-020',
    certId: 'ans',
    domain: 'Network Monitoring',
    difficulty: 'medium',
    question: '¿Qué servicio AWS permite capturar y analizar tráfico de red real (packet-level) desde instancias EC2 en una VPC sin instalar agentes?',
    options: [
      'VPC Flow Logs con formato personalizado y destino a CloudWatch',
      'VPC Traffic Mirroring con filtros de captura y target en un appliance de análisis',
      'AWS Network Manager con topology insights y path analysis',
      'GuardDuty con análisis de DNS logs y VPC Flow Logs'
    ],
    correctIndex: 1,
    explanation: 'VPC Traffic Mirroring copia el tráfico de red real (a nivel de paquete) desde ENIs de origen y lo envía a un target (otro ENI o NLB). Los filtros permiten seleccionar tráfico específico por protocolo, puerto o CIDR. A diferencia de Flow Logs (solo metadatos), Traffic Mirroring captura el payload completo para análisis profundo con herramientas como Wireshark o IDS/IPS.',
  },
  {
    id: 'ans-021',
    certId: 'ans',
    domain: 'Load Balancing',
    difficulty: 'hard',
    question: 'Una aplicación legacy usa IP de destino fijo para enrutar a servicios backend. Necesita balanceo de carga transparente sin cambiar la IP de destino visible para el cliente. ¿Qué tipo de load balancer usar?',
    options: [
      'Application Load Balancer con reglas de enrutamiento basadas en path',
      'Network Load Balancer con Preserve Client IP habilitado',
      'Gateway Load Balancer con appliances de red virtuales',
      'Classic Load Balancer en modo TCP pass-through'
    ],
    correctIndex: 2,
    explanation: 'Gateway Load Balancer (GWLB) opera en capa 3 usando el protocolo GENEVE, manteniendo la IP de destino original transparente. Es ideal para appliances de red virtuales (firewalls, IDS/IPS) porque el tráfico llega con las IPs originales intactas. GWLB + VPC endpoint permite insertar appliances de red en el path de tráfico de forma transparente.',
  },
  {
    id: 'ans-022',
    certId: 'ans',
    domain: 'DNS and Content Delivery',
    difficulty: 'medium',
    question: 'Necesita resolver DNS privado de un dominio on-premises desde dentro de una VPC AWS, y también resolver DNS de la VPC desde on-premises. ¿Cuál es la solución correcta?',
    options: [
      'Configurar un servidor DNS EC2 en la VPC como forwarder para ambas direcciones',
      'Route 53 Resolver con Inbound Endpoints (on-prem → VPC) y Outbound Endpoints (VPC → on-prem) con Forwarding Rules',
      'Usar Route 53 Private Hosted Zone y replicar la zona DNS on-premises manualmente',
      'Configurar DHCP Options Set en la VPC apuntando al servidor DNS on-premises'
    ],
    correctIndex: 1,
    explanation: 'Route 53 Resolver Inbound Endpoints crean IPs en la VPC que el DNS on-premises puede usar para resolver nombres de la VPC. Los Outbound Endpoints con Forwarding Rules permiten que instancias en la VPC resuelvan dominios on-premises enviando queries al DNS corporativo. Esta arquitectura de resolución DNS híbrida bidireccional es el estándar de AWS.',
  },
  {
    id: 'ans-023',
    certId: 'ans',
    domain: 'VPC Design',
    difficulty: 'medium',
    question: 'Un Security Group de una instancia tiene reglas de ingreso que permiten el puerto 443 desde "sg-12345". ¿Qué tráfico permite exactamente?',
    options: [
      'Tráfico HTTPS desde cualquier instancia en la misma VPC',
      'Tráfico en puerto 443 desde cualquier instancia que tenga sg-12345 asignado como Security Group',
      'Tráfico HTTPS desde el CIDR de la subnet donde está sg-12345',
      'Tráfico en puerto 443 solo desde la instancia con ID sg-12345'
    ],
    correctIndex: 1,
    explanation: 'Referenciar un Security Group en una regla de ingreso permite tráfico desde cualquier recurso que tenga ese Security Group asociado, independientemente de su IP. Esto es más flexible y dinámico que reglas basadas en CIDR — cuando se agregan instancias con ese SG, automáticamente tienen acceso sin modificar reglas. Funciona dentro de la misma VPC y con VPC Peering si se habilita el referenciado entre VPCs.',
  },
  {
    id: 'ans-024',
    certId: 'ans',
    domain: 'Network Security',
    difficulty: 'hard',
    question: 'Necesita crear un servicio accesible desde cientos de VPCs de clientes sin establecer peering con cada una y sin exponer su VPC a ellos. ¿Qué arquitectura usar?',
    options: [
      'Transit Gateway compartido via AWS Resource Access Manager con todas las VPCs de clientes',
      'AWS PrivateLink: NLB en su VPC + VPC Endpoint Service que los clientes consumen con Interface Endpoints',
      'VPC Peering de su VPC a cada VPC de cliente con rutas específicas del servicio',
      'Internet-facing ALB con certificado SSL y autenticación mutual TLS para cada cliente'
    ],
    correctIndex: 1,
    explanation: 'AWS PrivateLink (VPC Endpoint Services) permite exponer un servicio privadamente sin compartir su VPC. El proveedor despliega un NLB frente al servicio y crea un Endpoint Service. Los consumidores crean Interface Endpoints en sus VPCs que se conectan al servicio del proveedor. El tráfico nunca sale de la red de AWS y las VPCs permanecen aisladas entre sí.',
  },
  {
    id: 'ans-025',
    certId: 'ans',
    domain: 'Network Performance',
    difficulty: 'medium',
    question: 'Una instancia EC2 r5n.24xlarge alcanza solo 60 Gbps de throughput en lugar de los 100 Gbps anunciados. ¿Cuál es la causa más probable?',
    options: [
      'El Enhanced Networking (ENA) no está habilitado en la instancia',
      'La instancia está transfiriendo datos a una sola IP de destino — el límite de 100 Gbps es hacia múltiples flujos/destinos',
      'El Security Group está limitando el ancho de banda por reglas stateful',
      'La instancia necesita Placement Group de tipo Cluster para alcanzar 100 Gbps'
    ],
    correctIndex: 1,
    explanation: 'AWS limita el ancho de banda hacia un único destino a 5 Gbps fuera de la región y hasta 10 Gbps para instancias en la misma AZ/region (varía por tipo). El límite máximo del tipo de instancia (100 Gbps para r5n.24xlarge) se alcanza distribuyendo el tráfico entre múltiples flujos. Para máximo throughput a un destino, usar instancias con Elastic Fabric Adapter (EFA) o dividir en múltiples conexiones paralelas.',
  },

  // ── DEA-C01 additional questions ──────────────────────────────────────────
  {
    id: 'dea-013',
    certId: 'dea',
    domain: 'Data Ingestion and Transformation',
    difficulty: 'medium',
    question: 'Necesita ingestar datos de una base de datos RDS MySQL hacia S3 con cambios en tiempo real (CDC). ¿Qué servicio AWS usar?',
    options: [
      'AWS Glue con triggers programados cada 5 minutos',
      'AWS DMS con tarea de Ongoing Replication usando binlog de MySQL',
      'Amazon Kinesis Data Streams con un conector JDBC personalizado',
      'AWS DataSync con programación horaria desde RDS hacia S3'
    ],
    correctIndex: 1,
    explanation: 'AWS DMS (Database Migration Service) con modo de replicación continua usa Change Data Capture (CDC) via el binlog de MySQL para capturar inserts, updates y deletes en tiempo real y replicarlos a S3. DMS gestiona automáticamente el seguimiento de posición en el binlog. Glue no tiene capacidad CDC nativa; DataSync es para file systems, no bases de datos.',
  },
  {
    id: 'dea-014',
    certId: 'dea',
    domain: 'Data Store Management',
    difficulty: 'hard',
    question: 'Un data lake en S3 tiene archivos Parquet de 10-50 MB en particiones por fecha. Las queries de Athena son lentas. ¿Cuál es la optimización más efectiva?',
    options: [
      'Convertir archivos a CSV para mejor compatibilidad con Athena',
      'Compactar archivos pequeños a 128-512 MB y usar columnar pruning con columnas de partición selectivas',
      'Agregar más particiones por hora y minuto para mayor granularidad',
      'Mover datos a DynamoDB para consultas más rápidas con índices'
    ],
    correctIndex: 1,
    explanation: 'Athena lee archivos en S3 en paralelo. Archivos de 10-50 MB son demasiado pequeños (hay overhead por archivo). El tamaño óptimo es 128-512 MB. Además, las queries deben usar columnas de partición en el WHERE para partition pruning (Athena lee solo las particiones relevantes). Parquet ya es óptimo como formato columnar — no cambiar a CSV.',
  },
  {
    id: 'dea-015',
    certId: 'dea',
    domain: 'Data Pipeline Orchestration',
    difficulty: 'medium',
    question: '¿Cuál es la diferencia fundamental entre AWS Glue Workflows y AWS Step Functions para orquestar pipelines de datos?',
    options: [
      'Glue Workflows solo puede orquestar jobs de Glue; Step Functions puede orquestar cualquier servicio AWS con lógica de control avanzada',
      'Step Functions es más barato que Glue Workflows para pipelines de larga duración',
      'Glue Workflows soporta bucles y condiciones; Step Functions no soporta pipelines de datos',
      'No hay diferencia funcional — ambos son equivalentes para todos los casos de uso'
    ],
    correctIndex: 0,
    explanation: 'Glue Workflows está diseñado específicamente para orquestar Glue Jobs, Crawlers y Triggers con triggers basados en eventos de completación. Step Functions puede coordinar Lambda, ECS, Glue, EMR, SageMaker y cualquier API AWS con lógica compleja (choice states, parallel, retry, error handling). Para pipelines mixtos o lógica de control avanzada, Step Functions es más apropiado.',
  },
  {
    id: 'dea-016',
    certId: 'dea',
    domain: 'Data Security and Governance',
    difficulty: 'hard',
    question: 'Un equipo de analytics necesita acceso a datos de clientes en S3 pero solo a columnas no-PII. ¿Cuál es la forma más eficiente de implementar esto en un data lake?',
    options: [
      'Crear copias separadas de los datos con las columnas PII eliminadas para el equipo de analytics',
      'AWS Lake Formation con Column-level security — definir permisos de columna por IAM principal',
      'Usar S3 Object Lambda para filtrar columnas PII en tiempo real en cada request',
      'Implementar vistas en Athena que excluyan columnas PII y restringir acceso a las tablas base'
    ],
    correctIndex: 1,
    explanation: 'Lake Formation Column-level Security (CLS) permite definir qué columnas puede ver cada usuario/rol sin duplicar datos. Las políticas se aplican a nivel del Glue Data Catalog y se respetan en Athena, Redshift Spectrum y EMR. Crear copias duplica costos de almacenamiento; S3 Object Lambda tiene latencia; las vistas de Athena no previenen acceso directo a las tablas base si el usuario tiene permisos S3.',
  },
  {
    id: 'dea-017',
    certId: 'dea',
    domain: 'Data Ingestion and Transformation',
    difficulty: 'hard',
    question: 'Un stream de Kinesis Data Streams tiene 10 shards. El procesador Lambda está reportando errores de throttling. ¿Cuál es la causa y solución?',
    options: [
      'Aumentar el número de shards — cada shard solo puede invocar una Lambda a la vez',
      'El concurrent execution limit de Lambda está alcanzado — aumentar el límite o usar Enhanced Fan-Out con Kinesis',
      'Lambda no soporta Kinesis como event source — usar Kinesis Data Firehose en su lugar',
      'Reducir el batch size del event source mapping para procesar menos registros por invocación'
    ],
    correctIndex: 1,
    explanation: 'Kinesis con Lambda: por defecto 1 invocación concurrente por shard (10 shards = 10 invocaciones concurrentes mínimo). Si el processing tarda >1s, puede necesitar más concurrencia. Con Enhanced Fan-Out, múltiples consumidores pueden leer el mismo shard a 2Mbps cada uno. Verificar también el límite de concurrencia de la cuenta Lambda y usar reserved concurrency para garantizar capacidad.',
  },
  {
    id: 'dea-018',
    certId: 'dea',
    domain: 'Data Store Management',
    difficulty: 'medium',
    question: '¿Cuándo usar Redshift vs Athena para analítica sobre datos en S3?',
    options: [
      'Redshift para datos estructurados con queries repetitivas y dashboards; Athena para exploración ad-hoc de datos en S3 sin servidor',
      'Athena siempre es más barata que Redshift, por lo tanto preferir Athena en todos los casos',
      'Redshift para datos en tiempo real; Athena para datos históricos con más de 1 año de antigüedad',
      'No hay diferencia — ambos ofrecen la misma performance y modelo de costos'
    ],
    correctIndex: 0,
    explanation: 'Redshift: warehouse gestionado con nodos de cómputo persistentes, ideal para workloads predecibles, dashboards frecuentes y queries complejas con joins — mejor price/performance para uso intensivo. Athena: serverless paga-por-query ($5/TB escaneado), ideal para exploración ad-hoc, datos irregulares o queries infrecuentes. Redshift Spectrum puede combinar ambos (warehouse + S3 data lake).',
  },
  {
    id: 'dea-019',
    certId: 'dea',
    domain: 'Data Pipeline Orchestration',
    difficulty: 'medium',
    question: 'Tiene un Glue ETL job que falla intermitentemente con OutOfMemoryError en el driver. ¿Cuál es la causa más probable y la solución?',
    options: [
      'El job usa PySpark 2.x que tiene limitaciones de memoria — migrar a PySpark 3.x',
      'El driver de Spark está cargando todos los datos en memoria; usar Glue Dynamic Frames con pushdown predicates y particionar la carga',
      'Glue no soporta DataFrames grandes — usar Glue Streaming ETL en su lugar',
      'Aumentar el número de DPUs no resuelve problemas de memoria del driver'
    ],
    correctIndex: 1,
    explanation: 'El driver de Spark coordina pero no procesa datos — si hay OutOfMemoryError en el driver, típicamente es por collect() o toPandas() que traen todo al driver, o por DataFrames de metadatos grandes. Solución: usar pushdown predicates para filtrar en origen, particionar la lectura, evitar collect() y usar acciones distribuidas. Aumentar el tipo de worker G.2X (más RAM por worker) también ayuda si el problema es en los executors.',
  },
  {
    id: 'dea-020',
    certId: 'dea',
    domain: 'Data Security and Governance',
    difficulty: 'medium',
    question: '¿Qué hace AWS Glue Data Quality y cuándo usarlo?',
    options: [
      'Encripta datos en Glue ETL jobs automáticamente para cumplir con GDPR',
      'Define reglas de calidad (completeness, uniqueness, freshness) que se evalúan en Glue jobs y pueden bloquear pipelines si los datos no cumplen',
      'Monitorea el performance de Glue jobs y alerta cuando superan el SLA de tiempo',
      'Versiona esquemas de tablas en el Glue Data Catalog para rollback de cambios'
    ],
    correctIndex: 1,
    explanation: 'Glue Data Quality permite definir reglas como "columna email debe ser 99% no-nula", "valores de precio deben ser positivos", o "tabla debe tener entre 1M y 2M filas". Se integra en los pipelines de ETL y puede configurarse para fallar el job o solo alertar si las reglas no se cumplen. Crucial para data lakes donde la calidad de datos downstream depende de la calidad de entrada.',
  },
  {
    id: 'dea-021',
    certId: 'dea',
    domain: 'Data Ingestion and Transformation',
    difficulty: 'hard',
    question: 'Kinesis Data Firehose recibe 100K eventos/segundo hacia S3. Necesita transformar los datos (enrichment con datos de referencia) antes de almacenarlos. ¿Cuál es la arquitectura correcta?',
    options: [
      'Usar Kinesis Data Streams → Lambda para transformar → escribir directamente a S3',
      'Habilitar la transformación Lambda en Firehose: Firehose invoca Lambda en micro-batches, transforma, y entrega a S3',
      'Usar Glue Streaming ETL conectado a Firehose para transformar en tiempo real',
      'Firehose no soporta transformaciones — usar Kinesis Analytics para transformar primero'
    ],
    correctIndex: 1,
    explanation: 'Kinesis Data Firehose tiene transformación Lambda integrada. Firehose acumula registros en buffers (por tamaño o tiempo), invoca Lambda síncronamente con el batch, Lambda retorna los registros transformados, y Firehose entrega el resultado a S3. El modelo de programación es sencillo y no requiere gestionar infraestructura adicional. Soporta hasta 3MB por invocación Lambda.',
  },
  {
    id: 'dea-022',
    certId: 'dea',
    domain: 'Data Store Management',
    difficulty: 'hard',
    question: 'Una tabla DynamoDB tiene operaciones de lectura con latencia p99 de 50ms pero necesita p99 de 1ms. ¿Cuál es la solución?',
    options: [
      'Aumentar las Read Capacity Units (RCU) de la tabla para reducir throttling',
      'Habilitar DAX (DynamoDB Accelerator) — caché in-memory con latencia de microsegundos',
      'Migrar a DynamoDB Global Tables para distribuir la carga entre regiones',
      'Usar Strongly Consistent Reads en lugar de Eventually Consistent para evitar lecturas obsoletas'
    ],
    correctIndex: 1,
    explanation: 'DAX es un caché in-memory completamente gestionado y compatible con DynamoDB que reduce latencia de milisegundos a microsegundos (hasta 10x) para lecturas. El cliente DAX es compatible con el SDK de DynamoDB — requiere cambios mínimos de código. Para lecturas de datos frecuentemente accedidos (hot items), DAX puede reducir costos de RCU significativamente además de mejorar latencia.',
  },
  {
    id: 'dea-023',
    certId: 'dea',
    domain: 'Data Pipeline Orchestration',
    difficulty: 'medium',
    question: '¿Cuál es la función de AWS Lake Formation Blueprints?',
    options: [
      'Plantillas visuales para diseñar la arquitectura de un data lake en AWS',
      'Flujos de trabajo automatizados que ingieren datos desde fuentes comunes (bases de datos, logs) hacia S3 con crawling y cataloging automático',
      'Políticas de IAM predefinidas para configurar permisos de data lake rápidamente',
      'Dashboards de CloudWatch preconfigurados para monitorear la salud del data lake'
    ],
    correctIndex: 1,
    explanation: 'Lake Formation Blueprints son flujos de trabajo predefinidos para casos comunes de ingesta: Database Snapshot (carga inicial desde RDS/MySQL), Incremental Database (carga incremental con CDC básico), CloudTrail Logs, y más. Automáticamente crean los Glue Jobs, Crawlers y horarios necesarios. Reducen el tiempo de configuración para patrones estándar de ingesta.',
  },
  {
    id: 'dea-024',
    certId: 'dea',
    domain: 'Data Security and Governance',
    difficulty: 'medium',
    question: 'Necesita auditar quién accedió a qué datos en su data lake de Lake Formation. ¿Dónde se registran estos accesos?',
    options: [
      'VPC Flow Logs captura todo el tráfico de red hacia S3 con información del usuario',
      'AWS CloudTrail registra las llamadas a APIs de Lake Formation y S3, incluyendo GetObject con el identityInfo del caller',
      'S3 Server Access Logs con análisis en Athena para correlacionar con usuarios IAM',
      'Lake Formation tiene su propio servicio de auditoría separado llamado Lake Formation Audit Logs'
    ],
    correctIndex: 1,
    explanation: 'CloudTrail registra todas las llamadas a APIs de AWS incluyendo accesos a datos via Athena (StartQueryExecution), S3 (GetObject con x-amz-security-token del caller), y operaciones de Lake Formation (GetDataAccess). Integrando CloudTrail con Athena o CloudWatch Logs Insights se puede auditar qué usuario/rol accedió a qué tabla/columna y cuándo.',
  },
  {
    id: 'dea-025',
    certId: 'dea',
    domain: 'Data Ingestion and Transformation',
    difficulty: 'hard',
    question: 'Su pipeline necesita procesar exactamente-una-vez (exactly-once semantics) en un sistema de streaming. ¿Qué combinación de servicios AWS lo garantiza?',
    options: [
      'Kinesis Data Streams con Lambda — Lambda garantiza exactly-once por diseño',
      'Kinesis Data Streams con Kinesis Client Library (KCL) y checkpointing en DynamoDB + idempotencia en el destino',
      'SQS Standard Queue con Lambda — SQS garantiza exactly-once delivery',
      'EventBridge con targets de SQS FIFO — EventBridge tiene exactly-once garantizado'
    ],
    correctIndex: 1,
    explanation: 'Exactly-once en sistemas distribuidos requiere: (1) at-least-once delivery con checkpointing (KCL checkpoints en DynamoDB), + (2) idempotencia en el sink. KCL garantiza at-least-once (puede redeliverar en resharding/failure), el checkpointing evita reprocessing innecesario, y el destino idempotente deduplica duplicados ocasionales. SQS Standard no garantiza orden ni exactly-once; SQS FIFO garantiza exactly-once dentro de grupos de mensajes.',
  },

  // ── DOP-C02 additional questions ──────────────────────────────────────────
  {
    id: 'dop-014',
    certId: 'dop',
    domain: 'SDLC Automation',
    difficulty: 'hard',
    question: 'Su pipeline de CodePipeline necesita aprobar un deployment en producción solo si los tests de integración pasaron Y un humano aprobó. ¿Cómo implementar esto?',
    options: [
      'Crear dos stages secuenciales: primero CodeBuild para tests, luego Manual Approval action',
      'Usar una Lambda action que verifique el resultado de tests y aprobación antes de proceder',
      'Configurar el stage de producción con aprobación automática si CodeBuild retorna exit code 0',
      'Los Manual Approvals en CodePipeline no pueden combinarse con checks automáticos'
    ],
    correctIndex: 0,
    explanation: 'CodePipeline ejecuta stages en secuencia — un stage solo comienza si el anterior completó exitosamente. Diseño: Stage 1 (Source) → Stage 2 (Build + Tests con CodeBuild) → Stage 3 (Manual Approval action — pausa hasta aprobación humana) → Stage 4 (Deploy a prod). Si los tests fallan en Stage 2, Stage 3 nunca se activa. La combinación secuencial garantiza ambas condiciones.',
  },
  {
    id: 'dop-015',
    certId: 'dop',
    domain: 'Configuration Management',
    difficulty: 'hard',
    question: 'Necesita gestionar secretos (DB passwords, API keys) en una flota de 500 instancias EC2 sin hardcodear valores ni usar variables de entorno en texto plano. ¿Cuál es el enfoque AWS recomendado?',
    options: [
      'Almacenar secretos encriptados en S3 y descargarlos al arrancar las instancias con user data',
      'AWS Secrets Manager con rotación automática — las aplicaciones llaman a GetSecretValue() en runtime',
      'Pasar secretos via EC2 Instance Tags encriptados con KMS',
      'AWS Parameter Store con parámetros de tipo String almacenando valores base64 de los secretos'
    ],
    correctIndex: 1,
    explanation: 'Secrets Manager almacena secretos encriptados con KMS, soporta rotación automática para RDS/Redshift/DocumentDB y secretos custom con Lambda, y tiene integración nativa con servicios AWS. Las aplicaciones recuperan secretos en runtime con GetSecretValue() usando el IAM role de la instancia — sin hardcoding. Parameter Store SecureString es una alternativa más barata sin rotación automática nativa.',
  },
  {
    id: 'dop-016',
    certId: 'dop',
    domain: 'Monitoring and Logging',
    difficulty: 'medium',
    question: '¿Cómo implementar alertas cuando una métrica personalizada de aplicación excede un umbral variable que cambia según el día de la semana?',
    options: [
      'CloudWatch Alarms con umbral fijo — las alarmas no soportan umbrales dinámicos',
      'CloudWatch Anomaly Detection: modela el comportamiento histórico y crea bandas de predicción dinámicas para alarmas',
      'Crear múltiples alarmas con diferentes umbrales y activar la correcta según el día con EventBridge Scheduler',
      'Lambda que evalúa la métrica cada minuto con lógica de umbral variable y notifica via SNS'
    ],
    correctIndex: 1,
    explanation: 'CloudWatch Anomaly Detection usa ML para modelar el comportamiento histórico de una métrica (incluyendo patrones diarios/semanales). Crea una banda de predicción (upper/lower bounds) que se ajusta automáticamente. Una CloudWatch Alarm en modo ANOMALY_DETECTION_BAND dispara cuando la métrica sale de la banda, sin necesidad de definir umbrales fijos manuales.',
  },
  {
    id: 'dop-017',
    certId: 'dop',
    domain: 'High Availability and Disaster Recovery',
    difficulty: 'hard',
    question: 'Una aplicación en us-east-1 necesita RTO de 15 minutos y RPO de 5 minutos hacia us-west-2 en caso de fallo regional. ¿Qué estrategia de DR implementar?',
    options: [
      'Backup & Restore: snapshots diarios de RDS a us-west-2 y AMIs de EC2 copiadas semanalmente',
      'Warm Standby: infraestructura mínima corriendo en us-west-2 con datos sincronizados, escala en failover',
      'Cold Standby: IaC lista en us-west-2 para desplegar en caso de desastre',
      'Multi-Site Active/Active: tráfico distribuido entre ambas regiones continuamente'
    ],
    correctIndex: 1,
    explanation: 'RTO 15 min / RPO 5 min requiere Warm Standby. Cold Standby tarda horas en desplegar; Backup & Restore no cumple el RPO de 5 min. Active/Active cumple pero es más costoso. Warm Standby mantiene una versión reducida siempre activa en us-west-2 con RDS cross-region replica (lag < 5 min), escalado automático en failover para alcanzar capacidad completa en ~15 min.',
  },
  {
    id: 'dop-018',
    certId: 'dop',
    domain: 'Policies and Standards Automation',
    difficulty: 'medium',
    question: '¿Cuál es la diferencia entre AWS Config Rules y AWS Config Conformance Packs?',
    options: [
      'Config Rules verifica recursos individuales; Conformance Packs agrupa múltiples Config Rules en un paquete desplegable a múltiples cuentas/regiones via AWS Organizations',
      'Conformance Packs solo funcionan con Config Rules de AWS managed; no soporta reglas custom',
      'Config Rules es el servicio legacy; Conformance Packs es el reemplazo moderno con las mismas funcionalidades',
      'La única diferencia es que Conformance Packs tiene un costo adicional por evaluación'
    ],
    correctIndex: 0,
    explanation: 'Config Rules evalúa recursos individuales contra una regla específica (ej: S3-bucket-public-access-check). Conformance Packs es un mecanismo de empaquetado que agrupa múltiples Config Rules (managed y custom) en un template YAML. Los Conformance Packs se despliegan a múltiples cuentas y regiones via Organizations StackSets, facilitando gobierno a escala. AWS proporciona Conformance Packs prebuilt para PCI-DSS, HIPAA, etc.',
  },
  {
    id: 'dop-019',
    certId: 'dop',
    domain: 'SDLC Automation',
    difficulty: 'hard',
    question: 'Necesita implementar feature flags que permitan activar/desactivar funcionalidades para subsets de usuarios sin redesplegar la aplicación. ¿Qué solución AWS usar?',
    options: [
      'CodeDeploy con deployment groups para subsets de instancias por usuario',
      'AWS AppConfig con un configuration profile — la aplicación llama a AppConfig al arrancar o periódicamente para leer la configuración',
      'Parameter Store con SSM Agent que pushea cambios a las instancias en tiempo real',
      'Lambda Environment Variables con versionado para controlar qué código está activo'
    ],
    correctIndex: 1,
    explanation: 'AWS AppConfig gestiona configuraciones de aplicación con validación, deployment gradual y rollback automático. Las aplicaciones usan el SDK de AppConfig para recuperar configuraciones en runtime. Soporta validators (JSON Schema, Lambda) para evitar configuraciones inválidas. La integración con AppConfig Data permite recuperar configuraciones con caché local para mínima latencia.',
  },
  {
    id: 'dop-020',
    certId: 'dop',
    domain: 'Configuration Management',
    difficulty: 'medium',
    question: '¿Cómo usar AWS Systems Manager para ejecutar un script de patching en 1000 instancias EC2 con control de concurrencia y rollback automático?',
    options: [
      'EC2 Run Command con el documento AWS-RunShellScript aplicado a todos los instance IDs manualmente',
      'SSM Automation con runbook personalizado, rate control (Error Threshold + Concurrency) y pasos de rollback',
      'AWS Lambda invocada 1000 veces en paralelo con boto3 para ejecutar el patching via SSM',
      'CodeDeploy deployment group con todas las instancias y script de patching en appspec.yml'
    ],
    correctIndex: 1,
    explanation: 'SSM Automation con Rate Control: Concurrency define cuántas instancias se parchean simultáneamente (ej: 10% del total), Error Threshold define cuántos fallos detienen el runbook (ej: 5%). Los pasos de Automation pueden incluir lógica de rollback (restaurar snapshot/AMI previa). Esto es más seguro que Run Command sin control de flujo para operaciones en flota.',
  },
  {
    id: 'dop-021',
    certId: 'dop',
    domain: 'Monitoring and Logging',
    difficulty: 'hard',
    question: 'Necesita correlacionar traces de requests que atraviesan Lambda → API Gateway → 3 microservicios ECS → DynamoDB para encontrar el cuello de botella. ¿Qué solución usar?',
    options: [
      'CloudWatch Logs con correlation IDs manualmente insertados en cada servicio y queries de Logs Insights',
      'AWS X-Ray con instrumentación en cada servicio — el Service Map muestra latencias por nodo y los traces end-to-end',
      'CloudWatch Container Insights con métricas de ECS y correlación manual de timestamps',
      'AWS CloudTrail con análisis de eventos API para reconstruir el flujo de requests'
    ],
    correctIndex: 1,
    explanation: 'X-Ray proporciona tracing distribuido end-to-end. Con el SDK de X-Ray en Lambda, ECS y el cliente de DynamoDB, cada request genera un trace con segmentos y subsegmentos. El Service Map visualiza la topología con latencias promedio/p99 por enlace. El análisis de traces identifica qué servicio consume más tiempo. API Gateway tiene integración nativa de X-Ray.',
  },
  {
    id: 'dop-022',
    certId: 'dop',
    domain: 'High Availability and Disaster Recovery',
    difficulty: 'medium',
    question: '¿Cuál es la estrategia de deployment que minimiza el riesgo enviando solo el 5% del tráfico a la nueva versión inicialmente?',
    options: [
      'Blue/Green deployment con ALB y dos target groups (100%/0% inicial)',
      'Canary deployment — envía un pequeño porcentaje del tráfico a la nueva versión, monitorea, y escala gradualmente',
      'Rolling deployment con batch size de 5% de las instancias',
      'A/B Testing deployment con Lambda@Edge para enrutar por cookie de usuario'
    ],
    correctIndex: 1,
    explanation: 'Canary deployment envía tráfico real a la nueva versión gradualmente. En CodeDeploy: configurar Linear10PercentEvery1Minute (sube 10% por minuto) o Canary10Percent5Minutes (5% por 5 minutos, luego 100%). CloudWatch Alarms pueden revertir automáticamente si hay errores. Lambda tiene soporte nativo de canary via aliases con pesos de tráfico.',
  },
  {
    id: 'dop-023',
    certId: 'dop',
    domain: 'Policies and Standards Automation',
    difficulty: 'hard',
    question: 'Necesita prevenir que cualquier usuario en la organización AWS cree recursos S3 sin cifrado en tránsito. ¿Cuál es la solución preventiva más efectiva?',
    options: [
      'Config Rule s3-bucket-ssl-requests-only para detectar y notificar buckets sin HTTPS forzado',
      'Service Control Policy (SCP) en AWS Organizations que deniegue s3:CreateBucket si no se incluyen las condiciones de encryption en la solicitud',
      'IAM Permission Boundary en todos los usuarios que restrinja creación de S3 sin HTTPS',
      'CloudTrail + Lambda que detecte s3:CreateBucket y aplique la política de cifrado automáticamente'
    ],
    correctIndex: 1,
    explanation: 'SCPs en Organizations son controles preventivos (guardrails) que se aplican a todas las cuentas miembro antes de que IAM evalúe permisos. Una SCP puede condicionar s3:PutBucketPolicy o denegar CreateBucket sin aws:SecureTransport. Config Rules son detectivos (reportan después del hecho). SCPs son la única forma de prevenir acciones incluso para administradores de cuentas miembro.',
  },
  {
    id: 'dop-024',
    certId: 'dop',
    domain: 'SDLC Automation',
    difficulty: 'medium',
    question: '¿Cómo implementar Infrastructure as Code con validación de seguridad automática en el pipeline de CI/CD antes de aprobar CloudFormation templates?',
    options: [
      'Revisar manualmente los templates de CloudFormation antes de cada deployment',
      'Integrar cfn-nag o AWS CloudFormation Guard en CodeBuild para escanear templates y fallar el build si se detectan violaciones de seguridad',
      'Usar CloudFormation Drift Detection para comparar el estado actual con el template',
      'Habilitar AWS Config CloudFormation Stack Drift Detection automáticamente'
    ],
    correctIndex: 1,
    explanation: 'cfn-nag analiza templates de CloudFormation buscando patrones inseguros (Security Groups abiertos al mundo, cifrado deshabilitado, permisos wildcard IAM). CloudFormation Guard (cfn-guard) permite definir reglas de compliance personalizadas en DSL. Ambas herramientas integran en CodeBuild como un build step — si encuentran violaciones, retornan exit code no-0 y fallan el pipeline antes de que el template sea desplegado.',
  },
  {
    id: 'dop-025',
    certId: 'dop',
    domain: 'Configuration Management',
    difficulty: 'hard',
    question: 'Tiene una flota de instancias EC2 donde el 15% tiene drift de configuración respecto al baseline de Systems Manager. ¿Cómo detectar y remediar automáticamente?',
    options: [
      'CloudWatch agent en cada instancia que reporte configuración cada hora a un S3 bucket',
      'SSM State Manager con una Association que aplica el documento de configuración deseada periódicamente — detecta y corrige drift automáticamente',
      'AWS Config con rule personalizada que evalúe la configuración y envíe SNS notifications',
      'Terminar y reemplazar instancias con drift usando ASG rolling updates diariamente'
    ],
    correctIndex: 1,
    explanation: 'SSM State Manager mantiene instancias en el estado deseado definido en un documento SSM. La Association se ejecuta en un horario definido (ej: cada 30 min) y aplica la configuración si detecta diferencias. Esto automatiza tanto la detección como la remediación de drift de configuración. Es el enfoque de "desired state" en lugar de "imperativo".',
  },

  // ── MLA-C01 additional questions ──────────────────────────────────────────
  {
    id: 'mla-013',
    certId: 'mla',
    domain: 'Fundamentals of ML',
    difficulty: 'medium',
    question: '¿Cuál es la diferencia entre un modelo de clasificación binaria y multiclase? ¿Qué métrica usar para cada uno cuando las clases están desbalanceadas?',
    options: [
      'Binaria: 2 clases (sí/no); multiclase: 3+ clases. Métrica para desbalanceo: Accuracy en ambos casos',
      'Binaria: 2 clases — usar F1-score o AUC-ROC. Multiclase desbalanceada — usar Macro F1-score o Weighted F1-score',
      'No hay diferencia práctica — ambos usan los mismos algoritmos y métricas',
      'Multiclase siempre requiere modelos de deep learning; clasificación binaria puede usar cualquier algoritmo'
    ],
    correctIndex: 1,
    explanation: 'Accuracy engaña con clases desbalanceadas (un modelo que siempre predice la mayoritaria tiene alta accuracy). F1-score balancea precision y recall. Para multiclase: Macro F1 promedia F1 de cada clase equitativamente (penaliza clases minoritarias mal predichas); Weighted F1 promedia según frecuencia de clase. AUC-ROC es ideal para clasificación binaria con threshold ajustable.',
  },
  {
    id: 'mla-014',
    certId: 'mla',
    domain: 'Exploratory Data Analysis',
    difficulty: 'medium',
    question: 'Un dataset tiene una columna numérica con distribución muy sesgada (skewed). ¿Cuál es la transformación más común para normalizarla antes de entrenar un modelo linear?',
    options: [
      'One-hot encoding para convertir los valores numéricos en categorías',
      'Log transform (log(x+1)) o Box-Cox transform para reducir el skewness y aproximar una distribución normal',
      'Normalización min-max (escalar entre 0 y 1) que siempre corrige el skewness',
      'Eliminar la columna si tiene skewness > 1 ya que no aporta información útil'
    ],
    correctIndex: 1,
    explanation: 'Modelos lineales asumen distribuciones aproximadamente normales en features numéricas. Log transform comprime la escala de valores grandes y expande la de pequeños, reduciendo el skewness. Box-Cox generaliza log transform para encontrar el exponente óptimo. Min-max normaliza el rango pero NO corrige la distribución sesgada. El skewness afecta más a modelos lineales y menos a árboles de decisión.',
  },
  {
    id: 'mla-015',
    certId: 'mla',
    domain: 'ML Implementation and Operations',
    difficulty: 'hard',
    question: '¿Cuándo usar SageMaker Batch Transform vs. SageMaker Real-time Inference?',
    options: [
      'Batch Transform para predicciones instantáneas en producción; Real-time para procesamiento offline',
      'Real-time para inferencia en tiempo real con latencia baja (<100ms); Batch Transform para scoring de grandes volúmenes de datos offline sin necesidad de endpoint persistente',
      'No hay diferencia — ambos tienen la misma latencia y costo por predicción',
      'Batch Transform solo funciona con modelos de SageMaker built-in; Real-time soporta modelos custom'
    ],
    correctIndex: 1,
    explanation: 'Real-time Inference: endpoint persistente con auto-scaling, latencia p99 <100ms, pago por hora de instancia activa. Batch Transform: job efímero que procesa un dataset completo en S3 y termina, pago solo por tiempo de procesamiento, no hay endpoint que mantener. Batch Transform es más económico para scoring nocturno o campañas batch. Real-time es necesario para aplicaciones interactivas.',
  },
  {
    id: 'mla-016',
    certId: 'mla',
    domain: 'Fundamentals of ML',
    difficulty: 'medium',
    question: 'Un modelo de regresión tiene R² = 0.95 en training pero R² = 0.40 en el set de validación. ¿Qué problema tiene y cómo solucionarlo?',
    options: [
      'El modelo tiene underfitting — necesita más parámetros y mayor complejidad',
      'El modelo tiene overfitting — solucionarlo con regularización (L1/L2), más datos de entrenamiento, o reducir complejidad del modelo',
      'R² de 0.40 en validación es bueno — supera el 0.35 que es el estándar de la industria',
      'El problema es que R² no es la métrica correcta para regresión — usar MSE en su lugar'
    ],
    correctIndex: 1,
    explanation: 'La brecha grande entre R² de training (0.95) y validación (0.40) indica overfitting severo — el modelo memorizó el training set pero no generaliza. Soluciones: (1) Regularización L1 (Lasso, elimina features irrelevantes) o L2 (Ridge, reduce magnitud de coeficientes); (2) Cross-validation; (3) Reducir features (PCA, feature selection); (4) Aumentar dataset; (5) Early stopping en modelos iterativos.',
  },
  {
    id: 'mla-017',
    certId: 'mla',
    domain: 'ML Implementation and Operations',
    difficulty: 'hard',
    question: '¿Qué es SageMaker Feature Store y cuándo usarlo?',
    options: [
      'Un repositorio de modelos pre-entrenados de AWS que se pueden usar directamente sin fine-tuning',
      'Un almacén centralizado de features ML que soporta almacenamiento online (baja latencia para inferencia) y offline (histórico para training), garantizando consistencia entre training y serving',
      'Una herramienta de feature engineering automático que genera features a partir de datos raw',
      'El catálogo de features de Glue Data Catalog optimizado para workloads de ML'
    ],
    correctIndex: 1,
    explanation: 'SageMaker Feature Store resuelve el "training-serving skew" — el problema de usar features calculadas diferente en training vs. producción. El Online Store sirve features en milisegundos para inferencia en tiempo real. El Offline Store guarda el historial en S3 para reentrenamiento. Las feature groups definen el esquema; múltiples modelos y equipos pueden reutilizar las mismas features.',
  },
  {
    id: 'mla-018',
    certId: 'mla',
    domain: 'Exploratory Data Analysis',
    difficulty: 'medium',
    question: '¿Cuál es la diferencia entre imputación de valores faltantes con media vs. mediana? ¿Cuándo usar cada una?',
    options: [
      'Media y mediana son equivalentes — la diferencia es solo computacional',
      'Media: sensible a outliers, buena para distribuciones simétricas. Mediana: robusta a outliers, mejor para distribuciones sesgadas o con outliers extremos',
      'Mediana solo aplica para variables categóricas; media para variables numéricas continuas',
      'Siempre usar media porque produce modelos con mejor performance que mediana'
    ],
    correctIndex: 1,
    explanation: 'Un outlier extremo (ej: salario de $10M en un dataset de empleados) desplaza la media significativamente sin afectar la mediana. Para distribuciones sesgadas (ingresos, precios de casas), la mediana representa mejor el "valor típico". Para distribuciones simétricas sin outliers, media y mediana son similares. Alternativas: imputar con el valor más frecuente (moda para categorías) o usar modelos KNN/regresión para imputación.',
  },
  {
    id: 'mla-019',
    certId: 'mla',
    domain: 'Fundamentals of ML',
    difficulty: 'hard',
    question: '¿Qué es el problema de "data leakage" en ML y cómo prevenirlo?',
    options: [
      'Datos de entrenamiento que se filtran a competidores — prevenirlo con cifrado en S3',
      'Información del futuro que se filtra al training set, haciendo que el modelo parezca más preciso de lo que realmente es en producción',
      'Pérdida de datos por fallos en el pipeline de ETL antes de que lleguen al training set',
      'Overfitting causado por usar demasiadas features correlacionadas en el modelo'
    ],
    correctIndex: 1,
    explanation: 'Data leakage: el modelo aprende de información que no estaría disponible en el momento de hacer predicciones reales. Ejemplos: usar el target variable en los features, incluir datos post-evento en features pre-evento, hacer scaling/normalization antes de split train/test (el scaler aprende estadísticas del test set). Prevención: split cronológico para series de tiempo, aplicar transformaciones solo en train set.',
  },
  {
    id: 'mla-020',
    certId: 'mla',
    domain: 'ML Implementation and Operations',
    difficulty: 'medium',
    question: '¿Cuál es la ventaja de SageMaker Pipelines vs. scripts de Python personalizados para ML workflows?',
    options: [
      'SageMaker Pipelines es más rápido en ejecución porque usa instancias optimizadas automáticamente',
      'SageMaker Pipelines proporciona DAG versionado, linaje de datos (qué datos produjeron qué modelo), reproducibilidad y registro automático en Model Registry',
      'Scripts Python son preferibles porque ofrecen más flexibilidad y no tienen overhead de gestión',
      'SageMaker Pipelines solo es útil cuando se usan algoritmos built-in de SageMaker'
    ],
    correctIndex: 1,
    explanation: 'SageMaker Pipelines como MLOps framework: cada ejecución registra qué datos (input artifacts), qué código (processing/training containers), y qué parámetros produjeron qué modelo (output artifacts) — esto es linaje de datos. Los pipelines son versionados y reproducibles. Model Registry integra el ciclo de vida de modelos. Los scripts personalizados no tienen estas capacidades de governance sin implementación manual.',
  },
  {
    id: 'mla-021',
    certId: 'mla',
    domain: 'Fundamentals of ML',
    difficulty: 'medium',
    question: '¿Qué es el algoritmo K-Means y cuál es su principal limitación?',
    options: [
      'Algoritmo de clasificación supervisada que agrupa instancias por K clases conocidas de antemano',
      'Algoritmo de clustering no supervisado que agrupa datos en K clusters minimizando la distancia intra-cluster; limitación: requiere especificar K de antemano y asume clusters esféricos de tamaño similar',
      'Algoritmo de reducción de dimensionalidad que reduce features a K dimensiones principales',
      'Algoritmo de series de tiempo que predice los próximos K valores basado en historia'
    ],
    correctIndex: 1,
    explanation: 'K-Means asigna cada punto al centroide más cercano e itera hasta convergencia. Limitaciones: (1) K debe definirse a priori (usar Elbow Method o Silhouette Score para encontrar K óptimo); (2) Asume clusters esféricos — falla con clusters no convexos; (3) Sensible a outliers y escalado de features; (4) Puede converger a mínimos locales. SageMaker tiene K-Means como algoritmo built-in.',
  },
  {
    id: 'mla-022',
    certId: 'mla',
    domain: 'Exploratory Data Analysis',
    difficulty: 'hard',
    question: 'Tiene un dataset con 500 features. ¿Cómo seleccionar las más relevantes para reducir dimensionalidad antes de entrenar?',
    options: [
      'Usar todas las 500 features — más features siempre produce mejores modelos',
      'Usar PCA para reducir a componentes principales que explican 95% de la varianza, o usar feature importance de un modelo Random Forest para selección supervisada',
      'Eliminar aleatoriamente el 50% de features para reducir el tiempo de entrenamiento',
      'Seleccionar solo las features con correlación > 0.9 con el target variable'
    ],
    correctIndex: 1,
    explanation: 'Con 500 features: (1) PCA (unsupervised): reduce a N componentes ortogonales que explican la mayor varianza — útil cuando no hay target claro. (2) Feature importance (supervised): Random Forest calcula la importancia de cada feature por reducción de impureza — seleccionar el top 20-50. (3) Recursive Feature Elimination (RFE): elimina iterativamente las features menos importantes. Reducir dimensionalidad combate la "maldición de la dimensionalidad".',
  },
  {
    id: 'mla-023',
    certId: 'mla',
    domain: 'ML Implementation and Operations',
    difficulty: 'medium',
    question: '¿Cómo monitorear model drift en producción con SageMaker?',
    options: [
      'CloudWatch métricas del endpoint de SageMaker (CPU, memoria, latencia) detectan automáticamente el drift',
      'SageMaker Model Monitor: captura datos de inferencia en producción y los compara con baseline estadístico del training, alertando cuando la distribución de features o predicciones cambia significativamente',
      'Reentrenar el modelo cada mes automáticamente sin necesidad de monitorear drift',
      'Comparar manualmente métricas de accuracy cada trimestre usando un dataset de evaluación estático'
    ],
    correctIndex: 1,
    explanation: 'SageMaker Model Monitor tiene cuatro tipos: (1) Data Quality — compara distribución de features de entrada con baseline; (2) Model Quality — compara predicciones con ground truth; (3) Bias Drift — detecta cambios en fairness; (4) Feature Attribution — usa SHAP para detectar cambios en importancia de features. Las violaciones se envían a CloudWatch y S3 para análisis.',
  },
  {
    id: 'mla-024',
    certId: 'mla',
    domain: 'Fundamentals of ML',
    difficulty: 'hard',
    question: '¿Cuál es la diferencia entre Random Forest y Gradient Boosting? ¿Cuándo usar cada uno?',
    options: [
      'Son técnicas idénticas — solo difieren en el nombre según el proveedor que las implementa',
      'Random Forest: árboles en paralelo (bagging), menos sensible a overfitting, más rápido de entrenar. Gradient Boosting (XGBoost): árboles secuenciales que corrigen errores del anterior, mayor accuracy pero más sensible a hiperparámetros',
      'Random Forest para clasificación; Gradient Boosting solo para regresión',
      'Gradient Boosting es siempre superior — Random Forest es una versión obsoleta'
    ],
    correctIndex: 1,
    explanation: 'Bagging (Random Forest): N árboles independientes en subsamples aleatorias, vota la predicción final. Reduce varianza. Boosting (XGBoost/LightGBM): cada árbol aprende de los errores del anterior minimizando una función de pérdida. Reduce sesgo. En práctica: XGBoost tiende a ganar competencias de datos tabulares, pero requiere más tuning. Random Forest es más robusto como baseline. SageMaker tiene XGBoost como algoritmo built-in optimizado.',
  },
  {
    id: 'mla-025',
    certId: 'mla',
    domain: 'ML Implementation and Operations',
    difficulty: 'medium',
    question: '¿Cuál es la función de SageMaker Clarify?',
    options: [
      'Una herramienta de visualización de datos para exploración antes del entrenamiento',
      'Detecta sesgos (bias) en datos y modelos, y genera explicaciones de predicciones usando SHAP values para interpretabilidad y fairness',
      'Optimiza automáticamente hiperparámetros del modelo usando Bayesian optimization',
      'Compila modelos para inferencia optimizada en hardware específico (GPU/CPU/FPGA)'
    ],
    correctIndex: 1,
    explanation: 'SageMaker Clarify tiene dos funciones: (1) Bias Detection: mide métricas de fairness en datos pre-training (class imbalance, demographic parity) y en predicciones post-training (disparate impact por grupos demográficos); (2) Explainability: usa SHAP (SHapley Additive exPlanations) para explicar qué features contribuyeron a cada predicción individual. Esencial para aplicaciones reguladas (crédito, contratación) y para entender el comportamiento del modelo.',
  },

  // ── MLS-C01 additional questions ──────────────────────────────────────────
  {
    id: 'mls-013',
    certId: 'mls',
    domain: 'Data Engineering',
    difficulty: 'hard',
    question: 'Necesita preparar un dataset de 50TB de imágenes en S3 para entrenar un modelo de computer vision con SageMaker. ¿Cuál es la estrategia de acceso a datos más eficiente?',
    options: [
      'Copiar todas las imágenes a la instancia de entrenamiento antes de empezar (File mode)',
      'Usar SageMaker Pipe mode con TFRecord format para streaming de datos directamente desde S3 durante el entrenamiento',
      'Montar S3 como sistema de archivos local usando s3fs en la instancia de entrenamiento',
      'Comprimir todas las imágenes en un solo ZIP y descomprimir al inicio del job'
    ],
    correctIndex: 1,
    explanation: 'Pipe mode hace streaming de datos desde S3 directamente al proceso de entrenamiento sin copiarlos primero, eliminando el tiempo de descarga inicial. Para imágenes, TFRecord serializa múltiples imágenes en archivos binarios secuenciales eficientes para Pipe mode. Con 50TB, File mode tomaría horas en copiar antes de empezar. Fast File mode (FSx for Lustre) es otra opción para acceso aleatorio rápido.',
  },
  {
    id: 'mls-014',
    certId: 'mls',
    domain: 'Modeling',
    difficulty: 'hard',
    question: '¿Qué es Transfer Learning y cuándo es especialmente útil en el contexto de AWS SageMaker?',
    options: [
      'Transferir un modelo entrenado en SageMaker a otro proveedor cloud para inferencia distribuida',
      'Reutilizar pesos de un modelo pre-entrenado en un dominio grande como punto de partida para fine-tuning en un dominio específico con datos limitados',
      'Mover datos de entrenamiento entre regiones AWS para entrenar el mismo modelo en múltiples ubicaciones',
      'Exportar un modelo de TensorFlow para usarlo en PyTorch sin reentrenar'
    ],
    correctIndex: 1,
    explanation: 'Transfer Learning: un modelo entrenado en ImageNet (millones de imágenes) aprende representaciones generales de imágenes. Fine-tuning reutiliza esas representaciones para un problema específico (ej: detectar defectos de manufactura) con pocos miles de imágenes propias. SageMaker JumpStart ofrece modelos pre-entrenados listos para fine-tuning. Especialmente útil cuando datos etiquetados son escasos o costosos de obtener.',
  },
  {
    id: 'mls-015',
    certId: 'mls',
    domain: 'ML Implementation and Operations',
    difficulty: 'hard',
    question: '¿Qué es SageMaker Automatic Model Tuning (HPO) y qué estrategia de búsqueda recomienda AWS para la mayoría de casos?',
    options: [
      'Grid Search — evalúa todas las combinaciones posibles garantizando el óptimo global',
      'Bayesian Optimization — construye un modelo probabilístico del espacio de hiperparámetros y elige el siguiente punto más prometedor basándose en resultados anteriores',
      'Random Search — siempre superior a Bayesian para espacios de alta dimensión',
      'Gradient-based optimization — ajusta hiperparámetros usando gradientes del validation loss'
    ],
    correctIndex: 1,
    explanation: 'SageMaker Automatic Model Tuning soporta Random Search, Bayesian Optimization, y Hyperband. AWS recomienda Bayesian para la mayoría de casos: aprende de cada job anterior para proponer hiperparámetros más prometedores, requiriendo menos evaluaciones que Grid o Random. Hyperband es eficiente para recursos limitados — termina jobs poco prometedores temprano. Grid Search es impráctica para espacios continuos.',
  },
  {
    id: 'mls-016',
    certId: 'mls',
    domain: 'Modeling',
    difficulty: 'medium',
    question: 'Un modelo de lenguaje necesita clasificar reviews de productos en 5 categorías. Con solo 200 reviews etiquetadas, ¿cuál es el enfoque más efectivo?',
    options: [
      'Entrenar un modelo LSTM desde cero con las 200 reviews disponibles',
      'Fine-tuning de un modelo de lenguaje pre-entrenado (BERT/distilBERT) con las 200 reviews usando SageMaker JumpStart',
      'Aumentar el dataset con data augmentation de texto hasta tener 10,000 reviews',
      'Usar keyword matching con reglas manuales en lugar de ML para datasets tan pequeños'
    ],
    correctIndex: 1,
    explanation: 'Fine-tuning de BERT con 200 ejemplos es extremadamente efectivo. BERT pre-entrenado en billones de tokens ya entiende semántica, sintaxis y contexto — el fine-tuning solo ajusta las últimas capas para la tarea específica. Entrenar LSTM desde cero con 200 ejemplos tiene alta probabilidad de overfitting. SageMaker JumpStart provee BERT, RoBERTa, y otros como base para fine-tuning con scripts de ejemplo.',
  },
  {
    id: 'mls-017',
    certId: 'mls',
    domain: 'Data Engineering',
    difficulty: 'medium',
    question: '¿Qué técnicas usar para balancear un dataset con ratio 99:1 (positivos vs negativos) para un clasificador binario?',
    options: [
      'No hacer nada — el modelo aprenderá la distribución real y generará predicciones realistas',
      'SMOTE (oversampling de la clase minoritaria), Random Undersampling de la mayoritaria, o ajustar class_weight en el algoritmo',
      'Eliminar el 99% de los ejemplos de la clase mayoritaria para tener 1:1',
      'Solo usar Accuracy como métrica porque es la más representativa de datos desbalanceados'
    ],
    correctIndex: 1,
    explanation: 'Con 99:1, un modelo que predice siempre "negativo" tiene 99% accuracy pero es inútil. Técnicas: (1) SMOTE: genera ejemplos sintéticos de la clase minoritaria interpolando entre vecinos reales; (2) Undersampling: reduce la mayoritaria aleatoriamente o con Tomek Links; (3) class_weight: penaliza más los errores en la clase minoritaria durante training. Métricas: F1-score, Precision-Recall AUC, no Accuracy.',
  },
  {
    id: 'mls-018',
    certId: 'mls',
    domain: 'ML Implementation and Operations',
    difficulty: 'hard',
    question: '¿Cómo implementar A/B testing de dos versiones de un modelo en SageMaker con distribución controlada de tráfico?',
    options: [
      'Desplegar dos endpoints separados y usar Route 53 weighted routing para dividir el tráfico',
      'SageMaker Production Variants: un endpoint con múltiples variantes de modelo, cada una con un peso de tráfico configurable (ej: 90%/10%)',
      'Usar Lambda con lógica de routing que aleatoriamente dirige requests a uno u otro modelo',
      'SageMaker no soporta A/B testing — requiere sistemas externos de experimentación'
    ],
    correctIndex: 1,
    explanation: 'SageMaker Production Variants permite configurar múltiples variantes de modelo en un solo endpoint con pesos de tráfico. Variant A recibe 90%, Variant B recibe 10%. CloudWatch registra métricas por variante. Después del A/B test, se puede ajustar pesos a 0/100 para promover la mejor variante. Elimina la necesidad de gestionar múltiples endpoints o infraestructura externa de routing.',
  },
  {
    id: 'mls-019',
    certId: 'mls',
    domain: 'Modeling',
    difficulty: 'hard',
    question: '¿Cuándo usar el algoritmo DeepAR de SageMaker vs. otros algoritmos de series de tiempo?',
    options: [
      'DeepAR para series de tiempo univariadas simples; algoritmos clásicos (ARIMA) para series multivariadas complejas',
      'DeepAR para predecir muchas series de tiempo relacionadas simultáneamente con patrones compartidos (ej: demanda de miles de productos); clásicos para pocas series con suficiente historia',
      'DeepAR solo funciona con datos financieros — para otros dominios usar Prophet',
      'DeepAR es siempre superior porque usa deep learning; nunca usar ARIMA en 2024'
    ],
    correctIndex: 1,
    explanation: 'DeepAR es un modelo de red recurrente (LSTM) que aprende patrones compartidos entre muchas series de tiempo simultáneamente. Ventaja: con pocas observaciones por serie individual pero muchas series (ej: 10,000 SKUs con 6 meses de historia cada uno), DeepAR "transfiere" lo aprendido entre series similares. ARIMA requiere historia larga por serie individual. Prophet de Meta es bueno para series con seasonality fuerte y días festivos.',
  },
  {
    id: 'mls-020',
    certId: 'mls',
    domain: 'Data Engineering',
    difficulty: 'medium',
    question: '¿Qué servicio AWS usar para procesar y transformar datos de entrenamiento a escala de petabytes antes de enviarlo a SageMaker?',
    options: [
      'SageMaker Processing Jobs con instancias ml.m5.4xlarge para cualquier volumen de datos',
      'Amazon EMR con Spark para procesamiento distribuido de petabytes, exportando resultados a S3 para SageMaker',
      'AWS Glue ETL para cualquier escala — no hay límite de datos en Glue',
      'Lambda con 10GB de memoria temporal para procesar chunks del dataset en paralelo'
    ],
    correctIndex: 1,
    explanation: 'A escala de petabytes, EMR con Spark es la herramienta adecuada: distribuye el procesamiento en cientos de nodos, tiene librerías ML nativas (MLlib, Spark ML), y puede escribir directamente a S3 en formato Parquet/TFRecord para SageMaker. SageMaker Processing Jobs escalan menos (decenas de instancias max). Glue también usa Spark pero con menos control de configuración. Lambda tiene límite de 10GB de memoria y 15 min de timeout.',
  },
  {
    id: 'mls-021',
    certId: 'mls',
    domain: 'ML Implementation and Operations',
    difficulty: 'hard',
    question: '¿Cómo implementar inferencia de ultra-baja latencia (<10ms) para un modelo de XGBoost en producción con miles de requests/segundo?',
    options: [
      'SageMaker Real-time endpoint con instancias ml.c5.4xlarge y auto-scaling basado en InvocationsPerInstance',
      'SageMaker Serverless Inference con configuración de concurrencia máxima',
      'Compilar el modelo con SageMaker Neo y desplegar en SageMaker Real-time con instancias optimizadas + Elastic Inference si es GPU',
      'Lambda con el modelo serializado en pickle y cacheado en /tmp para cold starts mínimos'
    ],
    correctIndex: 2,
    explanation: 'SageMaker Neo compila modelos para hardware específico (Intel, ARM, NVIDIA) usando TVM, generando código nativo optimizado que puede ser 2-5x más rápido. Para XGBoost, Neo optimiza el árbol traversal. Combinado con instancias c5 (procesadores Intel optimizados), se alcanzan latencias de <5ms. Lambda tiene cold starts impredecibles (100ms+) inaceptables para p99 de latencia.',
  },
  {
    id: 'mls-022',
    certId: 'mls',
    domain: 'Modeling',
    difficulty: 'medium',
    question: '¿Qué es Word2Vec y para qué se usa en NLP?',
    options: [
      'Un tokenizador que convierte palabras en IDs numéricos para alimentar modelos de lenguaje',
      'Un modelo de embedding que aprende representaciones vectoriales densas de palabras capturando relaciones semánticas — palabras similares tienen vectores cercanos',
      'Un algoritmo de clasificación de texto que usa TF-IDF para vectorizar documentos',
      'Una herramienta de limpieza de texto que normaliza palabras a su forma base (stemming)'
    ],
    correctIndex: 1,
    explanation: 'Word2Vec (Skip-gram / CBOW) aprende embeddings de 100-300 dimensiones donde relaciones semánticas se preservan: "Rey - Hombre + Mujer ≈ Reina". Palabras con contextos similares tienen vectores cercanos. SageMaker tiene BlazingText que implementa Word2Vec altamente optimizado (100x más rápido). Los embeddings se usan como features de entrada para otros modelos ML.',
  },
  {
    id: 'mls-023',
    certId: 'mls',
    domain: 'Data Engineering',
    difficulty: 'hard',
    question: 'Un modelo de detección de fraude necesita features calculadas en tiempo real (ej: número de transacciones en los últimos 5 minutos para un usuario). ¿Cómo implementarlo?',
    options: [
      'Calcular los features en batch cada hora y almacenarlos en DynamoDB para lookup en inferencia',
      'Kinesis Data Streams → Kinesis Data Analytics (Flink) para cálculo de ventanas temporales → SageMaker Feature Store Online para lookup en tiempo real durante inferencia',
      'Lambda que consulta RDS en tiempo real para calcular el conteo de transacciones recientes por usuario',
      'Incluir el cálculo de features dentro del modelo SageMaker como pre-procesamiento integrado'
    ],
    correctIndex: 1,
    explanation: 'Para features de ventana temporal en tiempo real: Kinesis Streams ingesta eventos de transacciones, Kinesis Data Analytics (Apache Flink) calcula ventanas temporales (5 min, 1 hora, 1 día) con sliding/tumbling windows, escribe al Feature Store Online. Durante inferencia, el endpoint de SageMaker consulta el Feature Store Online (latencia <10ms) para obtener los features frescos. El batch (histórico) va al Offline Store para reentrenamiento.',
  },
  {
    id: 'mls-024',
    certId: 'mls',
    domain: 'ML Implementation and Operations',
    difficulty: 'medium',
    question: '¿Cuándo usar SageMaker Multi-Model Endpoints?',
    options: [
      'Para entrenar múltiples modelos en paralelo usando las mismas instancias de entrenamiento',
      'Para alojar miles de modelos en un solo endpoint compartiendo recursos — ideal cuando cada modelo tiene tráfico bajo y no justifica una instancia dedicada',
      'Para hacer ensemble de múltiples modelos y promediar sus predicciones automáticamente',
      'Multi-Model Endpoints solo soportan modelos de scikit-learn — para otros frameworks usar endpoints separados'
    ],
    correctIndex: 1,
    explanation: 'Multi-Model Endpoint (MME) carga y descarga modelos dinámicamente en un pool de instancias compartidas. Casos de uso: un modelo por cliente/tenant donde cada cliente tiene tráfico bajo (SaaS). En lugar de M instancias para M modelos (caro), un MME usa N<<M instancias con modelos en caché. Los modelos se cargan al primer request y se cachean en memoria. Soporta TensorFlow, PyTorch, XGBoost, MXNet.',
  },
  {
    id: 'mls-025',
    certId: 'mls',
    domain: 'Modeling',
    difficulty: 'hard',
    question: '¿Qué es el algoritmo Seq2Seq de SageMaker y para qué casos de uso está diseñado?',
    options: [
      'Un algoritmo de clustering que agrupa secuencias de eventos similares en comportamientos de usuario',
      'Un modelo encoder-decoder para tareas donde input y output son secuencias de diferente longitud: traducción automática, resumen de texto, y speech-to-text',
      'Un algoritmo de series de tiempo para forecasting de múltiples steps con recurrencia',
      'Una variante de Word2Vec que captura contexto bidireccional en oraciones largas'
    ],
    correctIndex: 1,
    explanation: 'Seq2Seq (Sequence-to-Sequence) usa arquitectura encoder-decoder: el encoder procesa el input de longitud variable a un vector de contexto fijo (representación), el decoder genera el output paso a paso usando attention sobre el contexto. Aplicaciones: traducción (inglés→español de diferente longitud), resumen (artículo→titular), chatbots (pregunta→respuesta). SageMaker tiene Seq2Seq como built-in con soporte para beam search.',
  },

  // ── SAP-C02 additional questions ──────────────────────────────────────────
  {
    id: 'sap-013',
    certId: 'sap',
    domain: 'Design for New Solutions',
    difficulty: 'hard',
    question: 'Una empresa necesita migrar 500TB de datos desde on-premises a S3 en 2 semanas con ancho de banda limitado (100Mbps disponible para migración). ¿Cuál es la solución?',
    options: [
      'AWS DataSync sobre la conexión de Internet — 100Mbps puede transferir ~108GB/día, insuficiente',
      'AWS Snowball Edge Storage Optimized — capacidad de 80TB por dispositivo, solicitar 7 dispositivos para los 500TB',
      'Direct Connect de 1Gbps temporal para la migración — más rápido que Internet',
      'Comprimir todos los datos con gzip antes de transferir para reducir el volumen a transferir'
    ],
    correctIndex: 1,
    explanation: 'Con 100Mbps: ~1TB/día → 500 días para 500TB. Claramente inviable en 2 semanas. Snowball Edge Storage Optimized tiene 80TB de capacidad usable. Solicitando 7 dispositivos (7×80TB=560TB), los datos se copian físicamente, se envían a AWS, y AWS los ingesta a S3. Tiempo total: ~1 semana de copiado + envío. DataSync y Direct Connect aceleran la transferencia por red pero no resuelven la limitación de 100Mbps.',
  },
  {
    id: 'sap-014',
    certId: 'sap',
    domain: 'Continuous Improvement for Existing Solutions',
    difficulty: 'hard',
    question: 'Una aplicación monolítica en EC2 tiene problemas de escalabilidad. Diferentes componentes (procesamiento de imágenes, notificaciones, pagos) tienen picos de carga en diferentes horarios. ¿Cuál es la estrategia de modernización gradual?',
    options: [
      'Reescribir toda la aplicación como microservicios en ECS en un solo sprint de 3 meses',
      'Strangler Fig Pattern: identificar componentes con mayor impacto, extraerlos a servicios independientes (Lambda/ECS) gradualmente detrás de un API Gateway mientras el monolito sigue funcionando',
      'Escalar verticalmente el monolito a instancias más grandes para manejar todos los picos',
      'Desplegar el monolito en múltiples regiones con Route 53 geolocation para distribuir la carga'
    ],
    correctIndex: 1,
    explanation: 'Strangler Fig Pattern: envuelve el monolito con un proxy (API Gateway), extrae funcionalidades una por una a microservicios, redirige el tráfico gradualmente. Sin riesgo big-bang. Para procesamiento de imágenes (Lambda + SQS), notificaciones (SNS + Lambda), pagos (ECS + SQS FIFO). Cada componente extrae se puede escalar independientemente. El monolito se "estrangula" gradualmente hasta desaparecer.',
  },
  {
    id: 'sap-015',
    certId: 'sap',
    domain: 'Accelerate Workload Migration',
    difficulty: 'hard',
    question: '¿Cómo migrar una base de datos Oracle 19c a Aurora PostgreSQL con mínimo downtime en producción?',
    options: [
      'Exportar con Oracle Data Pump, transferir a S3, importar con pg_restore durante una ventana de mantenimiento de 8 horas',
      'AWS DMS con replicación continua CDC: carga inicial completa + replica ongoing, y en el momento del cutover solo detener escrituras por minutos mientras el lag de replicación llega a 0',
      'AWS Schema Conversion Tool (SCT) migra automáticamente todo incluyendo procedimientos almacenados sin intervención manual',
      'Usar RDS Oracle → Aurora PostgreSQL migración directa con AWS Database Migration Service en modo instantáneo'
    ],
    correctIndex: 1,
    explanation: 'Para mínimo downtime: (1) SCT convierte el schema Oracle a PostgreSQL (90% automático, el resto manual); (2) DMS carga inicial completa mientras producción sigue en Oracle; (3) DMS CDC replica cambios en curso con lag de segundos; (4) En el cutover: freeze writes en Oracle, esperar que DMS lag = 0, redirigir conexiones a Aurora — downtime de 1-5 minutos. Nunca hacer migrations de producción con ventanas largas.',
  },
  {
    id: 'sap-016',
    certId: 'sap',
    domain: 'Design for Organizational Complexity',
    difficulty: 'hard',
    question: 'Una empresa con 200 cuentas AWS necesita implementar logging centralizado y prevenir que las cuentas miembro lo deshabiliten. ¿Cuál es la arquitectura correcta?',
    options: [
      'Instruir a cada equipo que configure CloudTrail individualmente con destino a un bucket central',
      'AWS Organizations con CloudTrail Organization Trail: crea automáticamente un trail en todas las cuentas miembro con destino a un S3 central en la cuenta de logging, y SCPs que deniegan deshabilitar CloudTrail',
      'CloudWatch Logs con subscriptions cross-account hacia una cuenta central de logs',
      'EventBridge con event buses cross-account que reenvían todos los eventos a la cuenta de seguridad'
    ],
    correctIndex: 1,
    explanation: 'Organization CloudTrail: configurado en la cuenta de gestión, se aplica automáticamente a todas las cuentas miembro actuales y futuras — sin configuración por cuenta. El destino S3 en una cuenta de logs separada garantiza que los logs no son modificables por cuentas miembro. SCPs que deniegan cloudtrail:DeleteTrail y cloudtrail:StopLogging impiden que las cuentas deshabiliten el logging incluso con permisos de admin local.',
  },
  {
    id: 'sap-017',
    certId: 'sap',
    domain: 'Design for New Solutions',
    difficulty: 'hard',
    question: 'Necesita diseñar una arquitectura de microservicios con comunicación síncrona (request/response) y asíncrona (eventos), con descubrimiento de servicios automático y tolerancia a fallos. ¿Cuál es el stack AWS correcto?',
    options: [
      'EC2 con balanceadores de carga NLB para sincrónico y SQS para asíncrono con IPs estáticas para descubrimiento',
      'ECS/EKS con AWS App Mesh (service mesh con Envoy proxies) para sincrónico, EventBridge para eventos asíncronos, y Cloud Map para descubrimiento de servicios',
      'Lambda para todos los microservicios con API Gateway sincrónico y SNS asíncrono — el modelo más simple',
      'Fargate con ELB para cada servicio y una tabla DynamoDB para el registro de servicios activos'
    ],
    correctIndex: 1,
    explanation: 'Para microservicios enterprise: App Mesh implementa el service mesh con Envoy (circuit breaking, retry automático, mutual TLS, observabilidad de tráfico) para comunicación síncrona. EventBridge para eventos asíncronos con schema registry. Cloud Map como registro de servicios que actualiza DNS automáticamente. Esta arquitectura separa las preocupaciones de networking (App Mesh) del código de negocio.',
  },
  {
    id: 'sap-018',
    certId: 'sap',
    domain: 'Cost Optimization',
    difficulty: 'hard',
    question: 'Una empresa tiene $2M anuales en EC2 On-Demand. El análisis muestra 70% de uso sostenido base y 30% de spikes irregulares. ¿Cuál es la estrategia de optimización de costos?',
    options: [
      'Migrar toda la carga a Spot Instances para máximo ahorro (70-90% de descuento)',
      '70% del uso base → 1-year Compute Savings Plans (hasta 66% descuento); 30% spikes → On-Demand/Spot según tolerancia a interrupción',
      'Reserved Instances de 3 años para el 100% del uso — máximo descuento disponible',
      'Spot Instances para el 70% base y On-Demand para el 30% de spikes'
    ],
    correctIndex: 1,
    explanation: 'Savings Plans son más flexibles que Reserved Instances (aplican a cualquier familia/tamaño/OS/región dentro de compute). Para la base predecible: 1-year Savings Plans ofrecen ~66% de descuento vs On-Demand sin el compromiso rígido de RI. Para spikes: Spot si la carga es tolerante a interrupciones (ahorro 70-90%), On-Demand si no. El 70% base en Savings Plans + 30% Spot ahorraría aproximadamente $1.2-1.4M anuales.',
  },
  {
    id: 'sap-019',
    certId: 'sap',
    domain: 'Design for Organizational Complexity',
    difficulty: 'hard',
    question: '¿Cuál es la diferencia entre AWS Organizations SCPs y Permission Boundaries en IAM?',
    options: [
      'SCPs son para usuarios federados; Permission Boundaries son para usuarios IAM nativos',
      'SCPs limitan los permisos máximos de todas las entidades IAM en una cuenta AWS (control a nivel organizacional); Permission Boundaries limitan los permisos máximos de un rol/usuario IAM específico (control a nivel de entidad individual)',
      'Permission Boundaries son más restrictivos que SCPs — una entidad necesita pasar ambos',
      'SCPs aplican solo a servicios; Permission Boundaries aplican solo a usuarios y grupos'
    ],
    correctIndex: 1,
    explanation: 'SCPs: definidos en Organizations, limitan lo que es posible hacer en una cuenta (ej: ninguna entidad en la cuenta puede crear recursos fuera de us-east-1). Se aplican a todos los roles y usuarios en la cuenta. Permission Boundaries: asociados a un rol/usuario IAM específico, limitan sus permisos máximos aunque sus políticas identity concedan más. Ambos son "maximum permissions" — la evaluación IAM requiere que una acción esté permitida por ambos.',
  },
  {
    id: 'sap-020',
    certId: 'sap',
    domain: 'Design for New Solutions',
    difficulty: 'hard',
    question: 'Necesita una arquitectura multi-región activo-activo donde los usuarios de cada región siempre lean datos locales con latencia <10ms, pero los writes deban ser globalmente consistentes. ¿Cuál es la solución?',
    options: [
      'DynamoDB Global Tables con lecturas locally del nearest region y writes que se replican globalmente en <1 segundo',
      'RDS Multi-AZ con read replicas cross-region — los writes van a primario y se replican en segundos',
      'Aurora Global Database con reads locales en cada región y writes dirigidos a la región primaria con RPO <1 segundo',
      'ElastiCache Redis en modo cluster con réplicas cross-region para lecturas ultrarrápidas'
    ],
    correctIndex: 2,
    explanation: 'Aurora Global Database: la región primaria maneja writes, las secundarias reciben replicación en <1 segundo (RPO). Las reads se sirven localmente en la región del usuario (<10ms). En caso de fallo de la región primaria, una secundaria puede ser promovida en <1 minuto (RTO). DynamoDB Global Tables también cumple pero sin el modelo relacional. Para datos relacionales con consistencia fuerte, Aurora Global es la respuesta correcta.',
  },
  {
    id: 'sap-021',
    certId: 'sap',
    domain: 'Continuous Improvement for Existing Solutions',
    difficulty: 'medium',
    question: '¿Qué herramienta AWS usar para obtener recomendaciones específicas de optimización de costos, performance, seguridad y resiliencia basadas en el estado actual de la infraestructura?',
    options: [
      'AWS Cost Explorer con recomendaciones de Reserved Instances y Savings Plans',
      'AWS Trusted Advisor — escanea la infraestructura y genera recomendaciones en 5 categorías: costos, performance, seguridad, fault tolerance y service limits',
      'AWS Compute Optimizer — recomendaciones de right-sizing para EC2, Lambda y ECS',
      'AWS Well-Architected Tool — evaluación manual del cumplimiento de los 6 pillars'
    ],
    correctIndex: 1,
    explanation: 'Trusted Advisor es el servicio de recomendaciones automatizadas más amplio: detecta Security Groups abiertos, MFA no habilitado en root, snapshots públicas, instancias sobre-provisionadas, service limits cercanos al máximo, etc. Con Business/Enterprise Support se obtienen las ~500 checks completas. Well-Architected Tool es más profundo pero requiere sesiones manuales de revisión. Compute Optimizer se especializa solo en right-sizing.',
  },
  {
    id: 'sap-022',
    certId: 'sap',
    domain: 'Design for Organizational Complexity',
    difficulty: 'hard',
    question: 'Una empresa adquirió otra empresa con su propia AWS Organization. ¿Cómo integrar ambas organizaciones manteniendo billing separado pero con políticas de seguridad comunes?',
    options: [
      'Crear una nueva AWS Organization y migrar manualmente todas las cuentas de ambas organizaciones',
      'Usar AWS Organizations invitation: invitar las cuentas de la organización adquirida a la organización principal, o establecer OU cross-org con SCPs comunes y billing separado via linked accounts',
      'Conectar ambas organizaciones via VPC Peering y AWS RAM para compartir recursos sin fusionar',
      'AWS Organizations no soporta fusionar dos organizaciones — requiere crear cuentas nuevas'
    ],
    correctIndex: 1,
    explanation: 'Para M&A de AWS Organizations: (1) Mover cuentas individuales invitándolas a la organización principal (deben salir de la organización adquirida primero); o (2) Mantener organizaciones separadas pero usar AWS Resource Access Manager para compartir recursos y SCPs paralelas. No existe "merge" nativo de organizations. Billing: las cuentas consolidadas se pueden separar por OU. Gobierno: SCPs se aplican en la jerarquía de la organización receptora.',
  },
  {
    id: 'sap-023',
    certId: 'sap',
    domain: 'Design for New Solutions',
    difficulty: 'hard',
    question: 'Necesita diseñar una solución de búsqueda full-text sobre un catálogo de 100 millones de productos con filtros facetados, autocompletado y relevancia personalizada. ¿Qué servicio AWS usar?',
    options: [
      'DynamoDB con Global Secondary Indexes para búsquedas por múltiples atributos',
      'Amazon OpenSearch Service (ElasticSearch) con índices optimizados, analyzers personalizados y plugin de ML para búsqueda personalizada',
      'RDS Aurora con índices de texto completo y stored procedures de búsqueda',
      'Amazon Kendra para búsqueda semántica inteligente sobre el catálogo de productos'
    ],
    correctIndex: 1,
    explanation: 'OpenSearch (Elasticsearch) es el estándar para búsqueda a escala: inverted index para full-text search con millones de documentos, faceted search con aggregations, completions suggester para autocompletado, y Learning to Rank plugin para personalización con modelos ML. DynamoDB no soporta full-text search. Kendra es ideal para búsqueda semántica sobre documentos no estructurados, no para catálogos de productos e-commerce.',
  },
  {
    id: 'sap-024',
    certId: 'sap',
    domain: 'Accelerate Workload Migration',
    difficulty: 'medium',
    question: '¿Cuáles son las 7 estrategias de migración (7 Rs) y cuándo usar Replatform vs. Refactor?',
    options: [
      'Las 7 Rs incluyen Retire, Retain, Rehost, Replatform, Repurchase, Refactor/Re-architect, Relocate. Replatform: migraciones rápidas con optimizaciones menores (RDS en lugar de MySQL self-managed). Refactor: reescribir para nube nativa cuando el negocio lo justifica',
      'Las 7 Rs son estrategias de backup y recovery, no de migración de aplicaciones',
      'Replatform y Refactor son equivalentes — ambos implican reescritura completa de la aplicación',
      'Rehost es la única estrategia recomendada por AWS para minimizar riesgo de migración'
    ],
    correctIndex: 0,
    explanation: '7 Rs: Retire (desconectar lo que no se usa), Retain (dejar on-premises), Rehost ("lift & shift" a EC2), Replatform ("lift, tinker & shift" — usar RDS, Elastic Beanstalk), Repurchase (pasar a SaaS), Refactor/Re-architect (rediseñar como cloud-native: microservicios, serverless), Relocate (VMware Cloud on AWS). Replatform: menor riesgo, menor beneficio. Refactor: mayor inversión, mayor beneficio a largo plazo.',
  },
  {
    id: 'sap-025',
    certId: 'sap',
    domain: 'Cost Optimization',
    difficulty: 'medium',
    question: '¿Qué es AWS Compute Optimizer y qué tipos de recursos analiza?',
    options: [
      'Una herramienta de compilación de código que optimiza aplicaciones para menor consumo de CPU',
      'Servicio que analiza métricas históricas de uso de EC2, Lambda, ECS, EBS y Auto Scaling Groups para recomendar el tipo/tamaño óptimo de recurso reduciendo costos sin sacrificar performance',
      'El servicio de Reserved Instance recommendations de Cost Explorer con análisis de patrones de uso',
      'Una herramienta de benchmarking que ejecuta tests de carga en instancias EC2 para seleccionar el tipo correcto'
    ],
    correctIndex: 1,
    explanation: 'Compute Optimizer usa ML para analizar 14 días de métricas CloudWatch (CPU, memoria con CloudWatch Agent, network, EBS) y genera recomendaciones de right-sizing. Detecta instancias over-provisioned (desperdicio) y under-provisioned (riesgo de performance). Soporta: EC2 instances, EC2 ASG, EBS volumes, Lambda (memory), ECS tasks on Fargate. Se integra con Savings Plans para calcular el ahorro total potencial.',
  },

  // ── SOA-C02 additional questions ──────────────────────────────────────────
  {
    id: 'soa-013',
    certId: 'soa',
    domain: 'Monitoring and Reporting',
    difficulty: 'medium',
    question: 'Necesita recibir una alerta cuando el CPU de un Auto Scaling Group supere el 80% durante más de 5 minutos consecutivos. ¿Cómo configurar esto?',
    options: [
      'EventBridge Rule que detecte el evento de scaling y notifique via SNS',
      'CloudWatch Alarm en la métrica CPUUtilization del ASG con estadística Average, período 300s, umbral 80, evaluationPeriods 1, y acción SNS',
      'CloudWatch Dashboard con widget de CPU y notificación manual al superar el umbral',
      'SSM Automation que evalúe el CPU cada minuto y envíe notificación si supera 80%'
    ],
    correctIndex: 1,
    explanation: 'CloudWatch Alarm: Metric=CPUUtilization, Namespace=AWS/EC2, Dimension=AutoScalingGroupName, Period=300 (5 min), Statistic=Average, Threshold=80, ComparisonOperator=GreaterThanThreshold, EvaluationPeriods=1. "Durante 5 minutos consecutivos" = periodo de 300 segundos con 1 evaluation period. La acción SNS envía notificación a un topic con suscriptores por email/SMS/Lambda.',
  },
  {
    id: 'soa-014',
    certId: 'soa',
    domain: 'Security and Compliance',
    difficulty: 'hard',
    question: 'Una auditoría detectó que hay instancias EC2 con Security Groups que permiten acceso SSH desde 0.0.0.0/0. ¿Cómo detectar y remediar automáticamente en todas las cuentas de la organización?',
    options: [
      'Revisar manualmente los Security Groups en cada cuenta y cerrar el puerto 22',
      'AWS Config Rule (restricted-ssh) para detectar + SSM Automation Remediation para revocar automáticamente la regla de ingreso permisiva',
      'GuardDuty detecta SGs abiertos y cierra automáticamente el puerto 22',
      'IAM Policy que deniegue la creación de Security Groups con puerto 22 abierto al mundo'
    ],
    correctIndex: 1,
    explanation: 'Config Rule "restricted-ssh" (managed rule) evalúa si algún SG tiene ingress en puerto 22 desde 0.0.0.0/0 o ::/0. La Remediation Action usando el documento SSM "AWS-DisablePublicAccessForSecurityGroup" revoca automáticamente la regla offending. Con Organizations Conformance Pack, se despliega en todas las cuentas y la remediación es automática en toda la organización.',
  },
  {
    id: 'soa-015',
    certId: 'soa',
    domain: 'Deployment and Provisioning',
    difficulty: 'medium',
    question: '¿Cuál es la diferencia entre CloudFormation StackSets y Nested Stacks?',
    options: [
      'StackSets: despliega un stack en múltiples cuentas/regiones simultáneamente. Nested Stacks: permite modularizar templates CloudFormation usando stacks referenciados dentro de otros stacks',
      'Nested Stacks son más modernos y reemplazan a StackSets para todos los casos de uso',
      'StackSets es para recursos de red; Nested Stacks para recursos de aplicación',
      'No hay diferencia funcional — ambos generan el mismo resultado final'
    ],
    correctIndex: 0,
    explanation: 'StackSets: despliegue cross-account y cross-region (ej: política de CloudTrail en 100 cuentas). Instancias del stack se crean independientemente en cada cuenta/región. Nested Stacks: modularización dentro de un único despliegue — un template padre referencia templates hijo via S3 URL, permitiendo reutilización y superar el límite de 500 recursos por template. Son herramientas complementarias, no alternativas.',
  },
  {
    id: 'soa-016',
    certId: 'soa',
    domain: 'Storage and Data Management',
    difficulty: 'medium',
    question: '¿Qué clase de almacenamiento EBS usar para una base de datos de producción que requiere latencia consistente <1ms y 16,000 IOPS?',
    options: [
      'gp3 (General Purpose SSD) — costo-efectivo para la mayoría de workloads de base de datos',
      'io2 Block Express — hasta 256,000 IOPS y latencia sub-milisegundo con durabilidad 99.999%',
      'st1 (Throughput Optimized HDD) — alto throughput para bases de datos secuenciales',
      'gp2 con volumen de 5TB para obtener automáticamente 15,000 IOPS baseline'
    ],
    correctIndex: 1,
    explanation: 'io2 Block Express es el EBS de más alto rendimiento: hasta 256,000 IOPS, 4,000 MB/s de throughput, latencia sub-milisegundo y durabilidad de 99.999% (comparado con 99.8-99.9% de otros tipos). Ideal para SAP HANA, Oracle y cargas de bases de datos críticas. gp3 ofrece hasta 16,000 IOPS pero sin garantía de latencia sub-ms constante. Para 16,000 IOPS con latencia consistente crítica, io2 es la respuesta.',
  },
  {
    id: 'soa-017',
    certId: 'soa',
    domain: 'Networking and Connectivity',
    difficulty: 'hard',
    question: 'Una instancia EC2 en una subnet privada no puede conectarse a Internet para actualizaciones de OS. ¿Cuál es la secuencia de troubleshooting correcta?',
    options: [
      'Verificar Security Groups → NACL → Tabla de rutas → NAT Gateway → Internet Gateway',
      'Reiniciar la instancia EC2 y esperar que la conectividad se restaure automáticamente',
      'Agregar directamente un Internet Gateway a la subnet privada para conectividad temporal',
      'Usar SSM Session Manager para conectarse y ejecutar updates sin necesidad de acceso a Internet'
    ],
    correctIndex: 0,
    explanation: 'Troubleshooting de conectividad en subnets privadas: (1) SG de la instancia: regla de egress para puertos 80/443 al destino; (2) NACL de la subnet: reglas de salida para 80/443 y entrada para respuestas (efímeros 1024-65535); (3) Tabla de rutas: ruta 0.0.0.0/0 apuntando al NAT Gateway; (4) NAT Gateway: estado activo, en subnet pública; (5) Subnet pública: tabla de rutas con 0.0.0.0/0 hacia Internet Gateway.',
  },
  {
    id: 'soa-018',
    certId: 'soa',
    domain: 'Cost and Performance Optimization',
    difficulty: 'medium',
    question: '¿Cómo configurar Cost Anomaly Detection para recibir alertas cuando el gasto AWS supere lo esperado?',
    options: [
      'CloudWatch Billing Alarm con umbral fijo de $1000 mensual',
      'AWS Cost Anomaly Detection con un monitor de tipo AWS Services — detecta anomalías usando ML y envía alertas via SNS cuando el spend supera el umbral configurado',
      'AWS Budgets con alertas al 80% y 100% del presupuesto mensual definido',
      'Revisar el Cost Explorer diariamente para detectar manualmente gastos inusuales'
    ],
    correctIndex: 1,
    explanation: 'Cost Anomaly Detection usa ML para modelar el comportamiento histórico del gasto y detecta anomalías estadísticas (no solo umbrales fijos). Puede configurarse por servicio individual, cuenta, tags o Cost Categories. Envía alertas individuales o digests diarios via SNS. A diferencia de Budgets (umbral fijo), detecta picos repentinos aunque estén por debajo del presupuesto mensual total.',
  },
  {
    id: 'soa-019',
    certId: 'soa',
    domain: 'Monitoring and Reporting',
    difficulty: 'hard',
    question: 'Necesita analizar logs de múltiples servicios (CloudTrail, ALB, VPC Flow Logs) en tiempo real para detectar patrones de acceso sospechosos. ¿Cuál es la arquitectura correcta?',
    options: [
      'Descargar logs de S3 diariamente y procesarlos con scripts Python locales',
      'CloudWatch Logs Insights con subscriptions → Kinesis Data Firehose → OpenSearch; o Amazon GuardDuty que analiza CloudTrail y VPC Flow Logs automáticamente',
      'Athena queries diarias sobre los logs en S3 para identificar patrones retrospectivamente',
      'CloudTrail Insights para detección de anomalías en actividad de API de forma automática'
    ],
    correctIndex: 1,
    explanation: 'Para análisis en tiempo real: CloudWatch Logs Subscriptions filtran y envían logs a Kinesis Data Firehose → OpenSearch (Kibana para visualización y alertas en tiempo real). Para detección automática sin infraestructura adicional: GuardDuty analiza natively CloudTrail, VPC Flow Logs y DNS Logs usando threat intelligence y ML. CloudTrail Insights detecta actividad de API inusual pero no correlaciona múltiples fuentes.',
  },
  {
    id: 'soa-020',
    certId: 'soa',
    domain: 'Deployment and Provisioning',
    difficulty: 'medium',
    question: '¿Qué es AWS Elastic Beanstalk y cuándo es la elección correcta sobre EC2 directo?',
    options: [
      'Un servicio de containerización que reemplaza Docker y ECS para aplicaciones web',
      'PaaS que gestiona automáticamente el aprovisionamiento de EC2, load balancers, auto scaling, patching del OS y despliegue de aplicaciones — ideal para equipos enfocados en código sin expertise en infraestructura',
      'Un servicio serverless equivalente a Lambda pero para aplicaciones web de larga duración',
      'Una herramienta de IaC alternativa a CloudFormation para despliegues de aplicaciones web'
    ],
    correctIndex: 1,
    explanation: 'Elastic Beanstalk es PaaS: el desarrollador sube el código (ZIP, WAR, Docker), y EB gestiona EC2, ELB, ASG, RDS opcional, CloudWatch, patching. Soporta Node.js, Python, Java, .NET, PHP, Ruby, Go y Docker. Ideal para startups y equipos sin DevOps dedicado. La personalización se hace via .ebextensions y ebconfig YAML. Para control total de la infraestructura o arquitecturas complejas, EC2+IaC es mejor.',
  },
  {
    id: 'soa-021',
    certId: 'soa',
    domain: 'Security and Compliance',
    difficulty: 'hard',
    question: '¿Cómo implementar rotación automática de access keys de usuarios IAM que tengan más de 90 días sin rotación?',
    options: [
      'IAM Policy que expire las keys automáticamente después de 90 días',
      'Config Rule (access-keys-rotated) que detecta keys antiguas + Lambda de remediación que desactiva la key antigua y notifica al usuario via SNS',
      'AWS Trusted Advisor detecta keys antiguas y las rota automáticamente sin intervención manual',
      'CloudTrail que detecta el último uso de la key y la rota si no se usa en 90 días'
    ],
    correctIndex: 1,
    explanation: 'IAM no tiene rotación automática nativa. La solución: (1) Config Rule managed "access-keys-rotated" con maxAccessKeyAge=90 detecta violaciones; (2) Remediation Action: Lambda que llama a iam:UpdateAccessKey(Status=Inactive) para desactivar la key old y iam:CreateAccessKey para crear nueva, notificando al usuario. Alternatively: EventBridge Scheduler diario que ejecuta un script que evalúa todas las keys via iam:ListAccessKeys.',
  },
  {
    id: 'soa-022',
    certId: 'soa',
    domain: 'Storage and Data Management',
    difficulty: 'medium',
    question: '¿Cuándo usar EFS (Elastic File System) vs EBS para almacenamiento de instancias EC2?',
    options: [
      'EFS para bases de datos de alto rendimiento; EBS para aplicaciones que necesitan archivos compartidos',
      'EFS: almacenamiento de archivos compartido entre múltiples instancias EC2 simultáneamente (NFS), escala automáticamente. EBS: disco dedicado a una instancia, mayor IOPS, necesario para OS y bases de datos',
      'EFS y EBS son equivalentes — usar EFS siempre porque es más barato',
      'EBS para arquitecturas multi-región; EFS solo para uso en una sola AZ'
    ],
    correctIndex: 1,
    explanation: 'EFS es NFS gestionado: múltiples instancias en la misma región (multi-AZ) montan el mismo sistema de archivos simultáneamente. Ideal para: CMS compartidos (WordPress multi-server), directorios home de usuarios, configuración compartida. EBS: volumen de bloque para una sola instancia (excepto io1/io2 Multi-Attach). Mejor latencia y IOPS para bases de datos. EFS escala automáticamente en capacidad; EBS requiere provisioning manual.',
  },
  {
    id: 'soa-023',
    certId: 'soa',
    domain: 'Cost and Performance Optimization',
    difficulty: 'hard',
    question: '¿Cómo reducir costos de transferencia de datos entre servicios AWS en la misma región?',
    options: [
      'Usar compresión de datos para reducir el volumen transferido y así los costos',
      'Asegurar que los servicios están en la misma AZ cuando sea posible; usar VPC Endpoints para servicios como S3 y DynamoDB (trafico no sale a Internet); Gateway Endpoints son gratuitos',
      'Usar CloudFront como caché intermedio para reducir llamadas directas entre servicios',
      'Consolidar todos los servicios en una sola instancia grande para eliminar transferencias inter-servicio'
    ],
    correctIndex: 1,
    explanation: 'Optimización de transfer costs: (1) Misma AZ: transferencia entre instancias en la misma AZ es gratis; entre AZs tiene costo ($0.01/GB). (2) VPC Gateway Endpoints para S3 y DynamoDB: el tráfico enruta por la red de AWS sin pasar por NAT Gateway (evita $0.045/GB de NAT). Interface Endpoints (PrivateLink) también evitan NAT pero tienen costo horario. (3) NAT Gateway: muy costoso para tráfico alto hacia S3 — usar VPC Endpoints.',
  },
  {
    id: 'soa-024',
    certId: 'soa',
    domain: 'Networking and Connectivity',
    difficulty: 'medium',
    question: '¿Qué es AWS Systems Manager Session Manager y qué ventaja tiene sobre SSH tradicional?',
    options: [
      'Una interfaz web para gestionar instancias EC2 desde la consola — equivalente a SSH pero más lento',
      'Acceso interactivo a instancias EC2 sin necesidad de abrir puerto 22, sin key pairs, con sesiones auditadas en CloudTrail y registradas en CloudWatch/S3, usando el IAM role de la instancia',
      'Una VPN point-to-site para conectarse a instancias en subnets privadas desde el equipo del administrador',
      'Session Manager solo funciona en instancias con IPs públicas — no sirve para subnets privadas'
    ],
    correctIndex: 1,
    explanation: 'Session Manager elimina la necesidad de gestionar key pairs SSH y abrir el puerto 22 (vector de ataque común). Requisitos: instancia con SSM Agent (preinstalado en Amazon Linux 2/Windows) e IAM role con permisos AmazonSSMManagedInstanceCore. Funciona en subnets privadas sin Internet (usando VPC Endpoints de SSM). Todo el acceso queda auditado en CloudTrail. Ideal para organizaciones con compliance estricto.',
  },
  {
    id: 'soa-025',
    certId: 'soa',
    domain: 'Deployment and Provisioning',
    difficulty: 'hard',
    question: 'Un CloudFormation stack falla durante un update y necesita determinar la causa raíz para corregir el template. ¿Cuál es el proceso correcto?',
    options: [
      'Borrar el stack y recrearlo — los stacks fallidos no son recuperables',
      'Revisar los Stack Events en CloudFormation (filtrar por FAILED) para identificar el recurso y mensaje de error específico, luego corregir el template y actualizar el stack',
      'Usar CloudTrail para ver la última llamada de API fallida y deducir el problema',
      'Revertir automáticamente al estado anterior usando el botón "Rollback" en la consola'
    ],
    correctIndex: 1,
    explanation: 'Stack Events en CloudFormation son el primer lugar para diagnosticar fallos: muestra cada recurso en orden cronológico con su estado (CREATE_FAILED, UPDATE_FAILED) y el mensaje de error detallado de la API subyacente. Filtrando por FAILED se identifica el recurso problemático y la causa (ej: "Bucket already exists", "Insufficient IAM permissions", "Resource limit exceeded"). Después del diagnóstico, corregir el template y hacer Update Stack.',
  },

  // ── SCS-C02 additional questions ──────────────────────────────────────────
  {
    id: 'scs-015',
    certId: 'scs',
    domain: 'Threat Detection and Incident Response',
    difficulty: 'hard',
    question: 'GuardDuty detectó "UnauthorizedAccess:IAMUser/ConsoleLoginSuccess.B" desde una IP en Rusia para un usuario que normalmente accede desde EE.UU. ¿Cuál es el primer paso de respuesta a incidentes?',
    options: [
      'Borrar el usuario IAM inmediatamente para eliminar el riesgo',
      'Desactivar todas las access keys del usuario + deshabilitar console access + iniciar sesión de CloudTrail forensics para determinar qué acciones tomó el usuario comprometido',
      'Cambiar la contraseña del usuario y notificarle para que investigue desde su lado',
      'Ignorar si es la primera vez — puede ser el usuario conectándose desde viaje'
    ],
    correctIndex: 1,
    explanation: 'Respuesta a incidente de credencial comprometida: (1) Contención: iam:UpdateAccessKey(Inactive) para todas las keys del usuario, iam:UpdateLoginProfile para deshabilitar consola, o adjuntar DenyAll policy. (2) Forensics: CloudTrail → filtrar por usuario en las últimas 24h para identificar acciones (recursos creados, datos accedidos). (3) Scope: determinar blast radius. (4) Recovery: rotar credenciales legítimas. No borrar el usuario — puede necesitarse para forensics.',
  },
  {
    id: 'scs-016',
    certId: 'scs',
    domain: 'Security Logging and Monitoring',
    difficulty: 'medium',
    question: '¿Qué servicio AWS agrega findings de seguridad de GuardDuty, Inspector, Macie, IAM Access Analyzer y otros en un panel centralizado con normalización de formato?',
    options: [
      'AWS CloudTrail Lake — centraliza eventos de múltiples servicios de seguridad',
      'AWS Security Hub — agrega, normaliza y prioriza findings de seguridad de múltiples servicios AWS y third-party usando el formato ASFF (Amazon Security Finding Format)',
      'Amazon Detective — investiga y visualiza findings de seguridad correlacionados',
      'AWS Config — consolida evaluaciones de compliance de múltiples Config Rules'
    ],
    correctIndex: 1,
    explanation: 'Security Hub agrega findings en ASFF desde GuardDuty, Inspector, Macie, IAM Access Analyzer, Firewall Manager, y 50+ integraciones third-party (Crowdstrike, Palo Alto, etc.). Incluye Security Standards (CIS AWS Foundations, PCI-DSS, NIST) con checks automáticos. Los findings se pueden enrutar a EventBridge para automatizar remediación. Amazon Detective es para investigación forense de findings de GuardDuty.',
  },
  {
    id: 'scs-017',
    certId: 'scs',
    domain: 'Infrastructure Security',
    difficulty: 'hard',
    question: '¿Cuál es la diferencia entre AWS WAF, AWS Shield Standard y AWS Shield Advanced?',
    options: [
      'Son el mismo servicio con tres niveles de precio — WAF es la versión básica, Shield Advanced es premium',
      'WAF: firewall de capa 7 (reglas HTTP, SQLi, XSS). Shield Standard: protección DDoS L3/L4 automática gratuita. Shield Advanced: protección DDoS mejorada con DRT support, cost protection y visibility en ataques en tiempo real',
      'Shield protege solo EC2; WAF protege solo CloudFront y API Gateway',
      'WAF requiere Shield Advanced — no puede usarse de forma independiente'
    ],
    correctIndex: 1,
    explanation: 'WAF: inspección a capa 7 — bloquea SQL injection, XSS, bad bots, IP reputation listas. Se asocia a CloudFront, ALB, API Gateway, AppSync. Shield Standard: incluido sin costo, protege contra ataques DDoS volumétricos L3/L4 comunes. Shield Advanced: $3,000/mes, añade protección L7 avanzada, acceso 24/7 al DDoS Response Team (DRT), protección de costos AWS durante ataques, y métricas en tiempo real del ataque.',
  },
  {
    id: 'scs-018',
    certId: 'scs',
    domain: 'Identity and Access Management',
    difficulty: 'hard',
    question: 'Necesita implementar "break glass" access — un rol de emergencia con acceso total que se activa solo en incidentes críticos y genera alertas auditables. ¿Cómo diseñarlo?',
    options: [
      'Crear un usuario IAM con AdministratorAccess y guardar las credenciales en una caja fuerte física',
      'Rol IAM con AdministratorAccess + Trust Policy que requiere MFA + EventBridge Rule en CloudTrail que dispara SNS alert cuando el rol es asumido',
      'Usar root user de la cuenta AWS como break glass — es el acceso de último recurso por diseño',
      'Crear un usuario IAM temporal con AWS CLI cuando se necesite y borrar inmediatamente después'
    ],
    correctIndex: 1,
    explanation: 'Break glass pattern: (1) Rol IAM con AdministratorAccess y nombre distinguible (ej: "BreakGlassRole"); (2) Trust Policy con condición MFA obligatorio (aws:MultiFactorAuthPresent); (3) CloudTrail Event → EventBridge Rule que filtra sts:AssumeRole para ese rol específico → SNS topic → PagerDuty/email equipo de seguridad. El alert inmediato garantiza supervisión. El rol no se usa normalmente y cada asunción es auditada.',
  },
  {
    id: 'scs-019',
    certId: 'scs',
    domain: 'Data Protection',
    difficulty: 'medium',
    question: '¿Cuál es la diferencia entre KMS Customer Managed Keys (CMK) y AWS Managed Keys, y cuándo usar cada uno?',
    options: [
      'Son equivalentes en seguridad — la única diferencia es el precio (CMK es gratis, AWS Managed cuesta $1/mes)',
      'CMK: control total de key policy, rotación manual/automática, eliminación programada, auditoría detallada en CloudTrail. AWS Managed Keys: gestionadas por AWS para un servicio específico, sin acceso a key policy, rotación automática cada 3 años',
      'CMK solo para datos en S3; AWS Managed Keys para todos los demás servicios',
      'AWS Managed Keys ofrecen mayor seguridad porque AWS gestiona directamente el material criptográfico'
    ],
    correctIndex: 1,
    explanation: 'AWS Managed Keys (aws/s3, aws/rds): creadas y gestionadas por AWS para un servicio, rotación cada 3 años, sin control sobre la key policy (solo el servicio puede usarla). CMK: control completo — define quién puede usar la key via Key Policy, programa eliminación con waiting period (7-30 días), audita cada uso en CloudTrail, controla rotación. CMK necesaria cuando: compliance requiere control de llaves, cross-account encryption, o necesitas importar material de clave.',
  },
  {
    id: 'scs-020',
    certId: 'scs',
    domain: 'Threat Detection and Incident Response',
    difficulty: 'hard',
    question: 'Amazon Macie detectó datos PII en un bucket S3 que debería contener solo datos de telemetría anonimizados. ¿Qué pasos tomar?',
    options: [
      'Deshabilitar el acceso público al bucket inmediatamente y notificar al equipo de cumplimiento',
      'Usar los findings de Macie para identificar los objetos específicos con PII → cuarentena del bucket (bloquear acceso público + agregar bucket policy restrictiva) → notificar al DPO → revisar el pipeline que genera los datos para corregir la fuente de la fuga',
      'Borrar todos los archivos del bucket para eliminar el riesgo de exposición de datos',
      'Esperar el reporte mensual de Macie para ver si la tendencia empeora antes de actuar'
    ],
    correctIndex: 1,
    explanation: 'Respuesta a descubrimiento de PII: (1) Identificar scope: Macie muestra qué objetos específicos contienen qué tipo de PII (SSN, email, credit cards); (2) Contención: bloquear acceso público + restringir ACLs del bucket; (3) Notificación: DPO/legal según GDPR/CCPA requirements (72h para notificación en GDPR); (4) Root cause: auditar el pipeline de datos que llenó el bucket; (5) Remediation: eliminar/anonimizar los datos PII. Borrar todo destruye evidencia forense.',
  },
  {
    id: 'scs-021',
    certId: 'scs',
    domain: 'Infrastructure Security',
    difficulty: 'medium',
    question: '¿Qué es AWS Network Firewall y cómo se diferencia de los Security Groups y NACLs?',
    options: [
      'Network Firewall es más restrictivo que NACLs y se configura igual pero a nivel de VPC completa',
      'Network Firewall: servicio gestionado de firewall stateful de capa 3-7 con reglas de IPS/IDS, domain filtering y protocolo de inspección profunda. SGs y NACLs: controles básicos de capa 3-4 sin inspección de contenido',
      'Network Firewall reemplaza completamente a los Security Groups — no pueden coexistir en la misma VPC',
      'La única diferencia es que Network Firewall puede filtrar por nombre de dominio DNS'
    ],
    correctIndex: 1,
    explanation: 'Security Groups: stateful, capa 4, por recurso. NACLs: stateless, capa 4, por subnet. Network Firewall: servicio gestionado basado en Suricata (open-source IDS/IPS), soporta reglas 5-tuple, reglas con estado (stateful), domain filtering (bloquear *.malware.com), inspección de protocolos (HTTP/HTTPS SNI), y threat intelligence integrada. Se despliega en una subnet dedicada con route tables para el traffic choke point.',
  },
  {
    id: 'scs-022',
    certId: 'scs',
    domain: 'Identity and Access Management',
    difficulty: 'hard',
    question: '¿Cómo usar IAM Access Analyzer para identificar recursos AWS expuestos a entidades externas a la cuenta o a Internet?',
    options: [
      'Access Analyzer escanea solo políticas IAM buscando permisos excesivos en usuarios y roles',
      'IAM Access Analyzer analiza políticas resource-based (S3, KMS, SNS, SQS, Lambda, IAM roles) y genera findings cuando detecta acceso desde fuera de la zona de confianza (cuenta, organización o Internet)',
      'Access Analyzer es equivalente a Trusted Advisor en la categoría de seguridad — detecta las mismas vulnerabilidades',
      'IAM Access Analyzer solo funciona con Organization Trails habilitados en CloudTrail'
    ],
    correctIndex: 1,
    explanation: 'Access Analyzer usa razonamiento lógico (no ML) para analizar políticas resource-based y determinar si entidades externas tienen acceso. Finding ejemplo: "S3 bucket permite acceso de cuenta 999999999 externa" o "KMS key permite descifrado desde todos los principals". La zona de confianza puede ser la cuenta, una OU, o la organización completa. Los findings incluyen el principal externo, las acciones permitidas y el recurso afectado.',
  },
  {
    id: 'scs-023',
    certId: 'scs',
    domain: 'Data Protection',
    difficulty: 'medium',
    question: '¿Cuál es la forma correcta de rotar automáticamente las credenciales de una base de datos RDS con AWS Secrets Manager?',
    options: [
      'Actualizar manualmente el secreto en Secrets Manager cada 90 días y reiniciar la aplicación',
      'Habilitar la rotación automática en el secreto de Secrets Manager — Secrets Manager usa una Lambda de rotación que genera nueva contraseña, la actualiza en RDS, y actualiza el secreto, todo sin downtime',
      'Usar RDS native password rotation y sincronizar manualmente con Secrets Manager',
      'Configurar un EventBridge Schedule que ejecute un script de rotación via SSM Run Command cada 90 días'
    ],
    correctIndex: 1,
    explanation: 'Secrets Manager tiene rotación nativa para RDS, Aurora, Redshift y DocumentDB. El proceso: (1) Lambda genera nueva contraseña; (2) Lambda actualiza RDS con la nueva contraseña vía SetMasterUserPassword; (3) Lambda actualiza el secreto en Secrets Manager. Durante la rotación, el secreto tiene versiones AWSPENDING (nueva) y AWSCURRENT (actual) simultáneamente para cero downtime. Las aplicaciones llaman GetSecretValue y obtienen siempre la versión AWSCURRENT.',
  },
  {
    id: 'scs-024',
    certId: 'scs',
    domain: 'Security Logging and Monitoring',
    difficulty: 'hard',
    question: 'Necesita detectar si alguien está intentando exfiltrar datos de un bucket S3 de manera gradual (pequeñas cantidades durante muchos días para evitar alertas de volumen). ¿Qué servicio usar?',
    options: [
      'S3 Access Logs con alertas de CloudWatch por número de GetObject por hora',
      'Amazon Macie — detecta accesos inusuales a datos sensibles usando ML y establece líneas base de comportamiento para detectar anomalías graduales',
      'CloudTrail con filtro de eventos S3:GetObject en CloudWatch Logs Insights',
      'GuardDuty con la categoría de hallazgos S3Protection habilitada'
    ],
    correctIndex: 3,
    explanation: 'GuardDuty S3 Protection analiza los eventos de datos de CloudTrail S3 (GetObject, PutObject, DeleteObject) y VPC Flow Logs para detectar accesos anómalos. Los tipos de findings incluyen: Exfiltration:S3/ObjectRead.Unusual (lectura inusual de objetos), Policy:S3/AccountBlockPublicAccessDisabled, e Impact:S3/MaliciousIPCaller. Macie detecta datos sensibles (PII) en S3 pero no patrones de acceso. GuardDuty tiene el contexto de threat intelligence para detectar exfiltración.',
  },
  {
    id: 'scs-025',
    certId: 'scs',
    domain: 'Infrastructure Security',
    difficulty: 'medium',
    question: '¿Cómo implementar compliance continuo que verifique automáticamente si las instancias EC2 tienen parches de seguridad aplicados?',
    options: [
      'Revisar manualmente el estado de parches en cada instancia EC2 mensualmente',
      'AWS Systems Manager Patch Manager con Patch Baseline + Compliance reporting → Config Rule o Security Hub para visibilidad centralizada del estado de parches en la organización',
      'Amazon Inspector evalúa automáticamente el estado de parches y aplica los faltantes',
      'CloudWatch Agent en cada instancia que reporte paquetes instalados a CloudWatch Logs para análisis'
    ],
    correctIndex: 1,
    explanation: 'SSM Patch Manager: define Patch Baselines (qué parches aprobar por severidad/categoría), programa Maintenance Windows para aplicación automática, y reporta Patch Compliance (cuántas instancias están compliant/non-compliant). Amazon Inspector 2 también evalúa vulnerabilidades de OS y las correlaciona con CVEs — complementa Patch Manager identificando vulnerabilidades aunque el paquete tenga parche disponible no aplicado. Security Hub agrega los findings de ambos.',
  },

  // ── DVA-C02 additional questions ──────────────────────────────────────────
  {
    id: 'dva-016',
    certId: 'dva',
    domain: 'Development with AWS Services',
    difficulty: 'medium',
    question: '¿Cuál es la diferencia entre DynamoDB PutItem y UpdateItem? ¿Cuándo usar cada uno?',
    options: [
      'PutItem y UpdateItem son equivalentes — solo difieren en el nombre',
      'PutItem reemplaza el ítem completo (o lo crea si no existe); UpdateItem modifica atributos específicos del ítem preservando el resto, o lo crea si no existe',
      'PutItem es más rápido porque no requiere lectura previa; UpdateItem hace una lectura antes de escribir',
      'PutItem para tablas con provisioned capacity; UpdateItem para tablas on-demand'
    ],
    correctIndex: 1,
    explanation: 'PutItem: si el ítem existe, lo reemplaza completamente (perderías atributos no incluidos en el nuevo PutItem). Si no existe, lo crea. UpdateItem: solo modifica los atributos especificados en UpdateExpression (SET, REMOVE, ADD, DELETE) dejando intactos los demás. Si el ítem no existe, lo crea con solo los atributos especificados. Para actualizaciones parciales de ítems grandes, siempre usar UpdateItem.',
  },
  {
    id: 'dva-017',
    certId: 'dva',
    domain: 'Security',
    difficulty: 'hard',
    question: 'Una función Lambda necesita acceder a un bucket S3 en otra cuenta. ¿Cuál es la forma segura de configurar este acceso?',
    options: [
      'Crear un usuario IAM en la cuenta destino y pasar las credenciales como variables de entorno en Lambda',
      'En la cuenta Lambda: IAM role con sts:AssumeRole; en la cuenta S3: IAM role con permisos S3 y Trust Policy que permite la cuenta Lambda + Bucket Policy que permite el rol de Lambda',
      'Usar AWS Access Keys estáticos en el código Lambda apuntando al bucket en la cuenta destino',
      'Lambda no puede acceder a recursos en otras cuentas AWS por razones de seguridad'
    ],
    correctIndex: 1,
    explanation: 'Cross-account S3 access: (1) Cuenta Lambda: execution role con sts:AssumeRole hacia el rol en la cuenta S3; (2) Cuenta S3: IAM role con s3:GetObject/PutObject y Trust Policy que permite el role ARN de Lambda asumir el rol; (3) Bucket Policy en S3: permite al rol cross-account. En el código Lambda: usar boto3 STS assume_role() para obtener credenciales temporales y luego acceder a S3. Nunca usar credenciales estáticas en Lambda.',
  },
  {
    id: 'dva-018',
    certId: 'dva',
    domain: 'Development with AWS Services',
    difficulty: 'hard',
    question: '¿Qué son las DynamoDB Transactions y cuándo usarlas? ¿Cuál es el costo?',
    options: [
      'Transacciones atómicas que garantizan que múltiples operaciones en múltiples ítems/tablas se ejecutan todas o ninguna — cuestan el doble de capacidad que operaciones individuales',
      'Un modo especial de DynamoDB que proporciona ACID completo a nivel de tabla — sin costo adicional',
      'Solo permiten operaciones en el mismo ítem — para múltiples ítems usar BatchWrite',
      'Las transacciones de DynamoDB tienen el mismo costo que las operaciones individuales sin overhead'
    ],
    correctIndex: 0,
    explanation: 'DynamoDB Transactions (TransactWriteItems / TransactGetItems): operaciones ACID en hasta 100 ítems en múltiples tablas. Costo: 2x el WCU/RCU estándar (paga por preparar + confirmar). Uso: transferencias bancarias, reservas de inventario, cualquier operación donde múltiples ítems deben actualizarse atómicamente. Condiciones: ConditionCheck dentro de la transacción puede abortar todo si una condición falla.',
  },
  {
    id: 'dva-019',
    certId: 'dva',
    domain: 'Deployment',
    difficulty: 'medium',
    question: '¿Cómo implementar CI/CD para una función Lambda con deployment canary y rollback automático?',
    options: [
      'Actualizar el código Lambda directamente con aws lambda update-function-code en el pipeline',
      'SAM/CloudFormation con DeploymentPreference type Canary10Percent5Minutes — CodeDeploy gestiona el shift de tráfico entre alias y revierte si CloudWatch Alarms fallan',
      'Crear múltiples versiones Lambda y usar Route 53 weighted routing para canary',
      'Blue/Green deployment no es posible en Lambda — solo en EC2 y ECS'
    ],
    correctIndex: 1,
    explanation: 'SAM DeploymentPreference con CodeDeploy: define alias de Lambda con pesos (ej: 10% a nueva versión, 90% a anterior). CloudWatch Alarms monitorizan errores/latencia. Si las alarmas fallan durante el canary, CodeDeploy revierte automáticamente al 100% de la versión anterior. Tipos de deployment: Canary (dos pasos), Linear (incrementos graduales), AllAtOnce (no recomendado para prod). El rollback es automático sin intervención manual.',
  },
  {
    id: 'dva-020',
    certId: 'dva',
    domain: 'Troubleshooting and Optimization',
    difficulty: 'hard',
    question: 'Una API Gateway + Lambda tiene latencia p99 alta de 3-4 segundos en el 1% de los requests. ¿Cuál es la causa más probable?',
    options: [
      'API Gateway tiene un límite de 10,000 RPS que está siendo alcanzado en picos',
      'Lambda cold starts — cuando una nueva instancia de Lambda se inicializa, descarga código + inicializa runtime, causando 1-3s de latencia adicional',
      'La función Lambda tiene un timeout configurado en 3 segundos que está siendo alcanzado',
      'API Gateway usa HTTP/1.1 — migrar a HTTP/2 para reducir la latencia'
    ],
    correctIndex: 1,
    explanation: 'Lambda cold start: cuando no hay una instancia warm disponible, Lambda inicializa una nueva (descarga imagen del contenedor, inicializa runtime Node.js/Python, ejecuta código de inicialización fuera del handler). Soluciones: (1) Provisioned Concurrency: mantiene N instancias siempre warm (costo adicional); (2) Lambda SnapStart para Java (snapshots del estado inicializado); (3) Mantener el init code mínimo; (4) Usar Node.js/Python (cold starts más rápidos que Java). El 1% en p99 es consistente con cold starts.',
  },
  {
    id: 'dva-021',
    certId: 'dva',
    domain: 'Development with AWS Services',
    difficulty: 'medium',
    question: '¿Cuál es la diferencia entre SQS Standard Queue y SQS FIFO Queue?',
    options: [
      'FIFO garantiza exactly-once y orden; Standard tiene higher throughput con best-effort ordering y at-least-once delivery',
      'Standard Queue es para producción; FIFO Queue es solo para desarrollo y testing',
      'FIFO Queue requiere más código — Standard Queue tiene las mismas garantías con mejor rendimiento',
      'No hay diferencia — ambas son equivalentes en todas las garantías de entrega'
    ],
    correctIndex: 0,
    explanation: 'SQS Standard: throughput ilimitado, at-least-once delivery (puede haber duplicados), best-effort ordering (puede llegar desordenado). SQS FIFO: exactamente-una-vez dentro de message group, orden estricto por grupo, 3,000 mensajes/segundo (con batching) o 300/segundo (sin). FIFO usa message group ID para paralelismo dentro de una cola. Usar FIFO para: procesamiento de pagos (no duplicados), órdenes secuenciales, workflows donde el orden importa.',
  },
  {
    id: 'dva-022',
    certId: 'dva',
    domain: 'Security',
    difficulty: 'medium',
    question: '¿Qué es Amazon Cognito User Pools y cuándo usar Cognito Identity Pools?',
    options: [
      'Son el mismo servicio — User Pools es el nombre antiguo, Identity Pools es el nombre moderno',
      'User Pools: directorio de usuarios con autenticación (login con email/contraseña, MFA, OAuth). Identity Pools: intercambia tokens de autenticación (de User Pools, Google, Facebook, o SAML) por credenciales IAM temporales para acceder a servicios AWS directamente',
      'User Pools para usuarios internos (empleados); Identity Pools para usuarios externos (clientes)',
      'Identity Pools solo funcionan con User Pools — no pueden usarse con proveedores externos'
    ],
    correctIndex: 1,
    explanation: 'User Pools es el IdP (Identity Provider): gestiona el ciclo de vida del usuario, autenticación (JWT tokens), MFA, hosted UI. Identity Pools (Federated Identities) es el intermediario para AWS: recibe tokens de User Pools, Google, Apple, Facebook, SAML, y los intercambia por credenciales IAM temporales via STS AssumeRoleWithWebIdentity. Juntos: el usuario se autentica en User Pool (JWT) → Identity Pool intercambia el JWT por credenciales IAM → el frontend accede a S3/DynamoDB directamente.',
  },
  {
    id: 'dva-023',
    certId: 'dva',
    domain: 'Development with AWS Services',
    difficulty: 'hard',
    question: '¿Cómo implementar paginación eficiente en DynamoDB para una tabla con millones de ítems?',
    options: [
      'Usar Scan con FilterExpression y procesar todos los resultados en memoria ordenándolos',
      'Query con Limit parameter y guardar el LastEvaluatedKey de la respuesta para usarlo como ExclusiveStartKey en la siguiente query — paginación basada en cursores sin offset',
      'Dividir la tabla en múltiples tablas por rango de fecha para limitar el número de ítems a escanear',
      'COUNT() los ítems primero y luego usar OFFSET/LIMIT como en SQL para páginas específicas'
    ],
    correctIndex: 1,
    explanation: 'DynamoDB no tiene OFFSET/LIMIT estilo SQL. La paginación usa cursors: (1) Primera query: Limit=25; DynamoDB retorna hasta 25 ítems + LastEvaluatedKey si hay más; (2) Siguiente página: misma query con ExclusiveStartKey=LastEvaluatedKey anterior; (3) Sin LastEvaluatedKey = última página. Scan es O(n) sobre toda la tabla — evitar para paginación de usuario. Query con índice es O(resultados) — eficiente con partition key definida.',
  },
  {
    id: 'dva-024',
    certId: 'dva',
    domain: 'Deployment',
    difficulty: 'medium',
    question: '¿Qué es AWS X-Ray y cómo se integra en una aplicación Node.js Lambda?',
    options: [
      'X-Ray es una herramienta de monitoreo de métricas similar a CloudWatch pero con más detalles de red',
      'X-Ray proporciona tracing distribuido — instrumentar con aws-xray-sdk-node, habilitar Active Tracing en Lambda, y X-Ray genera traces con segmentos por invocación, subsegmentos por llamadas a AWS, y Service Map de la arquitectura completa',
      'X-Ray solo funciona con aplicaciones en EC2 — Lambda tiene su propio sistema de tracing',
      'X-Ray requiere un agente instalado en cada instancia — no funciona en entornos serverless'
    ],
    correctIndex: 1,
    explanation: 'Integración X-Ray en Lambda Node.js: (1) habilitar Active Tracing en la configuración de Lambda; (2) require("aws-xray-sdk-core") y envolver el AWS SDK con AWSXRay.captureAWS(require("aws-sdk")); (3) usar AWSXRay.captureAsyncFunc() para subsegmentos custom. Lambda automáticamente crea un segmento por invocación. El Service Map en X-Ray Console muestra latencias p50/p99 entre cada nodo de la arquitectura.',
  },
  {
    id: 'dva-025',
    certId: 'dva',
    domain: 'Troubleshooting and Optimization',
    difficulty: 'hard',
    question: 'Una función Lambda con concurrencia máxima de 100 está procesando mensajes de SQS. La cola tiene 10,000 mensajes pendientes pero Lambda no está escalando más rápido. ¿Cuál es el problema?',
    options: [
      'SQS no puede invocar más de 100 funciones Lambda simultáneamente por diseño de servicio',
      'Lambda Event Source Mapping para SQS escala gradualmante (máx 60 invocaciones adicionales/minuto). Con reserved concurrency=100 y batches de 10 mensajes, solo se pueden procesar 1,000 mensajes/minuto máximo',
      'El problema es el batch size — debe incrementarse a 10,000 para procesar toda la cola en una invocación',
      'SQS Standard Queue no puede escalar Lambda — usar SQS FIFO para escalado automático'
    ],
    correctIndex: 1,
    explanation: 'Lambda SQS scaling: añade hasta 300 invocaciones concurrentes inicialmente, luego 60/minuto hasta el límite de concurrencia. Con reserved concurrency=100 y batch size=10, throughput máx = 100 invocaciones × 10 mensajes = 1,000 mensajes/procesamiento simultáneo. Para vaciar 10,000 mensajes más rápido: (1) incrementar reserved concurrency, (2) aumentar batch size (máx 10,000 mensajes), (3) habilitar "Report Batch Item Failures" para no re-procesar ítems exitosos.',
  },

  // ── SAA-C03 additional questions ──────────────────────────────────────────
  {
    id: 'saa-018',
    certId: 'saa',
    domain: 'Design Secure Architectures',
    difficulty: 'medium',
    question: 'Una aplicación web necesita que los archivos subidos por usuarios estén disponibles en múltiples regiones con latencia mínima de descarga a nivel mundial. ¿Cuál es la solución correcta?',
    options: [
      'Crear un bucket S3 en cada región y replicar manualmente usando scripts Lambda programados',
      'S3 con S3 Transfer Acceleration para uploads + CloudFront Distribution para descargas desde edge locations globales',
      'S3 Multi-Region Access Points con replicación bidireccional entre buckets y CloudFront',
      'EFS con mount targets en cada región para acceso concurrente global'
    ],
    correctIndex: 2,
    explanation: 'S3 Multi-Region Access Points con replicación CRR (Cross-Region Replication) bidireccional: los uploads van automáticamente al bucket más cercano geográficamente y se replican a todas las regiones. CloudFront cachea descargas en ~400 edge locations. Transfer Acceleration solo acelera uploads a una región. EFS no existe en modo multi-región.',
  },
  {
    id: 'saa-019',
    certId: 'saa',
    domain: 'Design Resilient Architectures',
    difficulty: 'hard',
    question: 'Una aplicación necesita procesar órdenes garantizando que cada orden se procese exactamente una vez, incluso si el procesador falla y se reinicia. ¿Qué arquitectura usar?',
    options: [
      'SQS Standard Queue con Lambda — la cola reintentar automáticamente en caso de fallo',
      'SQS FIFO Queue con visibility timeout apropiado + idempotency key en DynamoDB para deduplicación del procesador',
      'SNS Topic con múltiples suscriptores Lambda para procesamiento paralelo de órdenes',
      'EventBridge con retry policy automática y DLQ para mensajes fallidos'
    ],
    correctIndex: 1,
    explanation: 'SQS FIFO garantiza exactly-once delivery con deduplication ID. El visibility timeout oculta el mensaje mientras se procesa. Si el procesador falla sin hacer delete, el mensaje reaparece. Para idempotencia: guardar el order ID en DynamoDB al inicio del procesamiento — si ya existe, el procesador sabe que es un reintento y skippea. SQS Standard puede entregar el mensaje más de una vez.',
  },
  {
    id: 'saa-020',
    certId: 'saa',
    domain: 'Design High-Performing Architectures',
    difficulty: 'medium',
    question: '¿Qué tipo de instancia EC2 elegir para una base de datos en memoria (Redis self-managed) que requiere 384GB de RAM con máximo rendimiento de red?',
    options: [
      'r6g.12xlarge — Memory Optimized con burstable network performance',
      'x2idn.32xlarge — High Memory Optimized con hasta 3.8TB RAM y 100Gbps de red',
      'c6in.32xlarge — Compute Optimized con alta frecuencia de CPU para Redis single-threaded',
      'm6i.48xlarge — General Purpose balanceado entre memoria y compute'
    ],
    correctIndex: 0,
    explanation: 'Para Redis self-managed con 384GB de RAM, la familia r (Memory Optimized) es la correcta. r6g.12xlarge tiene 384GB de RAM con procesadores Graviton3 ARM, excelente price/performance, y Enhanced Networking. x2idn es para cargas que necesitan TBs de RAM (SAP HANA). c6in es para cargas compute-intensive no memory-bound. La familia r es el estándar para bases de datos en memoria.',
  },
  {
    id: 'saa-021',
    certId: 'saa',
    domain: 'Design Cost-Optimized Architectures',
    difficulty: 'medium',
    question: 'Una startup tiene un workload de desarrollo/testing que corre 8 horas diarias (lunes a viernes). ¿Cómo minimizar costos de EC2?',
    options: [
      'Reserved Instances de 1 año — el descuento compensa el tiempo que las instancias no corren',
      'EC2 Spot Instances con Auto Scaling Group — hasta 90% de ahorro con tolerancia a interrupciones de testing',
      'On-Demand instances con EventBridge Scheduler para arrancar/parar diariamente + Savings Plans',
      'AWS Fargate para contenedores — paga solo por CPU/memoria durante los 8 horas activas'
    ],
    correctIndex: 2,
    explanation: 'Para 8h/día × 5 días = 40h/semana ≈ 24% del tiempo activo. On-Demand + EventBridge Scheduler (start/stop automático) cuesta 24% de On-Demand mensual. Savings Plans (aplicables a horas activas) reducen ese 24% un 66% adicional. Spot es mejor precio pero puede interrumpirse durante testing. Reserved Instances no tienen sentido — pagas 100% aunque estén apagadas (RI es compromiso de costo, no de uso).',
  },
  {
    id: 'saa-022',
    certId: 'saa',
    domain: 'Design Secure Architectures',
    difficulty: 'hard',
    question: 'Necesita que una aplicación en ECS pueda escribir en DynamoDB y leer de S3, pero sin credenciales estáticas. ¿Cómo configurarlo?',
    options: [
      'Pasar AWS_ACCESS_KEY_ID y AWS_SECRET_ACCESS_KEY como variables de entorno en la task definition',
      'Crear un IAM Task Role en la ECS Task Definition — las credenciales se inyectan automáticamente y rotan via el ECS credential provider',
      'Usar Secrets Manager para almacenar las credenciales IAM y recuperarlas al iniciar el contenedor',
      'ECS no puede acceder a servicios AWS sin credenciales estáticas — usar EC2 Instance Profile en su lugar'
    ],
    correctIndex: 1,
    explanation: 'ECS Task Role (taskRoleArn en la Task Definition): ECS inyecta credenciales temporales via un endpoint local (169.254.170.2) que los SDKs de AWS encuentran automáticamente. Las credenciales rotan automáticamente cada pocas horas. Es equivalente al EC2 Instance Profile pero para contenedores individuales. Nunca pasar credenciales estáticas como variables de entorno — riesgo de exposición en logs y registros de contenedores.',
  },
  {
    id: 'saa-023',
    certId: 'saa',
    domain: 'Design Resilient Architectures',
    difficulty: 'medium',
    question: '¿Cuál es la diferencia entre RDS Multi-AZ y RDS Read Replicas?',
    options: [
      'Multi-AZ es para HA (failover automático a standby en <2min, sin downtime de datos); Read Replicas son para escalar lecturas y pueden estar en múltiples regiones',
      'Multi-AZ y Read Replicas son equivalentes — ambos proporcionan HA y escalabilidad de lecturas',
      'Read Replicas soportan failover automático; Multi-AZ solo es para backup',
      'Multi-AZ escala lecturas entre dos AZs; Read Replicas son para DR entre regiones únicamente'
    ],
    correctIndex: 0,
    explanation: 'Multi-AZ: replicación síncrona al standby, failover automático en ~1-2 minutos, el standby no sirve tráfico (no es read replica), solo para HA. Read Replicas: replicación asíncrona (eventual consistency), sirven tráfico de lectura (hasta 5 réplicas en RDS, 15 en Aurora), pueden ser cross-region para DR. Para HA usar Multi-AZ; para escalar lecturas usar Read Replicas; para máxima HA + lecturas: ambos.',
  },
  {
    id: 'saa-024',
    certId: 'saa',
    domain: 'Design High-Performing Architectures',
    difficulty: 'hard',
    question: 'Una API REST recibe 50,000 requests/segundo con picos de hasta 200,000. Los backends son microservicios en ECS. ¿Qué arquitectura de entrada usar?',
    options: [
      'Classic Load Balancer — el más estable para tráfico alto',
      'API Gateway + ALB: API Gateway para autenticación/throttling/caching en el edge, ALB para routing interno a microservicios ECS con sticky sessions si necesario',
      'NLB directamente a los contenedores ECS — mínima latencia sin layers adicionales',
      'Route 53 con weighted routing a múltiples ALBs para distribuir los 200,000 RPS'
    ],
    correctIndex: 1,
    explanation: 'API Gateway maneja autenticación (Cognito/Lambda Authorizer), throttling per-client, response caching, y escala automáticamente sin límite (con soft limits ajustables). ALB enruta a target groups de ECS con health checks, sticky sessions y reglas basadas en path/header. NLB es capa 4 (TCP/UDP) sin headers HTTP — no puede autenticar ni cachear. Para APIs REST, API Gateway + ALB es la arquitectura estándar.',
  },
  {
    id: 'saa-025',
    certId: 'saa',
    domain: 'Design Cost-Optimized Architectures',
    difficulty: 'medium',
    question: 'Una aplicación almacena 10TB de logs en S3 que se consultan frecuentemente los primeros 30 días y raramente después. ¿Cuál es la política de ciclo de vida óptima?',
    options: [
      'Mantener todo en S3 Standard — el acceso frecuente inicial justifica el costo',
      'S3 Intelligent-Tiering para todos los objetos — mueve automáticamente a tiers más baratos sin costo de retrieval',
      'S3 Standard por 30 días → transición a S3 Standard-IA → después de 90 días a S3 Glacier Instant Retrieval → después de 1 año a Glacier Deep Archive',
      'Borrar todos los logs después de 90 días para controlar costos de almacenamiento'
    ],
    correctIndex: 2,
    explanation: 'S3 Lifecycle Policy escalonada: (1) S3 Standard: 30 días (acceso frecuente, sin penalidad de retrieval); (2) Standard-IA después de 30 días: 60% más barato que Standard, retrieval de ms con costo por GB; (3) Glacier Instant Retrieval después de 90 días: retrieval en ms, 68% más barato que Standard-IA; (4) Deep Archive después de 1 año: más barato pero retrieval en horas. Intelligent-Tiering tiene costo de monitoreo por objeto que puede no valer la pena para logs.',
  },

  // ── AIF-C01 additional questions ──────────────────────────────────────────
  {
    id: 'aif-018',
    certId: 'aif',
    domain: 'Fundamentals of AI and ML',
    difficulty: 'medium',
    question: '¿Cuál es la diferencia entre AI, Machine Learning y Deep Learning?',
    options: [
      'Son términos intercambiables que describen el mismo campo tecnológico',
      'AI es el campo general (sistemas que simulan inteligencia); ML es un subconjunto (sistemas que aprenden de datos); Deep Learning es un subconjunto de ML (redes neuronales con muchas capas)',
      'Deep Learning es anterior a ML; ML es anterior a AI en orden de aparición histórica',
      'AI es para robots; ML para análisis de datos; Deep Learning para imágenes solamente'
    ],
    correctIndex: 1,
    explanation: 'Jerarquía: AI (campo amplio, 1950s) → Machine Learning (subconjunto, aprende de datos, 1980s) → Deep Learning (subconjunto de ML, redes neuronales profundas, 2010s). AI incluye sistemas basados en reglas (no ML). ML incluye algoritmos clásicos (regresión, SVM, árboles). Deep Learning requiere grandes datasets y GPU pero supera a ML clásico en imágenes, texto y audio.',
  },
  {
    id: 'aif-019',
    certId: 'aif',
    domain: 'Fundamentals of Generative AI',
    difficulty: 'medium',
    question: '¿Qué es RAG (Retrieval-Augmented Generation) y qué problema soluciona?',
    options: [
      'Una técnica para entrenar LLMs más rápido usando datos de entrenamiento pre-filtrados',
      'Combina retrieval de documentos relevantes de una base de conocimiento con generación del LLM — permite al modelo responder con información actualizada o privada sin reentrenamiento',
      'Un método para reducir el tamaño de los modelos de lenguaje para deployarlos en dispositivos móviles',
      'RAG es una arquitectura de API Gateway para reducir latencia en aplicaciones con LLMs'
    ],
    correctIndex: 1,
    explanation: 'RAG soluciona el "knowledge cutoff" y privacidad de datos: (1) El usuario hace una pregunta; (2) El sistema busca en una base de conocimiento privada/actualizada (vector DB, OpenSearch) los chunks más relevantes; (3) Los chunks se inyectan en el prompt del LLM como contexto; (4) El LLM genera una respuesta usando ese contexto. Amazon Bedrock con Knowledge Bases implementa RAG sin infraestructura propia.',
  },
  {
    id: 'aif-020',
    certId: 'aif',
    domain: 'Applications of Foundation Models',
    difficulty: 'hard',
    question: '¿Cuándo usar fine-tuning de un modelo base vs. prompt engineering para una aplicación empresarial?',
    options: [
      'Siempre usar fine-tuning — produce mejores resultados que cualquier prompt engineering',
      'Prompt engineering primero (rápido, sin costo de entrenamiento); fine-tuning cuando: el modelo necesita comportamiento especializado consistente, el contexto es demasiado grande para el prompt, o necesitas reducir latencia/costo eliminando ejemplos del prompt',
      'Fine-tuning es solo para modelos propios — para modelos de terceros usar solo prompts',
      'Ambos producen resultados idénticos — elegir basándose solo en el costo'
    ],
    correctIndex: 1,
    explanation: 'Prompt engineering: inmediato, iterativo, sin datos de entrenamiento. Funciona bien para tareas generales con few-shot examples. Fine-tuning: requiere 100s-1000s de ejemplos curados, tiempo y costo de entrenamiento, pero produce modelo especializado con comportamiento más consistente, respuestas más cortas (no necesita instrucciones extensas en el prompt) y puede adaptarse a vocabulario/estilo específico del dominio. Amazon Bedrock soporta fine-tuning de modelos base.',
  },
  {
    id: 'aif-021',
    certId: 'aif',
    domain: 'Guidelines for Responsible AI',
    difficulty: 'medium',
    question: '¿Qué son las "alucinaciones" en LLMs y cómo mitigarlas en aplicaciones empresariales?',
    options: [
      'Errores de latencia donde el modelo tarda demasiado en responder — se mitigan con caching',
      'El modelo genera información convincente pero factualmente incorrecta — mitigar con RAG (fundamentar en fuentes verificadas), chain-of-thought prompting, y verificación humana para decisiones críticas',
      'Cuando el modelo genera código malicioso — mitigar con filtros de contenido en Amazon Bedrock',
      'Errores de truncación donde el modelo corta respuestas largas — mitigar aumentando max_tokens'
    ],
    correctIndex: 1,
    explanation: 'Las alucinaciones ocurren porque los LLMs generan texto estadísticamente probable, no necesariamente factual. Mitigation: (1) RAG: el modelo cita fuentes verificadas en lugar de "recordar" hechos; (2) Temperature baja (0-0.3): respuestas más deterministas; (3) Chain-of-thought: el modelo "razona" paso a paso, reduciendo contradicciones; (4) Guardrails en Bedrock: filtran respuestas que mencionan fuentes no verificadas; (5) Human-in-the-loop para decisiones críticas.',
  },
  {
    id: 'aif-022',
    certId: 'aif',
    domain: 'AWS AI Services',
    difficulty: 'medium',
    question: '¿Qué servicio AWS usar para implementar un chatbot de servicio al cliente que entienda lenguaje natural, mantenga contexto de conversación y escale a un agente humano cuando sea necesario?',
    options: [
      'Amazon Lex — construye interfaces conversacionales con NLU/NLP, intents, slots y fulfillment Lambda',
      'Amazon Comprehend con procesamiento de texto para entender los mensajes del cliente',
      'Amazon Bedrock con Claude para respuestas generativas sin estructura de conversación predefinida',
      'Amazon Transcribe + Lambda para convertir voz a texto y procesar con reglas manuales'
    ],
    correctIndex: 0,
    explanation: 'Amazon Lex (misma tecnología que Alexa): modela la conversación con intents (qué quiere el usuario), slots (datos a recopilar) y fulfillment via Lambda. Maneja el contexto de conversación automáticamente. Integra con Amazon Connect para escalar a agentes humanos (handoff). Para chatbot empresarial estructurado, Lex es más controlable que LLMs generativos. Bedrock es mejor para Q&A abierta sobre documentos.',
  },
  {
    id: 'aif-023',
    certId: 'aif',
    domain: 'Fundamentals of Generative AI',
    difficulty: 'hard',
    question: '¿Qué es el "context window" de un LLM y cómo afecta el diseño de aplicaciones con Amazon Bedrock?',
    options: [
      'El tiempo que el modelo tarda en procesar una solicitud — mayor context window = mayor latencia',
      'La cantidad máxima de tokens (palabras/caracteres) que el modelo puede procesar en una sola llamada — determina cuánto texto de entrada + historial de conversación + documentos de contexto pueden incluirse',
      'El número de idiomas que el modelo soporta simultáneamente en una conversación multilingüe',
      'La ventana de tiempo durante la cual las respuestas del modelo están cacheadas para reutilización'
    ],
    correctIndex: 1,
    explanation: 'Context window limita el input+output total por llamada. Claude 3 (Bedrock): hasta 200K tokens (~150,000 palabras). GPT-4: 128K tokens. Implicaciones: (1) RAG necesario cuando los documentos superan el context window; (2) En conversaciones largas, hay que truncar el historial o hacer resumización; (3) Mayor context = mayor costo (se cobra por token de input). Diseñar aplicaciones para gestionar el contexto eficientemente es crítico en RAG y chatbots.',
  },
  {
    id: 'aif-024',
    certId: 'aif',
    domain: 'Applications of Foundation Models',
    difficulty: 'medium',
    question: '¿Cuál es la función de Amazon Bedrock Agents?',
    options: [
      'Un servicio de monitoreo de modelos de Bedrock que detecta degradación de performance',
      'Permite a los LLMs ejecutar acciones multi-paso: consultar APIs, ejecutar código, buscar en bases de conocimiento y encadenar tareas para completar objetivos complejos de forma autónoma',
      'Un servicio de fine-tuning automático que mejora continuamente los modelos basado en feedback de usuarios',
      'Gestiona el acceso y billing de múltiples modelos de Bedrock en una organización'
    ],
    correctIndex: 1,
    explanation: 'Bedrock Agents implementa el patrón ReAct (Reasoning + Acting): el LLM puede llamar a Action Groups (APIs Lambda definidas por el usuario), consultar Knowledge Bases (RAG), y encadenar múltiples pasos para completar tareas. Ejemplo: "reservar un vuelo" → el agente consulta disponibilidad, selecciona opciones, confirma con el usuario, procesa el pago — todo en una conversación. El agente mantiene el estado y decide qué herramienta usar en cada paso.',
  },
  {
    id: 'aif-025',
    certId: 'aif',
    domain: 'Guidelines for Responsible AI',
    difficulty: 'medium',
    question: '¿Qué son los Amazon Bedrock Guardrails y para qué casos de uso son esenciales?',
    options: [
      'Límites de rate de API para prevenir uso excesivo de modelos de Bedrock en producción',
      'Controles de seguridad configurables que filtran contenido dañino, PII, temas fuera de alcance y jailbreak attempts — esenciales en aplicaciones con usuarios finales para cumplir políticas de uso aceptable',
      'Monitoreo de costos de Bedrock con alertas cuando el spending supera umbrales definidos',
      'Restricciones de red (VPC) para que las llamadas a Bedrock no salgan al Internet público'
    ],
    correctIndex: 1,
    explanation: 'Bedrock Guardrails actúan como un filtro entre el usuario y el modelo: (1) Content filtering: bloquea violencia, odio, sexual, armas (configurable por nivel); (2) Topic denial: bloquea preguntas fuera del dominio (ej: app de soporte técnico no responde sobre política); (3) PII redaction: detecta y enmascara datos sensibles en prompts/respuestas; (4) Grounding check: verifica que las respuestas estén fundamentadas en las fuentes RAG; (5) Jailbreak detection. Esencial para aplicaciones B2C.',
  },

  // ── CLF-C02 additional questions ──────────────────────────────────────────
  {
    id: 'clf-021',
    certId: 'clf',
    domain: 'Cloud Concepts',
    difficulty: 'easy',
    question: '¿Cuáles son los tres modelos de despliegue de nube y en qué se diferencian?',
    options: [
      'Pública, Privada e Híbrida. Pública: recursos en AWS; Privada: recursos en data center propio; Híbrida: combinación de ambos',
      'Standard, Premium y Enterprise — niveles de servicio de AWS según el plan de soporte contratado',
      'Regional, Global y Local — según el alcance geográfico de los recursos desplegados',
      'Serverless, Containerizada y Virtualizada — modelos de abstracción de infraestructura'
    ],
    correctIndex: 0,
    explanation: 'Modelos de despliegue: (1) Cloud Pública (AWS, Azure, GCP): infraestructura compartida gestionada por el proveedor, pago por uso; (2) Cloud Privada: infraestructura dedicada, mayor control y seguridad, mayor costo; (3) Cloud Híbrida: combina on-premises con nube pública, conectadas via Direct Connect o VPN. AWS también ofrece Outposts (AWS on-premises) para casos que requieren latencia ultra-baja o soberanía de datos.',
  },
  {
    id: 'clf-022',
    certId: 'clf',
    domain: 'Security and Compliance',
    difficulty: 'easy',
    question: '¿Qué es el modelo de Responsabilidad Compartida de AWS y cuál es la distinción principal?',
    options: [
      'AWS y el cliente comparten por igual todas las responsabilidades de seguridad',
      'AWS es responsable de la seguridad "de" la nube (infraestructura física, hardware, software de virtualización); el cliente es responsable de la seguridad "en" la nube (datos, aplicaciones, IAM, OS, configuración de red)',
      'El cliente es responsable de todo; AWS solo provee el hardware',
      'AWS asume toda la responsabilidad de seguridad cuando el cliente contrata Enterprise Support'
    ],
    correctIndex: 1,
    explanation: 'AWS: seguridad de la infraestructura subyacente — centros de datos físicos, hardware, red global, software de virtualización/hipervisor. Cliente: seguridad de lo que construye en la nube — cifrado de datos, configuración de Security Groups/NACLs, actualizaciones del OS en EC2, gestión de IAM, aplicaciones. Con servicios gestionados (RDS, Lambda), AWS asume más responsabilidad (OS, patching del DB engine).',
  },
  {
    id: 'clf-023',
    certId: 'clf',
    domain: 'AWS Core Services',
    difficulty: 'easy',
    question: '¿Qué es Amazon Route 53 y cuáles son sus principales funcionalidades?',
    options: [
      'Un servicio de monitoreo de red que verifica la conectividad entre regiones AWS',
      'Un servicio DNS gestionado, altamente disponible y escalable que también ofrece registro de dominios, health checks y enrutamiento de tráfico (latency, geolocation, failover, weighted)',
      'Un servicio de VPN que conecta oficinas remotas a VPCs de AWS de forma segura',
      'Un balanceador de carga global que distribuye tráfico entre regiones AWS automáticamente'
    ],
    correctIndex: 1,
    explanation: 'Route 53 es el servicio DNS de AWS: traduce nombres de dominio a IPs. Funcionalidades: (1) DNS Autoritativo para dominios propios; (2) Registro de dominios (.com, .net, etc.); (3) Health checks para detectar endpoints caídos; (4) Routing policies: Simple, Weighted (A/B testing), Latency (usuario al endpoint más rápido), Geolocation (usuario a región geográfica), Failover (primario→secundario). El "53" viene del puerto estándar DNS.',
  },
  {
    id: 'clf-024',
    certId: 'clf',
    domain: 'Cloud Economics and Billing',
    difficulty: 'easy',
    question: '¿Qué es AWS Free Tier y cuáles son sus tres tipos?',
    options: [
      'Un plan de precios permanente que ofrece todos los servicios AWS a costo reducido para startups',
      'Free Tier tiene tres categorías: Always Free (servicios con límite permanente como Lambda 1M req/mes), 12 Months Free (servicios gratuitos el primer año como EC2 t2.micro 750h/mes), y Trials (prueba gratuita temporal de servicios específicos)',
      'Un período de evaluación de 30 días que incluye todos los servicios AWS sin límites',
      'AWS Free Tier es solo para cuentas edu — no disponible para cuentas comerciales'
    ],
    correctIndex: 1,
    explanation: 'AWS Free Tier: (1) Always Free: sin expiración — Lambda (1M requests/mes), DynamoDB (25GB), CloudWatch (10 métricas custom), SNS (1M publicaciones); (2) 12 Months Free: desde la fecha de creación de la cuenta — EC2 t2.micro (750h/mes), S3 (5GB), RDS (750h db.t2.micro); (3) Trials: tiempo limitado de nuevos servicios — SageMaker (2 meses), Comprehend (90 días). Ideal para aprender AWS sin costo.',
  },
  {
    id: 'clf-025',
    certId: 'clf',
    domain: 'Cloud Concepts',
    difficulty: 'easy',
    question: '¿Qué es la elasticidad en la nube y cómo se diferencia de la escalabilidad?',
    options: [
      'Son términos sinónimos — ambos describen la capacidad de manejar más carga',
      'Escalabilidad: capacidad de aumentar recursos para manejar mayor carga. Elasticidad: capacidad de escalar automáticamente TANTO hacia arriba (más carga) COMO hacia abajo (menos carga) según la demanda en tiempo real',
      'Elasticidad se refiere solo a la red; escalabilidad a compute y almacenamiento',
      'Escalabilidad es una característica de EC2; elasticidad es una característica de Lambda'
    ],
    correctIndex: 1,
    explanation: 'Escalabilidad: puede manejar más carga si se agregan recursos (puede ser manual). Elasticidad: ajuste automático y bidireccional — escala hacia arriba en picos y reduce capacidad (y costo) cuando la demanda baja. EC2 Auto Scaling Group: añade instancias cuando CPU > 70%, las termina cuando CPU < 30%. Esto es elasticidad — solo pagas por los recursos necesarios en cada momento, clave para optimización de costos en la nube.',
  },
];

export function getQuestionsByCert(certId: string): Question[] {
  return questions.filter(q => q.certId === certId);
}

export function getQuestionsByDomain(certId: string, domain: string): Question[] {
  return questions.filter(q => q.certId === certId && q.domain === domain);
}

export function getRandomQuestions(certId: string, count: number, excludeIds: string[] = []): Question[] {
  const pool = questions.filter(q => q.certId === certId && !excludeIds.includes(q.id));
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

export function getAdaptiveQuestions(certId: string, weakDomains: string[], count: number): Question[] {
  const allCertQuestions = questions.filter(q => q.certId === certId);

  // 70% from weak domains, 30% from other domains
  const weakPool = allCertQuestions.filter(q => weakDomains.includes(q.domain));
  const otherPool = allCertQuestions.filter(q => !weakDomains.includes(q.domain));

  const weakCount = Math.min(Math.ceil(count * 0.7), weakPool.length);
  const otherCount = Math.min(count - weakCount, otherPool.length);

  const weakSample = [...weakPool].sort(() => Math.random() - 0.5).slice(0, weakCount);
  const otherSample = [...otherPool].sort(() => Math.random() - 0.5).slice(0, otherCount);

  return [...weakSample, ...otherSample].sort(() => Math.random() - 0.5);
}
