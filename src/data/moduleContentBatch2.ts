import type { ContentBlock } from '../types';

export const batch2: Record<string, ContentBlock[]> = {
  'saa-m1': [
    {
      type: 'text',
      title: 'Diseño de VPC: CIDR, Subredes y Tablas de Rutas',
      body: 'Una Virtual Private Cloud (VPC) es la red privada lógica dentro de AWS donde se despliegan los recursos. El diseño del bloque CIDR inicial es una decisión crítica e irreversible: una vez creada la VPC con un rango, no se puede reducir. Lo más recomendable es usar rangos RFC 1918 como 10.0.0.0/8, 172.16.0.0/12 o 192.168.0.0/16. En producción, se recomienda usar /16 para la VPC (65 536 direcciones) y dividirlo en subredes /24 (256 dir.) por AZ y tier. La regla de oro es planificar pensando en expansión futura: si hoy necesitas 3 AZs, reserva espacio para 6. Las subredes públicas son aquellas cuya tabla de rutas tiene una entrada que apunta al Internet Gateway (0.0.0.0/0 -> IGW), permitiendo que las instancias con IP pública se comuniquen con internet directamente. Las subredes privadas NO tienen esa ruta; en cambio, su tráfico de salida hacia internet (cuando es necesario) pasa por un NAT Gateway ubicado en la subred pública. Una tabla de rutas es básicamente un mapa de decisiones: para cada destino, ¿por dónde salgo? Cada subred debe estar asociada a exactamente una tabla de rutas. Un error clásico en el examen: creer que una subred es pública solo porque tiene un Internet Gateway en la VPC — lo que importa es si la tabla de rutas de ESA subred tiene la ruta hacia el IGW. Sin esa ruta explícita, la subred sigue siendo privada aunque el IGW exista.',
    },
    {
      type: 'text',
      title: 'NAT Gateway vs NAT Instance, Security Groups vs NACLs',
      body: 'El NAT Gateway es un servicio administrado de AWS que permite a instancias en subredes privadas iniciar tráfico hacia internet (para actualizaciones de SO, llamadas a APIs externas) sin exponer esas instancias directamente. Es altamente disponible dentro de una AZ, escalable automáticamente hasta 45 Gbps, y no requiere mantenimiento. Su contrapartida, la NAT Instance, es una EC2 con la funcionalidad de NAT implementada manualmente: debes deshabilitar la revisión source/destination check, gestionar la disponibilidad, y escalar manualmente. La NAT Instance sale más barata en entornos pequeños de laboratorio pero es un antipatrón en producción. Para alta disponibilidad real, debes tener un NAT Gateway en CADA AZ, ya que si tu única AZ-A falla, las instancias de AZ-B que enruten por ese NAT también pierden conectividad. Los Security Groups operan a nivel de instancia (ENI) y son STATEFUL: si permites tráfico entrante en el puerto 443, la respuesta de salida está automáticamente permitida sin regla explícita. Solo tienen reglas de ALLOW (no deny). Los Network ACLs (NACLs) operan a nivel de subred y son STATELESS: debes crear reglas de entrada Y salida explícitas. Si permites HTTP entrada, debes también permitir el rango de puertos efímeros (1024-65535) en salida para que las respuestas puedan regresar. Además, las NACLs tienen numeración de reglas con prioridad (la regla con el número más bajo que coincide gana). El trap del examen: las NACLs son stateless y requieren reglas bidireccionales; los SGs son stateful y solo necesitan reglas en una dirección.',
    },
    {
      type: 'text',
      title: 'VPC Peering, VPC Endpoints y Acceso Privado a Servicios AWS',
      body: 'VPC Peering conecta dos VPCs (misma cuenta, distintas cuentas, misma región o cross-region) mediante una relación punto a punto. El tráfico no atraviesa internet público, sino la red de backbone de AWS. Una limitación fundamental es que el peering NO es transitivo: si VPC-A tiene peering con VPC-B y VPC-B con VPC-C, VPC-A NO puede hablar con VPC-C a través de VPC-B. Necesitas un peering directo A-C o arquitectura de transit hub (AWS Transit Gateway). Además, los rangos CIDR de las VPCs pereadas no pueden solaparse. Los VPC Endpoints son la forma correcta de acceder a servicios AWS sin salir a internet. Existen dos tipos: Gateway Endpoints (solo para S3 y DynamoDB, gratuitos, se configuran en la tabla de rutas como un destino prefix-list) e Interface Endpoints (powered by AWS PrivateLink, crean una ENI con IP privada en tu subred para casi cualquier servicio AWS: SSM, Secrets Manager, ECR, STS, etc., tienen costo por hora y por GB procesado). El caso de uso clásico: una Lambda en subred privada necesita leer de S3. Sin endpoint, el tráfico sale por NAT Gateway (costoso). Con Gateway Endpoint para S3, el tráfico se mantiene dentro de la red AWS sin costo adicional de transferencia. Los Interface Endpoints son esenciales para entornos air-gapped donde no quieres que NINGÚN tráfico de workloads salga a internet, ni siquiera para llamar a APIs de AWS.',
    },
    {
      type: 'quiz',
      quizQuestion: '¿Cuál es la diferencia clave entre un Gateway VPC Endpoint y un Interface VPC Endpoint?',
      quizOptions: [
        'A. Los Gateway Endpoints son más rápidos; los Interface Endpoints son más seguros.',
        'B. Los Gateway Endpoints (S3/DynamoDB) se configuran en tablas de rutas y son gratuitos; los Interface Endpoints crean una ENI privada en la subred usando PrivateLink y tienen costo por hora.',
        'C. Los Interface Endpoints solo funcionan dentro de la misma región; los Gateway Endpoints son globales.',
        'D. Los Gateway Endpoints requieren un NAT Gateway como dependencia; los Interface no.',
      ],
      quizCorrectIndex: 1,
      quizExplanation: 'Los Gateway Endpoints son un mecanismo basado en rutas disponible solo para S3 y DynamoDB, gratuitos y configurados como una entrada en la tabla de rutas. Los Interface Endpoints usan AWS PrivateLink para crear una ENI con IP privada en tu subred, disponibles para casi cualquier servicio AWS, y tienen costo por hora de existencia más costo por GB procesado. En el examen, si preguntan sobre acceso privado a SSM, ECR, Secrets Manager, etc., la respuesta siempre es Interface Endpoint (PrivateLink), no Gateway Endpoint.',
    },
  ],

  'saa-m2': [
    {
      type: 'text',
      title: 'Elastic Load Balancers: ALB, NLB y GWLB — Cuándo Usar Cada Uno',
      body: 'AWS ofrece tres tipos de load balancers administrados, cada uno optimizado para casos de uso específicos. El Application Load Balancer (ALB) opera en capa 7 (HTTP/HTTPS/gRPC), permitiendo routing inteligente basado en host headers (ejemplo.com vs api.ejemplo.com), path (/api/* vs /static/*), query strings, o headers HTTP. Es el load balancer por defecto para aplicaciones web modernas. Soporta autenticación integrada con Cognito o OIDC, sticky sessions basadas en cookies, y WebSockets. El Network Load Balancer (NLB) opera en capa 4 (TCP/UDP/TLS), siendo capaz de manejar millones de solicitudes por segundo con latencia ultra-baja (microsegundos vs milisegundos del ALB). Es la elección correcta cuando necesitas IP estática (el NLB tiene IP fija por AZ, útil para listas blancas en firewalls), cuando usas protocolos no-HTTP, o cuando necesitas preservar la IP de origen del cliente sin proxy. El Gateway Load Balancer (GWLB) es el más nuevo y especializado: opera en capa 3 para insertar appliances de red de terceros (firewalls, IDS/IPS, deep packet inspection) en el flujo de tráfico de forma transparente. El GWLB usa el protocolo GENEVE en puerto 6081. En el examen: si ves "appliance de red", "firewall virtual", "IDS/IPS", o "tráfico transparente a través de appliance" — la respuesta es GWLB. Si ves "ruteo por ruta URL" o "autenticación integrada" — ALB. Si ves "IP estática", "millones de solicitudes", "TCP UDP" — NLB.',
    },
    {
      type: 'text',
      title: 'Auto Scaling Groups: Políticas, Tipos y Conexión con ELB',
      body: 'Un Auto Scaling Group (ASG) gestiona automáticamente la capacidad de instancias EC2. Las launch templates (preferidas sobre las launch configurations legacy) definen el "plano" de cada instancia: AMI, tipo de instancia, SGs, user data, etc. Existen cuatro tipos de políticas de escalado. Target Tracking Scaling es la más simple y recomendada: defines un objetivo (ej. CPU al 40%) y AWS ajusta automáticamente las instancias para mantenerlo — similar a un termostato. Step Scaling permite definir incrementos variables según la magnitud de la alarma: si CPU > 60% agrega 1 instancia, si CPU > 80% agrega 3; esto da más control granular pero requiere configuración manual. Scheduled Scaling es para cargas predecibles: "cada lunes a las 8am escala a 10 instancias, cada noche a las 11pm escala a 2". Predictive Scaling usa ML para analizar patrones históricos y escalar proactivamente ANTES de que llegue el pico, no reactivamenate después. El cooldown period (por defecto 300 segundos) evita que el ASG escale demasiado rápido; durante este tiempo no lanza ni termina instancias adicionales. La conexión entre ELB y ASG funciona mediante Target Groups: el ASG registra y desregistra instancias automáticamente del TG a medida que escala. El health check del ASG puede ser EC2 (chequea el estado de la VM) o ELB (el LB hace el health check de la aplicación, más inteligente para detectar problemas a nivel app sin que la VM esté muerta). En Multi-AZ con ASG, siempre configura el ASG para distribuir instancias balanceadamente entre las AZs disponibles para maximizar resiliencia.',
    },
    {
      type: 'quiz',
      quizQuestion: 'Una aplicación necesita manejar tráfico de 2 millones de solicitudes por segundo con latencia de microsegundos y requiere una IP estática por AZ para ser agregada al firewall corporativo de clientes. ¿Qué load balancer es el más apropiado?',
      quizOptions: [
        'A. Application Load Balancer con IP elástica asignada manualmente.',
        'B. Network Load Balancer, ya que opera en capa 4, ofrece IP estática por AZ y maneja millones de req/seg con latencia de microsegundos.',
        'C. Gateway Load Balancer, que es el más nuevo y tiene mejor rendimiento.',
        'D. Classic Load Balancer con Cross-Zone Load Balancing habilitado.',
      ],
      quizCorrectIndex: 1,
      quizExplanation: 'El NLB es la elección correcta. Soporta hasta millones de req/seg con latencia en microsegundos (el ALB tiene latencia en milisegundos), y provee una dirección IP estática por AZ (o puedes asignarle una IP Elástica existente), lo que es fundamental cuando los clientes tienen restricciones de firewall que requieren listas blancas de IPs. El ALB no tiene IP estática (usa un nombre DNS que resuelve a IPs que pueden cambiar). El GWLB es para insertar appliances de red, no para servir tráfico de aplicación.',
    },
  ],

  'saa-m3': [
    {
      type: 'text',
      title: 'RDS: Multi-AZ, Read Replicas y Aurora vs RDS',
      body: 'Amazon RDS soporta múltiples motores: MySQL, PostgreSQL, MariaDB, Oracle, SQL Server y el propio Aurora. La distinción más importante para el examen es entre Multi-AZ y Read Replicas. Multi-AZ es para ALTA DISPONIBILIDAD y DURABILIDAD: RDS mantiene una réplica síncrona en otra AZ. Si la instancia principal falla, el failover automático ocurre en 1-2 minutos y el endpoint DNS apunta a la standby. La réplica standby en Multi-AZ NO sirve tráfico de lectura — no es un nodo de lectura, es un hot-standby silencioso. Las Read Replicas son para ESCALABILIDAD DE LECTURA: son réplicas asíncronas (puede haber lag) que sirven consultas SELECT. Puedes tener hasta 5 Read Replicas para MySQL/PostgreSQL/MariaDB y hasta 15 para Aurora. Pueden estar en la misma región, en otra región (cross-region read replicas), y se pueden promover a primario independiente si es necesario. Aurora es la reescritura de AWS de MySQL y PostgreSQL compatible pero con arquitectura interna completamente diferente: el storage es compartido entre todos los nodos (hasta 128 TB, crecimiento automático de 10 GB a la vez), con 6 copias de datos distribuidas en 3 AZs, tolerando 2 fallos de escritura y 3 de lectura. El failover de Aurora es más rápido que RDS Multi-AZ (~30 segundos). Aurora Serverless v2 escala la capacidad de compute en incrementos de 0.5 ACU automáticamente, siendo ideal para workloads variables o imprevisibles. Aurora Global Database replica en menos de 1 segundo a otra región, con capacidad de promover esa región en menos de 1 minuto para DR.',
    },
    {
      type: 'text',
      title: 'DynamoDB: Diseño de Partition Key, GSI/LSI, DAX y Streams',
      body: 'DynamoDB es una base de datos NoSQL serverless de AWS con performance de milisegundos de un dígito a cualquier escala. El diseño de la partition key es el aspecto más crítico: DynamoDB distribuye los datos entre particiones físicas usando un hash de la partition key. Una clave mal diseñada crea "hot partitions" donde toda la carga recae en unos pocos nodos. Regla de oro: la partition key debe tener alta cardinalidad (muchos valores únicos). Un userId es buena partition key; un campo "status" con solo tres valores posibles es una pesadilla. La sort key (clave de ordenamiento) permite múltiples ítems con la misma partition key, organizados y ordenables. Los Local Secondary Indexes (LSI) comparten la partition key de la tabla pero tienen una sort key diferente — deben crearse en el momento de creación de la tabla y tienen límite de 10 GB por partition key value. Los Global Secondary Indexes (GSI) tienen su propia partition key y sort key completamente distintas, pueden añadirse en cualquier momento, y son esencialmente una proyección asíncrona de los datos (puede haber eventual consistency lag). DAX (DynamoDB Accelerator) es un caché in-memory totalmente administrado, compatible con la API de DynamoDB, que reduce latencia de milisegundos a microsegundos para lecturas. Es ideal para aplicaciones read-heavy. DynamoDB Streams captura cambios (INSERT, MODIFY, REMOVE) en secuencia y los hace disponibles durante 24 horas, típicamente para triggear Lambdas en patrones event-driven. Para entornos serverless, DynamoDB con on-demand capacity mode elimina la necesidad de planificar RCUs/WCUs, pagando por solicitud.',
    },
    {
      type: 'text',
      title: 'ElastiCache: Redis vs Memcached y Patrones de Uso',
      body: 'ElastiCache provee caché in-memory administrado con dos motores. Memcached es el motor más simple: multi-threaded, ideal para caching de objetos simples, sin persistencia, sin replicación, sin clustering avanzado. Si el nodo muere, pierdes el caché completo. Es apropiado para casos donde simplemente necesitas caché de sesiones o resultados de queries sin necesitar durabilidad. Redis es considerablemente más rico: soporta estructuras de datos complejas (listas, sets, sorted sets, hashes, streams), persistencia opcional con RDB/AOF, replicación con failover automático (Redis Cluster Mode o Replication Groups), Pub/Sub messaging, y Sorted Sets para leaderboards en tiempo real. Redis también es la elección cuando necesitas caché de sesiones distribuidas entre múltiples instancias de aplicación con failover (si el nodo primary muere, la replica asume automáticamente). Un patrón común: tu aplicación consulta RDS → resultado se guarda en ElastiCache Redis con TTL → próximas consultas leen del caché primero, reduciendo carga en RDS drásticamente. En el examen: "sesiones de usuario compartidas entre instancias", "leaderboard en tiempo real", "pub/sub", "persistencia de caché" = Redis. "Caching simple de objetos, horizontal scaling de caché sin complejidad" = Memcached. Nunca confundas ElastiCache con DAX: DAX es exclusivamente para DynamoDB. Si la pregunta menciona RDS o cualquier otra fuente de datos, la respuesta es ElastiCache.',
    },
    {
      type: 'quiz',
      quizQuestion: 'Una aplicación tiene una base de datos RDS MySQL con alta carga de lectura. El equipo quiere reducir la latencia de lectura y distribuir el tráfico de consultas. También quieren garantizar que si la instancia principal falla, la aplicación continúe con mínimo downtime. ¿Qué combinación es correcta?',
      quizOptions: [
        'A. Habilitar Multi-AZ para escalabilidad de lectura y agregar Read Replicas para alta disponibilidad.',
        'B. Habilitar Multi-AZ para alta disponibilidad (failover automático) y crear Read Replicas para distribuir el tráfico de lectura.',
        'C. Solo Read Replicas son suficientes para ambos objetivos ya que también sirven como backup.',
        'D. Migrar a DynamoDB que maneja ambos escenarios automáticamente.',
      ],
      quizCorrectIndex: 1,
      quizExplanation: 'Multi-AZ y Read Replicas tienen propósitos completamente distintos y complementarios. Multi-AZ provee alta disponibilidad mediante failover automático a la standby (la cual NO acepta tráfico de lectura). Las Read Replicas escalan la capacidad de lectura al permitir que queries SELECT se dirijan a réplicas asíncronas. Juntas resuelven ambos requisitos: HA con Multi-AZ y escalabilidad de lectura con Read Replicas. Un error clásico del examen es pensar que la standby de Multi-AZ puede servir lecturas — no puede.',
    },
  ],

  'saa-m4': [
    {
      type: 'text',
      title: 'IAM Policies: Identity-Based, Resource-Based y Permission Boundaries',
      body: 'IAM es el sistema de control de acceso de AWS y entenderlo profundamente es fundamental para el examen SAA-C03. Las Identity-Based Policies se adjuntan a identidades (usuarios, grupos, roles) y definen qué acciones PUEDE hacer esa identidad en qué recursos. Las Resource-Based Policies se adjuntan a recursos (como un bucket S3 o una cola SQS) y definen quién puede acceder a ese recurso y bajo qué condiciones — son las únicas políticas que pueden otorgar acceso cross-account directamente sin necesidad de AssumeRole. Por ejemplo, una bucket policy de S3 puede otorgar acceso a una cuenta AWS diferente especificando su AccountId como Principal. Las Permission Boundaries son un mecanismo de control avanzado: definen el MÁXIMO de permisos que una identidad puede tener, independientemente de las políticas adjuntas. Si un usuario tiene una policy que otorga s3:* y una permission boundary que permite solo s3:GetObject, el usuario efectivo solo puede hacer s3:GetObject. Son cruciales para delegación segura: permite a un admin de equipo crear roles para su equipo pero sin poder darse más permisos de los que ellos mismos tienen. La lógica de evaluación de permisos en AWS sigue este orden: 1) Denies explícitos (siempre ganan), 2) SCPs de AWS Organizations, 3) Resource-based policies, 4) Identity-based policies, 5) Permission boundaries, 6) Session policies. El principio de least privilege es la base: empieza con cero permisos y añade solo lo necesario.',
    },
    {
      type: 'text',
      title: 'STS AssumeRole, KMS y Gestión de Secretos',
      body: 'AWS Security Token Service (STS) permite que identidades IAM asuman roles temporalmente, obteniendo credenciales temporales (Access Key ID, Secret Access Key, Session Token) con una duración configurable de 15 minutos a 12 horas. El flujo de cross-account access es: 1) En la cuenta B (destino), crea un IAM Role con una trust policy que permita a la cuenta A (o un rol/usuario específico de A) asumir ese rol. 2) En la cuenta A, la entidad llama a sts:AssumeRole especificando el ARN del rol en cuenta B. 3) STS devuelve credenciales temporales con los permisos del rol asumido. Este es el patrón correcto para cross-account — NUNCA compartas access keys entre cuentas. KMS (Key Management Service) gestiona claves de cifrado. Las CMKs (Customer Managed Keys) ofrecen máximo control: rotación automática anual, políticas de clave personalizadas, y auditoría en CloudTrail. Las AWS Managed Keys son manejadas por AWS por servicio (aws/s3, aws/rds) con rotación automática cada 3 años. El envelope encryption es el patrón estándar: KMS genera una Data Key (DEK) que se usa para cifrar los datos localmente (con AES-256), y la DEK misma se cifra con la CMK de KMS. Solo la DEK cifrada se almacena junto a los datos. Para descifrar, primero llamas a KMS para descifrar la DEK y luego usas esa DEK en memoria para descifrar los datos. Secrets Manager vs Parameter Store: Secrets Manager tiene rotación automática nativa (integración con RDS, Redshift), replicación multi-región, y costo (~$0.40/secreto/mes). Parameter Store SecureString usa KMS para cifrar pero no tiene rotación automática nativa; es más barato (gratis para Standard, costo por API call para Advanced). Si la pregunta menciona rotación automática de contraseñas de base de datos, siempre Secrets Manager.',
    },
    {
      type: 'quiz',
      quizQuestion: '¿Cuál es el mecanismo correcto para que una aplicación en la Cuenta A acceda a recursos de un bucket S3 en la Cuenta B de forma segura?',
      quizOptions: [
        'A. Crear un usuario IAM en la Cuenta B, generar access keys y configurarlas en la aplicación de Cuenta A.',
        'B. Crear un IAM Role en Cuenta B con trust policy que permita a Cuenta A asumir el rol, luego la aplicación en A usa STS AssumeRole para obtener credenciales temporales.',
        'C. Habilitar S3 Cross-Region Replication para copiar los datos a Cuenta A.',
        'D. Usar VPC Peering entre las dos cuentas para acceso directo.',
      ],
      quizCorrectIndex: 1,
      quizExplanation: 'El patrón correcto de cross-account access usa IAM Roles y STS AssumeRole. Crear un usuario IAM en otra cuenta y compartir sus access keys es una práctica de seguridad terrible (keys de larga duración que no expiran, difíciles de rotar, imposibles de atribuir a una sesión específica). STS AssumeRole genera credenciales temporales que expiran, pueden ser trazadas en CloudTrail, y se pueden revocar invalidando la sesión. La opción de replicar datos cambia la arquitectura innecesariamente. VPC Peering es para conectividad de red, no para control de acceso a S3.',
    },
  ],

  'saa-m5': [
    {
      type: 'text',
      title: 'Lambda: Concurrencia, Capas y Procesamiento de Eventos',
      body: 'AWS Lambda ejecuta código sin gestionar servidores. Cada invocación de Lambda puede ejecutarse en un contenedor (execution environment) nuevo o reutilizar uno existente. La concurrencia en Lambda es el número de ejecuciones simultáneas: si 100 usuarios invocan tu función al mismo tiempo, necesitas 100 ejecuciones concurrentes. La concurrencia reservada (Reserved Concurrency) garantiza un número máximo de ejecuciones simultáneas para una función, actuando también como techo — protege otras funciones en la cuenta de ser "asfixiadas" por una función voraz. La concurrencia provisionada (Provisioned Concurrency) pre-inicializa execution environments para eliminar cold starts, ideal para APIs latency-sensitive. Las Lambda Layers son archivos ZIP que contienen dependencias, librerías o código compartido que se montan en /opt del entorno de ejecución. Una función puede tener hasta 5 layers. Permiten compartir código entre funciones sin duplicarlo (ej. una layer de AWS SDK, otra de utilidades de empresa). Los Event Source Mappings son configuraciones que conectan Lambda con fuentes de eventos que requieren polling: SQS, Kinesis Data Streams, y DynamoDB Streams. Con SQS, Lambda hace long polling, recibe batches de mensajes, y si la función falla, los mensajes vuelven a la cola (o van a DLQ si agotan retries). Con Kinesis, Lambda procesa shards en paralelo — uno por shard. Lambda Destinations es la forma moderna de manejar resultados de invocaciones asíncronas: define dónde van las ejecuciones exitosas y fallidas (a SQS, SNS, EventBridge, u otra Lambda). Es superior a la DLQ porque captura tanto éxitos como fallos, y para los fallos incluye el contexto completo del error.',
    },
    {
      type: 'text',
      title: 'API Gateway, Step Functions y EventBridge en Arquitecturas Serverless',
      body: 'API Gateway actúa como la "puerta de entrada" para APIs serverless. El tipo REST API es el más completo: soporta cache por stage, request/response transformations con Mapping Templates (VTL), API Keys, Usage Plans, custom authorizers, y modelos de validación. El tipo HTTP API es más simple, más barato (~70% menos costo), menor latencia, pero con menos funcionalidades — ideal para integraciones Lambda simples o JWT auth con OIDC. WebSocket APIs permiten conexiones bidireccionales persistentes para chats, juegos en tiempo real o dashboards live. Step Functions orquesta flujos de trabajo serverless. Standard Workflows tienen duraciones hasta 1 año, exactly-once execution, con historial completo de estados visible en consola — ideales para procesos de negocio críticos (onboarding, aprobaciones, procesamiento de pedidos). Express Workflows están optimizados para alto volumen (100K+ ejecuciones/segundo), duración máxima 5 minutos, y son at-least-once — ideales para pipelines de IoT o procesamiento de eventos en tiempo real. EventBridge (anteriormente CloudWatch Events) es el bus de eventos serverless de AWS. Las Rules filtran eventos según patrones y los rutean a targets (Lambda, SQS, SNS, Step Functions, etc.). Los Event Buses pueden ser default (eventos de servicios AWS), custom (tus propios eventos de aplicación) o partner (eventos de SaaS como Stripe, Zendesk). El Schema Registry descubre y documenta automáticamente la estructura de los eventos, generando code bindings para TypeScript, Python, Java. EventBridge Pipes conecta fuentes con destinos con transformación integrada, simplificando patrones EDA.',
    },
    {
      type: 'quiz',
      quizQuestion: 'Una función Lambda procesa pagos y está integrada con una cola SQS. Ocasionalmente la función falla para algunos mensajes y el equipo necesita capturar tanto los éxitos como los fracasos con contexto completo del error para análisis posterior. ¿Qué mecanismo es más apropiado?',
      quizOptions: [
        'A. Configurar una Dead Letter Queue (DLQ) en la cola SQS original.',
        'B. Configurar Lambda Destinations con un destino para On-Success (ej. SQS de éxitos) y On-Failure (ej. SQS de fallos), ya que captura contexto completo para ambos casos.',
        'C. Usar CloudWatch Alarms para detectar errores y enviar notificaciones.',
        'D. Configurar una DLQ directamente en la función Lambda.',
      ],
      quizCorrectIndex: 1,
      quizExplanation: 'Lambda Destinations es la solución correcta para invocaciones asíncronas. A diferencia de la DLQ que solo captura fallos, Destinations permite configurar destinos tanto para éxitos como para fallos, incluyendo el payload completo de la ejecución y el contexto del error. La DLQ en SQS solo recibe el mensaje original sin contexto del fallo en Lambda. Lambda Destinations para on-failure incluye el mensaje de error, el stacktrace, y el event que causó el fallo — información invaluable para debugging.',
    },
  ],

  'saa-m6': [
    {
      type: 'text',
      title: 'S3: Ciclo de Vida, Versionado, Replicación y Transfer Acceleration',
      body: 'S3 es el servicio de almacenamiento de objetos más usado en AWS. El versionado de S3 protege contra borrados accidentales y modificaciones: una vez habilitado, S3 mantiene todas las versiones de cada objeto. Un DELETE sin especificar version ID solo coloca un "delete marker" — el objeto no desaparece, sigue siendo recuperable. Para borrar permanentemente necesitas eliminar todas las versiones. Las Lifecycle Policies automatizan transiciones entre storage classes: por ejemplo, después de 30 días mover a S3-IA, después de 90 días a S3 Glacier Instant Retrieval, después de 365 días a S3 Glacier Deep Archive. Esto puede reducir costos de almacenamiento en 95%+ para datos raramente accedidos. S3 Intelligent-Tiering monitorea patrones de acceso automáticamente y mueve objetos entre tiers sin overhead de gestión, cobrando una pequeña tarifa de monitoreo por objeto. La Cross-Region Replication (CRR) replica objetos automáticamente a otra región — el versionado debe estar habilitado en origen y destino. Útil para DR, compliance de datos geográficos, o reducir latencia para usuarios en otra región. Same-Region Replication (SRR) replica dentro de la misma región — útil para logs de auditoría en cuenta separada o para mantener copias en múltiples cuentas. S3 Transfer Acceleration usa CloudFront edge locations para acelerar uploads de larga distancia: en vez de subir directamente al bucket (ruta sub-óptima por internet público), el cliente sube al edge más cercano y AWS usa su red backbone optimizada para llegar al bucket. Puede ofrecer mejoras de 50-500% para uploads cross-continental.',
    },
    {
      type: 'text',
      title: 'CloudFront: Distribuciones, OAC y Lambda@Edge vs CloudFront Functions',
      body: 'CloudFront es la CDN (Content Delivery Network) global de AWS con más de 450 edge locations. Una distribution define el origen (S3, ALB, EC2, API Gateway, o servidor HTTP externo), las cache behaviors (qué paths se cachean, por cuánto tiempo, qué métodos se permiten), y las configuraciones de seguridad. El Origin Access Control (OAC) es el mecanismo recomendado (sustituyendo al legacy OAI) para que CloudFront acceda a S3 de forma privada: S3 rechaza cualquier acceso directo que no venga de CloudFront, forzando todo el tráfico a pasar por la CDN. La bucket policy de S3 solo permite al OAC de esa distribución específica. Cache Behaviors permiten reglas distintas por path: /api/* puede configurarse para no cachear nada y redirigir al origin ALB, mientras /static/* cachea 1 año en edge. Lambda@Edge ejecuta funciones Lambda en los edge locations de CloudFront, soportando las 4 fases del request lifecycle: Viewer Request (cuando CloudFront recibe el request del usuario), Origin Request (antes de enviar al origin), Origin Response (cuando CloudFront recibe respuesta del origin), y Viewer Response (antes de enviar al usuario). Lambda@Edge puede hacer rewrites de URL, A/B testing, autenticación distribuida, o personalización de contenido. Tiene duración máxima de 5 segundos (Viewer) o 30 segundos (Origin). CloudFront Functions son más ligeras, más baratas, ejecutan solo en Viewer Request y Viewer Response, con duración máxima de 1ms — perfectas para header manipulation, URL redirects simples, o validación de JWT sin lógica compleja. Regla: si necesitas acceso a la red o lógica compleja, Lambda@Edge; para transformaciones rápidas en el edge, CloudFront Functions.',
    },
    {
      type: 'text',
      title: 'EBS: gp3 vs io2, Snapshots y EFS vs FSx',
      body: 'EBS (Elastic Block Store) provee volúmenes de bloque para instancias EC2. El tipo gp3 es el default general purpose SSD: ofrece 3000 IOPS y 125 MB/s throughput base independientemente del tamaño, y se puede escalar IOPS hasta 16,000 y throughput hasta 1,000 MB/s por costo adicional. Es 20% más barato que gp2 para el mismo tamaño. El tipo io2 Block Express es para aplicaciones críticas que requieren alta durabilidad (99.999% vs 99.8% de gp3) y hasta 256,000 IOPS — bases de datos Oracle, SAP HANA, o SQL Server de alta performance. Un volumen EBS solo puede estar montado a una instancia EC2 en la misma AZ a la vez (excepto io1/io2 con Multi-Attach que permite hasta 16 instancias en la misma AZ). Los EBS Snapshots son incrementales: el primer snapshot copia todos los datos al bucket S3 administrado por AWS; los siguientes solo copian los bloques que cambiaron. Para restaurar, puedes crear un nuevo volumen desde cualquier snapshot en cualquier AZ de la región, o en otra región copiando el snapshot. EFS (Elastic File System) es un sistema de archivos NFS administrado que puede ser montado simultáneamente por miles de instancias EC2 en múltiples AZs de la misma región — ideal para contenido compartido, home directories, o datos de aplicación que múltiples instancias necesitan leer/escribir. EFS crece automáticamente. FSx tiene variantes: FSx for Windows File Server es un servidor de archivos Windows SMB administrado (para aplicaciones que necesitan AD integration y protocolo SMB); FSx for Lustre es un sistema de archivos de alto rendimiento para HPC y ML (integra con S3 nátivamente). Recuerda: EBS = bloque para una instancia, EFS = NFS compartido multi-AZ, FSx for Windows = SMB/AD, FSx for Lustre = HPC.',
    },
    {
      type: 'quiz',
      quizQuestion: 'Una empresa tiene un bucket S3 que sirve activos estáticos a través de CloudFront. Quieren garantizar que los objetos en S3 solo sean accesibles a través de CloudFront y nunca directamente via URL de S3. ¿Qué configuración implementan?',
      quizOptions: [
        'A. Habilitar S3 Block Public Access y configurar un Origin Access Control (OAC) en CloudFront, actualizando la bucket policy para permitir solo al OAC.',
        'B. Configurar una NACL en la VPC del bucket S3 para bloquear tráfico que no venga de IPs de CloudFront.',
        'C. Usar S3 Presigned URLs con expiración de 1 segundo para acceso directo.',
        'D. Habilitar el cifrado SSE-KMS en S3 y compartir la clave solo con CloudFront.',
      ],
      quizCorrectIndex: 0,
      quizExplanation: 'OAC (Origin Access Control) es el mecanismo correcto y recomendado. Funciona así: CloudFront firma requests a S3 usando el OAC, S3 verifica esa firma en la bucket policy. Si alguien intenta acceder directamente a S3, la request no tendrá esa firma y S3 la rechazará. Debes también asegurarte que S3 Block Public Access esté habilitado para bloquear cualquier ACL pública residual. S3 no está en ninguna VPC por lo que las NACLs no aplican. Las Presigned URLs son para acceso temporal de usuarios específicos. El cifrado no controla quién puede hacer requests HTTP.',
    },
  ],

  'saa-m7': [
    {
      type: 'text',
      title: 'ECS: Task Definitions, Services y Modos de Lanzamiento EC2 vs Fargate',
      body: 'Amazon ECS (Elastic Container Service) es el servicio de orquestación de contenedores nativo de AWS. Una Task Definition es el "blueprint" de los contenedores: define qué imágenes usar, qué recursos (CPU/memoria) asignar, variables de entorno, configuración de logs (logDriver awslogs hacia CloudWatch), montaje de volúmenes, networking mode, y el IAM Task Role. Una Task es una instancia en ejecución de esa Task Definition — análoga a un pod en Kubernetes. Un Service mantiene N tareas en ejecución: si una tarea falla, el Service lanza otra automáticamente. El Service se integra con un Application Load Balancer para distribuir tráfico entre las tareas. En el modo de lanzamiento EC2, las tareas corren en instancias EC2 que tú gestionas (o con ECS Container Instances administradas por Auto Scaling Groups). Tienes que gestionar el capacity del cluster, parchear el OS, y hay overhead operativo. En el modo Fargate, no gestionas ninguna instancia: defines CPU y memoria a nivel de tarea, y Fargate provee el compute automáticamente. Pagas por lo que la tarea usa (vCPU/hora + GB/hora), sin costo de EC2 idle. Fargate es más caro por unidad de compute pero elimina la carga operativa. El IAM Task Role es un rol IAM que se asigna a la tarea (contenedor) para que pueda llamar a APIs de AWS — análogo al Instance Profile de EC2. NUNCA embeds access keys en contenedores; usa siempre Task Roles. ECR (Elastic Container Registry) es el registro privado de contenedores de AWS, integrado con IAM para control de acceso y con scan de vulnerabilidades automático. El flujo: docker build → docker tag → aws ecr get-login-password | docker login → docker push a ECR → ECS Task Definition referencia la imagen en ECR.',
    },
    {
      type: 'text',
      title: 'EKS Overview y Cuándo Usar ECS vs Lambda vs EC2',
      body: 'Amazon EKS (Elastic Kubernetes Service) es el Kubernetes administrado de AWS: AWS gestiona el control plane (API server, etcd, scheduler) y tú gestionas (o usas Fargate) los worker nodes. EKS es la elección cuando el equipo ya tiene expertise en Kubernetes, cuando se necesita portabilidad entre nubes (mismos manifests YAML funcionan en GKE, AKS), o cuando se necesitan funcionalidades avanzadas de Kubernetes como custom controllers, operators, o Helm charts del ecosistema. EKS puede usar EC2 como worker nodes (Managed Node Groups que automatizan el ciclo de vida de los nodos) o Fargate (pods serverless, sin gestión de nodos). La regla de decisión para ECS vs Lambda vs EC2 es: Lambda cuando el workload es event-driven, duración corta (<15 minutos), y el código es stateless — la forma más simple y operacionalmente liviana. ECS cuando el workload es un servicio de larga duración (API server, worker), necesita contenedores, y el equipo no tiene profundidad en Kubernetes. EC2 puro cuando necesitas control total del OS, instancias especializadas (GPU, alto memory), o software que no funciona en contenedores. En el examen, la distinción EC2 vs Fargate dentro de ECS: si la pregunta menciona "no gestionar servidores", "serverless containers", o "eliminar overhead operativo de instancias", la respuesta es Fargate. Si menciona "acceso al host OS", "spot instances para reducir costos" (aunque Fargate Spot existe, EC2 Spot es más granular), o "instancias específicas de hardware" la respuesta es EC2 mode.',
    },
    {
      type: 'quiz',
      quizQuestion: 'Una empresa quiere ejecutar contenedores Docker en AWS sin gestionar ninguna infraestructura de servidores subyacente. Los contenedores son APIs de microservicios con tráfico constante y la empresa quiere integración nativa con ALB. ¿Qué combinación es más apropiada?',
      quizOptions: [
        'A. ECS con modo de lanzamiento EC2, gestionando las instancias del cluster manualmente.',
        'B. ECS con Fargate como modo de lanzamiento, integrado con un Application Load Balancer via ECS Service.',
        'C. Lambda con API Gateway, ya que es la opción más serverless disponible.',
        'D. EKS con Managed Node Groups ya que ofrece mejor integración con ALB que ECS.',
      ],
      quizCorrectIndex: 1,
      quizExplanation: 'ECS con Fargate es la respuesta correcta. Fargate elimina completamente la necesidad de gestionar instancias EC2 del cluster. Los contenedores se ejecutan en infraestructura administrada por AWS. ECS Services con Fargate se integran nátivamente con ALB a través de Target Groups, distribuyendo tráfico entre contenedores. Lambda no es apropiado para APIs con tráfico constante (cold starts, límite de 15 min). EKS añade complejidad innecesaria si no hay requisitos específicos de Kubernetes.',
    },
  ],

  'saa-m8': [
    {
      type: 'text',
      title: 'Optimización de Costos de Cómputo: Savings Plans, Reserved Instances y Spot',
      body: 'La optimización de costos en AWS requiere entender los modelos de precios del cómputo. Las Reserved Instances (RIs) ofrecen descuentos de hasta 72% sobre On-Demand al comprometerse por 1 o 3 años. Las Standard RIs ofrecen mayor descuento pero menos flexibilidad (se aplican a familia de instancia, OS, tenancy y región específicos). Las Convertible RIs permiten cambiar la familia de instancia, OS o tenancy durante el término, con menor descuento (~54%). Los Savings Plans son más flexibles que las RIs: con Compute Savings Plans (hasta 66% descuento), el compromiso aplica a cualquier tipo de instancia, región, familia, OS, y hasta a Fargate y Lambda — AWS aplica el descuento automáticamente al compute que uses. Los EC2 Instance Savings Plans (hasta 72%) son como Compute SPs pero fijos a una familia en una región específica. Los Spot Instances son la opción de mayor ahorro (hasta 90% sobre On-Demand): usas capacidad EC2 no utilizada de AWS, pero AWS puede interrumpirte con 2 minutos de aviso cuando necesita recuperar esa capacidad. Son apropiadas para workloads tolerantes a interrupciones: procesamiento batch, renderizado, análisis, CI/CD. Estrategias con ASG: usa Spot con múltiples tipos de instancia y múltiples AZs para aumentar disponibilidad de Spot pool. Mixed Instances Policy en ASG permite combinar On-Demand (para base) y Spot (para burst). Una trampa del examen: los Spot Instances no son apropiados para bases de datos, aplicaciones stateful, o cualquier workload que no tolere interrupciones abruptas.',
    },
    {
      type: 'text',
      title: 'Herramientas de Visibilidad de Costos: Compute Optimizer, Cost Explorer y Budgets',
      body: 'AWS Cost Explorer es la herramienta de análisis histórico de costos y uso: visualiza gastos por servicio, cuenta, tag, región, o tipo de instancia. Ofrece forecasting basado en tendencias históricas y muestra los Savings Plans y Reserved Instances que podrían reducir tu factura. Es la herramienta de respuesta a "¿cuánto gastamos en RDS en los últimos 6 meses?" o "¿cuáles son mis top 5 servicios por costo?". AWS Budgets permite configurar alertas proactivas: define un umbral de costo o uso, y cuando se alcanza o se proyecta alcanzar, se envían notificaciones por email o SNS. Puedes crear presupuestos por servicio, cuenta, tag, o Savings Plan coverage. También permite acciones automáticas: si el costo excede X, automáticamente aplica una SCP para prevenir nuevos lanzamientos o notifica al equipo. AWS Compute Optimizer usa ML para analizar el uso histórico de EC2, Lambda, ECS on Fargate, y EBS, y recomienda el tipo correcto de recurso. Por ejemplo, si tienes una c5.2xlarge con CPU promedio del 5%, Compute Optimizer recomienda bajar a c5.large ahorrando 75%. Para S3, la distinción clave: S3 Intelligent-Tiering (monitorea acceso y mueve objetos automáticamente, cobro de $0.0025/1000 objetos/mes por monitoreo) es mejor cuando el patrón de acceso es impredecible. Las lifecycle policies son mejores cuando el patrón ES predecible (ej. logs que nadie accede después de 30 días). El Cost Allocation Tags permiten atribuir costos a proyectos/equipos para chargeback/showback.',
    },
    {
      type: 'quiz',
      quizQuestion: 'Una empresa tiene workloads EC2 consistentes que han corrido 24/7 durante 2 años con familias de instancias que cambian frecuentemente según las necesidades de performance. ¿Qué opción de compra ofrece el mejor balance entre descuento y flexibilidad?',
      quizOptions: [
        'A. Standard Reserved Instances de 3 años para máximo descuento.',
        'B. Compute Savings Plans de 1 año, que ofrecen hasta 66% de descuento aplicable a cualquier familia de instancia, región, OS y también Fargate y Lambda.',
        'C. Spot Instances ya que el workload es predecible y siempre estará en ejecución.',
        'D. On-Demand con Auto Scaling para mayor flexibilidad sin compromiso.',
      ],
      quizCorrectIndex: 1,
      quizExplanation: 'Compute Savings Plans son la mejor opción cuando las familias de instancias cambian frecuentemente. Al comprometerse con un nivel de gasto horario (ej. $1/hora), el descuento aplica automáticamente a cualquier EC2 en cualquier familia, región, OS, y también a Fargate y Lambda. Las Standard RIs tienen mayor descuento pero son rígidas (familia/OS/región fijos). Spot Instances son incorrectas para workloads que deben correr 24/7 ya que pueden ser interrumpidos. On-Demand sin commitment tiene el costo más alto.',
    },
  ],

  'saa-m9': [
    {
      type: 'text',
      title: 'CloudWatch: Métricas, Logs, Alarmas y Observabilidad Avanzada',
      body: 'CloudWatch es la plataforma de observabilidad central de AWS. Las métricas son series de tiempo numéricas — EC2 envía CPU, NetworkIn/Out, DiskRead/WriteOps automáticamente cada 5 minutos (1 minuto con detailed monitoring habilitado). Las métricas custom (enviadas via PutMetricData API) permiten rastrear cualquier indicador de negocio: pedidos procesados, errores de pagos, latencia de checkout. Los namespaces organizan las métricas por servicio (AWS/EC2, AWS/Lambda). Los logs en CloudWatch Logs se organizan en Log Groups (normalmente por aplicación o lambda) y Log Streams (por instancia o ejecución). Los Metric Filters extraen valores numéricos de líneas de log y crean métricas — por ejemplo, contar líneas que contienen "ERROR" y crear una métrica de error rate. Las Alarmas tienen tres estados: OK, ALARM, INSUFFICIENT_DATA. Pueden disparar acciones: enviar a SNS (para notificaciones o acciones Lambda), escalar un ASG, o hacer stop/start de EC2. CloudWatch Anomaly Detection usa ML para establecer una banda de comportamiento normal basado en datos históricos y alarma cuando las métricas salen de esa banda — sin necesidad de definir umbrales estáticos. CloudWatch Contributor Insights analiza logs estructurados para identificar los "top contributors" a un problema: por ejemplo, qué IPs están generando más errores 5xx, qué usuarios tienen mayor latencia. Los Dashboards de CloudWatch son paneles personalizables que combinan métricas de múltiples servicios, regiones y cuentas en una vista única.',
    },
    {
      type: 'text',
      title: 'CloudTrail, AWS Config y X-Ray: Auditoría, Compliance y Trazabilidad',
      body: 'CloudTrail registra cada llamada a la API de AWS realizada en tu cuenta: quién hizo qué, desde dónde, y cuándo. Los Management Events (habilitados por defecto) capturan operaciones del plano de control (CreateBucket, RunInstances, DeleteRole). Los Data Events (costo adicional) capturan operaciones en el plano de datos sobre recursos específicos (GetObject/PutObject en S3, Invoke en Lambda). La Log File Validation permite verificar que los archivos de log de CloudTrail no han sido modificados usando hashes SHA-256 encadenados. CloudTrail Lake consolida eventos de múltiples cuentas y regiones para análisis con SQL, con retención configurable hasta 7 años. AWS Config responde a "¿cuál era el estado de esta configuración en el pasado?" y "¿está mi infraestructura en compliance con estas reglas?". Config Rules pueden ser managed (AWS provee la lógica, ej. required-tags, s3-bucket-public-read-prohibited) o custom (Lambda function que evalúa el compliance). Los Conformance Packs agrupan múltiples Config Rules en un pack que se aplica de forma consistente (ej. el pack de HIPAA o PCI-DSS). Las Remediation Actions en Config pueden corregir recursos non-compliant automáticamente via SSM Automation. X-Ray provee distributed tracing para aplicaciones distribuidas: el X-Ray SDK instrumenta el código para enviar Trace data. Un Trace agrupa todas las solicitudes relacionadas a través de microservicios. Los Segments son el trabajo hecho por cada servicio. Los Subsegments detallan llamadas externas (DynamoDB, HTTP APIs). Las Annotations son key-value pairs indexados que permiten filtrar trazas. Los Metadata son datos no-indexados para contexto adicional. El Service Map es la representación visual del flujo de requests a través de tus servicios, mostrando latencias y errores por nodo.',
    },
    {
      type: 'quiz',
      quizQuestion: '¿Cuál es la diferencia fundamental entre CloudTrail y AWS Config en términos de lo que responden?',
      quizOptions: [
        'A. CloudTrail monitorea el rendimiento de los servicios; AWS Config monitorea la seguridad.',
        'B. CloudTrail responde "¿quién hizo qué llamada a la API y cuándo?" (auditoría de actividad); AWS Config responde "¿cuál es/era la configuración de mis recursos y están en compliance?" (auditoría de estado de configuración).',
        'C. CloudTrail es para ambientes multi-cuenta; AWS Config es solo para una cuenta.',
        'D. Son equivalentes y la elección depende solo del presupuesto.',
      ],
      quizCorrectIndex: 1,
      quizExplanation: 'CloudTrail y AWS Config son complementarios pero con propósitos distintos. CloudTrail registra el historial de actividad de la API: "A las 3pm el usuario admin llamó a DeleteSecurityGroup desde 1.2.3.4". AWS Config registra el historial del estado de configuración de los recursos: "El Security Group sg-123 tenía el puerto 22 abierto a 0.0.0.0/0 entre las 2pm y las 5pm". Para investigar una brecha: CloudTrail te dice quién la causó; AWS Config te dice qué configuración resultó. Ambos son esenciales para una postura de seguridad completa.',
    },
  ],

  'saa-m10': [
    {
      type: 'text',
      title: 'Estrategias de Disaster Recovery: RPO, RTO y los 4 Patrones',
      body: 'El Disaster Recovery (DR) en AWS se define por dos métricas: RPO (Recovery Point Objective) — cuántos datos puedes perder, medido en tiempo (ej. máximo 1 hora de datos), y RTO (Recovery Time Objective) — cuánto tiempo puede estar caído el sistema antes de recuperarse. Cuanto menores son RPO y RTO, mayor el costo. Los 4 patrones de DR de menor a mayor costo son: 1) Backup and Restore: haces backups regulares (S3, RDS snapshots, AMIs) y los restauras cuando hay un desastre. RPO: horas. RTO: horas. Es el más barato pero el más lento. 2) Pilot Light: tienes una versión mínima de la infraestructura crítica corriendo en la región de DR (ej. solo la base de datos replicada, sin servidores de app). Cuando hay desastre, escalas los componentes apagados. RPO: minutos. RTO: decenas de minutos. 3) Warm Standby: una versión reducida pero completamente funcional de tu ambiente productivo corre en la región de DR (ej. con 1/4 de la capacidad). En desastre, escalas. RPO: segundos/minutos. RTO: minutos. 4) Multi-Site Active/Active: dos regiones sirven tráfico productivo simultáneamente (balanceado por Route 53 o Global Accelerator). Si una región falla, todo el tráfico va a la otra sin intervención manual. RPO: casi cero (segundos). RTO: casi cero (segundos). Es el más caro pero el más resiliente. Aurora Global Database, DynamoDB Global Tables, S3 CRR y RDS cross-region read replicas (promovibles) son los pilares técnicos para DR activo-activo o warm standby.',
    },
    {
      type: 'text',
      title: 'Route 53 Failover, Aurora Global y RDS Cross-Region para DR',
      body: 'Route 53 es DNS de AWS y puede ser el orquestador del failover de DR. Con Failover Routing Policy, defines un record primario y uno secundario. Route 53 hace health checks al primario; si falla, automáticamente resuelve DNS al secundario. Para un failover de región completa, el health check evalúa un endpoint en la región primaria (ej. un ALB), y si falla, el tráfico se dirige al endpoint en la región de DR. Los health checks de Route 53 pueden ser simples (HTTP/HTTPS/TCP a un endpoint) o calculados (combinación lógica de otros health checks). Aurora Global Database puede tener una región primaria y hasta 5 regiones secundarias. La replicación es asíncrona con lag típico < 1 segundo. En caso de desastre en la región primaria, el failover a la región secundaria se completa en menos de 1 minuto con pérdida de datos mínima — esto satisface RPO/RTO muy agresivos. Las regiones secundarias también pueden servir tráfico de lectura para reducir latencia local. RDS Cross-Region Read Replicas son réplicas asíncronas en otra región. Normalmente no aceptan escrituras, pero en un evento de DR se pueden "promover" a instancias independientes — proceso que tarda algunos minutos. Después de la promoción, la réplica se convierte en una instancia RDS primaria en esa región. S3 CRR asegura que los objetos de S3 se replican automáticamente a otra región, vital para datos de aplicación, backups de BD exportados, o activos estáticos como parte de una estrategia de DR integral.',
    },
    {
      type: 'quiz',
      quizQuestion: 'Una empresa financiera requiere RPO de 30 segundos y RTO de 2 minutos para su aplicación crítica. ¿Qué estrategia de DR es la más apropiada?',
      quizOptions: [
        'A. Backup and Restore con snapshots de RDS cada 30 minutos.',
        'B. Pilot Light con la base de datos replicada en otra región, servidores apagados.',
        'C. Multi-Site Active/Active con Aurora Global Database y Route 53 Failover Routing, tráfico balanceado entre dos regiones activas.',
        'D. Warm Standby con Auto Scaling configurado para escalar en 5 minutos.',
      ],
      quizCorrectIndex: 2,
      quizExplanation: 'RPO de 30 segundos y RTO de 2 minutos son requisitos extremadamente exigentes que solo se satisfacen con Multi-Site Active/Active. Aurora Global Database replica con lag < 1 segundo (satisface RPO de 30s). Route 53 con health checks puede desviar el tráfico en segundos cuando detecta un fallo (satisface RTO de 2 min). Backup and Restore tendría RTO/RPO de horas. Pilot Light tarda decenas de minutos en escalar. Warm Standby podría acercarse al RTO pero el RPO depende del lag de replicación. Solo el patrón Active/Active cumple ambos objetivos simultáneamente.',
    },
  ],

  'dva-m1': [
    {
      type: 'text',
      title: 'AWS SDK: Credentials Chain, Endpoints Regionales y Retry Logic',
      body: 'El AWS SDK (disponible en Python/boto3, JavaScript/TypeScript, Java, Go, .NET, Ruby, entre otros) es la forma programática de interactuar con AWS. El SDK resuelve las credenciales siguiendo una cadena de precedencia (credentials chain) en orden: 1) Variables de entorno (AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_SESSION_TOKEN) — máxima prioridad, útil en CI/CD. 2) Archivo ~/.aws/credentials o ~/.aws/config — generado por "aws configure", organizado en perfiles nombrados. 3) AWS SSO credentials si están configuradas. 4) Container credentials — si el proceso corre en ECS o EKS con Task Role / Service Account. 5) Instance Profile via el metadata service (IMDSv2) — si corre en EC2. Esta cadena significa que en producción en EC2/ECS, NUNCA debes hardcodear credenciales: el SDK las obtiene automáticamente del perfil de la instancia/tarea. Los endpoints regionales son importantes: cada servicio AWS tiene endpoints por región (s3.us-east-1.amazonaws.com). En tu código, siempre especifica la región explícitamente (via env var AWS_DEFAULT_REGION o config) para evitar comportamientos inesperados. El SDK implementa retry logic automático con exponential backoff + jitter: si una llamada de API falla con un error retryable (503 Service Unavailable, ThrottlingException, 5xx), el SDK reintenta automáticamente con delay creciente. El número de reintentos es configurable. Esto es crítico para manejar throttling de DynamoDB o S3 bajo alta carga sin fallar inmediatamente.',
    },
    {
      type: 'text',
      title: 'AWS CLI: Configuración, Perfiles, STS y Signature Version 4',
      body: 'La AWS CLI v2 es la interfaz de línea de comandos principal. El archivo ~/.aws/credentials almacena access key ID y secret para múltiples perfiles. El archivo ~/.aws/config almacena configuración como región por defecto, output format, y definiciones de role profiles (que usan sts:AssumeRole automáticamente cuando invocas ese perfil). Con "aws configure --profile dev" creas configuración para el perfil "dev"; luego "--profile dev" en cualquier comando usa ese perfil. Las variables de entorno tienen mayor precedencia que los archivos: AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_DEFAULT_REGION sobreescriben cualquier config en disco — útil en pipelines CI/CD donde inyectas credenciales como secretos de la pipeline. "aws sts get-caller-identity" es el equivalente a "whoami" en AWS: devuelve el UserId, Account ID y ARN de las credenciales activas — el primer comando para debuggear problemas de autenticación. AWS CLI v2 incluye SSO integration, paginación automática, output en JSON/table/text, y "aws configure sso" para autenticación federada. Todas las llamadas a la API de AWS deben ser firmadas con Signature Version 4 (SigV4): el SDK/CLI calculan un hash HMAC-SHA256 del request (incluyendo headers, body, fecha) usando tu Secret Access Key. AWS verifica esta firma para autenticar la solicitud sin enviar la key en texto plano. Entender SigV4 es importante para cuando implementas clientes HTTP custom o debuggeas problemas de autenticación en requests directos a la API.',
    },
    {
      type: 'quiz',
      quizQuestion: 'Una aplicación Lambda necesita leer de S3 y escribir en DynamoDB. Al desplegar, el desarrollador nota que la función falla con "UnauthorizedException". ¿Cuál es la causa más probable y la solución correcta?',
      quizOptions: [
        'A. Las variables de entorno AWS_ACCESS_KEY_ID no están configuradas en Lambda; solución: añadir las credenciales como variables de entorno.',
        'B. El IAM Execution Role de la función Lambda no tiene los permisos s3:GetObject y dynamodb:PutItem; solución: adjuntar una policy con esos permisos al rol de ejecución de Lambda.',
        'C. La región en el SDK no está especificada; solución: hardcodear la región us-east-1 en el código.',
        'D. Lambda no soporta llamadas a S3 y DynamoDB directamente; se necesita un API Gateway intermedio.',
      ],
      quizCorrectIndex: 1,
      quizExplanation: 'Lambda obtiene credenciales automáticamente a través de su IAM Execution Role via el servicio de metadata interno. No se deben (ni se deben) configurar access keys como variables de entorno en Lambda — es una mala práctica de seguridad. La causa del UnauthorizedException es que el Execution Role no tiene los permisos necesarios. La solución es adjuntar una IAM Policy que permita las acciones específicas (s3:GetObject en el bucket correcto, dynamodb:PutItem en la tabla correcta) al rol de ejecución de la función.',
    },
  ],

  'dva-m2': [
    {
      type: 'text',
      title: 'Lambda Cold Starts: Causas, Impacto y Soluciones con Provisioned Concurrency',
      body: 'Un cold start en Lambda ocurre cuando AWS necesita inicializar un nuevo execution environment para ejecutar tu función. El proceso incluye: descarga del paquete de deployment de S3, descompresión, inicialización del runtime (Python, Node.js, Java JVM, etc.), ejecución del código de inicialización fuera del handler (imports, conexiones DB, SDK clients), y finalmente la invocación del handler. Para funciones Node.js/Python con paquetes pequeños, el cold start puede ser 100-300ms. Para Java con Spring Boot o .NET, puede ser 5-15 segundos — devastador para APIs latency-sensitive. Las causas de más cold starts: menos concurrent executions (los environments existentes están idle y se reciclan después de ~15 min de inactividad), deployments frecuentes (invalida environments existentes), VPC attachment (añade 500ms-1seg extra mientras se provisiona una ENI). Soluciones: Provisioned Concurrency pre-inicializa N execution environments que siempre están "calientes" — elimina cold starts para esas N ejecuciones concurrentes. Tiene costo adicional ($0.000004646/GB-segundo provisionado). Lambda SnapStart (para Java 11/17/21 Corretto) toma un snapshot del estado inicializado y lo restaura para nuevas invocaciones, reduciendo cold starts de Java de segundos a milisegundos. Mejores prácticas para minimizar cold starts: usar runtimes más ligeros (Node.js/Python > Java/.NET), minimizar el tamaño del paquete de deployment, inicializar SDK clients fuera del handler (se reutilizan entre invocaciones), evitar VPC si no es necesario para la función.',
    },
    {
      type: 'text',
      title: 'Concurrencia en Lambda: Reserved, Provisioned y Event Source Mappings',
      body: 'La concurrencia en Lambda mide el número de ejecuciones simultáneas. Por defecto, una cuenta AWS tiene 1000 concurrencias simultáneas por región (límite suave, ajustable). Si una función consume todo el límite, otras funciones en la misma cuenta comienzan a recibir ThrottlingException. Reserved Concurrency garantiza que una función específica tenga siempre disponibles N concurrencias, pero también actúa como techo: si configuras RC=100, esa función NUNCA escalará más de 100 simultáneas. Es útil para proteger downstream services (ej. no sobrecargar una base de datos con más de 100 conexiones simultáneas). Provisioned Concurrency es diferente: pre-inicializa entornos para eliminar cold starts. No limita la concurrencia máxima; solo garantiza N entornos calientes. Puedes combinar ambos. Los Event Source Mappings son cruciales para procesar streams: con Kinesis Data Streams, Lambda tiene una ejecución concurrente por shard. Si tienes 10 shards, máximo 10 invocaciones paralelas de esa función. Para aumentar paralelismo puedes usar "enhanced fan-out" o aumentar shards. Con SQS Standard Queue, Lambda escala automáticamente hasta 1000 concurrencias (o tu Reserved Concurrency si está configurado). Con SQS FIFO Queue, el procesamiento es secuencial por MessageGroupId. El Batch Size controla cuántos mensajes/records recibe una invocación de Lambda: batch más grande = menos invocaciones = más eficiencia, pero un error en una ítem del batch requiere replaying todo el batch (usa bisect-on-error para dividir el batch y aislar items fallidos).',
    },
    {
      type: 'quiz',
      quizQuestion: 'Una API crítica usa Lambda y los usuarios se quejan de latencias altas ocasionales (hasta 8 segundos) en la primera llamada tras períodos de inactividad. El resto del tiempo la latencia es <100ms. ¿Cuál es la causa y la solución más efectiva?',
      quizOptions: [
        'A. La función tiene memory insuficiente; aumentar la memory de 128MB a 512MB.',
        'B. Cold starts del runtime Java/Spring, ya que los entornos se reciclan durante inactividad. Solución: habilitar Provisioned Concurrency para mantener N entornos pre-inicializados, o migrar a SnapStart.',
        'C. El timeout de Lambda está configurado muy bajo; aumentarlo a 15 minutos.',
        'D. La función está en una VPC sin NAT Gateway; agregar NAT para acceso a internet.',
      ],
      quizCorrectIndex: 1,
      quizExplanation: 'El patrón descrito (latencia alta solo en primera llamada tras inactividad, luego <100ms) es el síntoma clásico de cold starts. Para runtimes como Java con Spring Boot, la inicialización del JVM y el contexto de Spring puede tomar varios segundos. Provisioned Concurrency mantiene N entornos pre-inicializados y listos para servir requests sin cold start. Lambda SnapStart para Java reduce este tiempo drásticamente tomando un snapshot del estado inicializado. Aumentar memory ayuda un poco (más CPU proporcional) pero no elimina el cold start de forma significativa.',
    },
  ],

  'dva-m3': [
    {
      type: 'text',
      title: 'DynamoDB API: Operaciones CRUD, Query vs Scan y Expressions',
      body: 'La API de DynamoDB tiene operaciones específicas para cada patrón de acceso. GetItem retorna un único ítem por clave primaria completa (partition key + sort key si aplica) — O(1), siempre eficiente. PutItem crea o reemplaza completamente un ítem. UpdateItem modifica atributos específicos sin reemplazar el ítem completo — crítico para evitar sobrescribir atributos que no quieres modificar. DeleteItem elimina un ítem por clave primaria. Query recupera múltiples ítems que comparten la misma partition key, opcionalmente filtrados por sort key con operadores (=, <, >, BETWEEN, begins_with) — usa índices, eficiente para leer todos los ítems de un usuario. Scan lee TODA la tabla y aplica filtros — consume RCUs proporcionales al tamaño de la tabla, extremadamente costoso e ineficiente; úsalo solo para exports o backups, nunca en hot paths. Las Condition Expressions permiten operaciones condicionales: PutItem con ConditionExpression="attribute_not_exists(pk)" para implementar "insert only if doesn\'t exist" (optimistic locking primitivo). Update Expressions tienen 4 cláusulas: SET (asigna valores), REMOVE (elimina atributos), ADD (incrementa números o añade a sets), DELETE (elimina de un set). Projection Expressions limitan qué atributos retornar, reduciendo el tamaño del response y el consumo de RCUs. Expression Attribute Names (prefijo #) se usan cuando el nombre de un atributo es una palabra reservada de DynamoDB (ej. #name para "name"). Expression Attribute Values (prefijo :) evitan injection al parametrizar valores (igual que prepared statements en SQL).',
    },
    {
      type: 'text',
      title: 'DynamoDB Transactions, Streams y Paginación',
      body: 'DynamoDB Transactions permiten operaciones ACID (Atomicidad, Consistencia, Isolación, Durabilidad) sobre múltiples ítems en múltiples tablas dentro de la misma región. TransactWriteItems puede incluir hasta 100 operaciones (Put, Update, Delete, ConditionCheck) que se ejecutan todas o ninguna. Si cualquier condición falla o hay un error, toda la transacción se revierte. El costo es el doble de RCUs/WCUs porque DynamoDB hace dos fases: prepare y commit. TransactGetItems hace lecturas consistentes de múltiples ítems atómicamente. Caso de uso clásico: transferencia bancaria — debitar cuenta A y acreditar cuenta B en una sola transacción. DynamoDB Streams captura una secuencia ordenada de modificaciones (INSERT, MODIFY, REMOVE) por ítem. Cada registro del stream contiene el ítem en su estado anterior (OLD_IMAGE) y/o nuevo (NEW_IMAGE) según la configuración (NEW_IMAGE, OLD_IMAGE, NEW_AND_OLD_IMAGES, KEYS_ONLY). Los registros están disponibles por 24 horas. Lambda puede triggerarse con un Event Source Mapping al stream, procesando records en batches. Esto habilita patrones poderosos: mantener ElastiCache sincronizado con DynamoDB, propagar cambios a otros sistemas, audit trails, o calcular agregados. La Paginación en DynamoDB no usa OFFSET/LIMIT como SQL — usa tokens de paginación. Cuando una Query o Scan no retorna todos los resultados (por límite de 1MB de respuesta), incluye un LastEvaluatedKey en el response. Para la siguiente página, incluyes ese valor como ExclusiveStartKey en la siguiente request. Debes iterar hasta que LastEvaluatedKey no esté presente en el response.',
    },
    {
      type: 'quiz',
      quizQuestion: '¿Cuál es la diferencia crítica entre Query y Scan en DynamoDB desde la perspectiva de performance y costo?',
      quizOptions: [
        'A. Query solo funciona en tablas con sort key; Scan funciona en todas las tablas.',
        'B. Query usa el índice (partition key) para localizar ítems eficientemente consumiendo RCUs proporcionales a los ítems retornados; Scan lee toda la tabla consumiendo RCUs por cada ítem existente, siendo O(n) respecto al tamaño de la tabla.',
        'C. Scan es más rápido porque lee en paralelo; Query es secuencial.',
        'D. Query tiene límite de 100 ítems; Scan retorna todo sin límites.',
      ],
      quizCorrectIndex: 1,
      quizExplanation: 'Query localiza ítems usando la partition key (y opcionalmente la sort key), haciendo una búsqueda indexada — solo consumes RCUs por los ítems que retornas. Scan lee cada ítem de la tabla para aplicar el filtro, consumiendo RCUs por TODOS los ítems, independientemente de cuántos retorna. En una tabla de 10 millones de ítems, un Scan consume RCUs para los 10 millones aunque tu filtro solo retorne 10. En producción, un Scan en hot path es un antipatrón que vacía tu capacity y genera costos impredecibles. Siempre diseña tus access patterns para usar Query, creando GSIs cuando sea necesario.',
    },
  ],

  'dva-m4': [
    {
      type: 'text',
      title: 'CodeBuild y CodeDeploy: Buildspec, Estrategias de Deployment',
      body: 'CodeBuild es el servicio de build administrado de AWS que compila código, ejecuta tests y produce artefactos. El archivo buildspec.yml define las fases del build: install (instalación de dependencias de build tool), pre_build (setup, login a ECR, etc.), build (compilación, tests), y post_build (empaquetado de artefactos). Las variables de entorno se definen en buildspec.yml o en la configuración del proyecto, con soporte para Parameter Store y Secrets Manager para valores sensibles (CODEBUILD_RESOLVED_SOURCE_VERSION, AWS_DEFAULT_REGION son variables disponibles automáticamente). El cache en CodeBuild almacena directorios (node_modules, .m2/repository) en S3 entre builds para acelerar instalaciones de dependencias. Los artefactos de salida se publican a S3 y son la entrada para CodeDeploy. CodeDeploy automatiza deployments a EC2 (requiere el CodeDeploy Agent instalado), ECS (reemplaza containers), Lambda (alias traffic shifting) y on-premises servers. Para EC2, las estrategias son: AllAtOnce (todo en simultáneo, rápido pero con downtime), HalfAtATime (mitad de instancias a la vez), OneAtATime (máxima disponibilidad, mínimo riesgo pero muy lento), y Custom (porcentaje definido). Para Lambda y ECS, las estrategias son más sofisticadas: Canary10Percent5Minutes (10% del tráfico al nuevo deploy durante 5 min, luego 100%), Linear10PercentEvery1Minute (incrementa 10% cada minuto), y AllAtOnce. Los hooks (BeforeInstall, AfterInstall, ApplicationStart, ValidateService) permiten ejecutar scripts en cada fase del deployment — validar health checks, ejecutar migraciones DB, etc. Si un hook falla, CodeDeploy revierte automáticamente.',
    },
    {
      type: 'text',
      title: 'CodePipeline y CodeArtifact: Orquestación de CI/CD y Gestión de Paquetes',
      body: 'CodePipeline orquesta el flujo completo de CI/CD como una serie de stages y actions. Un Stage puede contener múltiples Actions que pueden ejecutarse en paralelo o en secuencia. Los tipos de actions incluyen Source (CodeCommit, GitHub, S3, ECR como triggers), Build (CodeBuild), Test (CodeBuild, Device Farm), Deploy (CodeDeploy, CloudFormation, ECS, Elastic Beanstalk, Service Catalog), Invoke (Lambda para lógica custom), y Approval (pausa el pipeline y espera aprobación manual vía email/SNS). Los artefactos fluyen entre stages almacenados en S3; cada action declara qué artefactos de entrada y salida maneja. Los Cross-Account Pipelines requieren configuración específica: el bucket S3 de artefactos debe tener bucket policy que permita a la cuenta destino leer, y se usan roles cross-account (CodePipeline en cuenta A asume un rol en cuenta B para hacer deploy). Esto es común en organizaciones donde el pipeline CI/CD vive en una cuenta central y despliega a cuentas de dev/staging/prod separadas. CodeArtifact es el repositorio de artefactos (paquetes npm, PyPI, Maven, NuGet) administrado de AWS. Permite centralizar dependencias con control de acceso IAM, evitar dependencia de registros públicos externos, y auditar qué paquetes usa cada proyecto. Con upstream repositories, CodeArtifact puede hacer proxy de npm/pypi públicos, cacheando paquetes y controlando qué versiones se pueden usar — mejora la seguridad y velocidad de builds.',
    },
    {
      type: 'quiz',
      quizQuestion: 'Para un deployment de Lambda crítico, el equipo quiere enviar primero el 10% del tráfico a la nueva versión, observar métricas durante 5 minutos, y solo entonces migrar el 100%. Si las métricas empeoran, debe revertirse automáticamente. ¿Qué estrategia de CodeDeploy implementan?',
      quizOptions: [
        'A. AllAtOnce con una CloudWatch Alarm configurada para rollback manual.',
        'B. Canary10Percent5Minutes en CodeDeploy para Lambda, con CloudWatch Alarms configuradas como triggers de rollback automático en el Deployment Group.',
        'C. Linear10PercentEvery10Minutes que distribuye el tráfico gradualmente sin riesgos.',
        'D. OneAtATime equivalente para Lambda, procesando un usuario a la vez.',
      ],
      quizCorrectIndex: 1,
      quizExplanation: 'Canary10Percent5Minutes es exactamente el patrón descrito: enruta el 10% del tráfico al nuevo alias de Lambda por 5 minutos, luego (si sin problemas) el 100%. CodeDeploy para Lambda usa Lambda aliases con pesos de tráfico. Si configuras CloudWatch Alarms (ej. tasa de errores Lambda, latencia P99) en el Deployment Group con la opción de rollback automático, CodeDeploy revertirá el tráfico a la versión anterior si las alarmas se activan durante el período Canary. Este es el gold standard para deployments de Lambda de bajo riesgo.',
    },
  ],

  'dva-m5': [
    {
      type: 'text',
      title: 'API Gateway: Tipos, Transformaciones y Autorizadores',
      body: 'API Gateway REST API es el tipo más completo y maduro: soporta API Keys, Usage Plans (throttling por cliente, quotas), request/response transformations con Mapping Templates (lenguaje VTL — Velocity Template Language), caching a nivel de stage y método (reduciendo invocaciones Lambda, configurable por TTL), modelos de validación de request/response, y despliegues por stages (dev, staging, prod). REST API tiene mayor latencia y costo que HTTP API. HTTP API es el tipo "ligero" de API Gateway: hasta 70% más barato, latencia más baja, pero funcionalidades limitadas — no tiene Mapping Templates, no tiene API Keys/Usage Plans propios (usa throttling a nivel de ruta), y el único tipo de autorizador custom es JWT (nativo para OIDC/OAuth2). Es ideal para proxies simples hacia Lambda o backends HTTP. WebSocket API mantiene conexiones bidireccionales persistentes: cuando un cliente conecta, API Gateway asigna un connectionId. Tu backend puede enviar mensajes proactivamente al cliente usando la Management API (POST a @connections/{connectionId}). Ideal para chats, notificaciones push, dashboards live. Los Lambda Authorizers (custom authorizers) son funciones Lambda que reciben el request (token o request context) y devuelven una IAM Policy indicando si se permite o niega el acceso. La policy puede cachearse hasta 3600 segundos. Un Cognito Authorizer valida automáticamente tokens JWT de Cognito User Pools sin necesidad de Lambda — más simple y eficiente para aplicaciones que ya usan Cognito. La diferencia clave: Lambda Authorizer para lógica de autorización custom compleja; Cognito Authorizer para validación JWT estándar de Cognito.',
    },
    {
      type: 'text',
      title: 'Cognito: User Pools vs Identity Pools y Flujos de Autenticación',
      body: 'Amazon Cognito tiene dos componentes con propósitos distintos que frecuentemente se confunden. User Pools son directorios de usuarios que proveen autenticación: signup, login, MFA, password reset, atributos de usuario, grupos. Cuando un usuario hace login exitosamente, Cognito User Pool emite tres tokens JWT: ID Token (contiene claims del usuario: email, nombre, grupos — úsalo para identificar al usuario en tu app), Access Token (contiene los scopes OAuth2 del usuario — úsalo para autorizar acceso a recursos), y Refresh Token (de larga duración, se usa para obtener nuevos ID/Access tokens cuando expiran). El ID Token y Access Token por defecto expiran en 1 hora. Los Identity Pools (Federated Identities) son diferentes: no son directorios de usuarios. Su función es cambiar credenciales de identidad externas (tokens de User Pool, Google, Facebook, SAML, Apple) por credenciales temporales de IAM (via STS AssumeRoleWithWebIdentity) para acceso directo a servicios AWS. El flujo típico: 1) Usuario hace login en User Pool y obtiene JWT. 2) App pasa el JWT al Identity Pool. 3) Identity Pool valida el JWT y llama a STS para asumir un IAM Role, devolviendo credenciales temporales AWS. 4) La app usa esas credenciales para llamar directamente a S3, DynamoDB, etc. sin pasar por un backend. En el examen: "validar usuarios y emitir tokens" = User Pool. "Dar acceso directo a servicios AWS a usuarios autenticados" = Identity Pool. La integración typical en una app moderna usa AMBOS: User Pool para auth, Identity Pool para obtener credenciales AWS si es necesario.',
    },
    {
      type: 'quiz',
      quizQuestion: 'Una aplicación móvil permite a usuarios subir fotos directamente a S3 desde el dispositivo (sin pasar por un backend). Los usuarios se autentican con Cognito User Pool. ¿Qué componente de Cognito permite que los usuarios obtengan credenciales IAM temporales para subir directamente a S3?',
      quizOptions: [
        'A. Cognito User Pool groups con una IAM role adjunta automáticamente concede credenciales de S3.',
        'B. Cognito Identity Pool (Federated Identities) que intercambia el JWT del User Pool por credenciales IAM temporales via STS, permitiendo que el SDK móvil acceda directamente a S3.',
        'C. El Access Token del User Pool puede usarse directamente con el SDK de AWS para autenticar requests a S3.',
        'D. Se necesita un API Gateway con Lambda Authorizer entre la app y S3 para este caso de uso.',
      ],
      quizCorrectIndex: 1,
      quizExplanation: 'Los Identity Pools de Cognito son el componente correcto para este patrón. El flujo: la app obtiene un ID Token del User Pool al hacer login, luego presenta ese token al Identity Pool, que asume un IAM Role (configurado en el Identity Pool para usuarios autenticados) via STS y devuelve credenciales temporales (AccessKey, SecretKey, SessionToken). El SDK móvil usa esas credenciales para llamar directamente al S3 API. Los tokens JWT de Cognito no son credenciales AWS y no pueden usarse directamente para llamadas al SDK de AWS.',
    },
  ],

  'dva-m6': [
    {
      type: 'text',
      title: 'X-Ray: Traces, Segmentos, Sampling y Service Map',
      body: 'AWS X-Ray provee distributed tracing para rastrear solicitudes a través de microservicios. Cuando el X-Ray SDK está integrado, cada componente que maneja la solicitud crea un Segment que describe el trabajo realizado: nombre del servicio, tiempo de inicio/fin, resultado (OK, error, fault, throttle), y el trace ID propagado en el header X-Amzn-Trace-Id. Los Subsegments detallan operaciones dentro de un servicio: llamadas a DynamoDB, HTTP calls a APIs externas, queries SQL — con tiempos individuales para identificar el cuello de botella real. Las Annotations son key-value pairs indexados que permiten filtrar trazas en la consola y crear grupos: por ejemplo, añadir annotation userId o orderId para buscar trazas de un usuario específico. Los Metadata son datos adicionales no indexados (JSON arbitrario) que aparecen en los detalles de la traza pero no se pueden buscar — usa Metadata para contexto rico, Annotations para campos de búsqueda. El Sampling es fundamental para controlar costos: por defecto X-Ray muestra la primera solicitud por segundo y el 5% del resto. Con reglas de sampling custom puedes aumentar la tasa para endpoints críticos o reducirla para endpoints de alta frecuencia y bajo valor. El Service Map es la visualización graph de cómo los servicios se conectan, con latencias promedio y tasas de error por edge — inmediatamente muestra dónde está el problema en un sistema distribuido. Para Lambda, X-Ray se habilita con Active Tracing en la configuración de la función y el layer AWS X-Ray SDK. Para servicios ECS/EC2, el X-Ray Daemon debe correr como sidecar/daemon y el SDK envía UDP:2000 al daemon que luego batchea y envía a X-Ray.',
    },
    {
      type: 'text',
      title: 'CloudWatch Logs Insights, Custom Metrics y Embedded Metrics Format',
      body: 'CloudWatch Logs Insights es el motor de queries para analizar logs en CloudWatch. La sintaxis clave: "fields @timestamp, @message" selecciona campos; "filter @message like /ERROR/" filtra por patrón; "stats count(*) by bin(5m)" agrupa y cuenta por ventanas de tiempo; "sort @timestamp desc" ordena; "limit 20" limita resultados. Para analizar logs de Lambda: "filter @type = REPORT" retorna las líneas de reporte de cada invocación con Duration, BilledDuration, MaxMemoryUsed — puedes calcular percentiles de duración con "stats pct(@duration, 99) by functionName". CloudWatch Custom Metrics (API PutMetricData) permiten enviar cualquier dato numérico a CloudWatch para monitoreo. El costo es por métrica y por API call. Una limitación importante: las métricas custom tienen resolución de 1 minuto por defecto (costo estándar) o 1 segundo con High Resolution (costo adicional). El Embedded Metrics Format (EMF) es la forma optimizada de generar custom metrics DESDE Lambda sin llamadas adicionales a la API. En vez de llamar PutMetricData explícitamente, usas la librería EMF para escribir logs en un formato JSON especial a stdout — CloudWatch Logs los parsea automáticamente y extrae las métricas. Esto reduce latencia (no hay llamada de red adicional), reduce costos (PutMetricData tiene costo; EMF comparte el costo de los logs), y simplifica el código. EMF puede incluir dimensiones para segmentar métricas (por función, por endpoint, por userId). Las librerias aws-embedded-metrics (Node.js/Python/Java) facilitan la integración.',
    },
    {
      type: 'quiz',
      quizQuestion: '¿Cuál es la diferencia entre Annotations y Metadata en AWS X-Ray y cuándo usar cada uno?',
      quizOptions: [
        'A. Annotations son para datos estructurados complejos (JSON); Metadata son solo strings simples.',
        'B. Annotations son key-value pairs indexados que permiten filtrar y buscar trazas en la consola; Metadata son datos ricos no indexados que aparecen en detalles del segmento pero no son searchable. Usa Annotations para campos de búsqueda (userId, orderId) y Metadata para contexto detallado.',
        'C. Annotations se usan en Lambda; Metadata se usan en servicios EC2.',
        'D. Metadata tiene un costo adicional por GB; Annotations son gratuitas.',
      ],
      quizCorrectIndex: 1,
      quizExplanation: 'La distinción es sobre indexación y searchability. Annotations son indexadas por X-Ray, lo que permite filtrar trazas por ellas en la consola (ej. "muéstrame todas las trazas donde userId=12345") y crear grupos de trazas basados en ellas. Solo pueden ser strings, números o booleanos. Metadata acepta cualquier tipo de dato (JSON complejo) pero NO se indexa — solo aparece en la vista detallada de la traza individual. Regla práctica: si necesitas buscar o filtrar por ese dato → Annotation. Si es contexto adicional que solo leerías cuando ya estás viendo una traza específica → Metadata.',
    },
  ],

  'dva-m7': [
    {
      type: 'text',
      title: 'Elastic Beanstalk: Plataformas, Deployment Policies y .ebextensions',
      body: 'Elastic Beanstalk es una plataforma como servicio (PaaS) que abstrae la gestión de infraestructura para aplicaciones web. Soportas tu código en múltiples plataformas administradas: Node.js, Python, Java, PHP, Ruby, Go, .NET, y Docker. Beanstalk crea y gestiona los recursos subyacentes (EC2, ALB, ASG, RDS opcional) pero mantiene acceso a ellos. Las deployment policies definen cómo se actualizan las instancias. All at once es la más rápida: despliega a todas las instancias simultáneamente — implica downtime durante el deployment, solo aceptable en dev/test. Rolling despliega en batches de N instancias manteniendo el resto online — la app sirve tráfico con capacidad reducida durante el rolling. Rolling with additional batch agrega instancias temporales extra antes de hacer rolling, manteniendo capacidad completa durante el deployment (no hay degradación, pero hay costo temporal extra). Immutable crea un nuevo ASG con instancias frescas ejecutando la nueva versión, luego hace swap — si falla, termina el nuevo ASG sin afectar el original, el rollback más rápido y seguro. Blue-Green no es una política nativa de Beanstalk (a diferencia de las otras) sino una técnica: creas un environment separado (Green) con la nueva versión, lo testeas, y haces "swap URLs" de ambientes. Blue puede mantenerse por días para rollback instantáneo. .ebextensions son archivos YAML en el directorio .ebextensions/ de tu bundle de deployment que customuizan el ambiente: instalar paquetes del SO, configurar archivos, ejecutar comandos, definir opciones de ambiente — similar a user data de EC2 pero integrado en el ciclo de deployment de Beanstalk.',
    },
    {
      type: 'text',
      title: 'ECR y ECS Task Definitions: Networking Modes y Estructura',
      body: 'El flujo completo de ECR a ECS: primero construyes la imagen Docker localmente, luego autenticas el docker daemon con ECR usando "aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin ACCOUNT.dkr.ecr.us-east-1.amazonaws.com", luego tags la imagen con el URI del repositorio ECR y haces docker push. ECR almacena la imagen con inmutabilidad de tags opcional (evita sobreescribir :latest accidentalmente) y scan automático de vulnerabilidades. En la Task Definition de ECS, defines el container definition con image URI (del ECR), portMappings (containerPort a hostPort), environment variables, secrets (referencia a Secrets Manager o Parameter Store — nunca hardcodear), logConfiguration con awslogs driver hacia CloudWatch Logs, y resource limits (cpu, memory). El networking mode de la Task es crítico: bridge mode (default para EC2) usa el docker bridge network, con NAT de puertos de host a container — adecuado para múltiples containers del mismo tipo en la misma instancia pero complica el service discovery. host mode mapea directamente los puertos del container al host EC2 — mayor performance pero no puedes tener dos tareas del mismo tipo en la misma instancia. awsvpc mode asigna una ENI dedicada a cada tarea con su propia IP VPC privada — requerido para Fargate, permite usar SGs directamente en las tareas (no solo en las instancias), y simplifica el service discovery ya que cada tarea tiene IP directa. En Fargate, el único modo disponible es awsvpc. Los volumes pueden ser bind mounts (para compartir datos entre contenedores de la misma tarea) o EFS mounts (para persistencia compartida entre tareas).',
    },
    {
      type: 'quiz',
      quizQuestion: '¿Cuál es la diferencia entre el IAM Task Role y el IAM Instance Profile (Container Instance Role) en ECS, y cuándo se usa cada uno?',
      quizOptions: [
        'A. Son lo mismo; cualquiera de los dos otorga permisos a los contenedores para llamar APIs AWS.',
        'B. El Task Role es un IAM Role adjunto a la Task Definition que otorga permisos a los contenedores de esa tarea específica. El Instance Profile es del nodo EC2 que ejecuta las tareas (ECS Agent) para que ECS pueda gestionar el cluster. Las aplicaciones en contenedores deben usar Task Role, nunca el Instance Profile.',
        'C. El Instance Profile tiene más permisos que el Task Role; se usa para tareas críticas.',
        'D. Task Role solo funciona en Fargate; Instance Profile funciona en EC2.',
      ],
      quizCorrectIndex: 1,
      quizExplanation: 'El Instance Profile (Container Instance Role) es el rol del nodo EC2 que corre el ECS Agent — otorga permisos para que el agente se registre al cluster, descargue imágenes de ECR, etc. Es infraestructura de ECS, no de tu aplicación. El Task Role es el rol que TU aplicación dentro del contenedor usa para llamar a APIs AWS (S3, DynamoDB, SQS). Separar estos roles es una práctica de seguridad crítica: si otorgas acceso a S3 solo al Task Role de las tareas que lo necesitan, una vulnerabilidad en un contenedor diferente no puede acceder a S3. En Fargate no existe Instance Profile ya que no gestionas EC2 — solo Task Roles.',
    },
  ],

  'dva-m8': [
    {
      type: 'text',
      title: 'IAM para Desarrolladores: Roles sobre Access Keys y STS en Aplicaciones',
      body: 'La regla número uno de seguridad para desarrolladores AWS: NUNCA uses access keys de larga duración en aplicaciones. Las access keys (AWS_ACCESS_KEY_ID + AWS_SECRET_ACCESS_KEY) son credenciales permanentes que no expiran por sí solas, son difíciles de rotar sin downtime, y si se filtran (en GitHub, en logs, en un error) el impacto es inmediato y duradero. La alternativa siempre es IAM Roles con credenciales temporales. En EC2: usa Instance Profiles. En Lambda/ECS/EKS: usa Execution Roles / Task Roles / Service Accounts. En aplicaciones que corren on-premises o necesitan cross-account: usa STS AssumeRole. El patrón STS AssumeRole en aplicaciones es: la aplicación tiene un rol base (del ambiente donde corre) con permiso sts:AssumeRole hacia el rol objetivo. Llama a sts:AssumeRole indicando el ARN del rol destino y un Role Session Name (para tracing en CloudTrail). STS retorna credenciales temporales con expiración de 15 min a 12 horas. La aplicación cachea estas credenciales y las renueva antes de que expiren. El SDK de AWS maneja este refresh automáticamente si usas STSAssumeRoleCredentialsProvider. Least privilege es el principio guía: una función Lambda que solo lee de S3 debe tener SOLO s3:GetObject en el bucket específico, no s3:* ni s3:* en * (all resources). Usar IAM Access Analyzer ayuda a detectar permisos excesivos. Las IAM Access Keys para desarrolladores locales deben rotar periódicamente (o mejor, usar IAM Identity Center/SSO para credenciales temporales en desarrollo local).',
    },
    {
      type: 'text',
      title: 'KMS, Secrets Manager y Parameter Store en Aplicaciones',
      body: 'KMS en aplicaciones: el patrón de envelope encryption es el estándar para cifrar datos de aplicación. Llamas a kms:GenerateDataKey(WithoutPlaintext) para obtener una Data Encryption Key (DEK): recibes la DEK en plaintext (para usar inmediatamente) y cifrada con tu CMK. Usas la DEK plaintext para cifrar los datos localmente con AES-256 (librería de crypto de tu runtime). Almacenas los datos cifrados junto con la DEK cifrada. Descartas la DEK plaintext de memoria. Para descifrar: llamas a kms:Decrypt con la DEK cifrada (KMS verifica permisos, descifra con tu CMK y retorna la DEK plaintext), luego usas la DEK para descifrar los datos localmente. KMS nunca ve tus datos en texto plano. Secrets Manager en aplicaciones: usa el SDK para llamar secretsmanager:GetSecretValue(SecretId) en runtime — NO en tiempo de deploy/build. El secreto se obtiene como JSON o string. Implementa caching con el AWS Secrets Manager Caching Client (disponible para Java, Python, Go, .NET) para evitar llamadas repetidas a la API por cada request (costo + latencia). Los secretos se cachean por defecto 1 hora. Si Secrets Manager rota el secreto, el cache se invalida automáticamente. Parameter Store SecureString: llamadas a ssm:GetParameter(Name, WithDecryption=True). El parámetro es descifrado por KMS automáticamente antes de retornarlo. Para GetParametersByPath puedes obtener todos los parámetros bajo un prefijo (/myapp/prod/*) en una sola llamada. El costo de Parameter Store es menor: los parámetros Standard sin encryption son gratis; SecureString tiene costo de API y KMS. La elección: si necesitas rotación automática de DB passwords o credenciales de API keys de terceros → Secrets Manager. Para configuración de aplicación y flags que también necesitan cifrado → Parameter Store SecureString.',
    },
    {
      type: 'quiz',
      quizQuestion: 'Un desarrollador necesita que su aplicación Node.js almacene y recupere contraseñas de base de datos de forma segura, con rotación automática cada 30 días sin cambios en el código de la aplicación. ¿Qué servicio y patrón implementa?',
      quizOptions: [
        'A. Parameter Store SecureString con un Lambda de rotación custom invocado por EventBridge cada 30 días.',
        'B. Secrets Manager con rotación automática habilitada (integración nativa con RDS), y la app usa el Secrets Manager Caching Client SDK para obtener el secreto en runtime con caché de 1 hora.',
        'C. KMS con GenerateDataKey para cifrar la contraseña y almacenarla en DynamoDB con TTL de 30 días.',
        'D. IAM Database Authentication para RDS que elimina la necesidad de contraseñas almacenadas.',
      ],
      quizCorrectIndex: 1,
      quizExplanation: 'Secrets Manager es la solución correcta para rotación automática de credenciales de base de datos. Tiene integración nativa con RDS (MySQL, PostgreSQL, Oracle, SQL Server) que rota la contraseña en la BD Y en el secreto automáticamente, sin intervención manual ni cambios de código. La app solo llama a GetSecretValue en runtime y siempre obtiene la contraseña actual. El Caching Client evita llamadas innecesarias a la API. IAM Database Authentication es una alternativa válida para RDS pero requiere cambios en la app para autenticar con tokens IAM. Parameter Store no tiene rotación automática nativa integrada con RDS.',
    },
  ],
};
