export interface CheatSheetSection {
  title: string;
  items: CheatSheetItem[];
}

export interface CheatSheetItem {
  label: string;
  value: string;
  note?: string;
}

export interface CheatSheet {
  certId: string;
  sections: CheatSheetSection[];
}

export const cheatsheets: CheatSheet[] = [
  {
    certId: 'clf',
    sections: [
      {
        title: 'Servicios Clave por Categoría',
        items: [
          { label: 'Compute', value: 'EC2, Lambda, ECS, Fargate, Elastic Beanstalk, Lightsail' },
          { label: 'Storage', value: 'S3, EBS, EFS, Glacier, Storage Gateway' },
          { label: 'Database', value: 'RDS, Aurora, DynamoDB, ElastiCache, Redshift' },
          { label: 'Networking', value: 'VPC, Route 53, CloudFront, Direct Connect, API Gateway' },
          { label: 'Security', value: 'IAM, KMS, CloudTrail, Shield, WAF, GuardDuty, Inspector' },
          { label: 'Monitoring', value: 'CloudWatch, AWS Config, Trusted Advisor, Cost Explorer' },
          { label: 'Migration', value: 'Snowball, DMS, Server Migration Service, Migration Hub' },
        ],
      },
      {
        title: 'Modelo de Responsabilidad Compartida',
        items: [
          { label: 'AWS es responsable de', value: 'Hardware físico, red global, instalaciones, hipervisor, software de servicios gestionados' },
          { label: 'Cliente es responsable de', value: 'Datos del cliente, IAM, cifrado de datos, configuración de red, OS en EC2, aplicaciones' },
          { label: 'Responsabilidad varía', value: 'Con servicios gestionados (RDS), AWS asume más: OS, patches de DB. Cliente: datos, acceso.' },
        ],
      },
      {
        title: 'Planes de Soporte',
        items: [
          { label: 'Basic', value: 'Gratis. Documentación, foros, Trusted Advisor (7 checks básicos), Health Dashboard.' },
          { label: 'Developer', value: 'Desde $29/mes. Email soporte técnico, 1 contacto, horario laboral, <12h respuesta general.' },
          { label: 'Business', value: 'Desde $100/mes. 24/7 phone/chat, todos los Trusted Advisor checks, <1h producción crítica.' },
          { label: 'Enterprise On-Ramp', value: 'Desde $5,500/mes. Pool de TAMs, <30min críticos, Concierge support.' },
          { label: 'Enterprise', value: 'Desde $15,000/mes. TAM dedicado, <15min críticos, revisiones arquitecturales.' },
        ],
      },
      {
        title: 'Precios de EC2',
        items: [
          { label: 'On-Demand', value: 'Sin compromiso, precio completo por hora/segundo. Mayor flexibilidad.' },
          { label: 'Spot', value: 'Hasta 90% descuento. AWS puede interrumpir con 2 min aviso. Para workloads tolerantes a interrupciones.' },
          { label: 'Reserved (1 ó 3 años)', value: 'Hasta 72% descuento. Compromiso de uso. No hay descuento cuando está apagado.' },
          { label: 'Savings Plans (1 ó 3 años)', value: 'Hasta 66% descuento. Flexible entre familias/regiones/OS. Compromiso de spend por hora.' },
          { label: 'Dedicated Host', value: 'Servidor físico dedicado. Para licencias BYOL (Oracle, Windows por socket/core).' },
        ],
      },
      {
        title: 'AWS Well-Architected — 6 Pilares',
        items: [
          { label: '1. Excelencia Operacional', value: 'Automatizar cambios, responder a eventos, mejorar continuamente las operaciones' },
          { label: '2. Seguridad', value: 'Identidad, detección, protección de infraestructura, protección de datos, respuesta a incidentes' },
          { label: '3. Confiabilidad', value: 'Recuperación de fallos, escalado automático, gestión de cambios' },
          { label: '4. Eficiencia de Rendimiento', value: 'Selección correcta de recursos, monitoreo, trade-offs' },
          { label: '5. Optimización de Costos', value: 'Gestión financiera, modelo consumo, recursos correctos, optimización over time' },
          { label: '6. Sostenibilidad', value: 'Minimizar impacto ambiental, maximizar eficiencia de recursos' },
        ],
      },
    ],
  },

  {
    certId: 'saa',
    sections: [
      {
        title: 'EC2 — Tipos de Instancia',
        items: [
          { label: 'General Purpose (m, t)', value: 'Balance CPU/memoria. t3/t4g: burstable (créditos CPU). m6i/m7g: producción general.' },
          { label: 'Compute Optimized (c)', value: 'Alta CPU. HPC, batch, gaming servers, encoding de video.' },
          { label: 'Memory Optimized (r, x, z)', value: 'Alta RAM. Bases de datos en memoria, SAP HANA, big data en memoria.' },
          { label: 'Storage Optimized (i, d, h)', value: 'Alto IOPS local (NVMe SSD) o alta densidad HDD. NoSQL, data warehouses, HDFS.' },
          { label: 'Accelerated Computing (p, g, trn, inf)', value: 'GPU/Trainium/Inferentia. ML training, rendering, HPC.' },
        ],
      },
      {
        title: 'S3 — Clases de Almacenamiento',
        items: [
          { label: 'Standard', value: '99.99% disponibilidad. Sin min-duration. Acceso frecuente.' },
          { label: 'Standard-IA', value: '99.9% disponibilidad. Min 30 días. Fee por retrieval. ~40% más barato.' },
          { label: 'One Zone-IA', value: '99.5% disponibilidad, una sola AZ. Min 30 días. Para datos reproducibles.' },
          { label: 'Glacier Instant', value: 'Min 90 días. Retrieval en milisegundos. Para backups activos.' },
          { label: 'Glacier Flexible', value: 'Min 90 días. Retrieval: Expedited (1-5min), Standard (3-5h), Bulk (5-12h).' },
          { label: 'Deep Archive', value: 'Min 180 días. Retrieval: Standard (12h), Bulk (48h). Más barato de todos.' },
          { label: 'Intelligent-Tiering', value: 'Automático. Mueve objetos según patrones de acceso. Fee de monitoreo por objeto.' },
        ],
      },
      {
        title: 'Load Balancers',
        items: [
          { label: 'ALB (capa 7)', value: 'HTTP/HTTPS/gRPC. Path-based/host-based routing. WebSockets. Cognito auth. Ideal para microservicios.' },
          { label: 'NLB (capa 4)', value: 'TCP/UDP/TLS. Ultra-baja latencia. IPs estáticas. Millones de RPS. Para TCP pass-through.' },
          { label: 'GWLB (capa 3)', value: 'Protocolo GENEVE. Para firewalls/IDS/IPS virtuales. IP destino transparente.' },
          { label: 'Classic LB (legacy)', value: 'No usar para nuevas arquitecturas. Solo para migración desde legacy.' },
        ],
      },
      {
        title: 'RDS / Aurora',
        items: [
          { label: 'Multi-AZ', value: 'HA: replicación síncrona a standby en otra AZ. Failover automático ~1-2 min. Standby no sirve tráfico.' },
          { label: 'Read Replicas', value: 'Escalar lecturas: replicación asíncrona. Hasta 15 réplicas (Aurora), 5 (RDS). Pueden ser cross-region.' },
          { label: 'Aurora vs RDS', value: 'Aurora: 3x/5x más rápido, hasta 128TB, storage automático, 15 read replicas, Aurora Serverless v2.' },
          { label: 'Aurora Global Tables', value: 'Reads locales en cada región (<10ms), writes a región primaria. RPO <1s, RTO <1min en failover.' },
          { label: 'Backup', value: 'Automated backups (1-35 días) + Snapshots manuales. Point-in-time recovery.' },
        ],
      },
      {
        title: 'Route 53 — Routing Policies',
        items: [
          { label: 'Simple', value: 'Un registro → uno o múltiples IPs (random). Sin health checks.' },
          { label: 'Weighted', value: 'Distribución de tráfico por porcentaje. A/B testing.' },
          { label: 'Latency', value: 'Enruta al endpoint con menor latencia de red para el usuario.' },
          { label: 'Geolocation', value: 'Enruta por ubicación geográfica del usuario (país/continente).' },
          { label: 'Geoproximity', value: 'Como Geolocation pero con bias para ampliar/reducir regiones de cobertura.' },
          { label: 'Failover', value: 'Primario activo, secundario en standby. Health check en primario.' },
          { label: 'Multi-Value', value: 'Hasta 8 IPs aleatorias, con health checks por cada uno. No reemplaza ELB.' },
        ],
      },
    ],
  },

  {
    certId: 'dva',
    sections: [
      {
        title: 'Lambda — Configuración Clave',
        items: [
          { label: 'Timeout', value: 'Máximo 15 minutos (900 segundos). Default 3 segundos.' },
          { label: 'Memoria', value: '128MB – 10,240MB. El CPU escala proporcionalmente con la memoria.' },
          { label: 'Concurrencia', value: 'Reserved: garantiza capacidad. Provisioned: instancias warm pre-inicializadas (elimina cold starts).' },
          { label: 'Invocación', value: 'Síncrona (API Gateway, CLI), Asíncrona (S3 events, SNS → reintentos automáticos + DLQ), Event Source Mapping (SQS, Kinesis, DynamoDB Streams).' },
          { label: 'Deployment', value: 'Versiones inmutables + Aliases con pesos de tráfico. CodeDeploy para canary/linear.' },
          { label: 'Layers', value: 'Paquetes de dependencias reutilizables. Hasta 5 layers por función. 250MB total.' },
        ],
      },
      {
        title: 'DynamoDB — Operaciones y Conceptos',
        items: [
          { label: 'PutItem', value: 'Crea o reemplaza el ítem completo.' },
          { label: 'UpdateItem', value: 'Modifica atributos específicos. Crea el ítem si no existe.' },
          { label: 'GetItem', value: 'Lectura por primary key. Strongly consistent o eventually consistent.' },
          { label: 'Query', value: 'Búsqueda por partition key (obligatorio) + sort key (opcional). Eficiente.' },
          { label: 'Scan', value: 'Lee toda la tabla. Ineficiente, evitar en producción para queries de usuario.' },
          { label: 'Transactions', value: 'Hasta 100 ítems, múltiples tablas. 2x el costo de WCU/RCU.' },
          { label: 'Streams', value: 'Registro de cambios (INSERT/MODIFY/REMOVE). Retención 24h. Trigger Lambda.' },
          { label: 'DAX', value: 'Caché in-memory. Latencia de microsegundos vs milisegundos. Compatible con SDK.' },
        ],
      },
      {
        title: 'API Gateway — Tipos y Características',
        items: [
          { label: 'REST API', value: 'Full-featured: stages, caching, Cognito/Lambda auth, request validation, usage plans.' },
          { label: 'HTTP API', value: 'Más barato/rápido. Menos features. Para proxies simples a Lambda/HTTP backends.' },
          { label: 'WebSocket API', value: 'Conexiones bidireccionales persistentes. Para chat, notificaciones en tiempo real.' },
          { label: 'Authorizers', value: 'Cognito User Pools (JWT automático) o Lambda Authorizer (lógica custom, resultado cacheado).' },
          { label: 'Throttling', value: '10,000 RPS por cuenta (default), burst 5,000. Configurable por stage/método.' },
          { label: 'Integration timeout', value: 'Máximo 29 segundos para todos los backends.' },
        ],
      },
      {
        title: 'X-Ray — Tracing',
        items: [
          { label: 'Segments', value: 'Unidad de trabajo por servicio (ej: una invocación Lambda).' },
          { label: 'Subsegments', value: 'Llamadas a downstream (DynamoDB, S3, HTTP calls). AWSXRay.captureAWS().' },
          { label: 'Traces', value: 'Colección de segmentos de un request end-to-end.' },
          { label: 'Service Map', value: 'Visualización de la topología con latencias y tasas de error por nodo.' },
          { label: 'Sampling', value: 'Por defecto: 1 req/s + 5% del resto. Configurable para balancear costo/visibilidad.' },
          { label: 'Habilitación', value: 'Lambda: Active Tracing en config. EC2: X-Ray daemon. ECS: contenedor sidecar.' },
        ],
      },
      {
        title: 'CI/CD con CodePipeline',
        items: [
          { label: 'Source', value: 'CodeCommit, GitHub, S3, ECR.' },
          { label: 'Build', value: 'CodeBuild: tests, compilación, push a ECR. buildspec.yml.' },
          { label: 'Deploy', value: 'CodeDeploy (EC2/ECS/Lambda), CloudFormation, Elastic Beanstalk, ECS.' },
          { label: 'Approval', value: 'Manual Approval action pausa el pipeline hasta aprobación humana.' },
          { label: 'CodeDeploy strategies', value: 'AllAtOnce, HalfAtATime, OneAtATime para EC2. Canary/Linear para Lambda/ECS.' },
        ],
      },
    ],
  },

  {
    certId: 'soa',
    sections: [
      {
        title: 'CloudWatch — Métricas y Alarmas',
        items: [
          { label: 'Namespaces EC2', value: 'AWS/EC2: CPU, Network, DiskOps. NO incluye memoria/disk usage (instalar CloudWatch Agent).' },
          { label: 'CloudWatch Agent', value: 'Recopila memoria RAM, disk usage, custom metrics. Necesita IAM role CloudWatchAgentServerPolicy.' },
          { label: 'Alarm States', value: 'OK, ALARM, INSUFFICIENT_DATA.' },
          { label: 'Alarm Actions', value: 'SNS notification, EC2 actions (stop/start/reboot/terminate), ASG scaling, Systems Manager.' },
          { label: 'Anomaly Detection', value: 'ML que modela comportamiento histórico para alarmas con umbral dinámico.' },
          { label: 'Composite Alarms', value: 'Combina múltiples alarmas con AND/OR. Reduce alarmas ruidosas.' },
        ],
      },
      {
        title: 'Systems Manager — Servicios Operativos',
        items: [
          { label: 'Session Manager', value: 'Shell interactivo sin SSH/puerto 22. Auditado en CloudTrail. Funciona con VPC Endpoints.' },
          { label: 'Patch Manager', value: 'Patch Baselines + Maintenance Windows + Compliance reporting.' },
          { label: 'Parameter Store', value: 'Jerarquía /env/app/param. Tipos: String, StringList, SecureString (KMS). Versiones.' },
          { label: 'State Manager', value: 'Asociaciones con documentos SSM. Aplica config periódicamente. Remedia drift.' },
          { label: 'Run Command', value: 'Ejecuta AWS-RunShellScript y otros documentos en flota. Rate Control disponible.' },
          { label: 'Automation', value: 'Runbooks multi-step. Rate Control para operaciones masivas. Rollback integrado.' },
        ],
      },
      {
        title: 'CloudFormation — Operaciones',
        items: [
          { label: 'Change Sets', value: 'Previsualiza cambios antes de aplicar. Obligatorio en producción.' },
          { label: 'Drift Detection', value: 'Identifica cambios manuales que divergen del template.' },
          { label: 'Stack Events', value: 'Fuente principal para diagnosticar fallos (filtrar por FAILED).' },
          { label: 'Stack Policy', value: 'Protege recursos específicos de actualización o reemplazo accidental.' },
          { label: 'StackSets', value: 'Despliega en múltiples cuentas/regiones via Organizations.' },
          { label: 'Rollback triggers', value: 'CloudWatch Alarms que auto-revierten un update fallido.' },
        ],
      },
      {
        title: 'Storage — Tipos y Casos de Uso',
        items: [
          { label: 'EBS gp3', value: '3,000 IOPS incluidos, escala hasta 16,000 IOPS independiente del tamaño. Preferir sobre gp2.' },
          { label: 'EBS io2', value: 'Hasta 256,000 IOPS (Block Express). Durabilidad 99.999%. Para DB críticas.' },
          { label: 'EFS', value: 'NFS compartido. Múltiples instancias simultáneas. Multi-AZ. Escala automática.' },
          { label: 'Instance Store', value: 'Almacenamiento NVMe local. Ultra-rápido. Efímero (se pierde al apagar/detener). Para buffers/cache/scratch.' },
          { label: 'S3 + Object Lambda', value: 'Transforma objetos S3 en tránsito (ej: redactar PII antes de entregar).' },
        ],
      },
    ],
  },

  {
    certId: 'scs',
    sections: [
      {
        title: 'IAM — Evaluación de Políticas',
        items: [
          { label: 'Deny explícito', value: 'Siempre tiene precedencia. Overrides cualquier Allow.' },
          { label: 'Orden de evaluación', value: 'SCP → Resource-based policy → Identity-based policy → Permission Boundary → Session Policy.' },
          { label: 'Default', value: 'Todo está implícitamente denegado. Se necesita Allow explícito.' },
          { label: 'Permission Boundary', value: 'Limita máximo de permisos de un principal IAM específico. No concede permisos.' },
          { label: 'SCP', value: 'Limita máximo de permisos de TODOS los principals en una cuenta. Aplica desde Organizations.' },
          { label: 'Resource-based policy', value: 'Políticas en S3 bucket, SQS queue, KMS key, Lambda, etc. Permiten cross-account.' },
        ],
      },
      {
        title: 'Servicios de Detección de Amenazas',
        items: [
          { label: 'GuardDuty', value: 'Analiza CloudTrail + VPC Flow Logs + DNS + S3 data events. Threat intelligence y ML. Sin agentes.' },
          { label: 'Inspector', value: 'CVEs en EC2 y container images. Misconfiguraciones de red. Escaneo continuo automático.' },
          { label: 'Macie', value: 'Descubre y clasifica PII en S3. Alertas por política de datos.' },
          { label: 'Security Hub', value: 'Agrega findings en ASFF. Checks de compliance automáticos (CIS, PCI-DSS, NIST).' },
          { label: 'Detective', value: 'Investigación forense de findings de GuardDuty. Visualización de gráficos de comportamiento.' },
          { label: 'IAM Access Analyzer', value: 'Detecta recursos expuestos externamente (S3, KMS, SNS, SQS, Lambda, roles).' },
        ],
      },
      {
        title: 'KMS — Tipos de Claves y Operaciones',
        items: [
          { label: 'AWS Managed Key', value: 'Automática para servicios AWS (aws/s3, aws/rds). Sin control de key policy. Rotación cada 3 años.' },
          { label: 'Customer Managed Key (CMK)', value: 'Control total de key policy. Rotación automática anual (opcional). Eliminación con 7-30 días de espera.' },
          { label: 'Envelope Encryption', value: 'Datos cifrados con Data Encryption Key (DEK). DEK cifrado con CMK. Solo el DEK cifrado va a KMS.' },
          { label: 'Límite directo', value: 'KMS Encrypt API: máximo 4KB directamente. Para datos más grandes, usar GenerateDataKey.' },
          { label: 'Key Policy', value: 'Obligatoria. Debe incluir la cuenta raíz o el acceso se pierde. Permite cross-account.' },
          { label: 'CloudHSM', value: 'HSM dedicado en tu VPC. Para compliance que requiere control del hardware criptográfico.' },
        ],
      },
      {
        title: 'Protección de Red',
        items: [
          { label: 'WAF', value: 'Capa 7. Reglas para SQLi, XSS, rate limiting, IP reputation. Asociar a CloudFront/ALB/API GW.' },
          { label: 'Shield Standard', value: 'Gratis. Protección DDoS L3/L4 automática para todos los recursos.' },
          { label: 'Shield Advanced', value: '$3,000/mes. DRT 24/7, cost protection, métricas en tiempo real, L7 avanzado.' },
          { label: 'Network Firewall', value: 'Firewall stateful gestionado (Suricata). Domain filtering, deep packet inspection. Deploy en subnet dedicada.' },
          { label: 'Firewall Manager', value: 'Gestión centralizada de WAF, Shield, Network Firewall y SGs en toda la organización.' },
        ],
      },
    ],
  },

  {
    certId: 'sap',
    sections: [
      {
        title: 'Estrategias de Migración (7 Rs)',
        items: [
          { label: 'Retire', value: 'Eliminar aplicaciones que ya no se necesitan.' },
          { label: 'Retain', value: 'Dejar on-premises (compliance, no hay caso de negocio para migrar).' },
          { label: 'Rehost (Lift & Shift)', value: 'Mover a EC2 sin cambios. Rápido. Menor beneficio cloud.' },
          { label: 'Replatform (Lift, Tinker & Shift)', value: 'Optimizaciones menores: RDS en lugar de DB self-managed, Elastic Beanstalk.' },
          { label: 'Repurchase', value: 'Migrar a SaaS (Salesforce, ServiceNow, Workday).' },
          { label: 'Refactor / Re-architect', value: 'Rediseñar como cloud-native: microservicios, serverless. Mayor beneficio, mayor esfuerzo.' },
          { label: 'Relocate', value: 'Mover VMware vSphere workloads a VMware Cloud on AWS. Sin cambios de OS.' },
        ],
      },
      {
        title: 'DR — Estrategias por RPO/RTO',
        items: [
          { label: 'Backup & Restore', value: 'RPO: horas. RTO: horas. Costo mínimo. Solo backups en S3/Glacier.' },
          { label: 'Pilot Light', value: 'RPO: minutos. RTO: 10-30 min. Core DB replicada, resto se escala en failover.' },
          { label: 'Warm Standby', value: 'RPO: segundos. RTO: 5-15 min. Versión reducida siempre activa. Escala en failover.' },
          { label: 'Multi-Site Active/Active', value: 'RPO: ~0. RTO: ~0. Costo más alto. Tráfico distribuido siempre.' },
        ],
      },
      {
        title: 'Multi-Account Strategy',
        items: [
          { label: 'Management Account', value: 'Solo para billing, Organizations, SCPs. Nunca desplegar workloads aquí.' },
          { label: 'Log Archive Account', value: 'CloudTrail + Config central, inmutable. SCPs que impiden borrado.' },
          { label: 'Security Tooling Account', value: 'GuardDuty master, Security Hub, Config aggregator.' },
          { label: 'Shared Services Account', value: 'DNS (Route 53 Resolver), AD, Transit Gateway, Service Catalog.' },
          { label: 'Network Account', value: 'Direct Connect, Transit Gateway, VPN. Hub de conectividad.' },
          { label: 'Sandbox/Dev/Prod Accounts', value: 'Separación por ambiente. SCPs diferentes por OU.' },
        ],
      },
      {
        title: 'Cost Optimization',
        items: [
          { label: 'Savings Plans vs RI', value: 'Savings Plans: flexibles entre familias/regiones. RI: específicos pero mayor descuento máximo.' },
          { label: 'Spot con ASG', value: 'Definir múltiples tipos de instancia + AZs para máxima disponibilidad de Spot.' },
          { label: 'S3 Lifecycle', value: 'Standard → Standard-IA (30d) → Glacier Instant (90d) → Deep Archive (180d).' },
          { label: 'Rightsizing', value: 'Compute Optimizer: analiza 14 días de métricas para recomendar tipo óptimo.' },
          { label: 'Idle Resources', value: 'Trusted Advisor detecta instancias sin uso, EIPs no asociadas, LBs sin tráfico.' },
        ],
      },
    ],
  },

  {
    certId: 'dop',
    sections: [
      {
        title: 'Deployment Strategies',
        items: [
          { label: 'Recreate', value: 'Termina v1 completa, despliega v2. Downtime. Solo dev/test.' },
          { label: 'Rolling', value: 'Reemplaza instancias por lotes. Sin downtime, versiones mixtas temporalmente. Para EC2 ASG.' },
          { label: 'Blue/Green', value: 'Dos environments completos. Switch de tráfico inmediato. Rollback instantáneo. Costo 2x durante transición.' },
          { label: 'Canary', value: 'X% de tráfico a nueva versión, monitorea, incrementa. CodeDeploy: Canary10Percent5Minutes.' },
          { label: 'Linear', value: 'Incrementos iguales en intervalos iguales. CodeDeploy: Linear10PercentEvery1Minute.' },
          { label: 'A/B Testing', value: 'Comparación de versiones. Lambda Aliases con pesos. SageMaker Production Variants.' },
        ],
      },
      {
        title: 'Monitoring y Observabilidad',
        items: [
          { label: 'CloudWatch Metrics', value: 'Datos numéricos de series de tiempo. Custom metrics via PutMetricData API o CloudWatch Agent.' },
          { label: 'CloudWatch Logs Insights', value: 'Queries en logs. Sintaxis: fields @timestamp, @message | filter | stats.' },
          { label: 'X-Ray', value: 'Tracing distribuido. Service Map. Latencias por nodo. Análisis de traces individuales.' },
          { label: 'CloudWatch Anomaly Detection', value: 'ML para umbrales dinámicos. Elimina necesidad de umbrales fijos en métricas variables.' },
          { label: 'CloudWatch Contributor Insights', value: 'Identifica los top contribuidores a métricas (ej: top IPs con más errores 5xx).' },
          { label: 'CloudWatch Synthetics', value: 'Canarios que simulan transacciones de usuario. Detecta problemas antes que los usuarios.' },
        ],
      },
      {
        title: 'IaC y Configuration Management',
        items: [
          { label: 'CloudFormation', value: 'IaC declarativo. Templates YAML/JSON. Gestiona dependencias automáticamente.' },
          { label: 'CDK', value: 'IaC en TypeScript/Python/Java/etc. Sintetiza CloudFormation. Más expresivo.' },
          { label: 'AWS Config', value: 'Auditoría continua de configuración. Rules para compliance. Remediation automática.' },
          { label: 'Conformance Packs', value: 'Paquetes de Config Rules desplegables en toda la organización (PCI-DSS, CIS, HIPAA).' },
          { label: 'AppConfig', value: 'Feature flags y configuración dinámica. Validación y deployment gradual con rollback.' },
          { label: 'SSM Parameter Store', value: 'Configuración jerárquica. SecureString para secretos. Integración nativa con Lambda/ECS.' },
        ],
      },
    ],
  },

  {
    certId: 'ans',
    sections: [
      {
        title: 'VPC — Componentes y Flujo de Tráfico',
        items: [
          { label: 'Security Group', value: 'Stateful. Por instancia/ENI. Solo reglas Allow. Referencia a otros SGs.' },
          { label: 'NACL', value: 'Stateless. Por subnet. Reglas Allow y Deny. Evaluación en orden numérico ascendente.' },
          { label: 'VPC Peering', value: 'Conecta dos VPCs. No transitivo. CIDRs no pueden solaparse. Sin límite de ancho de banda.' },
          { label: 'Transit Gateway', value: 'Hub centralizado. Soporta miles de VPCs. Tablas de rutas por adjunto. TGW Peering inter-región.' },
          { label: 'VPC Endpoints (Gateway)', value: 'S3 y DynamoDB. Gratis. Rutas en tabla de rutas. No sale a Internet.' },
          { label: 'VPC Endpoints (Interface)', value: 'PrivateLink. ENI con IP privada. Para 100+ servicios AWS y servicios custom.' },
        ],
      },
      {
        title: 'Conectividad Híbrida',
        items: [
          { label: 'Site-to-Site VPN', value: 'IPSec sobre Internet. 2 túneles redundantes. Hasta 1.25 Gbps por túnel. Rápido de provisionar.' },
          { label: 'Direct Connect', value: 'Fibra física dedicada. Latencia baja y consistente. 1, 10 ó 100 Gbps. Semanas en provisionar.' },
          { label: 'Virtual Interface (VIF)', value: 'Private VIF: accede a VPCs. Public VIF: accede a servicios públicos (S3). Transit VIF: accede a TGW.' },
          { label: 'Direct Connect Gateway', value: 'Conecta un DX a múltiples VPCs en diferentes regiones via Private VIFs.' },
          { label: 'BGP', value: 'Protocolo de routing de DX y VPN. AS_PATH prepending para failover. BFD para detección rápida.' },
        ],
      },
      {
        title: 'DNS y Entrega de Contenido',
        items: [
          { label: 'Route 53 Resolver', value: 'DNS resolver por defecto en VPC. Inbound Endpoints (on-prem→VPC). Outbound Endpoints + Rules (VPC→on-prem).' },
          { label: 'Private Hosted Zones', value: 'DNS privado para dominios internos. Asociar a múltiples VPCs.' },
          { label: 'CloudFront', value: '400+ PoPs. Cache de contenido estático/dinámico. SSL/TLS. Lambda@Edge/CloudFront Functions.' },
          { label: 'CloudFront Origins', value: 'S3, ALB, EC2, API Gateway, cualquier HTTP endpoint. Origin Groups para failover.' },
        ],
      },
    ],
  },

  {
    certId: 'dea',
    sections: [
      {
        title: 'Ingesta de Datos',
        items: [
          { label: 'Kinesis Data Streams', value: 'Streaming en tiempo real. 1MB/s o 1000 rec/s por shard (write). 2MB/s por shard (read). Retención hasta 365 días.' },
          { label: 'Kinesis Data Firehose', value: 'Entrega a S3, Redshift, OpenSearch, HTTP. Transformación Lambda integrada. Sin gestión de shards.' },
          { label: 'Kinesis Data Analytics', value: 'SQL o Apache Flink para procesamiento en tiempo real de streams. Ventanas temporales.' },
          { label: 'AWS DMS', value: 'Migración de bases de datos. CDC para replicación continua. Homogéneo y heterogéneo.' },
          { label: 'AWS DataSync', value: 'Transferencia de datos desde NFS/SMB/HDFS/S3 on-premises a AWS. Hasta 10 Gbps.' },
          { label: 'Snowball Edge', value: 'Dispositivo físico para transferir TBs/PBs cuando el ancho de banda es insuficiente.' },
        ],
      },
      {
        title: 'Transformación y Procesamiento',
        items: [
          { label: 'AWS Glue ETL', value: 'Spark serverless. PySpark o Scala. DynamicFrames. Glue Studio para visual ETL.' },
          { label: 'Glue Data Catalog', value: 'Repositorio central de metadata. Crawlers para descubrimiento automático. Compatible con Athena/Redshift Spectrum/EMR.' },
          { label: 'Amazon EMR', value: 'Hadoop/Spark/Hive/Presto gestionado. Para procesamiento a escala de PBs.' },
          { label: 'Glue Data Quality', value: 'Define y evalúa reglas de calidad de datos en ETL jobs.' },
        ],
      },
      {
        title: 'Almacenamiento Analítico',
        items: [
          { label: 'Amazon Redshift', value: 'Data warehouse columnar. Hasta PBs. RA3: almacenamiento en S3 separado del cómputo.' },
          { label: 'Redshift Spectrum', value: 'Queries sobre datos en S3 desde Redshift. Data lakehouse.' },
          { label: 'Amazon Athena', value: 'SQL serverless sobre S3. Paga por TB escaneado. Formatos: Parquet, ORC, JSON, CSV.' },
          { label: 'Lake Formation', value: 'Gobierno del data lake. Column-level security. Row-level filtering. Blueprints para ingesta.' },
          { label: 'OpenSearch Service', value: 'Elasticsearch/Kibana gestionado. Full-text search, analytics, log analytics.' },
        ],
      },
    ],
  },

  {
    certId: 'mla',
    sections: [
      {
        title: 'Conceptos Fundamentales de ML',
        items: [
          { label: 'Supervised Learning', value: 'Datos etiquetados. Clasificación (spam/no-spam) y Regresión (precio de casa).' },
          { label: 'Unsupervised Learning', value: 'Sin etiquetas. Clustering (K-Means), reducción de dimensionalidad (PCA), detección de anomalías.' },
          { label: 'Overfitting', value: 'Modelo memoriza training set, no generaliza. Solución: regularización, más datos, reducir complejidad, dropout.' },
          { label: 'Underfitting', value: 'Modelo demasiado simple, no aprende el patrón. Solución: mayor complejidad, más features, menos regularización.' },
          { label: 'Bias-Variance Tradeoff', value: 'Alto bias = underfitting. Alta varianza = overfitting. Objetivo: equilibrio.' },
          { label: 'Cross-Validation', value: 'K-Fold: divide datos en K grupos, entrena K veces. Evalúa generalización.' },
        ],
      },
      {
        title: 'Feature Engineering',
        items: [
          { label: 'Imputación de valores faltantes', value: 'Media: distribuciones simétricas. Mediana: distribuciones sesgadas o con outliers. Moda: categorías.' },
          { label: 'Encoding categórico', value: 'One-Hot: para categorías sin orden. Label Encoding: para categorías ordinales.' },
          { label: 'Normalización', value: 'Min-Max Scaling: [0,1]. Standard Scaler: media 0, desv 1. Importante para SVM, KNN, redes neuronales.' },
          { label: 'Feature Selection', value: 'Random Forest feature importance. PCA para reducción no supervisada. Elimina features correlacionadas.' },
          { label: 'Log Transform', value: 'Corrige distribuciones sesgadas. Aplicar a features numéricos con skewness alto.' },
          { label: 'Data Leakage', value: 'Información del futuro en training. Siempre split antes de cualquier transformación.' },
        ],
      },
      {
        title: 'SageMaker — Servicios Clave para MLA',
        items: [
          { label: 'SageMaker Studio', value: 'IDE web para ML: notebooks, experiments, pipelines, model registry en un solo lugar.' },
          { label: 'SageMaker Feature Store', value: 'Online Store (inferencia, ms) + Offline Store (training, S3). Elimina training-serving skew.' },
          { label: 'SageMaker Clarify', value: 'Detección de bias (pre/post-training) + explicabilidad (SHAP values).' },
          { label: 'SageMaker Model Monitor', value: 'Data Quality, Model Quality, Bias Drift, Feature Attribution. Alerta en CloudWatch.' },
          { label: 'SageMaker Pipelines', value: 'DAG de pasos ML. Versionado. Linaje de datos y modelos. Integra con Model Registry.' },
          { label: 'SageMaker Canvas', value: 'ML sin código para analistas de negocio. AutoML con interfaz visual.' },
        ],
      },
    ],
  },

  {
    certId: 'mls',
    sections: [
      {
        title: 'Algoritmos Built-in de SageMaker',
        items: [
          { label: 'XGBoost', value: 'Gradient boosting. Mejor para datos tabulares en competencias. Parámetros clave: max_depth, eta, subsample.' },
          { label: 'Linear Learner', value: 'Regresión lineal y clasificación. Con regularización L1/L2. Rápido.' },
          { label: 'DeepAR', value: 'Forecasting de muchas series de tiempo relacionadas. Modela patrones compartidos.' },
          { label: 'BlazingText', value: 'Word2Vec (embeddings) y Text Classification (FastText). Muy rápido, multi-GPU.' },
          { label: 'Object Detection', value: 'Detecta objetos en imágenes. SSD architecture. Requiere anotaciones de bounding boxes.' },
          { label: 'Seq2Seq', value: 'Encoder-decoder para traducción, resumen de texto. Beam search para inferencia.' },
          { label: 'Random Cut Forest', value: 'Detección de anomalías en series de tiempo. Assign anomaly scores.' },
          { label: 'IP Insights', value: 'Detecta pares user-IP inusuales. Para detección de fraude/acceso no autorizado.' },
        ],
      },
      {
        title: 'Optimización de Hiperparámetros (HPO)',
        items: [
          { label: 'Bayesian Optimization', value: 'Recomendado. Aprende de evaluaciones anteriores. Menor número de jobs necesarios.' },
          { label: 'Random Search', value: 'Aleatorio. Mejor que Grid para espacios continuos. Paralelizable.' },
          { label: 'Hyperband', value: 'Termina jobs poco prometedores temprano. Eficiente con recursos limitados.' },
          { label: 'Objective Metric', value: 'Definir la métrica a optimizar (ej: validation:error) y su dirección (minimize/maximize).' },
          { label: 'Resource Limits', value: 'Definir rangos de hiperparámetros (continuous, integer, categorical) y número max de jobs.' },
        ],
      },
      {
        title: 'MLOps con SageMaker',
        items: [
          { label: 'Model Registry', value: 'Versiona modelos con metadata. Approval workflow: PendingManualApproval → Approved → Deployed.' },
          { label: 'A/B Testing', value: 'Production Variants: múltiples modelos en un endpoint con pesos de tráfico configurables.' },
          { label: 'Multi-Model Endpoints', value: 'Miles de modelos en instancias compartidas. Para multi-tenant con tráfico bajo por modelo.' },
          { label: 'SageMaker Neo', value: 'Compila modelos para hardware específico (Intel/ARM/NVIDIA). Hasta 5x más rápido en inferencia.' },
          { label: 'Asynchronous Inference', value: 'Para payloads grandes (>1MB) o latencia larga. Encola requests, resultado en S3.' },
          { label: 'Serverless Inference', value: 'Pay-per-use para tráfico bajo o intermitente. Cold starts posibles.' },
        ],
      },
    ],
  },

  {
    certId: 'aif',
    sections: [
      {
        title: 'Conceptos de Generative AI',
        items: [
          { label: 'Foundation Model (FM)', value: 'Modelo de gran escala pre-entrenado en datos masivos. Base para fine-tuning o prompting.' },
          { label: 'Large Language Model (LLM)', value: 'FM especializado en texto. Genera, resume, traduce, responde preguntas.' },
          { label: 'Tokens', value: 'Unidad de texto procesada (~3/4 de palabra en inglés). El costo de LLMs se mide en tokens.' },
          { label: 'Context Window', value: 'Máximo de tokens de input+output por llamada. Claude 3: 200K tokens. GPT-4: 128K.' },
          { label: 'Temperature', value: '0 = determinista/factual. 1 = creativo/diverso. Para código/facts: 0-0.3.' },
          { label: 'Hallucination', value: 'El modelo genera información convincente pero incorrecta. Mitigar con RAG, baja temperatura, CoT.' },
        ],
      },
      {
        title: 'Amazon Bedrock',
        items: [
          { label: 'Modelos disponibles', value: 'Anthropic Claude, Amazon Titan, Meta Llama, Mistral, Stability AI, Cohere, AI21.' },
          { label: 'Invocar modelo', value: 'API unificada InvokeModel. Sin gestión de infraestructura. Pago por token.' },
          { label: 'Knowledge Bases', value: 'RAG gestionado. Indexa documentos en S3 → vector store (OpenSearch). Semantic search automático.' },
          { label: 'Agents', value: 'Orquesta acciones multi-paso: consulta APIs (Action Groups), busca en Knowledge Bases, mantiene estado.' },
          { label: 'Guardrails', value: 'Filtra contenido dañino, PII, temas fuera de alcance, jailbreaks. Aplica a input y output.' },
          { label: 'Fine-tuning', value: 'Ajusta modelos base con datos propios. Requiere 100s-1000s de ejemplos curados.' },
        ],
      },
      {
        title: 'Prompt Engineering',
        items: [
          { label: 'Zero-shot', value: 'Solo instrucción sin ejemplos. Funciona para tareas generales simples.' },
          { label: 'Few-shot', value: '2-5 ejemplos input→output. Mejora consistencia de formato y comportamiento.' },
          { label: 'Chain-of-Thought (CoT)', value: '"Piensa paso a paso". Mejora razonamiento complejo y matemáticas.' },
          { label: 'Role Prompting', value: '"Eres un experto en...". Mejora el estilo y profundidad de las respuestas.' },
          { label: 'System Prompt', value: 'Instrucciones globales del comportamiento del modelo. Separado del input del usuario.' },
          { label: 'RAG', value: 'Retrieval-Augmented Generation: busca chunks relevantes → inyecta en prompt → LLM genera con contexto real.' },
        ],
      },
      {
        title: 'AI Responsable',
        items: [
          { label: 'Bias', value: 'Datos de entrenamiento sesgados → predicciones discriminatorias. Detectar con SageMaker Clarify.' },
          { label: 'Explainability', value: 'SHAP values explican contribución de cada feature a cada predicción individual.' },
          { label: 'Fairness', value: 'El modelo debe tener accuracy similar entre grupos demográficos (género, raza, edad).' },
          { label: 'Transparency', value: 'Documentar cómo funciona el modelo, con qué datos fue entrenado, qué limitaciones tiene.' },
          { label: 'Human-in-the-Loop', value: 'Revisión humana para decisiones de alto impacto (crédito, contratación, diagnóstico médico).' },
        ],
      },
    ],
  },
];

export function getCheatSheetByCert(certId: string): CheatSheet | undefined {
  return cheatsheets.find(cs => cs.certId === certId);
}
