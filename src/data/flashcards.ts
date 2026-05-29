export interface Flashcard {
  id: string;
  certId: string; // 'all' for universal cards
  category: 'limits' | 'comparisons' | 'concepts' | 'tips' | 'services';
  front: string;
  back: string;
}

export const flashcards: Flashcard[] = [
  // ── Universal / Multi-cert ────────────────────────────────────────────────
  {
    id: 'u-001',
    certId: 'all',
    category: 'limits',
    front: 'Lambda: timeout máximo, memoria máxima, tamaño de paquete de despliegue',
    back: '• Timeout: 15 minutos\n• Memoria: 128MB – 10,240MB (10 GB)\n• Paquete .zip: 50MB (zipped) / 250MB (unzipped)\n• Container image: hasta 10GB\n• /tmp storage: hasta 10GB',
  },
  {
    id: 'u-002',
    certId: 'all',
    category: 'limits',
    front: 'S3: durabilidad, disponibilidad, tamaño máximo de objeto, multipart upload',
    back: '• Durabilidad: 99.999999999% (11 nines)\n• Disponibilidad S3 Standard: 99.99%\n• Tamaño máximo de objeto: 5TB\n• Multipart upload recomendado: > 100MB, obligatorio > 5GB\n• Partes de multipart: 5MB mínimo (excepto última parte)',
  },
  {
    id: 'u-003',
    certId: 'all',
    category: 'limits',
    front: 'SQS: retention máximo, visibility timeout, tamaño de mensaje, long polling',
    back: '• Message retention: 1 min – 14 días (default: 4 días)\n• Visibility timeout: 0 – 12 horas (default: 30s)\n• Tamaño máximo de mensaje: 256KB\n• Long polling: hasta 20 segundos (reduce empty receives)\n• FIFO throughput: 3,000 msg/s con batching',
  },
  {
    id: 'u-004',
    certId: 'all',
    category: 'limits',
    front: 'DynamoDB: tamaño de ítem, WCU/RCU, índices por tabla',
    back: '• Tamaño máximo de ítem: 400KB\n• 1 WCU = 1 write de hasta 1KB/segundo\n• 1 RCU = 1 strongly consistent read de hasta 4KB/segundo (2 eventually consistent)\n• GSI por tabla: 20 (soft limit ajustable)\n• LSI por tabla: 5 (máximo fijo)\n• Partitions: 1 RCU/WCU por key, hasta 3000 RCU + 1000 WCU por partición',
  },
  {
    id: 'u-005',
    certId: 'all',
    category: 'limits',
    front: 'Kinesis Data Streams: throughput por shard, retención, límites de put/get',
    back: '• Write: 1 MB/s ó 1,000 registros/s por shard\n• Read: 2 MB/s por shard por consumidor\n• Enhanced Fan-Out: 2 MB/s por shard POR consumidor (paralelo)\n• Retención default: 24 horas\n• Retención máxima: 365 días\n• Tamaño máximo de registro: 1MB',
  },
  {
    id: 'u-006',
    certId: 'all',
    category: 'comparisons',
    front: 'SQS vs SNS vs EventBridge — ¿cuándo usar cada uno?',
    back: '• SQS: cola de mensajes punto-a-punto, desacoplamiento, procesamiento async. Fan-out con múltiples colas.\n• SNS: pub/sub, notificaciones push a múltiples suscriptores simultáneos (SQS, Lambda, email, HTTP).\n• EventBridge: event bus serverless, enrutamiento basado en reglas, integración con 200+ SaaS. Schema registry. Mejor para arquitecturas event-driven complejas.\n→ Orden típica: SNS → SQS (fan-out pattern para garantizar procesamiento)',
  },
  {
    id: 'u-007',
    certId: 'all',
    category: 'comparisons',
    front: 'EC2 vs Lambda vs ECS vs Fargate — modelo de responsabilidad',
    back: '• EC2: tú gestionas OS, patches, runtime, escala manual\n• ECS en EC2: tú gestionas las instancias del cluster\n• ECS en Fargate: AWS gestiona infraestructura subyacente, tú defines la tarea\n• Lambda: totalmente serverless, solo el código, escala automática, máx 15min\n→ Regla: Lambda para eventos cortos (<15min), Fargate para contenedores sin gestión de servidor, EC2 para control total o hardware especializado (GPU)',
  },
  {
    id: 'u-008',
    certId: 'all',
    category: 'comparisons',
    front: 'RDS vs Aurora vs DynamoDB — ¿qué base de datos elegir?',
    back: '• RDS: SQL estándar (MySQL, PostgreSQL, Oracle, SQL Server), hasta 64TB, Multi-AZ\n• Aurora: SQL compatible (MySQL/PostgreSQL), 3x/5x más rápido, hasta 128TB, 15 read replicas, Aurora Serverless v2\n• DynamoDB: NoSQL key-value/document, latencia sub-ms, escala a cualquier nivel, sin límite de almacenamiento, serverless\n→ Relacional + HA: Aurora. Queries SQL complejas: RDS. Millones de writes/s o flexibilidad de schema: DynamoDB',
  },
  {
    id: 'u-009',
    certId: 'all',
    category: 'concepts',
    front: 'Diferencia entre alta disponibilidad (HA), fault tolerance y disaster recovery',
    back: '• Alta Disponibilidad: minimizar downtime, sistema continúa operando con degradación acceptable. Ej: Multi-AZ RDS (failover ~1-2 min).\n• Fault Tolerance: sistema continúa operando SIN degradación ante fallos. Más costoso. Ej: S3 (11 nines durabilidad).\n• Disaster Recovery: recuperación ante eventos catastróficos (región completa). Estrategias: Backup&Restore (RTO horas), Pilot Light, Warm Standby, Multi-Site Active/Active.\n→ HA ≠ DR: HA es dentro de una región, DR es entre regiones',
  },
  {
    id: 'u-010',
    certId: 'all',
    category: 'tips',
    front: 'Reglas de oro del examen AWS: palabras clave → servicio',
    back: '• "sin servidor / serverless" → Lambda, Fargate, DynamoDB, Aurora Serverless\n• "tiempo real / real-time streaming" → Kinesis Data Streams\n• "costo mínimo / serverless analytics" → Athena\n• "contenido estático + baja latencia global" → CloudFront\n• "exactamente una vez / FIFO ordering" → SQS FIFO\n• "descubrimiento de datos PII" → Amazon Macie\n• "detección de amenazas / threat detection" → GuardDuty\n• "recomendaciones de seguridad" → Trusted Advisor\n• "compliance checks" → AWS Config',
  },

  // ── CLF-C02 ───────────────────────────────────────────────────────────────
  {
    id: 'clf-f001',
    certId: 'clf',
    category: 'concepts',
    front: '6 ventajas de la computación en la nube (según AWS)',
    back: '1. Cambio de gastos de capital a gastos variables\n2. Economías de escala masivas\n3. Eliminar suposiciones de capacidad\n4. Aumentar velocidad y agilidad\n5. Eliminar gastos en data centers\n6. Alcance global en minutos\n→ Recordar: "CEESA-G"',
  },
  {
    id: 'clf-f002',
    certId: 'clf',
    category: 'concepts',
    front: 'Los 6 pilares del AWS Well-Architected Framework',
    back: '1. Excelencia Operacional — automatización, mejora continua\n2. Seguridad — IAM, cifrado, auditoría\n3. Confiabilidad — recuperación de fallos, escalado\n4. Eficiencia de Rendimiento — recursos correctos para cada carga\n5. Optimización de Costos — eliminar desperdicio\n6. Sostenibilidad — minimizar impacto ambiental\n→ Mnemónico: "OSRECS" o "OSCAR-S"',
  },
  {
    id: 'clf-f003',
    certId: 'clf',
    category: 'services',
    front: 'Planes de soporte de AWS: Basic, Developer, Business, Enterprise On-Ramp, Enterprise',
    back: '• Basic: gratuito, foros, documentación, Trusted Advisor (7 checks)\n• Developer: desde $29/mes, soporte email, 1 contacto, business hours\n• Business: desde $100/mes, 24/7 phone/chat, API de Trusted Advisor completa, <1h respuesta críticos\n• Enterprise On-Ramp: desde $5,500/mes, TAM pool, <30min respuesta críticos\n• Enterprise: desde $15,000/mes, TAM dedicado, <15min respuesta críticos',
  },
  {
    id: 'clf-f004',
    certId: 'clf',
    category: 'comparisons',
    front: 'Modelos de precios de EC2: On-Demand, Reserved, Spot, Savings Plans, Dedicated',
    back: '• On-Demand: precio completo, sin compromiso, máxima flexibilidad\n• Reserved Instances (1 o 3 años): hasta 72% de descuento, pago anticipado opcional\n• Spot Instances: hasta 90% de descuento, AWS puede interrumpir con 2 min de aviso\n• Savings Plans (1 o 3 años): hasta 66% de descuento, flexible entre familias/regiones\n• Dedicated Hosts: servidor físico dedicado, para licencias por socket/core, compliance\n• Dedicated Instances: hardware dedicado, no servidor específico',
  },

  // ── SAA-C03 ───────────────────────────────────────────────────────────────
  {
    id: 'saa-f001',
    certId: 'saa',
    category: 'comparisons',
    front: 'ALB vs NLB vs GWLB — cuándo usar cada tipo de Load Balancer',
    back: '• ALB (Application LB): capa 7 HTTP/HTTPS, path-based routing, host-based routing, autenticación Cognito, WebSockets. Para microservicios y APIs REST.\n• NLB (Network LB): capa 4 TCP/UDP, ultra-baja latencia, IPs estáticas/Elastic IPs, millones de RPS. Para gaming, IoT, o cuando necesitas IP fija.\n• GWLB (Gateway LB): capa 3, protocolo GENEVE, para appliances de red virtuales (firewalls, IDS/IPS). Transparente para el tráfico.\n→ Web app: ALB. Latencia mínima o IP estática: NLB. Inspección de tráfico: GWLB',
  },
  {
    id: 'saa-f002',
    certId: 'saa',
    category: 'limits',
    front: 'S3 Storage Classes — costos relativos y casos de uso',
    back: '• Standard: acceso frecuente, mayor costo almacenamiento, sin min-duration\n• Standard-IA: acceso infrecuente, 60% más barato, min 30 días, retrieval fee\n• One Zone-IA: 20% más barato que Standard-IA, una sola AZ (riesgo)\n• Intelligent-Tiering: automático, monitoreo por objeto $0.0025/1000 objetos\n• Glacier Instant Retrieval: retrieval ms, min 90 días, más barato que Standard-IA\n• Glacier Flexible Retrieval: retrieval min-12h, min 90 días\n• Glacier Deep Archive: más barato, retrieval 12h, min 180 días\n→ Lifecycle policy para transición automática',
  },
  {
    id: 'saa-f003',
    certId: 'saa',
    category: 'concepts',
    front: 'VPC: componentes clave y sus funciones',
    back: '• Internet Gateway (IGW): permite tráfico bidireccional entre VPC e Internet\n• NAT Gateway: tráfico saliente de subnets privadas a Internet (no entrante)\n• Subnet pública: tabla de rutas apunta a IGW\n• Subnet privada: tabla de rutas apunta a NAT Gateway\n• Security Group: stateful, nivel de ENI/instancia, solo Allow rules\n• NACL: stateless, nivel de subnet, Allow y Deny rules (evalúa en orden numérico)\n• VPC Endpoint: acceso privado a servicios AWS sin Internet (Gateway: S3/DynamoDB gratis; Interface: otros servicios, tiene costo)',
  },
  {
    id: 'saa-f004',
    certId: 'saa',
    category: 'comparisons',
    front: 'EBS gp2 vs gp3 vs io1 vs io2 — diferencias clave',
    back: '• gp2: legacy, IOPS = 3×GB (máx 16,000), baseline burst\n• gp3: nuevo, 3,000 IOPS base incluidos, escala IOPS independiente de tamaño, 20% más barato que gp2\n• io1: provisioned IOPS, hasta 64,000 IOPS, ratio IOPS:GB = 50:1\n• io2: igual que io1 pero durabilidad 99.999% (vs 99.8-99.9%), ratio 500:1\n• io2 Block Express: hasta 256,000 IOPS, latencia sub-ms\n→ Siempre preferir gp3 sobre gp2. io2 para DBs críticas.',
  },

  // ── DVA-C02 ───────────────────────────────────────────────────────────────
  {
    id: 'dva-f001',
    certId: 'dva',
    category: 'limits',
    front: 'API Gateway: límites de throttling, payload, y timeout',
    back: '• Account-level default: 10,000 RPS, burst 5,000\n• Límite máximo de payload: 10MB (REST API)\n• Integration timeout: máximo 29 segundos (Lambda, HTTP backends)\n• WebSocket: 128KB por mensaje, 2 horas de conexión idle máx\n• Stage throttling y per-method throttling disponibles\n• Caching: 0.5GB – 237GB, TTL 0-3600s',
  },
  {
    id: 'dva-f002',
    certId: 'dva',
    category: 'concepts',
    front: 'DynamoDB: partition key design — qué hace una buena partition key',
    back: '• Una buena partition key tiene alta cardinalidad (muchos valores únicos)\n• Distribución uniforme de lecturas/escrituras entre partitions\n• Evitar "hot partitions": si el 90% del tráfico va a un solo valor, hay throttling\n• Técnica: agregar sufijo aleatorio al partition key (id + "_" + random(1-10))\n• Para series de tiempo: usar timestamp como sort key, fecha como partition key\n• GSI puede redistribuir el acceso con una partition key diferente\n→ Regla: diseñar para distribución uniforme, no para queries SQL',
  },
  {
    id: 'dva-f003',
    certId: 'dva',
    category: 'comparisons',
    front: 'CodeCommit vs CodeBuild vs CodeDeploy vs CodePipeline',
    back: '• CodeCommit: repositorio Git gestionado (como GitHub privado en AWS)\n• CodeBuild: compilación y testing de código (como Jenkins CI)\n• CodeDeploy: despliegue a EC2, ECS, Lambda, on-premises (rolling, blue/green, canary)\n• CodePipeline: orquestador CI/CD que encadena los servicios anteriores\n→ El stack completo: Code → CodePipeline → CodeBuild → CodeDeploy → Target\n• CodeStar: wrapper que configura todo el stack automáticamente (legacy)',
  },
  {
    id: 'dva-f004',
    certId: 'dva',
    category: 'concepts',
    front: 'CloudFormation: Mappings, Parameters, Outputs, Conditions',
    back: '• Parameters: inputs del usuario al crear/actualizar el stack (ej: Environment: prod/dev)\n• Mappings: tablas de lookup estáticas (ej: AMI-ID por región y OS)\n• Conditions: lógica condicional (ej: crear recurso solo si Environment=prod)\n• Outputs: valores exportables del stack (ej: VPC ID para referenciar en otro stack)\n• Fn::Sub: substitución de variables en strings\n• Fn::ImportValue: importar Output de otro stack\n→ Orden de evaluación: Parameters → Mappings → Conditions → Resources → Outputs',
  },

  // ── SOA-C02 ───────────────────────────────────────────────────────────────
  {
    id: 'soa-f001',
    certId: 'soa',
    category: 'services',
    front: 'CloudWatch: métricas, logs, alarms, dashboards, events — diferencias',
    back: '• Métricas: datos numéricos de series de tiempo (CPU, Network, custom). Retenidas 15 meses.\n• Logs: texto/JSON de aplicaciones y servicios. Retenido indefinidamente (configurable).\n• Log Insights: queries SQL-like sobre logs en tiempo real\n• Alarms: evalúan métricas y disparan acciones (SNS, ASG, EC2 reboot)\n• Dashboards: visualización de métricas y logs\n• Events/EventBridge: detecta cambios de estado en recursos AWS y enruta a targets\n→ Métricas default EC2: CPU, Network, Disk I/O. NO incluye memoria RAM (requiere CloudWatch Agent)',
  },
  {
    id: 'soa-f002',
    certId: 'soa',
    category: 'concepts',
    front: 'Systems Manager: servicios clave y sus funciones',
    back: '• Session Manager: acceso interactivo sin SSH/22, auditado en CloudTrail\n• Parameter Store: almacenamiento de configuración (String, StringList, SecureString con KMS)\n• Patch Manager: patching automático con Patch Baselines y Maintenance Windows\n• State Manager: mantiene configuración deseada (remedía drift automáticamente)\n• Run Command: ejecuta scripts en flota sin SSH\n• Automation: runbooks para operaciones complejas con control de tasa\n• Inventory: recopila metadata de software/hardware de instancias\n→ Requiere SSM Agent + IAM role AmazonSSMManagedInstanceCore',
  },
  {
    id: 'soa-f003',
    certId: 'soa',
    category: 'limits',
    front: 'Auto Scaling: tipos de scaling policies',
    back: '• Target Tracking: mantiene una métrica en un valor objetivo (ej: CPU al 50%). MÁS SIMPLE.\n• Step Scaling: incrementos variables según cuánto se excede el umbral\n• Simple Scaling: un solo ajuste por alarma (legacy, usa cooldown)\n• Scheduled Scaling: programa cambios de capacidad por hora/fecha (para picos conocidos)\n• Predictive Scaling: ML predice demanda futura basada en historial (requiere 24h de data)\n→ Cooldown period: tiempo que ASG espera antes de otro scaling action (default: 300s)',
  },

  // ── SCS-C02 ───────────────────────────────────────────────────────────────
  {
    id: 'scs-f001',
    certId: 'scs',
    category: 'concepts',
    front: 'IAM: evaluación de políticas — orden de precedencia',
    back: 'Orden de evaluación (si hay DENY en cualquier nivel → DENY final):\n1. Deny explícito en cualquier política → DENY inmediato\n2. SCP de Organizations (si aplica) → debe ALLOW\n3. Resource-based policy (si aplica)\n4. Identity-based policy (permisos del principal)\n5. Permission Boundary (si aplica) → debe ALLOW\n6. Session Policy (si es rol asumido)\n→ Por defecto todo está IMPLÍCITAMENTE DENEGADO. Se necesita ALLOW explícito para cada acción.',
  },
  {
    id: 'scs-f002',
    certId: 'scs',
    category: 'services',
    front: 'KMS: tipos de keys y operaciones',
    back: '• AWS Managed Keys: gestionadas por AWS para un servicio, sin key policy control, rotación cada 3 años\n• Customer Managed Keys (CMK): tú controlas key policy, rotación manual/automática anual, programas eliminación (7-30 días waiting period)\n• Custom Key Store (CloudHSM): material criptográfico en HSM dedicado, para compliance estricto\n• Operaciones: Encrypt (hasta 4KB directo), GenerateDataKey (DEK para datos grandes)\n• Envelope Encryption: datos cifrados con DEK, DEK cifrado con CMK\n→ CMK no se puede exportar. Solo se puede usar via API KMS.',
  },
  {
    id: 'scs-f003',
    certId: 'scs',
    category: 'comparisons',
    front: 'GuardDuty vs Inspector vs Macie vs Security Hub — qué detecta cada uno',
    back: '• GuardDuty: amenazas activas — actividad maliciosa, cuentas comprometidas, reconocimiento. Analiza CloudTrail, VPC Flow Logs, DNS Logs.\n• Inspector: vulnerabilidades — CVEs en EC2/containers, misconfiguraciones de red, software con vulnerabilidades conocidas.\n• Macie: datos sensibles — PII en S3 (SSNs, credit cards, passwords). Clasificación automática.\n• Security Hub: agregador — consolida findings de GuardDuty, Inspector, Macie, IAM Access Analyzer + third-party en formato ASFF.\n→ GuardDuty=comportamiento, Inspector=vulnerabilidades, Macie=datos, Security Hub=visibilidad unificada',
  },

  // ── SAP-C02 ───────────────────────────────────────────────────────────────
  {
    id: 'sap-f001',
    certId: 'sap',
    category: 'comparisons',
    front: 'DR Strategies: RPO/RTO por estrategia',
    back: '• Backup & Restore: RPO horas, RTO horas. Costo bajo. Solo backups fríos.\n• Pilot Light: RPO minutos, RTO 10-30 min. Core infrastructure siempre activa, escala en failover.\n• Warm Standby: RPO segundos, RTO 5-15 min. Versión reducida siempre activa.\n• Multi-Site Active/Active: RPO ~0, RTO ~0. Costo máximo. Tráfico distribuido entre regiones.\n→ Ecuación: menor RPO/RTO = mayor costo\n→ Warm Standby: la respuesta más común en el examen para RTO<15min',
  },
  {
    id: 'sap-f002',
    certId: 'sap',
    category: 'concepts',
    front: 'AWS Organizations: OU structure, SCPs, y cuentas especializadas',
    back: '• Root → Management Account (no hacer workloads aquí)\n• OUs: agrupan cuentas para aplicar SCPs\n• SCPs: no son permisos — son guardrails máximos. No conceden permisos por sí solos.\n• Cuentas especializadas recomendadas:\n  - Log Archive: CloudTrail central inmutable\n  - Security Tooling: GuardDuty, Security Hub, Config\n  - Shared Services: DNS, Active Directory, Transit Gateway\n  - Network: Direct Connect, Transit Gateway\n→ SCP deny Deny en management account no aplica — solo a miembros',
  },
  {
    id: 'sap-f003',
    certId: 'sap',
    category: 'comparisons',
    front: 'Opciones de conectividad híbrida: VPN vs Direct Connect',
    back: '• Site-to-Site VPN: Internet cifrado (IPSec), baja latencia variable, fácil de configurar, redundancia con 2 túneles, hasta 1.25 Gbps por túnel\n• Direct Connect: fibra física dedicada, latencia baja y consistente, ancho de banda hasta 100 Gbps, tarda semanas en provisionar, sin cifrado nativo (usar MACsec o VPN over DX para cifrado)\n• DX + VPN: backup — DX primario, VPN como failover automático via BGP\n→ Latencia consistente crítica: Direct Connect. Solución rápida: VPN. HA máxima: DX en 2 ubicaciones',
  },

  // ── DOP-C02 ───────────────────────────────────────────────────────────────
  {
    id: 'dop-f001',
    certId: 'dop',
    category: 'comparisons',
    front: 'Deployment strategies: Blue/Green vs Canary vs Rolling vs Recreate',
    back: '• Recreate: termina todo v1, despliega v2. Downtime. Solo para dev.\n• Rolling: reemplaza instancias gradualmente. Sin downtime, pero versiones mixtas temporalmente.\n• Canary: pequeño % de tráfico a v2 primero. Valida en producción real. Rollback rápido.\n• Blue/Green: dos environments completos. Switch instantáneo de tráfico. Rollback inmediato. Costo 2x durante la transición.\n→ Zero-downtime + rollback fácil: Blue/Green. Validación gradual con menos costo: Canary. ASG rolling: opción intermedia.',
  },
  {
    id: 'dop-f002',
    certId: 'dop',
    category: 'services',
    front: 'CloudFormation: Change Sets, Drift Detection, Stack Policies',
    back: '• Change Set: previsualiza QUÉ cambiará antes de aplicar un update. Muestra recursos a crear/modificar/eliminar.\n• Drift Detection: compara el estado actual de recursos vs el template. Identifica cambios manuales fuera de IaC.\n• Stack Policy: JSON que protege recursos específicos de updates accidentales (ej: proteger DB de replacement)\n• Rollback triggers: CloudWatch Alarms que disparan rollback automático si falla un update\n• StackSets: despliega stacks en múltiples cuentas/regiones via Organizations\n→ Stack Policy ≠ IAM Policy. Stack Policy solo aplica a updates del stack.',
  },

  // ── ANS-C01 ───────────────────────────────────────────────────────────────
  {
    id: 'ans-f001',
    certId: 'ans',
    category: 'concepts',
    front: 'BGP en AWS: AS_PATH prepending, MED, Local Preference',
    back: '• AS_PATH prepending: agrega ASNs al path para hacer una ruta menos preferida (usa para failover DX)\n• MED (Multi-Exit Discriminator): AWS lo usa para indicar preferencia al router del cliente\n• Local Preference: configurado en el router del cliente para preferir una ruta sobre otra\n• AWS usa ASN 7224 (privado)\n• BFD (Bidirectional Forwarding Detection): reduce tiempo de detección de fallos de ~90s a <1s\n→ Para priorizar DX sobre VPN: AS_PATH más corto en DX, más largo en VPN',
  },
  {
    id: 'ans-f002',
    certId: 'ans',
    category: 'limits',
    front: 'Transit Gateway: límites y capacidades clave',
    back: '• Adjuntos por TGW: hasta 5,000 (VPCs, VPNs, DX GWs, peerings)\n• Tablas de rutas por TGW: 20 (default, ajustable)\n• Rutas por tabla: 10,000\n• Bandwidth entre adjuntos: hasta 50 Gbps por par de VPC\n• TGW Peering: conecta TGWs en diferentes regiones (estático, sin propagación de rutas)\n• Appliance Mode: garantiza flujos simétricos para firewalls/proxies en la ruta\n→ TGW es central para arquitecturas hub-and-spoke con muchas VPCs',
  },

  // ── DEA-C01 ───────────────────────────────────────────────────────────────
  {
    id: 'dea-f001',
    certId: 'dea',
    category: 'comparisons',
    front: 'Data lake vs Data warehouse — diferencias conceptuales',
    back: '• Data Lake (S3 + Glue + Athena): almacena datos raw en formato nativo, schema-on-read, todos los tipos (structured/semi/unstructured), escala infinita, bajo costo\n• Data Warehouse (Redshift): datos procesados y estructurados, schema-on-write, solo datos curados, optimizado para BI y dashboards\n• Lakehouse (S3 + Redshift Spectrum + Delta Lake/Apache Iceberg): combina ambos — queries SQL sobre datos del lake con rendimiento de warehouse\n→ Lake para exploración y ML. Warehouse para reportes repetitivos y dashboards.',
  },
  {
    id: 'dea-f002',
    certId: 'dea',
    category: 'services',
    front: 'Glue: componentes principales y sus funciones',
    back: '• Data Catalog: repositorio central de metadata (tablas, schemas, particiones)\n• Crawler: escanea S3/RDS/DynamoDB y actualiza el Catalog automáticamente\n• ETL Jobs: scripts PySpark/Scala que transforman datos (modo batch o streaming)\n• Workflows: orquesta múltiples jobs y crawlers con triggers\n• DynamicFrame: abstracción de Glue sobre Spark DataFrame con manejo automático de schema inconsistente\n• Glue Studio: GUI visual para crear ETL sin código\n→ Crawlers populares en examen: identifican schema automáticamente para Athena',
  },

  // ── MLA-C01 ───────────────────────────────────────────────────────────────
  {
    id: 'mla-f001',
    certId: 'mla',
    category: 'concepts',
    front: 'Supervised vs Unsupervised vs Reinforcement Learning',
    back: '• Supervised: datos etiquetados (input + output conocido). Clasificación, regresión.\n  Ej: email = spam/no-spam\n• Unsupervised: datos sin etiquetas. Encuentra patrones ocultos.\n  Ej: clustering de clientes por comportamiento (K-Means)\n• Semi-supervised: pocos datos etiquetados + muchos sin etiquetar\n• Reinforcement: agente aprende por recompensas/penalizaciones en un ambiente\n  Ej: juegos de Atari, robots\n→ En AWS: SageMaker soporta los tres. SageMaker RL para reinforcement learning.',
  },
  {
    id: 'mla-f002',
    certId: 'mla',
    category: 'concepts',
    front: 'Métricas de evaluación de modelos — cuándo usar cada una',
    back: '• Accuracy: % correcto. SOLO para datos balanceados.\n• Precision: de todo lo que predije positivo, ¿cuánto era realmente positivo? (falsos positivos)\n• Recall: de todos los positivos reales, ¿cuánto detecté? (falsos negativos)\n• F1-Score: media armónica de Precision y Recall. Para clases desbalanceadas.\n• AUC-ROC: área bajo la curva ROC, mide discriminación. 0.5=random, 1.0=perfecto.\n• RMSE/MAE: para regresión. RMSE penaliza outliers más.\n→ Fraude (recall crítico), spam (precision crítica), cancer (recall crítico)',
  },

  // ── MLS-C01 ───────────────────────────────────────────────────────────────
  {
    id: 'mls-f001',
    certId: 'mls',
    category: 'services',
    front: 'SageMaker: algoritmos built-in y sus casos de uso',
    back: '• Linear Learner: clasificación binaria/multiclase y regresión lineal\n• XGBoost: gradient boosting, estado del arte para datos tabulares\n• K-Means: clustering no supervisado\n• PCA: reducción de dimensionalidad\n• DeepAR: forecasting de series de tiempo (muchas series relacionadas)\n• Object Detection / Image Classification: visión por computador\n• BlazingText: Word2Vec (embeddings) y clasificación de texto (muy rápido)\n• Seq2Seq: traducción, resumen de texto\n• IP Insights: detecta anomalías en pares usuario-IP\n• Random Cut Forest: detección de anomalías en series de tiempo',
  },
  {
    id: 'mls-f002',
    certId: 'mls',
    category: 'comparisons',
    front: 'SageMaker training: tipos de instancia ml.*',
    back: '• ml.c5 (compute): CPU intensivo, pre-procesamiento, inferencia batch\n• ml.m5 (general): balance CPU/memoria, training de modelos medianos\n• ml.r5 (memory): grandes datasets en memoria, NLP con vocabularios grandes\n• ml.p3 (GPU NVIDIA V100): deep learning, computer vision, NLP con LLMs\n• ml.p4d (GPU NVIDIA A100): LLMs grandes, training distribuido\n• ml.g4dn (GPU NVIDIA T4): inferencia GPU a menor costo que p3\n• ml.trn1 (AWS Trainium): optimizado para training de LLMs en AWS\n• ml.inf2 (AWS Inferentia2): optimizado para inferencia de LLMs en AWS',
  },

  // ── AIF-C01 ───────────────────────────────────────────────────────────────
  {
    id: 'aif-f001',
    certId: 'aif',
    category: 'services',
    front: 'Amazon Bedrock: modelos disponibles y sus fortalezas',
    back: '• Anthropic Claude 3 (Haiku/Sonnet/Opus): razonamiento, código, análisis largo. Hasta 200K context.\n• Amazon Titan: modelos propios de AWS para texto, embeddings e imágenes\n• Meta Llama 3: código y razonamiento, open-source\n• Mistral: eficiente, multilingüe\n• AI21 Jurassic: texto en español de alta calidad\n• Stability AI: generación de imágenes (Stable Diffusion)\n• Cohere: embeddings y clasificación de texto para enterprise\n→ Bedrock = API unificada. Paga por token consumido. Sin gestión de infraestructura.',
  },
  {
    id: 'aif-f002',
    certId: 'aif',
    category: 'concepts',
    front: 'Prompt Engineering: técnicas clave',
    back: '• Zero-shot: solo instrucción, sin ejemplos\n• Few-shot: 2-5 ejemplos input→output antes de la pregunta real\n• Chain-of-Thought (CoT): "Piensa paso a paso..." — mejora razonamiento\n• Role prompting: "Eres un experto en..." — mejora el estilo de respuesta\n• Temperature: 0=determinista, 1=creativo. Para facts usar 0-0.3.\n• Top-P: núcleo de tokens con probabilidad acumulada (0.9 = top 90%)\n• System prompt: instrucciones de comportamiento del modelo\n→ Para examen clínico/código: temperature baja + few-shot',
  },
];

export function getFlashcardsByCert(certId: string): Flashcard[] {
  return flashcards.filter(f => f.certId === certId || f.certId === 'all');
}

export function getFlashcardsByCategory(certId: string, category: Flashcard['category']): Flashcard[] {
  return flashcards.filter(f => (f.certId === certId || f.certId === 'all') && f.category === category);
}

export function getAllCategories(): Flashcard['category'][] {
  return ['limits', 'comparisons', 'concepts', 'tips', 'services'];
}
