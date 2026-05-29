import type { CourseModule } from '../types';

export const courseModules: CourseModule[] = [
  // ─── CLF-C02 Modules (20 módulos — temario oficial AWS-Certified-Cloud-Practitioner-v7) ──
  {
    id: 'clf-m1', certId: 'clf', order: 1, title: '¿Qué es Cloud Computing?', duration: '45 min',
    description: 'Entiende qué es la nube, cómo surgió, los modelos de servicio IaaS/PaaS/SaaS y las 6 ventajas de AWS.',
    topics: ['Historia y terminología IT', 'Cloud vs On-premises', 'Modelos IaaS/PaaS/SaaS', '6 ventajas del Cloud', 'Tipos de despliegue (pública/privada/híbrida)'],
    content: [
      {
        type: 'keypoints', title: '6 Ventajas del Cloud Computing (AWS)',
        points: [
          'Cambio de CapEx a OpEx: paga sólo por lo que consumes, sin inversión inicial en hardware',
          'Economías de escala masiva: AWS compra infraestructura a precios imposibles para una empresa sola',
          'Elimina las conjeturas de capacidad: escala hacia arriba o abajo según la demanda real',
          'Velocidad y agilidad: despliega nuevas tecnologías en minutos en lugar de semanas',
          'Alcance global en minutos: despliega tu app en cualquier región del mundo al instante',
          'Deja de gastar en gestión de centros de datos: enfócate en tus clientes, no en servidores'
        ],
      },
      {
        type: 'comparison', title: 'On-Premises vs Cloud',
        rows: [
          { feature: 'Tiempo para aprovisionar', values: ['Semanas / meses', 'Minutos'] },
          { feature: 'Costo inicial (CapEx)', values: ['Alto — compra de hardware', 'Bajo — pago por uso'] },
          { feature: 'Escalabilidad', values: ['Limitada por hardware comprado', 'Ilimitada y automática'] },
          { feature: 'Gestión de hardware', values: ['Tu equipo de IT', 'AWS'] },
          { feature: 'Disponibilidad global', values: ['Costosa y compleja', 'Nativa con un clic'] },
          { feature: 'Modelo de pago', values: ['Fijo (poseas o no el recurso)', 'Variable (sólo lo que usas)'] },
        ],
      },
      {
        type: 'comparison', title: 'Tipos de Cloud Computing',
        rows: [
          { feature: 'Modelo', values: ['IaaS', 'PaaS', 'SaaS'] },
          { feature: 'Qué gestiona AWS', values: ['Red, almacenamiento, virtualización', '+ Sistema operativo y runtime', '+ Aplicación completa'] },
          { feature: 'Qué gestionas tú', values: ['SO, middleware, app, datos', 'App y datos', 'Sólo usas el servicio'] },
          { feature: 'Ejemplos AWS', values: ['EC2', 'Elastic Beanstalk', 'Rekognition, Chime'] },
          { feature: 'Ejemplos externos', values: ['Azure VM, DigitalOcean', 'Heroku, Google App Engine', 'Gmail, Dropbox, Zoom'] },
        ],
      },
      {
        type: 'keypoints', title: 'Tipos de Despliegue Cloud',
        points: [
          'Cloud público: todos los recursos en AWS — sin gestión de hardware propio (ej. app 100% en AWS)',
          'Cloud privado: nube gestionada internamente por la empresa con mayor control (ej. Rackspace on-prem)',
          'Cloud híbrido: combina infraestructura local con AWS — ideal para regulaciones o latencia muy baja',
        ],
      },
      {
        type: 'quiz', title: 'Pregunta de Examen',
        quizQuestion: '¿Cuál de los siguientes NO es una ventaja del Cloud Computing?',
        quizOptions: [
          'Cambio de CapEx a OpEx',
          'Economías de escala masiva',
          'Necesidad de aprovisionar capacidad por adelantado',
          'Alcance global en minutos',
        ],
        quizCorrectIndex: 2,
        quizExplanation: 'En el Cloud NO necesitas aprovisionar capacidad por adelantado; la puedes escalar según demanda. Las otras tres son ventajas reales del Cloud.',
      },
    ],
  },
  {
    id: 'clf-m2', certId: 'clf', order: 2, title: 'AWS Identity & Access Management (IAM)', duration: '40 min',
    description: 'Usuarios, grupos, roles y políticas IAM. El principio de mínimo privilegio y las mejores prácticas de seguridad.',
    topics: ['Usuarios y grupos IAM', 'Políticas JSON', 'Roles IAM', 'MFA y política de contraseñas', 'Access Keys vs consola', 'IAM Security Tools'],
    content: [
      {
        type: 'keypoints', title: 'Conceptos Clave de IAM',
        points: [
          'IAM = Identity and Access Management — servicio global (sin región)',
          'Root account: creada por defecto, NO debe usarse para el trabajo diario ni compartirse',
          'Usuarios: personas dentro de tu organización; pueden pertenecer a uno o más grupos',
          'Grupos: contienen sólo usuarios (no otros grupos)',
          'Políticas: documentos JSON que definen permisos; se asignan a usuarios, grupos o roles',
          'Principio de mínimo privilegio: no dar más permisos de los estrictamente necesarios',
        ],
      },
      {
        type: 'comparison', title: 'Tipos de Identidades IAM',
        rows: [
          { feature: 'Tipo', values: ['Usuario IAM', 'Grupo IAM', 'Rol IAM'] },
          { feature: 'Para qué sirve', values: ['Persona de tu org.', 'Agrupación lógica', 'Servicio / app / cuenta cruzada'] },
          { feature: 'Credenciales', values: ['Password + MFA + Access Keys', 'Hereda políticas', 'Credenciales temporales (STS)'] },
          { feature: 'Buenas prácticas', values: ['Un usuario por persona', 'Política al grupo, no al usuario', 'Preferir roles sobre Access Keys'] },
        ],
      },
      {
        type: 'keypoints', title: 'Mejores Prácticas de Seguridad IAM',
        points: [
          'Nunca uses el usuario root para tareas del día a día — créate un usuario IAM admin',
          'Habilita MFA (Multi-Factor Authentication) para el root y todos los usuarios con acceso a la consola',
          'Asigna permisos a grupos, no a usuarios individuales — más fácil de gestionar',
          'Usa roles IAM para aplicaciones en EC2 y servicios AWS — nunca almacenes Access Keys en código',
          'Rota las Access Keys regularmente (o mejor, evítalas usando roles)',
          'Revisa permisos con IAM Credentials Report e IAM Access Analyzer periódicamente',
        ],
      },
      {
        type: 'comparison', title: 'Herramientas de Seguridad IAM',
        rows: [
          { feature: 'Herramienta', values: ['IAM Credentials Report', 'IAM Access Advisor', 'IAM Access Analyzer'] },
          { feature: 'Nivel', values: ['Cuenta completa', 'Usuario específico', 'Cuenta / organización'] },
          { feature: 'Qué muestra', values: ['Estado de credenciales de todos los usuarios', 'Últimas fechas de uso de permisos por servicio', 'Accesos que se conceden a recursos externos'] },
          { feature: 'Uso principal', values: ['Auditoría de seguridad general', 'Aplicar principio de mínimo privilegio', 'Detectar accesos no deseados desde fuera'] },
        ],
      },
      {
        type: 'quiz', title: 'Pregunta de Examen',
        quizQuestion: 'Una empresa quiere que sus instancias EC2 accedan a un bucket S3 sin almacenar credenciales en el código. ¿Cuál es la solución correcta?',
        quizOptions: [
          'Crear un usuario IAM con access keys y guardarlas en variables de entorno de EC2',
          'Asignar un rol IAM a la instancia EC2 con permisos sobre S3',
          'Usar el usuario root para que EC2 acceda a S3',
          'Configurar un bucket policy que permita todo el tráfico público',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Los roles IAM son la forma correcta de dar permisos a servicios AWS. Las credenciales temporales se rotan automáticamente y nunca se almacenan en código.',
      },
    ],
  },
  {
    id: 'clf-m3', certId: 'clf', order: 3, title: 'Amazon EC2', duration: '55 min',
    description: 'El servicio de computación más popular de AWS: instancias virtuales, tipos, precios y grupos de seguridad.',
    topics: ['Tipos de instancias EC2', 'Grupos de seguridad', 'Modelos de precio (On-Demand, Reserved, Spot, Savings Plans)', 'EC2 User Data', 'IP pública vs privada vs Elastic IP'],
    content: [
      {
        type: 'keypoints', title: 'EC2 — Fundamentos',
        points: [
          'EC2 = Elastic Compute Cloud = IaaS — alquila máquinas virtuales en AWS',
          'Configuras: SO (Linux/Windows/Mac), CPU, RAM, almacenamiento, firewall, IP pública',
          'EC2 User Data: script que se ejecuta UNA VEZ en el primer arranque — sirve para instalar software y hacer bootstrap',
          'Las instancias tienen IPs privadas fijas dentro de la VPC e IPs públicas dinámicas (cambian al reiniciar)',
          'Elastic IP: IP pública estática que se puede asociar a una instancia — se cobra si no está en uso',
        ],
      },
      {
        type: 'comparison', title: 'Familias de Tipos de Instancias EC2',
        rows: [
          { feature: 'Familia', values: ['General Purpose (M, T)', 'Compute Optimized (C)', 'Memory Optimized (R, X)', 'Storage Optimized (I, D)'] },
          { feature: 'Balance', values: ['CPU/RAM/Red equilibrados', 'Alta CPU, poca RAM', 'Mucha RAM, CPU estándar', 'Alto IOPS de disco'] },
          { feature: 'Casos de uso', values: ['Web servers, repositorios', 'HPC, gaming, ML inference', 'BD in-memory, SAP HANA', 'OLTP, NoSQL, data warehouse'] },
          { feature: 'Ejemplo', values: ['t3.micro, m5.large', 'c5.xlarge', 'r5.2xlarge, x1e.32xlarge', 'i3.xlarge, d3.8xlarge'] },
        ],
      },
      {
        type: 'comparison', title: 'Modelos de Precio EC2',
        rows: [
          { feature: 'Modelo', values: ['On-Demand', 'Reserved (1-3 años)', 'Spot Instances', 'Savings Plans', 'Dedicated Host'] },
          { feature: 'Descuento vs On-Demand', values: ['0% (precio base)', 'Hasta 72%', 'Hasta 90%', 'Hasta 72%', 'Sin descuento fijo'] },
          { feature: 'Compromiso', values: ['Ninguno', '1 ó 3 años', 'Ninguno (interrumpible)', '1 ó 3 años (por $ hora)', 'Por host físico'] },
          { feature: 'Cuándo usar', values: ['Cargas variables o cortas', 'Apps estables y predecibles', 'Cargas tolerantes a fallo', 'Flexibilidad de instancia/familia', 'Compliance, licencias por socket'] },
        ],
      },
      {
        type: 'keypoints', title: 'Grupos de Seguridad (Security Groups)',
        points: [
          'Actúan como un firewall virtual para las instancias EC2',
          'Sólo tienen reglas ALLOW — no se puede denegar explícitamente (para eso están las NACLs)',
          'Controlan tráfico de entrada (inbound) y salida (outbound) por puerto, protocolo e IP/CIDR',
          'Pueden referenciarse entre sí: ej. "permitir tráfico sólo desde el SG del load balancer"',
          'Son stateful: si permites entrada de tráfico, la respuesta de salida se permite automáticamente',
          'Buena práctica: un SG por función — ej. SG-web (80/443), SG-ssh (22 sólo desde tu IP)',
        ],
      },
      {
        type: 'quiz', title: 'Pregunta de Examen',
        quizQuestion: 'Una empresa tiene una app que procesa videos por lotes y puede reiniciarse si se interrumpe. ¿Qué modelo de precio EC2 es más económico?',
        quizOptions: [
          'On-Demand Instances',
          'Reserved Instances (1 año)',
          'Spot Instances',
          'Dedicated Hosts',
        ],
        quizCorrectIndex: 2,
        quizExplanation: 'Las Spot Instances ofrecen hasta 90% de descuento y son perfectas para cargas tolerantes a interrupciones como procesamiento batch, rendering o análisis de datos.',
      },
    ],
  },
  {
    id: 'clf-m4', certId: 'clf', order: 4, title: 'Almacenamiento de Instancias EC2', duration: '40 min',
    description: 'EBS, EFS, Instance Store y AMIs: cómo persistir datos en EC2 y cuándo usar cada opción.',
    topics: ['Volúmenes EBS', 'EBS Snapshots', 'Amazon Machine Images (AMI)', 'EC2 Instance Store', 'Amazon EFS', 'Amazon FSx'],
    content: [
      {
        type: 'comparison', title: 'Opciones de Almacenamiento para EC2',
        rows: [
          { feature: 'Tipo', values: ['EBS (Elastic Block Store)', 'EC2 Instance Store', 'EFS (Elastic File System)', 'FSx'] },
          { feature: 'Naturaleza', values: ['Unidad de red persistente', 'Disco físico en el host EC2', 'Sistema de archivos compartido NFS', 'Sistema de archivos administrado Windows/HPC'] },
          { feature: 'Persistencia', values: ['Sí (sobrevive al stop)', 'No (se pierde al stop/terminate)', 'Sí — multi-AZ', 'Sí'] },
          { feature: 'Rendimiento', values: ['Bueno (GP3, IO2)', 'Muy alto IOPS (millones)', 'Alto throughput', 'Alto (NTFS, Lustre)'] },
          { feature: 'Multi-attach', values: ['Limitado (io1/io2 multi-attach)', 'No', 'Sí — cientos de instancias', 'Sí'] },
          { feature: 'Caso de uso típico', values: ['SO raíz, BD, apps', 'Caché temporal, buffer, scratch', 'CMS, home dirs, apps compartidas', 'Windows AD, simulaciones HPC'] },
        ],
      },
      {
        type: 'keypoints', title: 'EBS — Puntos Clave',
        points: [
          'Un volumen EBS se crea en una AZ específica — no puede adjuntarse a instancias de otra AZ sin un snapshot',
          '"Delete on Termination": por defecto el volumen root se elimina al terminar la instancia; los adicionales no',
          'EBS Snapshots: copias de seguridad del volumen en S3 — pueden copiarse entre regiones para DR',
          'EBS Snapshot Archive: 75% más barato para snapshots que no necesitas restaurar rápido (24-72h para restaurar)',
          'Recycle Bin de Snapshots: protege contra borrado accidental — retención configurable de 1 día a 1 año',
        ],
      },
      {
        type: 'keypoints', title: 'AMI — Amazon Machine Images',
        points: [
          'AMI = personalización de una instancia EC2 — SO, software, configuración, monitorización preconfigurados',
          'Lanzar desde una AMI propia es más rápido que configurar manualmente con User Data',
          'Tipos: AMIs públicas de AWS, AMIs del Marketplace (de terceros, con licencia), AMIs propias',
          'Las AMIs son regionales — se pueden copiar entre regiones para despliegue global o DR',
          'Proceso: lanzar instancia → configurar → crear AMI → usar AMI para lanzar nuevas instancias idénticas',
        ],
      },
      {
        type: 'quiz', title: 'Pregunta de Examen',
        quizQuestion: '¿Qué almacenamiento de EC2 ofrece el mayor rendimiento IOPS pero no persiste los datos cuando la instancia se detiene?',
        quizOptions: [
          'Amazon EBS gp3',
          'Amazon EFS',
          'EC2 Instance Store',
          'Amazon S3',
        ],
        quizCorrectIndex: 2,
        quizExplanation: 'El Instance Store usa discos físicos conectados al host del servidor EC2, ofreciendo millones de IOPS. Sin embargo, los datos se pierden cuando la instancia se detiene, termina o falla.',
      },
    ],
  },
  {
    id: 'clf-m5', certId: 'clf', order: 5, title: 'Elastic Load Balancing y Auto Scaling Groups', duration: '40 min',
    description: 'Escalabilidad vertical vs horizontal, alta disponibilidad, ELB y ASG para aplicaciones resilientes.',
    topics: ['Escalabilidad vertical vs horizontal', 'Alta disponibilidad', 'Tipos de Load Balancer (ALB, NLB, GLB)', 'Auto Scaling Groups', 'Políticas de escalado'],
    content: [
      {
        type: 'comparison', title: 'Escalabilidad: Vertical vs Horizontal',
        rows: [
          { feature: 'Tipo', values: ['Escalado Vertical (Scale Up/Down)', 'Escalado Horizontal (Scale Out/In)'] },
          { feature: 'Qué cambia', values: ['Tamaño de la instancia (más CPU/RAM)', 'Número de instancias'] },
          { feature: 'Ejemplo EC2', values: ['t2.micro → t2.large → r5.xlarge', 'De 2 a 10 instancias t3.medium'] },
          { feature: 'Límite', values: ['Sí — hay un máximo de hardware', 'Prácticamente ilimitado'] },
          { feature: 'Cuándo usar', values: ['BDs no distribuidas (RDS), apps legacy', 'Aplicaciones web modernas y distribuidas'] },
          { feature: 'Alta disponibilidad', values: ['No por sí solo', 'Sí — instancias en múltiples AZs'] },
        ],
      },
      {
        type: 'comparison', title: 'Tipos de Elastic Load Balancer',
        rows: [
          { feature: 'Tipo', values: ['ALB (Application)', 'NLB (Network)', 'GLB (Gateway)'] },
          { feature: 'Capa OSI', values: ['Capa 7 (HTTP/HTTPS/WebSocket)', 'Capa 4 (TCP/UDP/TLS)', 'Capa 3 (IP)'] },
          { feature: 'Routing avanzado', values: ['Por ruta, host, cabecera, query string', 'Por IP y puerto — ultra alta performance', 'Pasa tráfico a appliances de seguridad'] },
          { feature: 'Latencia', values: ['Milisegundos', 'Microsegundos, millones de req/seg', 'Variable (depende de appliance)'] },
          { feature: 'Caso de uso', values: ['Microservicios, apps web, APIs REST', 'Gaming, IoT, apps financieras', 'Firewalls de terceros, IDS/IPS'] },
        ],
      },
      {
        type: 'keypoints', title: 'Auto Scaling Groups (ASG)',
        points: [
          'El ASG escala automáticamente el número de instancias EC2 en respuesta a la demanda',
          'Parámetros clave: capacidad mínima, deseada y máxima — ej. min=2, desired=4, max=10',
          'Los nuevos lanzamientos usan la Launch Template para ser idénticos al resto del grupo',
          'ELB + ASG = la combinación perfecta: el balanceador registra/desregistra instancias automáticamente',
          'Políticas de escalado: Target Tracking (mantén CPU al 50%), Step Scaling (escala +2 si CPU >70%), Scheduled',
          'El ASG tiene un Health Check propio — reemplaza instancias unhealthy automáticamente',
        ],
      },
      {
        type: 'quiz', title: 'Pregunta de Examen',
        quizQuestion: 'Una app web en EC2 necesita manejar picos de tráfico impredecibles y garantizar disponibilidad si una AZ falla. ¿Qué servicios AWS debería usar?',
        quizOptions: [
          'Instancias Reserved de mayor tamaño en una sola AZ',
          'Application Load Balancer + Auto Scaling Group en múltiples AZs',
          'Una única instancia EC2 con más CPU y RAM',
          'Amazon RDS Multi-AZ únicamente',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'ALB + ASG multi-AZ proporciona escalado horizontal automático y alta disponibilidad. Si una AZ falla, las instancias en otras AZs absorben el tráfico sin intervención manual.',
      },
    ],
  },
  {
    id: 'clf-m6', certId: 'clf', order: 6, title: 'Amazon S3', duration: '55 min',
    description: 'El servicio de almacenamiento de objetos de AWS: buckets, clases de almacenamiento, seguridad y casos de uso.',
    topics: ['Buckets y objetos', 'Clases de almacenamiento S3', 'Políticas de bucket y ACLs', 'S3 Versioning', 'Replicación', 'S3 Transfer Acceleration', 'Snow Family'],
    content: [
      {
        type: 'keypoints', title: 'Amazon S3 — Fundamentos',
        points: [
          'S3 = almacenamiento de objetos de escala infinita — cada objeto puede tener hasta 5 TB',
          'Los objetos se almacenan en buckets (directorios) — nombre del bucket único globalmente',
          'La clave del objeto es la ruta completa: s3://mi-bucket/carpeta/archivo.txt',
          'Durabilidad: 11 nines (99.999999999%) — AWS distribuye tus datos en múltiples AZs automáticamente',
          'Disponibilidad: 99.99% (Standard) — S3 está diseñado para ser siempre accesible',
          'Casos de uso: backup, DR, archivado, data lakes, hosting de web estáticas, distribución de software',
        ],
      },
      {
        type: 'comparison', title: 'Clases de Almacenamiento S3',
        rows: [
          { feature: 'Clase', values: ['S3 Standard', 'S3 Standard-IA', 'S3 One Zone-IA', 'S3 Glacier Instant', 'S3 Glacier Flexible', 'S3 Glacier Deep Archive', 'S3 Intelligent-Tiering'] },
          { feature: 'Latencia de acceso', values: ['Milisegundos', 'Milisegundos', 'Milisegundos', 'Milisegundos', '1-12 horas', '12-48 horas', 'Automático'] },
          { feature: 'Mínimo días almacenamiento', values: ['Ninguno', '30 días', '30 días', '90 días', '90 días', '180 días', 'Ninguno'] },
          { feature: 'Precio relativo', values: ['Alto', 'Medio', 'Bajo', 'Muy bajo', 'Muy bajo', 'Mínimo', 'Variable + tarifa'] },
          { feature: 'Caso de uso', values: ['Datos accedidos frecuentemente', 'Backups, DR', 'Datos secundarios 1 AZ', 'Archivos accedidos ~trimestral', 'Archivos accedidos ~anualmente', 'Retención regulatoria 7-10 años', 'Acceso desconocido o variable'] },
        ],
      },
      {
        type: 'keypoints', title: 'Seguridad en S3',
        points: [
          'Por defecto todos los buckets son privados — el acceso público debe habilitarse explícitamente',
          'Bucket Policies: políticas JSON para controlar acceso al bucket y sus objetos — nivel de bucket/cuenta',
          'ACLs (Access Control Lists): nivel de objeto — menos recomendadas, preferir bucket policies',
          'S3 Block Public Access: setting de cuenta o bucket que bloquea todo acceso público — activado por defecto',
          'Cifrado: SSE-S3 (AWS gestiona las claves, activo por defecto), SSE-KMS (tú controlas las claves), SSE-C (tú proporcionas las claves)',
          'MFA Delete: requiere MFA para borrar objetos — protección extra contra borrado accidental o ransomware',
        ],
      },
      {
        type: 'comparison', title: 'Snow Family — Migración de Datos Offline',
        rows: [
          { feature: 'Dispositivo', values: ['Snowcone', 'Snowball Edge', 'Snowmobile'] },
          { feature: 'Capacidad', values: ['8 TB HDD / 14 TB SSD', '80 TB (Storage) / 42 TB (Compute)', '100 PB (¡camión!)'] },
          { feature: 'Uso', values: ['Edge computing y migración pequeña', 'Migración masiva y edge computing', 'Migraciones de datacenter entero'] },
          { feature: 'Cuándo usar', values: ['> 1 TB datos, acceso limitado a internet', '> 10 TB datos o edge processing', '> 10 PB datos'] },
        ],
      },
      {
        type: 'quiz', title: 'Pregunta de Examen',
        quizQuestion: 'Una empresa almacena logs de auditoría que rara vez se consultan pero deben conservarse 7 años por regulación. ¿Qué clase de almacenamiento S3 es la más económica?',
        quizOptions: [
          'S3 Standard',
          'S3 Standard-IA',
          'S3 Glacier Deep Archive',
          'S3 Intelligent-Tiering',
        ],
        quizCorrectIndex: 2,
        quizExplanation: 'S3 Glacier Deep Archive es la clase más económica de S3, diseñada precisamente para retención regulatoria a largo plazo (7-10 años) donde el acceso es rarísimo (restauración en 12-48h).',
      },
    ],
  },
  {
    id: 'clf-m7', certId: 'clf', order: 7, title: 'Bases de Datos y Análisis', duration: '50 min',
    description: 'RDS, Aurora, DynamoDB, Redshift, ElastiCache y otros servicios de base de datos gestionados en AWS.',
    topics: ['RDS y Aurora', 'DynamoDB', 'ElastiCache', 'Redshift', 'EMR', 'Athena', 'QuickSight', 'DocumentDB', 'Neptune', 'QLDB', 'Managed Blockchain'],
    content: [
      {
        type: 'comparison', title: 'Bases de Datos Relacionales AWS',
        rows: [
          { feature: 'Servicio', values: ['Amazon RDS', 'Amazon Aurora'] },
          { feature: 'Motores soportados', values: ['MySQL, PostgreSQL, MariaDB, Oracle, SQL Server, IBM Db2', 'MySQL, PostgreSQL (compatible)'] },
          { feature: 'Gestión', values: ['Totalmente gestionado (parches, backups automáticos)', 'Totalmente gestionado + cloud-native'] },
          { feature: 'Rendimiento', values: ['Estándar — depende del tipo de instancia', 'Hasta 5x MySQL y 3x PostgreSQL'] },
          { feature: 'Alta disponibilidad', values: ['Multi-AZ con standby (failover ~1-2 min)', 'Almacenamiento en 3 AZs por defecto, 6 copias'] },
          { feature: 'Precio relativo', values: ['Más económico para cargas estándar', 'Mayor costo, mayor rendimiento'] },
        ],
      },
      {
        type: 'comparison', title: 'RDS vs DynamoDB vs ElastiCache',
        rows: [
          { feature: 'Tipo', values: ['RDS / Aurora', 'DynamoDB', 'ElastiCache'] },
          { feature: 'Modelo', values: ['Relacional (SQL)', 'NoSQL clave-valor / documento', 'In-memory (Redis/Memcached)'] },
          { feature: 'Escalado', values: ['Vertical (instancias más grandes)', 'Horizontal automático y masivo', 'Vertical / cluster'] },
          { feature: 'Latencia', values: ['Milisegundos', 'Milisegundos de un solo dígito', 'Microsegundos'] },
          { feature: 'Cuándo usar', values: ['Apps con relaciones complejas y transacciones ACID', 'Alta escala, esquema flexible, sin joins', 'Caché de sesiones, leaderboards, rate limiting'] },
        ],
      },
      {
        type: 'comparison', title: 'Servicios de Análisis AWS',
        rows: [
          { feature: 'Servicio', values: ['Amazon Redshift', 'Amazon Athena', 'Amazon EMR', 'Amazon QuickSight'] },
          { feature: 'Para qué', values: ['Data Warehouse OLAP', 'Query SQL sobre S3 (serverless)', 'Big Data (Hadoop/Spark)', 'Business Intelligence / dashboards'] },
          { feature: 'Datos origen', values: ['Datos estructurados cargados', 'S3 directamente', 'S3, HDFS, BD', 'Múltiples fuentes'] },
          { feature: 'Serverless', values: ['No (cluster gestionado)', 'Sí', 'No (cluster EMR)', 'Sí'] },
          { feature: 'Precio', values: ['Por nodo/hora', 'Por TB escaneado', 'Por instancia', 'Por sesión / usuario'] },
        ],
      },
      {
        type: 'keypoints', title: 'Bases de Datos Especializadas AWS',
        points: [
          'DocumentDB: compatible con MongoDB — base de datos de documentos JSON totalmente gestionada',
          'Neptune: base de datos de grafos — para redes sociales, recomendaciones, detección de fraude',
          'QLDB (Quantum Ledger): libro contable inmutable y criptográficamente verificable — para finanzas, registros legales',
          'Managed Blockchain: crea y gestiona redes blockchain con Hyperledger Fabric o Ethereum',
          'Amazon Timestream: base de datos de series temporales para IoT, métricas, telemetría',
        ],
      },
      {
        type: 'quiz', title: 'Pregunta de Examen',
        quizQuestion: 'Una startup necesita una base de datos que escale automáticamente a millones de peticiones por segundo con latencia de un solo dígito en milisegundos. ¿Qué servicio AWS es el más adecuado?',
        quizOptions: [
          'Amazon RDS MySQL Multi-AZ',
          'Amazon Aurora Serverless',
          'Amazon DynamoDB',
          'Amazon Redshift',
        ],
        quizCorrectIndex: 2,
        quizExplanation: 'DynamoDB es una base de datos NoSQL serverless que escala horizontalmente a cualquier escala con latencia consistente de milisegundos de un solo dígito. Ideal para apps de alta escala sin esquema fijo.',
      },
    ],
  },
  {
    id: 'clf-m8', certId: 'clf', order: 8, title: 'Otros Servicios de Computación', duration: '40 min',
    description: 'Docker, ECS, Fargate, Lambda, Lightsail y Batch: más allá de EC2 para ejecutar código en AWS.',
    topics: ['Docker y contenedores', 'Amazon ECS', 'AWS Fargate', 'AWS Lambda', 'Amazon Lightsail', 'AWS Batch'],
    content: [
      {
        type: 'comparison', title: 'Contenedores: ECS vs Fargate vs Lambda',
        rows: [
          { feature: 'Servicio', values: ['Amazon ECS', 'AWS Fargate', 'AWS Lambda'] },
          { feature: 'Infraestructura', values: ['Tú gestionas las instancias EC2', 'Serverless — AWS gestiona todo', 'Serverless — sin servidores ni contenedores'] },
          { feature: 'Unidad de ejecución', values: ['Contenedor Docker en EC2', 'Contenedor Docker sin EC2', 'Función de código'] },
          { feature: 'Caso de uso', values: ['Control total sobre el host', 'Contenedores sin gestionar infraestructura', 'Eventos, triggers, funciones cortas'] },
          { feature: 'Precio', values: ['EC2 + ECS overhead', 'Por vCPU/memoria/segundo', 'Por número de invocaciones + duración'] },
        ],
      },
      {
        type: 'keypoints', title: 'AWS Lambda — Puntos Clave',
        points: [
          'Serverless: no gestionas servidores — sólo subes código y AWS ejecuta y escala automáticamente',
          'Facturación por invocación y duración (en milisegundos) — muy económico para cargas esporádicas',
          'Límite de tiempo de ejecución: máximo 15 minutos por invocación',
          'Soporta múltiples lenguajes: Node.js, Python, Java, Go, Ruby, .NET, y custom runtimes',
          'Se integra con casi todos los servicios AWS: S3 events, DynamoDB Streams, API Gateway, SNS, SQS, etc.',
          'Escala automáticamente: desde 0 a miles de ejecuciones concurrentes en segundos',
        ],
      },
      {
        type: 'comparison', title: 'Cuándo usar cada servicio de computación',
        rows: [
          { feature: 'Necesidad', values: ['Control total sobre el SO', 'Apps en contenedores sin gestionar infra', 'Código en respuesta a eventos', 'Cargas batch de larga duración', 'App web sencilla para no expertos'] },
          { feature: 'Servicio ideal', values: ['EC2', 'Fargate / ECS', 'Lambda', 'AWS Batch', 'Amazon Lightsail'] },
        ],
      },
      {
        type: 'quiz', title: 'Pregunta de Examen',
        quizQuestion: 'Una empresa quiere redimensionar imágenes automáticamente cada vez que se sube una foto a S3. No quiere gestionar servidores. ¿Qué servicio usar?',
        quizOptions: [
          'EC2 con cron job',
          'ECS con Fargate',
          'AWS Lambda trigger de S3',
          'AWS Batch',
        ],
        quizCorrectIndex: 2,
        quizExplanation: 'Lambda se activa directamente por eventos S3 (s3:ObjectCreated), ejecuta el código de redimensionamiento y escala a cero cuando no hay trabajo. Sin servidores que gestionar.',
      },
    ],
  },
  {
    id: 'clf-m9', certId: 'clf', order: 9, title: 'Despliegue y Gestión de Infraestructura a Escala', duration: '45 min',
    description: 'CloudFormation, CDK, Elastic Beanstalk, CodePipeline, Systems Manager y herramientas IaC en AWS.',
    topics: ['AWS CloudFormation', 'AWS CDK', 'AWS Elastic Beanstalk', 'AWS CodeDeploy / CodePipeline / CodeBuild', 'AWS Systems Manager (SSM)', 'AWS OpsWorks'],
    content: [
      {
        type: 'keypoints', title: 'AWS CloudFormation — Infraestructura como Código',
        points: [
          'CloudFormation describe tu infraestructura en YAML/JSON — AWS la crea en el orden correcto automáticamente',
          'Todo se gestiona como una pila (stack) — puedes crear, actualizar y eliminar stacks completos',
          'Ventajas: control de cambios vía código, estimación de costes, automatización, reproducibilidad',
          'Change sets: previsualiza los cambios antes de aplicarlos — evita sorpresas en producción',
          'Gratis — sólo pagas por los recursos que CloudFormation crea, no por el servicio en sí',
        ],
      },
      {
        type: 'comparison', title: 'Herramientas de IaC y Despliegue',
        rows: [
          { feature: 'Herramienta', values: ['CloudFormation', 'AWS CDK', 'Elastic Beanstalk', 'OpsWorks'] },
          { feature: 'Lenguaje', values: ['YAML / JSON', 'Python, TypeScript, Java, .NET', 'Consola / CLI (gestiona todo)', 'Chef / Puppet'] },
          { feature: 'Nivel de abstracción', values: ['Bajo — defines cada recurso', 'Alto — código que genera CloudFormation', 'Muy alto — PaaS completo', 'Medio — gestión de configuración'] },
          { feature: 'Para quién', values: ['Ops/DevOps expertos en AWS', 'Desarrolladores que prefieren código', 'Devs que sólo quieren desplegar su app', 'Orgs con Chef/Puppet existente'] },
        ],
      },
      {
        type: 'comparison', title: 'Herramientas CI/CD en AWS',
        rows: [
          { feature: 'Servicio', values: ['CodeCommit', 'CodeBuild', 'CodeDeploy', 'CodePipeline'] },
          { feature: 'Equivalente', values: ['Git (repositorio de código)', 'Jenkins/GitHub Actions (compilación)', 'Chef/Ansible (despliegue)', 'Orquestador del pipeline completo'] },
          { feature: 'Qué hace', values: ['Almacena código fuente privado', 'Compila, prueba y genera artefactos', 'Despliega en EC2, Lambda, ECS, on-prem', 'Conecta todos los pasos automáticamente'] },
        ],
      },
      {
        type: 'keypoints', title: 'AWS Systems Manager (SSM)',
        points: [
          'SSM permite gestionar instancias EC2 y servidores on-premises a escala sin SSH',
          'Session Manager: consola en el navegador — sin abrir el puerto 22, sin claves SSH, con log de auditoría',
          'Run Command: ejecuta scripts/comandos en múltiples instancias a la vez sin acceso SSH',
          'Patch Manager: automatiza el parcheo del SO en flota de instancias',
          'Parameter Store: almacena configuración y secretos (strings, contraseñas) de forma segura y versionada',
        ],
      },
      {
        type: 'quiz', title: 'Pregunta de Examen',
        quizQuestion: 'Un equipo DevOps necesita desplegar la misma infraestructura (EC2, RDS, VPC) en múltiples entornos (dev, staging, prod) de forma idéntica y reproducible. ¿Qué servicio usar?',
        quizOptions: [
          'AWS Elastic Beanstalk',
          'AWS CloudFormation',
          'AWS Systems Manager',
          'Amazon EC2 AMIs',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'CloudFormation permite definir toda la infraestructura como código y desplegarla exactamente igual en múltiples entornos con un template. Esto garantiza consistencia y reproducibilidad.',
      },
    ],
  },
  {
    id: 'clf-m10', certId: 'clf', order: 10, title: 'Infraestructura Global de AWS', duration: '40 min',
    description: 'Route 53, CloudFront, Global Accelerator y S3 Transfer Acceleration para apps globales de baja latencia.',
    topics: ['Regiones, AZs y Edge Locations', 'Amazon Route 53', 'Amazon CloudFront (CDN)', 'AWS Global Accelerator', 'AWS Outposts', 'AWS WaveLength', 'AWS Local Zones'],
    content: [
      {
        type: 'keypoints', title: 'Infraestructura Global de AWS',
        points: [
          'Regiones: ubicaciones geográficas independientes (ej. us-east-1, eu-west-1) — elige por latencia, precio y compliance',
          'Cada región tiene mínimo 3 Availability Zones (AZs) — datacenters físicamente separados',
          'Edge Locations / Points of Presence: 400+ en 90+ ciudades — sirven CloudFront y Route 53',
          'Cómo elegir una región: latencia al usuario, cumplimiento de normas legales (GDPR), disponibilidad de servicios, precio',
        ],
      },
      {
        type: 'comparison', title: 'Servicios de Distribución Global',
        rows: [
          { feature: 'Servicio', values: ['Amazon Route 53', 'Amazon CloudFront', 'AWS Global Accelerator', 'S3 Transfer Acceleration'] },
          { feature: 'Qué hace', values: ['DNS global con routing inteligente', 'CDN — caché de contenido en edge locations', 'Acelera apps usando la red backbone de AWS', 'Acelera uploads/downloads a S3 via edge'] },
          { feature: 'Tipo de tráfico', values: ['Cualquiera (DNS)', 'HTTP/HTTPS estático y dinámico', 'TCP/UDP — cualquier app', 'S3 (objetos)'] },
          { feature: 'Política de routing Route 53', values: ['Simple, Weighted, Latency, Failover, Geolocation, Multi-value', '—', '—', '—'] },
          { feature: 'Beneficio clave', values: ['Failover automático, DR', 'Reduce latencia cachéando cerca del usuario', 'Mejora rendimiento apps globales 60%', 'Uploads rápidos desde lejos de la región'] },
        ],
      },
      {
        type: 'keypoints', title: 'Extensiones de Infraestructura',
        points: [
          'AWS Outposts: racks de hardware AWS instalados en TU datacenter — misma API que la nube, en tus instalaciones',
          'AWS WaveLength: despliega app en redes 5G para latencia ultra-baja (1ms) — para gaming, AR/VR, vehículos autónomos',
          'AWS Local Zones: extensión de región cerca de grandes ciudades — útil para latencia < 10ms en Los Ángeles, Boston, etc.',
        ],
      },
      {
        type: 'quiz', title: 'Pregunta de Examen',
        quizQuestion: 'Una empresa tiene una app de videos con usuarios en todo el mundo. Los usuarios se quejan de lentitud al cargar el contenido. ¿Qué servicio mejora esto?',
        quizOptions: [
          'AWS Global Accelerator',
          'Amazon CloudFront',
          'Amazon Route 53 con routing de latencia',
          'S3 Transfer Acceleration',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'CloudFront es un CDN que cachea el contenido estático (videos, imágenes, JS, CSS) en las edge locations más cercanas al usuario, reduciendo drásticamente la latencia de carga.',
      },
    ],
  },
  {
    id: 'clf-m11', certId: 'clf', order: 11, title: 'Integración en el Cloud', duration: '35 min',
    description: 'SQS, SNS y Kinesis: patrones de comunicación asíncrona para desacoplar microservicios en AWS.',
    topics: ['Comunicación síncrona vs asíncrona', 'Amazon SQS (colas)', 'Amazon SNS (pub/sub)', 'Amazon Kinesis', 'Amazon MQ'],
    content: [
      {
        type: 'comparison', title: 'SQS vs SNS vs Kinesis',
        rows: [
          { feature: 'Servicio', values: ['Amazon SQS', 'Amazon SNS', 'Amazon Kinesis'] },
          { feature: 'Patrón', values: ['Cola (punto a punto)', 'Pub/Sub (uno a muchos)', 'Stream de datos en tiempo real'] },
          { feature: 'Consumidores', values: ['Uno o varios (compiten por mensajes)', 'Múltiples suscriptores reciben la misma copia', 'Múltiples consumidores leen el mismo stream'] },
          { feature: 'Retención', values: ['4 días por defecto, máx 14 días', 'No almacena mensajes (push inmediato)', '1-365 días (según configuración)'] },
          { feature: 'Cuándo usar', values: ['Desacoplar componentes, procesar en cola', 'Notificaciones a múltiples destinos', 'Análisis en tiempo real, log de clickstream'] },
          { feature: 'Ejemplo', values: ['Cola de pedidos de e-commerce', 'Alertas de CloudWatch a email, Lambda, SQS', 'Monitorización de transacciones bancarias'] },
        ],
      },
      {
        type: 'keypoints', title: 'Amazon SQS — Puntos Clave',
        points: [
          'SQS = Simple Queue Service — el servicio de colas más antiguo de AWS (+10 años)',
          'Totalmente gestionado y serverless — escala de 1 a 10.000 mensajes por segundo automáticamente',
          'Visibility Timeout: el mensaje se "oculta" mientras un consumidor lo procesa para evitar doble proceso',
          'Dead Letter Queue (DLQ): almacena mensajes que fallaron repetidamente para análisis de errores',
          'FIFO Queue: garantiza orden y exactamente-una-vez; throughput limitado a 3.000 msg/seg con batching',
        ],
      },
      {
        type: 'quiz', title: 'Pregunta de Examen',
        quizQuestion: 'Una app de e-commerce envía notificaciones a múltiples sistemas (email, SMS, app móvil, log) cada vez que se realiza un pedido. ¿Qué servicio es más adecuado?',
        quizOptions: [
          'Amazon SQS Standard Queue',
          'Amazon SNS Topic',
          'Amazon Kinesis Data Streams',
          'Amazon SQS FIFO Queue',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'SNS usa el patrón pub/sub: un mensaje se publica en un topic y se entrega simultáneamente a todos los suscriptores (email, SMS, Lambda, SQS, HTTP). Perfecto para notificaciones fan-out.',
      },
    ],
  },
  {
    id: 'clf-m12', certId: 'clf', order: 12, title: 'Monitorización del Cloud', duration: '35 min',
    description: 'CloudWatch, CloudTrail, AWS Config y X-Ray para observar, auditar y depurar tu infraestructura.',
    topics: ['Amazon CloudWatch (métricas, alarmas, logs)', 'Amazon CloudTrail', 'AWS Config', 'AWS X-Ray', 'AWS Health Dashboard', 'Amazon EventBridge'],
    content: [
      {
        type: 'comparison', title: 'Herramientas de Monitorización y Auditoría',
        rows: [
          { feature: 'Servicio', values: ['Amazon CloudWatch', 'AWS CloudTrail', 'AWS Config', 'AWS X-Ray'] },
          { feature: 'Para qué sirve', values: ['Métricas, alarmas, logs de recursos AWS', 'Historial de llamadas a la API AWS', 'Historial de configuración de recursos', 'Trazabilidad de requests en microservicios'] },
          { feature: 'Pregunta que responde', values: ['¿Cómo está funcionando mi infra ahora?', '¿Quién hizo qué y cuándo en AWS?', '¿Cómo cambió la configuración de mi recurso?', '¿Por qué falla mi app distribuida?'] },
          { feature: 'Retención por defecto', values: ['Métricas: 15 meses, Logs: configurable', '90 días en consola, indefinido en S3', 'Configurable', 'Por rastreo, configurable'] },
        ],
      },
      {
        type: 'keypoints', title: 'Amazon CloudWatch — Puntos Clave',
        points: [
          'CloudWatch Metrics: variable numérica con timestamps — CPU, red, disco, etc. Métricas cada 5 min por defecto (1 min con Detailed Monitoring de pago)',
          'CloudWatch Alarms: dispara acciones cuando una métrica cruza un umbral — escalar ASG, enviar notificación SNS, parar/reiniciar EC2',
          'CloudWatch Logs: centraliza logs de EC2, Lambda, RDS, etc. — necesita CloudWatch Agent en EC2',
          'CloudWatch Dashboards: paneles personalizados con métricas de múltiples regiones',
          'Amazon EventBridge: reacciona a eventos de servicios AWS (cron jobs, reglas de eventos) — sucesor de CloudWatch Events',
        ],
      },
      {
        type: 'quiz', title: 'Pregunta de Examen',
        quizQuestion: 'El equipo de seguridad quiere saber quién eliminó un security group en AWS la semana pasada. ¿Qué servicio proporciona esa información?',
        quizOptions: [
          'Amazon CloudWatch Metrics',
          'AWS CloudTrail',
          'AWS Config',
          'Amazon VPC Flow Logs',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'CloudTrail registra todas las llamadas a la API de AWS (quién, qué, cuándo, desde dónde). Eliminar un security group es una llamada a la API que CloudTrail captura con usuario, IP y timestamp.',
      },
    ],
  },
  {
    id: 'clf-m13', certId: 'clf', order: 13, title: 'Amazon VPC', duration: '40 min',
    description: 'Virtual Private Cloud: subredes, internet gateway, NAT, security groups, NACLs, VPC peering y endpoints.',
    topics: ['VPC y subredes', 'Internet Gateway y NAT Gateway', 'Security Groups vs NACLs', 'VPC Flow Logs', 'VPC Peering', 'VPC Endpoints', 'Site-to-Site VPN', 'Direct Connect', 'Transit Gateway'],
    content: [
      {
        type: 'keypoints', title: 'VPC — Conceptos Fundamentales',
        points: [
          'VPC = Virtual Private Cloud — red virtual privada e aislada dentro de AWS (por región)',
          'Subredes públicas: tienen ruta al Internet Gateway — para recursos que necesitan acceso desde internet (load balancers)',
          'Subredes privadas: sin ruta directa a internet — para BD, app servers; salen a internet via NAT Gateway',
          'Internet Gateway (IGW): permite a los recursos en subredes públicas comunicarse con internet (bidireccional)',
          'NAT Gateway: permite a recursos en subredes privadas iniciar conexiones salientes a internet (sin exponer su IP)',
          'AWS crea una VPC default por región con una subred pública por AZ — lista para usar sin configuración',
        ],
      },
      {
        type: 'comparison', title: 'Security Groups vs Network ACLs (NACL)',
        rows: [
          { feature: 'Ámbito', values: ['Security Group (SG)', 'Network ACL (NACL)'] },
          { feature: 'Nivel', values: ['Instancia (ENI)', 'Subred'] },
          { feature: 'Estado (stateful/stateless)', values: ['Stateful: respuestas automáticamente permitidas', 'Stateless: debes permitir entrada Y salida explícitamente'] },
          { feature: 'Reglas', values: ['Sólo ALLOW', 'ALLOW y DENY'] },
          { feature: 'Evaluación', values: ['Todas las reglas evaluadas', 'En orden numérico (primero que coincide)'] },
          { feature: 'Defecto', values: ['Todo denegado hasta que se añade regla allow', 'Todo permitido (allow all) por defecto'] },
        ],
      },
      {
        type: 'comparison', title: 'Conectividad entre AWS y On-Premises',
        rows: [
          { feature: 'Opción', values: ['Site-to-Site VPN', 'AWS Direct Connect', 'VPC Peering', 'Transit Gateway'] },
          { feature: 'Tipo de conexión', values: ['VPN cifrada sobre internet público', 'Fibra dedicada privada (1/10/100 Gbps)', 'Entre VPCs (misma o diferente cuenta)', 'Hub central para múltiples VPCs y on-prem'] },
          { feature: 'Tiempo de setup', values: ['Minutos (configuración)', 'Semanas/meses (fibra física)', 'Minutos', 'Minutos (una vez el TGW existe)'] },
          { feature: 'Cuándo usar', values: ['Conexión rápida a bajo coste, tolera variabilidad', 'Alta seguridad, ancho de banda constante, compliance', 'Conectar 2 VPCs directamente', 'Muchas VPCs o conexiones on-prem centralizadas'] },
        ],
      },
      {
        type: 'quiz', title: 'Pregunta de Examen',
        quizQuestion: 'Una instancia RDS en una subred privada necesita descargar parches de internet. No debe ser accesible desde internet. ¿Qué componente de VPC se debe usar?',
        quizOptions: [
          'Internet Gateway',
          'NAT Gateway en una subred pública',
          'VPC Endpoint',
          'Elastic IP asignada a RDS',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'El NAT Gateway, ubicado en una subred pública, permite a recursos en subredes privadas iniciar conexiones salientes a internet (para descargar parches) sin exponer su IP privada al tráfico entrante.',
      },
    ],
  },
  {
    id: 'clf-m14', certId: 'clf', order: 14, title: 'Seguridad y Normativa', duration: '55 min',
    description: 'Modelo de responsabilidad compartida, DDoS protection, cifrado, Inspector, GuardDuty, Shield y WAF.',
    topics: ['Shared Responsibility Model', 'AWS Shield y WAF', 'AWS KMS y CloudHSM', 'AWS Inspector', 'AWS GuardDuty', 'AWS Macie', 'IAM Access Analyzer', 'AWS Artifact', 'AWS Security Hub'],
    content: [
      {
        type: 'comparison', title: 'Modelo de Responsabilidad Compartida',
        rows: [
          { feature: 'Responsabilidad', values: ['AWS ("seguridad DE la nube")', 'Cliente ("seguridad EN la nube)'] },
          { feature: 'Cubre', values: ['Hardware, datacenters, red física, hipervisor, servicios gestionados', 'SO invitado, actualizaciones, firewall, IAM, cifrado de datos, app'] },
          { feature: 'Ejemplo EC2', values: ['AWS gestiona el host físico, el hipervisor y la red', 'Tú gestionas el SO, parches, security groups, IAM'] },
          { feature: 'Ejemplo S3', values: ['AWS garantiza durabilidad, disponibilidad y cifrado del servicio', 'Tú configuras bucket policies, Block Public Access, versioning'] },
          { feature: 'Ejemplo RDS', values: ['AWS gestiona el SO, parcheo de BD y backups automáticos', 'Tú configuras security groups, usuarios de BD, cifrado en reposo'] },
        ],
      },
      {
        type: 'comparison', title: 'Servicios de Protección y Detección',
        rows: [
          { feature: 'Servicio', values: ['AWS Shield Standard', 'AWS Shield Advanced', 'AWS WAF', 'Amazon GuardDuty'] },
          { feature: 'Qué protege', values: ['DDoS en capa 3/4 (SYN floods, UDP)', 'DDoS avanzado + soporte 24/7 + reembolso', 'Ataques capa 7 (SQL injection, XSS)', 'Amenazas en cuenta AWS (CryptojHacking, reconocimiento)'] },
          { feature: 'Dónde aplica', values: ['Todos los clientes, automático, gratis', 'CloudFront, Route 53, ELB, EC2 ($3.000/mes)', 'CloudFront, ALB, API Gateway, AppSync', 'Analiza CloudTrail, VPC Flow Logs, DNS logs'] },
          { feature: 'Precio', values: ['Gratis', '$3.000/mes', 'Por ACL y requests', 'Por GB de datos analizados'] },
        ],
      },
      {
        type: 'keypoints', title: 'Servicios de Cifrado y Cumplimiento',
        points: [
          'AWS KMS (Key Management Service): gestiona las claves de cifrado — integrado con casi todos los servicios AWS',
          'CloudHSM: Hardware Security Module dedicado — tú controlas las claves (cumplimiento FIPS 140-2 Level 3)',
          'ACM (Certificate Manager): gestiona certificados SSL/TLS gratis — para HTTPS en ALB, CloudFront',
          'AWS Secrets Manager: almacena secretos (BD passwords, API keys) con rotación automática integrada',
          'AWS Artifact: repositorio de documentos de compliance de AWS (SOC, ISO, PCI) — para auditorías',
          'AWS Macie: usa ML para descubrir y proteger datos sensibles (PII) en S3',
        ],
      },
      {
        type: 'keypoints', title: 'Servicios de Evaluación de Seguridad',
        points: [
          'Amazon Inspector: evalúa automáticamente vulnerabilidades en EC2, contenedores y funciones Lambda',
          'AWS Trusted Advisor: recomienda mejoras en seguridad, coste, rendimiento, tolerancia a fallos y límites de servicio',
          'AWS Security Hub: vista centralizada de alertas de seguridad de múltiples servicios (GuardDuty, Inspector, Macie)',
          'AWS Config: detecta cambios de configuración y verifica cumplimiento de reglas — ej. "todos los SGs deben estar cerrados al puerto 22"',
        ],
      },
      {
        type: 'quiz', title: 'Pregunta de Examen',
        quizQuestion: 'Según el Modelo de Responsabilidad Compartida, ¿cuál de las siguientes es responsabilidad del CLIENTE al usar Amazon RDS?',
        quizOptions: [
          'Parchear el sistema operativo del servidor de base de datos',
          'Gestionar la infraestructura física del datacenter',
          'Configurar las reglas de acceso (security groups) de la BD',
          'Garantizar la disponibilidad del hardware subyacente',
        ],
        quizCorrectIndex: 2,
        quizExplanation: 'Con RDS gestionado, AWS se encarga del SO, parches y hardware. El cliente es responsable de la configuración: security groups, usuarios de BD, cifrado de datos y qué IPs/apps pueden conectarse.',
      },
    ],
  },
  {
    id: 'clf-m15', certId: 'clf', order: 15, title: 'Machine Learning en AWS', duration: '35 min',
    description: 'Rekognition, Transcribe, Polly, Translate, Comprehend, SageMaker y más servicios de ML de AWS.',
    topics: ['Amazon Rekognition', 'Amazon Transcribe', 'Amazon Polly', 'Amazon Translate', 'Amazon Comprehend', 'Amazon Lex', 'Amazon Kendra', 'Amazon SageMaker', 'Amazon Forecast', 'Amazon Personalize'],
    content: [
      {
        type: 'comparison', title: 'Servicios de ML por Caso de Uso',
        rows: [
          { feature: 'Servicio', values: ['Amazon Rekognition', 'Amazon Transcribe', 'Amazon Polly', 'Amazon Translate'] },
          { feature: 'Qué hace', values: ['Análisis de imágenes y videos con ML', 'Audio/voz → Texto (Speech-to-Text)', 'Texto → Audio natural (Text-to-Speech)', 'Traducción automática de idiomas'] },
          { feature: 'Caso de uso típico', values: ['Moderación de contenido, detección de rostros, análisis deportivo', 'Transcripción de llamadas, subtítulos automáticos', 'Apps que "hablan", e-learning accesible', 'Localización de apps a múltiples idiomas'] },
        ],
      },
      {
        type: 'comparison', title: 'Más Servicios de ML AWS',
        rows: [
          { feature: 'Servicio', values: ['Amazon Comprehend', 'Amazon Lex', 'Amazon Kendra', 'Amazon Forecast'] },
          { feature: 'Qué hace', values: ['NLP — análisis de sentimientos, entidades, idioma', 'Chatbots de voz y texto (base de Alexa)', 'Búsqueda inteligente en documentos empresariales', 'Predicciones de series temporales (ventas, demanda)'] },
          { feature: 'Caso de uso', values: ['Análisis de reviews, clasificación de tickets soporte', 'Asistentes virtuales, bots de atención al cliente', 'Búsqueda en intranet, docs técnicos', 'Predicción de inventario, planificación financiera'] },
        ],
      },
      {
        type: 'keypoints', title: 'Amazon SageMaker — Plataforma ML Completa',
        points: [
          'SageMaker es la plataforma integral para que los desarrolladores e investigadores construyan, entrenan y desplieguen modelos ML',
          'Incluye todo el ciclo de vida: preparación de datos, entrenamiento, evaluación, despliegue y monitoreo',
          'No necesitas gestionar infraestructura — SageMaker aprovisiona y escala automáticamente',
          'SageMaker Studio: IDE basado en Jupyter Notebooks totalmente gestionado para ML',
          'Para el examen CCP: SageMaker = servicio para construir modelos ML propios; los otros (Rekognition, Translate, etc.) = ML preentrenado listo para usar via API',
        ],
      },
      {
        type: 'quiz', title: 'Pregunta de Examen',
        quizQuestion: 'Un call center quiere transcribir automáticamente las llamadas de clientes y analizar su sentimiento. ¿Qué servicios AWS usar?',
        quizOptions: [
          'Amazon Polly + Amazon Comprehend',
          'Amazon Transcribe + Amazon Comprehend',
          'Amazon Lex + Amazon Rekognition',
          'Amazon SageMaker + Amazon Translate',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Amazon Transcribe convierte el audio de las llamadas en texto (Speech-to-Text). Luego Amazon Comprehend analiza el texto para detectar sentimiento (positivo/negativo/neutral) y entidades clave.',
      },
    ],
  },
  {
    id: 'clf-m16', certId: 'clf', order: 16, title: 'Gestión de Cuentas, Facturación y Soporte', duration: '55 min',
    description: 'AWS Organizations, Control Tower, Pricing Calculator, Cost Explorer, Budgets y planes de soporte.',
    topics: ['AWS Organizations y SCPs', 'AWS Control Tower', 'Modelos de precio AWS', 'AWS Pricing Calculator', 'AWS Budgets', 'Cost Explorer', 'Planes de soporte (Basic, Developer, Business, Enterprise)', 'Trusted Advisor'],
    content: [
      {
        type: 'keypoints', title: 'AWS Organizations',
        points: [
          'AWS Organizations permite gestionar múltiples cuentas AWS bajo una sola organización con facturación consolidada',
          'Master Account (Management Account): cuenta principal que gestiona la organización',
          'Facturación consolidada: un único método de pago para todas las cuentas + descuentos por volumen agregado',
          'SCPs (Service Control Policies): permite o deniega acceso a servicios AWS por cuenta u OU — incluso restringe al usuario root',
          'Organizational Units (OUs): agrupaciones jerárquicas de cuentas (ej. OU-Producción, OU-Desarrollo)',
        ],
      },
      {
        type: 'comparison', title: 'Principios de Precio en AWS',
        rows: [
          { feature: 'Principio', values: ['Pay as you go', 'Save when you reserve', 'Pay less by using more', 'Pay less as AWS grows'] },
          { feature: 'Descripción', values: ['Paga sólo por lo que consumes, sin compromisos', 'Hasta 75% de descuento con Reserved Instances o Savings Plans', 'Descuentos por volumen en S3, Data Transfer, etc.', 'Los precios bajan con el tiempo a medida que AWS crece'] },
          { feature: 'Ejemplo', values: ['EC2 On-Demand por segundo/hora', 'EC2 Reserved 1 año no upfront', 'S3: más TB = menor precio por GB', 'EC2 precios históricos bajando'] },
        ],
      },
      {
        type: 'comparison', title: 'Planes de Soporte AWS',
        rows: [
          { feature: 'Plan', values: ['Basic (gratuito)', 'Developer ($29/mes)', 'Business ($100/mes)', 'Enterprise On-Ramp ($5.500/mes)', 'Enterprise ($15.000/mes)'] },
          { feature: 'Soporte técnico', values: ['Ninguno (solo documentación)', 'Email — 1 persona, horario laboral', 'Email/chat/teléfono — 24/7, tiempo respuesta < 1h crítico', '24/7 < 30 min para crítico, grupo TAM', '24/7 < 15 min para crítico, TAM dedicado'] },
          { feature: 'Trusted Advisor', values: ['7 checks básicos', '7 checks básicos', 'Todos los checks', 'Todos los checks', 'Todos los checks'] },
        ],
      },
      {
        type: 'keypoints', title: 'Herramientas de Gestión de Costes',
        points: [
          'AWS Pricing Calculator: estima el coste ANTES de crear la arquitectura — para presupuestar proyectos',
          'AWS Cost Explorer: analiza el coste HISTÓRICO y proyecciones — drill-down por servicio, región, tag',
          'AWS Budgets: alertas cuando el coste/uso SUPERA un umbral definido — por servicio, cuenta, tag',
          'AWS Cost and Usage Report (CUR): informe detallado de todos los costes — nivel de recurso hora a hora',
          'Savings Plans: compromiso de $ por hora durante 1-3 años a cambio de descuentos — más flexible que Reserved Instances',
          'Cost Allocation Tags: etiquetas aplicadas a recursos para dividir facturas por departamento, proyecto o equipo',
        ],
      },
      {
        type: 'quiz', title: 'Pregunta de Examen',
        quizQuestion: 'Una empresa quiere asegurarse de que sus cuentas miembro en AWS Organizations no puedan lanzar instancias EC2 en regiones fuera de Europa. ¿Qué usar?',
        quizOptions: [
          'IAM Permission Boundaries en cada cuenta',
          'Service Control Policies (SCPs) en AWS Organizations',
          'AWS Config Rules en cada cuenta',
          'Bucket Policies de S3',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Las SCPs (Service Control Policies) se aplican a nivel de OU o cuenta en AWS Organizations y restringen qué acciones pueden hacer los usuarios, incluso con permisos IAM completos. Son la herramienta correcta para restricciones de gobernanza multi-cuenta.',
      },
    ],
  },
  {
    id: 'clf-m17', certId: 'clf', order: 17, title: 'Identidad Avanzada', duration: '30 min',
    description: 'AWS STS, Amazon Cognito, AWS Directory Services e IAM Identity Center para federación e identidades externas.',
    topics: ['AWS STS (Security Token Service)', 'Amazon Cognito', 'AWS Directory Services (AD)', 'AWS IAM Identity Center (SSO)'],
    content: [
      {
        type: 'comparison', title: 'Servicios de Identidad Avanzada',
        rows: [
          { feature: 'Servicio', values: ['AWS STS', 'Amazon Cognito', 'AWS IAM Identity Center', 'AWS Directory Service'] },
          { feature: 'Para qué', values: ['Credenciales temporales y limitadas para acceder a AWS', 'Identidades para usuarios de apps móviles/web (millones)', 'SSO para empleados — acceso centralizado a múltiples cuentas AWS y apps', 'Directorio Active Directory gestionado en AWS'] },
          { feature: 'Tipo de usuario', values: ['Servicios AWS, roles, cuentas cruzadas', 'Clientes externos de tu app', 'Empleados de la empresa', 'Usuarios corporativos con AD'] },
          { feature: 'Cuándo usar', values: ['Acceso temporal a AWS desde otra cuenta o servicio', 'App con login social (Google, Facebook) o custom', 'Evitar crear usuarios IAM para cada empleado', 'Integrar Active Directory on-prem con AWS'] },
        ],
      },
      {
        type: 'keypoints', title: 'AWS IAM Identity Center (antes AWS SSO)',
        points: [
          'Un único punto de login para acceder a múltiples cuentas AWS y aplicaciones empresariales (Salesforce, Slack, etc.)',
          'Integra con directorios existentes: Active Directory on-premises o AWS Managed Microsoft AD',
          'Permission Sets: define qué permisos tiene cada usuario/grupo en cada cuenta AWS',
          'Permite el principio de mínimo privilegio a escala de organización sin crear usuarios IAM en cada cuenta',
        ],
      },
      {
        type: 'quiz', title: 'Pregunta de Examen',
        quizQuestion: 'Una empresa quiere que sus empleados usen sus credenciales corporativas de Microsoft Active Directory para acceder a múltiples cuentas AWS. ¿Qué servicio AWS es el más adecuado?',
        quizOptions: [
          'Crear usuarios IAM para cada empleado en cada cuenta',
          'AWS IAM Identity Center con integración de Active Directory',
          'Amazon Cognito con pools de usuarios',
          'AWS STS con AssumeRole en cada cuenta',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'AWS IAM Identity Center permite SSO federado con AD on-premises, dando a los empleados acceso centralizado a múltiples cuentas AWS con sus credenciales corporativas. Elimina la necesidad de usuarios IAM por separado.',
      },
    ],
  },
  {
    id: 'clf-m18', certId: 'clf', order: 18, title: 'Otros Servicios de AWS', duration: '40 min',
    description: 'WorkSpaces, AppStream, IoT Core, migración con Application Discovery Service, DataSync y las 7R de migración.',
    topics: ['Amazon WorkSpaces', 'Amazon AppStream 2.0', 'AWS IoT Core', 'Estrategias de migración (7 Rs)', 'AWS Application Discovery Service', 'AWS Migration Hub', 'AWS DataSync', 'AWS Backup'],
    content: [
      {
        type: 'comparison', title: 'Servicios de Escritorio y Streaming',
        rows: [
          { feature: 'Servicio', values: ['Amazon WorkSpaces', 'Amazon AppStream 2.0'] },
          { feature: 'Qué ofrece', values: ['Escritorio virtual completo (VDI) gestionado Windows/Linux', 'Streaming de aplicaciones de escritorio al navegador'] },
          { feature: 'Caso de uso', values: ['Reemplazar PCs, trabajo remoto seguro, BYOD', 'Acceso a una app específica (AutoCAD, Office) sin instalar nada'] },
          { feature: 'Precio', values: ['Por usuario/mes o por hora', 'Por usuario/hora'] },
        ],
      },
      {
        type: 'keypoints', title: 'Las 7R — Estrategias de Migración al Cloud',
        points: [
          'Retire (Retirar): eliminar aplicaciones que ya no se necesitan — ahorra costes',
          'Retain (Retener): mantener on-premises apps que no vale la pena migrar aún (compliance, alta complejidad)',
          'Rehost (Lift & Shift): mover la app tal cual a EC2 — rápido, sin cambios en código',
          'Relocate (Relocalizar): mover VMs de VMware on-prem a VMware Cloud on AWS sin cambios',
          'Repurchase (Recomprar): reemplazar por un SaaS — ej. migrar CRM propio a Salesforce',
          'Replatform (Lift, Tinker & Shift): pequeñas optimizaciones — ej. pasar de Oracle a RDS sin cambiar código app',
          'Refactor/Re-architect (Refactorizar): rediseñar la app para aprovechar el cloud — máximo beneficio pero mayor esfuerzo',
        ],
      },
      {
        type: 'comparison', title: 'Herramientas de Migración AWS',
        rows: [
          { feature: 'Servicio', values: ['Application Discovery Service', 'Migration Hub', 'DataSync', 'AWS Backup'] },
          { feature: 'Para qué', values: ['Inventaria servidores on-prem automáticamente', 'Dashboard centralizado del progreso de migración', 'Transfiere datos entre on-prem/S3/EFS/FSx automáticamente', 'Centraliza backups de AWS recursos (EC2, EBS, RDS, S3, DynamoDB)'] },
          { feature: 'Cuándo usar', values: ['Antes de migrar: descubrir qué tienes', 'Durante la migración: seguimiento centralizado', 'Migración de datos de almacenamiento', 'Backup y DR simplificado multi-servicio'] },
        ],
      },
      {
        type: 'quiz', title: 'Pregunta de Examen',
        quizQuestion: 'Una empresa quiere migrar su app on-premises a AWS lo más rápido posible con el mínimo de cambios. ¿Qué estrategia de migración debe usar?',
        quizOptions: [
          'Refactor/Re-architect',
          'Rehost (Lift & Shift)',
          'Repurchase',
          'Retire',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Rehost (Lift & Shift) consiste en mover la aplicación tal cual a EC2 u otros servicios sin cambiar el código. Es la estrategia más rápida aunque no aprovecha al máximo las ventajas del cloud.',
      },
    ],
  },
  {
    id: 'clf-m19', certId: 'clf', order: 19, title: 'Arquitectura y Ecosistema de AWS', duration: '50 min',
    description: 'Well-Architected Framework (6 pilares), AWS CAF, AWS Partner Network y el ecosistema de AWS.',
    topics: ['Well-Architected Framework (6 pilares)', 'AWS Cloud Adoption Framework (CAF)', 'AWS Partner Network (APN)', 'AWS Marketplace', 'AWS IQ', 'AWS re:Post', 'AWS Training y Certifications'],
    content: [
      {
        type: 'comparison', title: 'Los 6 Pilares del Well-Architected Framework',
        rows: [
          { feature: 'Pilar', values: ['1. Excelencia Operativa', '2. Seguridad', '3. Fiabilidad', '4. Eficiencia del Rendimiento', '5. Optimización de Costes', '6. Sostenibilidad'] },
          { feature: 'Objetivo', values: ['Operar y mejorar continuamente procesos que entregan valor al negocio', 'Proteger datos, sistemas y activos mediante controles de riesgo', 'Recuperarse de fallos y cumplir requisitos de negocio dinámicamente', 'Usar recursos informáticos eficientemente para los requisitos del sistema', 'Evitar gastos innecesarios', 'Minimizar impacto ambiental de las cargas de trabajo cloud'] },
          { feature: 'Principios clave', values: ['IaC, cambios pequeños y reversibles, anticipar fallos', 'Identidad en todas partes, trazabilidad, mínimo privilegio, cifrado', 'Probar recuperación, escalar horizontalmente, gestionar cambio automáticamente', 'Serverless first, monitorear uso, experimentar frecuentemente', 'Modelos de consumo, medir eficiencia, stop spending on undifferentiated heavy lifting', 'Optimizar hardware, mínimo footprint, medir impacto (SCI)'] },
        ],
      },
      {
        type: 'keypoints', title: 'AWS Cloud Adoption Framework (CAF)',
        points: [
          'CAF ayuda a las organizaciones a desarrollar una estrategia y plan de adopción del cloud',
          'Perspectivas Business: negocio, personas, gobernanza — enfocadas en resultados y organización',
          'Perspectivas Técnicas: plataforma, seguridad, operaciones — enfocadas en la implementación técnica',
          'Dominios de transformación: tecnología, procesos, organización, producto',
          'Fases de adopción: Envision (identificar valor), Align (brechas), Launch (proyectos piloto), Scale (expansión)',
        ],
      },
      {
        type: 'keypoints', title: 'Ecosistema AWS',
        points: [
          'AWS Partner Network (APN): socios tecnológicos y consultores certificados por AWS — Technology Partners y Consulting Partners',
          'AWS Marketplace: catálogo de software de terceros listo para desplegar en AWS (AMIs, contenedores, SaaS)',
          'AWS IQ: encuentra expertos certificados de AWS para proyectos específicos bajo demanda',
          'AWS re:Post: comunidad de preguntas y respuestas técnicas (sucesor de AWS Forums)',
          'AWS Knowledge Center: las preguntas más frecuentes de clientes con respuestas oficiales',
        ],
      },
      {
        type: 'quiz', title: 'Pregunta de Examen',
        quizQuestion: '¿Qué pilar del Well-Architected Framework se enfoca en asegurar que los sistemas puedan recuperarse de fallos de infraestructura o servicio?',
        quizOptions: [
          'Excelencia Operativa',
          'Seguridad',
          'Fiabilidad',
          'Eficiencia del Rendimiento',
        ],
        quizCorrectIndex: 2,
        quizExplanation: 'El pilar de Fiabilidad (Reliability) se enfoca en la capacidad del sistema para recuperarse de fallos, adquirir recursos de cómputo dinámicamente y mitigar interrupciones, incluyendo configuración errónea o problemas de red.',
      },
    ],
  },
  {
    id: 'clf-m20', certId: 'clf', order: 20, title: 'Preparación del Examen CLF-C02', duration: '30 min',
    description: 'Domina el formato del examen, estrategias para responder preguntas y los temas con mayor peso en el CLF-C02.',
    topics: ['Formato del examen CLF-C02', 'Dominios y pesos', 'Estrategias para el examen', 'Servicios más frecuentes', 'Distractores comunes', 'Consejos finales'],
    content: [
      {
        type: 'comparison', title: 'Formato del Examen CLF-C02',
        rows: [
          { feature: 'Aspecto', values: ['Detalle'] },
          { feature: 'Preguntas', values: ['65 preguntas (50 calificadas + 15 no calificadas)'] },
          { feature: 'Tipos de pregunta', values: ['Opción múltiple (1 correcta) y respuesta múltiple (2+ correctas)'] },
          { feature: 'Duración', values: ['90 minutos'] },
          { feature: 'Puntuación de corte', values: ['700/1000'] },
          { feature: 'Coste', values: ['$100 USD (descuento 50% si ya tienes otra cert AWS)'] },
          { feature: 'Delivery', values: ['Pearson VUE o PSI — presencial o en línea con proctoring'] },
        ],
      },
      {
        type: 'comparison', title: 'Dominios del Examen CLF-C02',
        rows: [
          { feature: 'Dominio', values: ['1. Conceptos de Cloud', '2. Seguridad y Cumplimiento', '3. Tecnología y Servicios Cloud', '4. Facturación, Precios y Soporte'] },
          { feature: 'Peso', values: ['24%', '30%', '34%', '12%'] },
          { feature: 'Temas clave', values: ['Cloud economics, modelos de servicio, infraestructura global', 'Shared responsibility, IAM, Shield, GuardDuty, KMS, compliance', 'EC2, S3, RDS, Lambda, VPC, CloudWatch, CloudFormation, etc.', 'Pricing calculator, Cost Explorer, Budgets, Support plans, Organizations'] },
        ],
      },
      {
        type: 'keypoints', title: 'Estrategias para el Examen',
        points: [
          'Lee TODA la pregunta — los distractores son respuestas plausibles pero incorrectas para el contexto',
          'En preguntas de respuesta múltiple, el software no te indica si marcaste el número correcto — atención al enunciado',
          'Las preguntas sin responder cuentan como incorrectas — adivina si no sabes, no hay penalización',
          'Marca para revisar las preguntas dudosas y continúa — vuelve al final',
          'Elimina las respuestas claramente incorrectas primero y elige entre las que quedan',
          'Servicios gestionados > autogestión en casi todas las respuestas del CLF',
          'Si la pregunta menciona "mínimo esfuerzo operativo" o "menor tiempo de gestión", piensa en serverless y servicios gestionados',
        ],
      },
      {
        type: 'keypoints', title: 'Servicios más Frecuentes en el Examen',
        points: [
          'EC2: tipos de instancias, modelos de precio, security groups',
          'S3: clases de almacenamiento, seguridad (bucket policy, Block Public Access), versioning',
          'IAM: usuarios, grupos, roles, políticas, MFA, principio de mínimo privilegio',
          'Shared Responsibility Model: qué gestiona AWS vs qué gestionas tú — aparece en múltiples contextos',
          'Well-Architected Framework: los 6 pilares y sus principios de diseño',
          'Pricing: On-Demand vs Reserved vs Spot, Cost Explorer, Budgets, Organizations',
          'Global Infrastructure: Regiones, AZs, Edge Locations — cuándo usarlas y por qué',
        ],
      },
      {
        type: 'quiz', title: 'Pregunta de Examen',
        quizQuestion: 'El examen CLF-C02 tiene 65 preguntas. Una empresa de formación dice que la nota de corte es 750/1000. ¿Es correcto?',
        quizOptions: [
          'Sí, la nota de corte es 750/1000',
          'No, la nota de corte es 700/1000',
          'No, la nota de corte es 720/1000',
          'Sí, pero varía según la versión del examen',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'La nota de corte oficial del CLF-C02 es 700/1000. Las preguntas se puntúan en escala de 100 a 1000. Hay 50 preguntas calificadas y 15 sin calificar (para validación de futuras preguntas).',
      },
    ],
  },

  // ─── AIF-C01 Modules ─────────────────────────────────────────────────────────
  {
    id: 'aif-m1', certId: 'aif', order: 1, title: 'Fundamentos de IA y ML', duration: '50 min',
    description: 'Conceptos core de Machine Learning, tipos de aprendizaje y cuándo usar IA.',
    topics: ['Supervised vs Unsupervised vs Reinforcement Learning', 'Clasificación vs Regresión', 'Evaluación de modelos'],
    content: [
      {
        type: 'diagram', title: 'Pipeline de Machine Learning',
        diagram: { type: 'ml', description: 'Data → Features → Training → Evaluation → Deployment' },
      },
      {
        type: 'comparison', title: 'Tipos de Machine Learning',
        rows: [
          { feature: 'Tipo', values: ['Supervised', 'Unsupervised', 'Reinforcement'] },
          { feature: 'Datos', values: ['Etiquetados (X→Y)', 'Sin etiquetas', 'Reward signals'] },
          { feature: 'Ejemplos', values: ['Clasificación, regresión', 'Clustering, PCA', 'Gaming, robótica'] },
          { feature: 'AWS', values: ['XGBoost, Linear Learner', 'K-means, PCA', 'DeepRacer'] },
        ],
      },
    ],
  },
  {
    id: 'aif-m2', certId: 'aif', order: 2, title: 'Generative AI y Foundation Models', duration: '55 min',
    description: 'LLMs, Transformers, embeddings, tokens y la revolución de la IA generativa.',
    topics: ['Arquitectura Transformer', 'Tokens y embeddings', 'Prompt engineering', 'LLMs en AWS'],
    content: [
      {
        type: 'keypoints', title: 'Conceptos Clave de Generative AI',
        points: [
          'Token: unidad mínima de texto (≈ 0.75 palabras en inglés). Los LLMs procesan tokens, no caracteres',
          'Embeddings: representaciones vectoriales numéricas del significado semántico',
          'Temperatura: controla la aleatoriedad/creatividad de las respuestas (0=determinista, 1=creativo)',
          'Context window: cantidad máxima de tokens que el modelo puede procesar a la vez',
          'Hallucinations: cuando el modelo genera texto incorrecto con confianza',
          'Prompting: zero-shot (sin ejemplos), few-shot (con ejemplos), chain-of-thought (razonamiento paso a paso)'
        ],
      },
      {
        type: 'comparison', title: 'Modelos en Amazon Bedrock',
        rows: [
          { feature: 'Proveedor', values: ['Anthropic', 'Meta', 'Amazon', 'Mistral'] },
          { feature: 'Modelo', values: ['Claude 3/3.5', 'Llama 3', 'Titan', 'Mixtral'] },
          { feature: 'Fortaleza', values: ['Razonamiento, seguridad', 'Open source, código', 'Enterprise AWS', 'Eficiencia'] },
          { feature: 'Context', values: ['200K tokens', '128K tokens', '32K tokens', '32K tokens'] },
        ],
      },
    ],
  },
  {
    id: 'aif-m3', certId: 'aif', order: 3, title: 'Amazon Bedrock y Aplicaciones de IA', duration: '60 min',
    description: 'Bedrock, Agents, RAG, Knowledge Bases y cómo construir aplicaciones de IA en AWS.',
    topics: ['Amazon Bedrock API', 'Agents for Bedrock', 'RAG con Knowledge Bases', 'Model evaluation'],
    content: [
      {
        type: 'diagram', title: 'Arquitectura RAG con Amazon Bedrock',
        diagram: { type: 'serverless', description: 'Query → Embedding → Vector DB → Context → LLM → Response' },
      },
      {
        type: 'keypoints', title: 'Cuándo usar RAG vs Fine-tuning',
        points: [
          'RAG: cuando necesitas acceso a información actualizada o privada sin re-entrenar el modelo',
          'Fine-tuning: cuando necesitas adaptar el estilo, tono o dominio específico del modelo',
          'RAG es más económico y fácil de actualizar (solo actualiza el knowledge base)',
          'Fine-tuning requiere datos de entrenamiento etiquetados y cómputo significativo',
          'Combina ambos: fine-tune para estilo + RAG para conocimiento actualizado'
        ],
      },
    ],
  },
  {
    id: 'aif-m4', certId: 'aif', order: 4, title: 'Responsible AI y Seguridad', duration: '45 min',
    description: 'Bias, fairness, explainability, privacidad y gobernanza de IA en AWS.',
    topics: ['Tipos de bias en ML', 'Explainability', 'Guardrails for Bedrock', 'Compliance de IA'],
    content: [
      {
        type: 'keypoints', title: 'Dimensiones del Responsible AI',
        points: [
          'Fairness: el modelo no discrimina basado en atributos sensibles (género, raza, edad)',
          'Explainability: capacidad de entender POR QUÉ el modelo tomó una decisión',
          'Privacy: proteger datos personales en entrenamiento e inferencia',
          'Robustness: el modelo funciona bien ante inputs adversariales o distribuciones cambiantes',
          'Transparency: documentar el proceso de desarrollo, datos y limitaciones del modelo',
          'Guardrails for Bedrock: filtros para contenido dañino, PII, tópicos prohibidos y alucinaciones'
        ],
      },
    ],
  },

  // ─── SAA-C03 Modules ─────────────────────────────────────────────────────────
  {
    id: 'saa-m1', certId: 'saa', order: 1, title: 'Diseño de Redes con VPC', duration: '65 min',
    description: 'VPC avanzado: subredes, routing, security groups, NACLs, NAT, peering y endpoints.',
    topics: ['Diseño de VPC multi-tier', 'Routing y route tables', 'Security Groups vs NACLs', 'VPC Endpoints', 'VPC Peering'],
    content: [
      {
        type: 'diagram', title: 'Arquitectura VPC Multi-Tier',
        diagram: { type: 'vpc', description: '3 capas: Web (pública), App (privada), DB (privada aislada)' },
      },
      {
        type: 'comparison', title: 'Security Groups vs Network ACLs',
        rows: [
          { feature: 'Tipo', values: ['Security Group', 'NACL'] },
          { feature: 'Stateful', values: ['Sí (retorno automático)', 'No (reglas en ambas direcciones)'] },
          { feature: 'Nivel', values: ['Instancia/ENI', 'Subred'] },
          { feature: 'Reglas', values: ['Solo ALLOW', 'ALLOW y DENY'] },
          { feature: 'Evaluación', values: ['Todas las reglas', 'Por número de regla (orden)'] },
          { feature: 'Default', values: ['Deny all inbound', 'Allow all'] },
        ],
      },
      {
        type: 'keypoints', title: 'Cuándo usar cada tipo de Endpoint',
        points: [
          'Gateway Endpoint: solo para S3 y DynamoDB, gratuito, modifica route tables',
          'Interface Endpoint (PrivateLink): para otros servicios AWS, tiene costo por hora y datos transferidos',
          'Usar endpoints para evitar tráfico por internet y reducir costos de NAT Gateway',
          'Gateway Endpoints son regionales; Interface Endpoints son por AZ'
        ],
      },
    ],
  },
  {
    id: 'saa-m2', certId: 'saa', order: 2, title: 'Alta Disponibilidad y Escalabilidad', duration: '70 min',
    description: 'Load Balancers, Auto Scaling Groups, Multi-AZ, Route 53 y estrategias de HA.',
    topics: ['ALB vs NLB vs CLB', 'Auto Scaling Groups y políticas', 'Multi-AZ vs Multi-Region', 'Route 53 routing policies'],
    content: [
      {
        type: 'diagram', title: 'Arquitectura Alta Disponibilidad Típica',
        diagram: { type: 'ha', description: 'Route 53 → CloudFront → ALB → ASG (multi-AZ) → RDS Multi-AZ' },
      },
      {
        type: 'comparison', title: 'Tipos de Load Balancer',
        rows: [
          { feature: 'Tipo', values: ['ALB (L7)', 'NLB (L4)', 'GWLB'] },
          { feature: 'Protocolo', values: ['HTTP/HTTPS/WebSocket', 'TCP/UDP/TLS', 'IP (L3)'] },
          { feature: 'Routing', values: ['Path, host, header, query', 'IP:puerto', 'Transparente'] },
          { feature: 'Latencia', values: ['~400ms', '~100ms (ultra-low)', 'Mínima'] },
          { feature: 'Uso típico', values: ['Web apps, microservicios', 'Gaming, IoT, APIs TCP', 'Firewalls virtuales'] },
        ],
      },
    ],
  },
  {
    id: 'saa-m3', certId: 'saa', order: 3, title: 'Bases de Datos en AWS', duration: '60 min',
    description: 'RDS, Aurora, DynamoDB, ElastiCache y cómo elegir la base de datos correcta.',
    topics: ['RDS engines y Multi-AZ', 'Aurora vs RDS', 'DynamoDB y modelos de acceso', 'ElastiCache Redis vs Memcached'],
    content: [
      {
        type: 'comparison', title: 'Bases de Datos Relacionales AWS',
        rows: [
          { feature: 'Servicio', values: ['RDS', 'Aurora MySQL', 'Aurora Serverless'] },
          { feature: 'Failover Multi-AZ', values: ['60-120 seg', '<30 seg', 'Automático'] },
          { feature: 'Storage', values: ['Fijo (gp2/io1)', 'Automático hasta 128TB', 'Automático'] },
          { feature: 'Read Replicas', values: ['Hasta 5', 'Hasta 15', 'N/A (scale up)'] },
          { feature: 'Performance', values: ['Baseline', '5x MySQL, 3x Postgres', 'Variable'] },
        ],
      },
      {
        type: 'keypoints', title: 'DynamoDB: Casos de Uso Correctos',
        points: [
          'Ideal para: aplicaciones web/móvil, gaming, IoT, sesiones de usuario, carritos de compra',
          'No ideal para: queries complejos con JOINs, datos muy relacionados, transacciones OLAP',
          'DynamoDB On-Demand: paga por request, ideal para tráfico impredecible',
          'DynamoDB Provisioned: define RCUs/WCUs, más económico para tráfico predecible',
          'DynamoDB Accelerator (DAX): caché in-memory, reduce latencia a microsegundos'
        ],
      },
    ],
  },
  {
    id: 'saa-m4', certId: 'saa', order: 4, title: 'Seguridad y IAM Avanzado', duration: '55 min',
    description: 'IAM policies, roles para servicios, KMS, cifrado, WAF y estrategias de seguridad.',
    topics: ['IAM Policy evaluation logic', 'KMS y tipos de cifrado', 'WAF y Shield', 'Organizations y SCPs'],
    content: [
      {
        type: 'diagram', title: 'Flujo de Evaluación de Políticas IAM',
        diagram: { type: 'iam', description: 'Deny explícito → SCP deny → Policy deny → Allow → Deny implícito' },
      },
      {
        type: 'keypoints', title: 'Lógica de Evaluación de Permisos IAM',
        points: [
          '1. Deny explícito: cualquier Deny explícito SIEMPRE gana (incluso si hay Allow)',
          '2. SCPs de Organizations: limitan el máximo de permisos (no otorgan permisos)',
          '3. Resource-based policies (S3 bucket policy, etc.): pueden otorgar acceso cross-account',
          '4. Identity-based policies: lo que el usuario/rol tiene asignado',
          '5. Permission boundaries: límite máximo de lo que puede hacer el usuario',
          '6. Session policies: en roles asumidos vía AssumeRole'
        ],
      },
    ],
  },
  {
    id: 'saa-m5', certId: 'saa', order: 5, title: 'Serverless y Arquitecturas Modernas', duration: '65 min',
    description: 'Lambda, API Gateway, SQS, SNS, Step Functions, EventBridge y patrones serverless.',
    topics: ['Lambda triggers y límites', 'API Gateway REST vs HTTP vs WebSocket', 'SQS vs SNS vs EventBridge', 'Step Functions'],
    content: [
      {
        type: 'diagram', title: 'Arquitectura Serverless Event-Driven',
        diagram: { type: 'serverless', description: 'API GW → Lambda → DynamoDB/SQS/SNS → Lambda workers' },
      },
      {
        type: 'comparison', title: 'Mensajería: SQS vs SNS vs EventBridge',
        rows: [
          { feature: 'Tipo', values: ['SQS', 'SNS', 'EventBridge'] },
          { feature: 'Patrón', values: ['Queue (pull)', 'Pub/Sub (push)', 'Event Bus (routing)'] },
          { feature: 'Consumidores', values: ['Uno (o competing)', 'Múltiples subs', 'Múltiples targets'] },
          { feature: 'Persistencia', values: ['Hasta 14 días', 'No (push y se va)', 'Hasta 24h en archive'] },
          { feature: 'Filtrado', values: ['No', 'Por atributos', 'Por reglas complejas'] },
          { feature: 'Ideal para', values: ['Workloads async', 'Notificaciones', 'Event routing SaaS'] },
        ],
      },
    ],
  },

  // ─── SAA-C03 Extra Modules ───────────────────────────────────────────────────
  {
    id: 'saa-m6', certId: 'saa', order: 6, title: 'Almacenamiento Avanzado y CloudFront', duration: '60 min',
    description: 'S3 avanzado: clases de almacenamiento, lifecycle, replicación, cifrado. CloudFront y caching global.',
    topics: ['S3 Storage Classes', 'S3 Lifecycle Policies', 'S3 Replication (CRR/SRR)', 'CloudFront Origins y Behaviors', 'S3 Transfer Acceleration'],
    content: [
      {
        type: 'video', title: 'S3 Avanzado y CloudFront',
        videoTitle: 'AWS S3 Advanced & CloudFront — Almacenamiento y CDN Global', videoDuration: '40 min',
        videoDescription: 'Domina S3 a nivel de arquitecto: clases de almacenamiento, políticas de ciclo de vida, replicación y distribución global con CloudFront.',
        videoChapters: [
          { time: '0:00', label: 'S3 Storage Classes: de Standard a Glacier Deep Archive' },
          { time: '8:00', label: 'Lifecycle Policies: automatizar transiciones y expiración' },
          { time: '15:00', label: 'Cross-Region Replication (CRR) y Same-Region (SRR)' },
          { time: '22:00', label: 'S3 Encryption: SSE-S3, SSE-KMS, SSE-C, Client-side' },
          { time: '30:00', label: 'CloudFront: distribuciones, origins y cache behaviors' },
          { time: '36:00', label: 'CloudFront Functions vs Lambda@Edge' },
        ],
      },
      {
        type: 'comparison', title: 'Clases de Almacenamiento S3',
        rows: [
          { feature: 'Clase', values: ['Standard', 'Standard-IA', 'One Zone-IA', 'Glacier Instant', 'Glacier Deep Archive'] },
          { feature: 'Disponibilidad', values: ['99.99%', '99.9%', '99.5%', '99.9%', '99.99%'] },
          { feature: 'Recuperación', values: ['Inmediata', 'Inmediata', 'Inmediata', 'Milisegundos', '12-48 horas'] },
          { feature: 'Costo (relativo)', values: ['Alto', 'Medio', 'Medio-bajo', 'Bajo', 'Mínimo'] },
          { feature: 'Ideal para', values: ['Datos activos', 'Backups mensuales', 'Datos secundarios', 'Archivos que se acceden', 'Archivos legales/complianza'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: S3 Storage',
        quizQuestion: 'Una empresa guarda logs de acceso que se consultan raramente pero deben estar disponibles en menos de 1 hora si se necesitan. ¿Qué clase de S3 es la más económica?',
        quizOptions: ['S3 Standard', 'S3 Standard-IA', 'S3 Glacier Flexible Retrieval', 'S3 Glacier Deep Archive'],
        quizCorrectIndex: 2,
        quizExplanation: 'S3 Glacier Flexible Retrieval ofrece recuperación en 1-5 minutos (Expedited) o 3-5 horas (Standard) a un costo muy bajo. Standard-IA sería más caro para datos raramente accedidos. Glacier Deep Archive tiene recuperación de 12-48 horas, más de lo requerido.',
      },
    ],
  },
  {
    id: 'saa-m7', certId: 'saa', order: 7, title: 'Cómputo Avanzado: ECS, EKS y Fargate', duration: '65 min',
    description: 'Contenedores en AWS: ECS vs EKS, Fargate serverless, ECR y estrategias de orquestación.',
    topics: ['Docker y contenedores', 'ECS Task Definitions', 'EKS vs ECS', 'AWS Fargate', 'ECR', 'App Runner'],
    content: [
      {
        type: 'video', title: 'Contenedores en AWS',
        videoTitle: 'ECS, EKS y Fargate — Orquestación de Contenedores en AWS', videoDuration: '45 min',
        videoDescription: 'Aprende a desplegar aplicaciones contenerizadas en AWS usando ECS con Fargate, EKS para Kubernetes y ECR como registro privado.',
        videoChapters: [
          { time: '0:00', label: 'Contenedores vs VMs: ventajas y trade-offs' },
          { time: '6:00', label: 'Amazon ECR: registro privado de imágenes Docker' },
          { time: '12:00', label: 'ECS: Task Definitions, Services y Clusters' },
          { time: '20:00', label: 'Fargate: serverless para contenedores' },
          { time: '30:00', label: 'EKS: Kubernetes gestionado en AWS' },
          { time: '38:00', label: 'ECS vs EKS: cómo elegir' },
        ],
      },
      {
        type: 'comparison', title: 'ECS vs EKS vs App Runner',
        rows: [
          { feature: 'Servicio', values: ['ECS + Fargate', 'EKS', 'App Runner'] },
          { feature: 'Complejidad', values: ['Media', 'Alta (Kubernetes)', 'Muy baja'] },
          { feature: 'Control', values: ['Alto', 'Máximo', 'Bajo'] },
          { feature: 'Conocimiento requerido', values: ['AWS nativo', 'Kubernetes + AWS', 'Solo código fuente'] },
          { feature: 'Ideal para', values: ['Microservicios AWS-native', 'Migrar clusters K8s existentes', 'Apps web simples sin DevOps'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Contenedores',
        quizQuestion: 'Una startup quiere desplegar microservicios en contenedores sin gestionar servidores ni clústeres. ¿Cuál es la combinación correcta?',
        quizOptions: ['EC2 con Docker instalado manualmente', 'ECS con Fargate launch type', 'EKS con nodos EC2 gestionados', 'Lambda con container images'],
        quizCorrectIndex: 1,
        quizExplanation: 'ECS con Fargate es "serverless para contenedores": defines las tareas (Task Definitions), AWS gestiona toda la infraestructura subyacente. No tienes que aprovisionar ni gestionar instancias EC2 ni clusters de Kubernetes.',
      },
    ],
  },
  {
    id: 'saa-m8', certId: 'saa', order: 8, title: 'Optimización de Costos', duration: '50 min',
    description: 'Estrategias de ahorro: Savings Plans, Spot Instances, rightsizing, S3 Intelligent-Tiering y Cost Explorer.',
    topics: ['Savings Plans vs Reserved Instances', 'Spot Instances con interruption handling', 'Rightsizing con Compute Optimizer', 'S3 Intelligent-Tiering', 'Cost Explorer y Budgets'],
    content: [
      {
        type: 'video', title: 'Optimización de Costos en AWS',
        videoTitle: 'AWS Cost Optimization — Guía Completa para Arquitectos', videoDuration: '35 min',
        videoDescription: 'Estrategias probadas para reducir el gasto en AWS: Savings Plans, Spot, rightsizing y herramientas de visibilidad de costos.',
        videoChapters: [
          { time: '0:00', label: 'Pilares de la optimización de costos en AWS' },
          { time: '5:00', label: 'Savings Plans vs Reserved Instances: diferencias clave' },
          { time: '12:00', label: 'Spot Instances: máximo ahorro con tolerancia a interrupciones' },
          { time: '19:00', label: 'Compute Optimizer: rightsizing basado en ML' },
          { time: '26:00', label: 'Cost Explorer: analizar y predecir gasto' },
          { time: '31:00', label: 'Tagging strategy para atribución de costos' },
        ],
      },
      {
        type: 'keypoints', title: 'Top Estrategias de Ahorro por Servicio',
        points: [
          'EC2: Savings Plans (hasta 66% desc.) > Reserved Instances > Spot para batch/tolerante a fallos',
          'RDS: Reserved Instances para BD de producción (hasta 60% desc. vs On-Demand)',
          'S3: Intelligent-Tiering para datos con patrones de acceso desconocidos (mueve automáticamente)',
          'Lambda: ya es serverless; optimiza reduciendo duración (menos memoria = menos costo si no es CPU-bound)',
          'CloudWatch: filtra logs innecesarios en Lambda/EC2 para reducir costo de ingesta de logs',
          'NAT Gateway: usa VPC Endpoints para S3/DynamoDB (Gateway Endpoints son GRATUITOS) y evitas el costo del NAT',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Costos',
        quizQuestion: 'Una empresa tiene Lambda functions que hacen muchas llamadas a S3 dentro de la misma región. El costo de NAT Gateway es muy alto. ¿Cuál es la solución más efectiva?',
        quizOptions: ['Migrar las Lambdas a EC2 para reducir costos', 'Crear un VPC Gateway Endpoint para S3 (es gratuito)', 'Usar S3 Transfer Acceleration', 'Reducir la frecuencia de llamadas a S3'],
        quizCorrectIndex: 1,
        quizExplanation: 'Un VPC Gateway Endpoint para S3 (y DynamoDB) es completamente gratuito y enruta el tráfico por la red privada de AWS sin pasar por el NAT Gateway. Esto elimina el costo del NAT Gateway para ese tráfico, que puede ser significativo en aplicaciones con muchas operaciones de S3.',
      },
    ],
  },
  {
    id: 'saa-m9', certId: 'saa', order: 9, title: 'Monitoreo, Logging y Observabilidad', duration: '55 min',
    description: 'CloudWatch, CloudTrail, X-Ray, AWS Config y estrategias de observabilidad para arquitecturas modernas.',
    topics: ['CloudWatch Metrics, Alarms y Dashboards', 'CloudWatch Logs Insights', 'CloudTrail auditoría', 'AWS X-Ray tracing', 'AWS Config compliance'],
    content: [
      {
        type: 'video', title: 'Observabilidad en AWS',
        videoTitle: 'AWS Observability — CloudWatch, X-Ray y CloudTrail', videoDuration: '38 min',
        videoDescription: 'Construye visibilidad completa en tus arquitecturas AWS: métricas, logs, trazas distribuidas y auditoría de cambios.',
        videoChapters: [
          { time: '0:00', label: 'Los 3 pilares de observabilidad: métricas, logs, trazas' },
          { time: '5:00', label: 'CloudWatch Metrics: built-in y custom metrics' },
          { time: '12:00', label: 'CloudWatch Alarms: umbrales, acciones y composites' },
          { time: '18:00', label: 'CloudWatch Logs Insights: queries sobre logs' },
          { time: '25:00', label: 'AWS X-Ray: trazas distribuidas en microservicios' },
          { time: '32:00', label: 'CloudTrail: auditoría de llamadas API' },
        ],
      },
      {
        type: 'comparison', title: 'CloudWatch vs CloudTrail vs X-Ray vs Config',
        rows: [
          { feature: 'Servicio', values: ['CloudWatch', 'CloudTrail', 'X-Ray', 'AWS Config'] },
          { feature: 'Qué monitorea', values: ['Métricas y logs de recursos', 'Llamadas API en la cuenta', 'Trazas de requests distribuidos', 'Configuración de recursos'] },
          { feature: 'Pregunta que responde', values: ['¿Qué pasa ahora?', '¿Quién hizo qué?', '¿Por qué es lento?', '¿Está configurado correctamente?'] },
          { feature: 'Tipo de control', values: ['Detective + Reactivo', 'Detective + Forense', 'Detective + Performance', 'Detective + Preventivo'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Observabilidad',
        quizQuestion: 'Una aplicación serverless (Lambda + API Gateway + DynamoDB) tiene alta latencia intermitente. ¿Qué servicio te ayuda a identificar QUÉ componente introduce el cuello de botella?',
        quizOptions: ['CloudWatch Metrics', 'CloudTrail', 'AWS X-Ray', 'AWS Config'],
        quizCorrectIndex: 2,
        quizExplanation: 'AWS X-Ray registra trazas distribuidas: captura cada segmento del request a través de API Gateway → Lambda → DynamoDB y muestra exactamente cuánto tiempo toma cada componente. Perfecto para diagnosticar latencia en arquitecturas distribuidas.',
      },
    ],
  },
  {
    id: 'saa-m10', certId: 'saa', order: 10, title: 'Disaster Recovery y Continuidad del Negocio', duration: '55 min',
    description: 'Estrategias DR: Backup & Restore, Pilot Light, Warm Standby y Multi-Site Active-Active.',
    topics: ['RTO y RPO', 'Backup & Restore', 'Pilot Light', 'Warm Standby', 'Multi-Site Active-Active', 'AWS Backup'],
    content: [
      {
        type: 'video', title: 'Disaster Recovery en AWS',
        videoTitle: 'AWS Disaster Recovery Strategies — De Backup a Active-Active', videoDuration: '42 min',
        videoDescription: 'Aprende las 4 estrategias de DR en AWS, cómo calcular RTO/RPO y cuándo usar cada una según el presupuesto y criticidad del negocio.',
        videoChapters: [
          { time: '0:00', label: 'RTO y RPO: los KPIs del Disaster Recovery' },
          { time: '6:00', label: 'Backup & Restore: la estrategia más económica' },
          { time: '12:00', label: 'Pilot Light: infraestructura mínima siempre lista' },
          { time: '20:00', label: 'Warm Standby: entorno reducido pero funcional' },
          { time: '28:00', label: 'Multi-Site Active-Active: el máximo de disponibilidad' },
          { time: '36:00', label: 'AWS Backup y Route 53 para failover automático' },
        ],
      },
      {
        type: 'comparison', title: 'Estrategias de Disaster Recovery',
        rows: [
          { feature: 'Estrategia', values: ['Backup & Restore', 'Pilot Light', 'Warm Standby', 'Active-Active'] },
          { feature: 'RTO', values: ['Horas', '10-30 minutos', 'Minutos', 'Segundos'] },
          { feature: 'RPO', values: ['Horas', 'Minutos', 'Minutos', 'Segundos'] },
          { feature: 'Costo', values: ['Muy bajo', 'Bajo', 'Medio', 'Alto (2x infra)'] },
          { feature: 'Ideal para', values: ['Datos no críticos', 'Apps importantes', 'Apps críticas', 'Mission-critical 24/7'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Disaster Recovery',
        quizQuestion: 'Una empresa de e-commerce requiere RTO < 5 minutos y RPO < 1 minuto para su base de datos de órdenes. ¿Cuál es la estrategia DR más apropiada?',
        quizOptions: ['Backup & Restore con snapshots diarios de RDS', 'Pilot Light con RDS en región secundaria (apagado)', 'Warm Standby con RDS Multi-AZ en región secundaria', 'Multi-Site Active-Active con Aurora Global Database'],
        quizCorrectIndex: 3,
        quizExplanation: 'RTO < 5 min y RPO < 1 min son requisitos muy exigentes que requieren Active-Active. Aurora Global Database replica con latencia < 1 segundo entre regiones y permite failover en < 1 minuto. Warm Standby puede tener RTO de varios minutos; Backup & Restore toma horas.',
      },
    ],
  },

  // ─── DVA-C02 Extra Modules ───────────────────────────────────────────────────
  {
    id: 'dva-m5', certId: 'dva', order: 5, title: 'API Gateway y Autenticación con Cognito', duration: '60 min',
    description: 'API Gateway REST vs HTTP, WebSocket APIs, autenticación con Cognito User Pools y JWT.',
    topics: ['API Gateway REST vs HTTP API', 'Lambda Authorizers', 'Cognito User Pools vs Identity Pools', 'JWT tokens', 'API throttling y caching'],
    content: [
      {
        type: 'video', title: 'API Gateway y Cognito',
        videoTitle: 'Amazon API Gateway & Cognito — APIs Seguras y Autenticación', videoDuration: '42 min',
        videoDescription: 'Construye APIs seguras con API Gateway y gestiona autenticación de usuarios con Amazon Cognito en aplicaciones serverless.',
        videoChapters: [
          { time: '0:00', label: 'API Gateway: tipos de API (REST, HTTP, WebSocket)' },
          { time: '8:00', label: 'REST API vs HTTP API: diferencias y cuándo usar cada una' },
          { time: '15:00', label: 'Lambda Authorizers: autenticación personalizada' },
          { time: '22:00', label: 'Amazon Cognito: User Pools vs Identity Pools' },
          { time: '30:00', label: 'Flujo de autenticación con JWT tokens' },
          { time: '37:00', label: 'Throttling, caching y usage plans en API Gateway' },
        ],
      },
      {
        type: 'comparison', title: 'Cognito User Pools vs Identity Pools',
        rows: [
          { feature: 'Servicio', values: ['User Pools', 'Identity Pools'] },
          { feature: 'Función', values: ['Autenticación (quién eres)', 'Autorización (qué puedes hacer)'] },
          { feature: 'Retorna', values: ['JWT tokens (ID, Access, Refresh)', 'Credenciales temporales AWS (STS)'] },
          { feature: 'Integración', values: ['API Gateway, Lambda Authorizer', 'SDK AWS, acceso directo a S3/DynamoDB'] },
          { feature: 'Proveedores', values: ['Email/password, Google, Facebook, SAML', 'Cognito User Pool, Google, Facebook, Twitter'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Autenticación',
        quizQuestion: 'Una app móvil necesita que los usuarios inicien sesión con Google y luego puedan subir archivos directamente a S3 desde el dispositivo. ¿Qué combinación de Cognito usar?',
        quizOptions: [
          'Solo Cognito User Pools con Google federated login',
          'Cognito User Pools (autenticación) + Identity Pools (credenciales STS para S3)',
          'Solo Cognito Identity Pools con Google como proveedor',
          'IAM Users directamente en la app móvil',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Necesitas ambos: User Pools para manejar el login con Google (autenticación), luego Identity Pools para intercambiar el token de Cognito por credenciales temporales de AWS (STS) que le permiten al dispositivo móvil subir directamente a S3 sin acceder a tus access keys.',
      },
    ],
  },
  {
    id: 'dva-m6', certId: 'dva', order: 6, title: 'Monitoreo y Debugging con X-Ray y CloudWatch', duration: '55 min',
    description: 'X-Ray para trazas distribuidas, CloudWatch Logs Insights, Embedded Metrics Format y alarmas compuestas.',
    topics: ['X-Ray SDK e instrumentación', 'Segmentos y subsegmentos', 'CloudWatch EMF', 'Logs Insights queries', 'CloudWatch Synthetics'],
    content: [
      {
        type: 'video', title: 'Debugging en AWS con X-Ray y CloudWatch',
        videoTitle: 'AWS X-Ray & CloudWatch — Debug y Observabilidad para Desarrolladores', videoDuration: '38 min',
        videoDescription: 'Aprende a instrumentar tus aplicaciones con X-Ray y a escribir queries de CloudWatch Logs Insights para encontrar bugs en producción.',
        videoChapters: [
          { time: '0:00', label: 'Tracing distribuido: por qué X-Ray es esencial' },
          { time: '6:00', label: 'Instrumentar Lambda y ECS con X-Ray SDK' },
          { time: '13:00', label: 'Segmentos, subsegmentos y anotaciones' },
          { time: '20:00', label: 'CloudWatch Logs Insights: queries en tiempo real' },
          { time: '27:00', label: 'CloudWatch EMF: métricas embebidas en logs' },
          { time: '33:00', label: 'CloudWatch Synthetics: canaries para monitorear APIs' },
        ],
      },
      {
        type: 'code', title: 'Instrumentar Lambda con X-Ray SDK (Python)',
        language: 'python',
        code: `import boto3
from aws_xray_sdk.core import xray_recorder, patch_all

# Parchea automáticamente boto3, requests, etc.
patch_all()

@xray_recorder.capture('process_order')
def process_order(order_data):
    # Este subsegmento aparece en el mapa de servicio de X-Ray
    xray_recorder.put_annotation('order_id', order_data['id'])
    xray_recorder.put_metadata('order_details', order_data)

    # DynamoDB calls son trazadas automáticamente
    dynamodb = boto3.resource('dynamodb')
    table = dynamodb.Table('Orders')
    table.put_item(Item=order_data)
    return order_data

def handler(event, context):
    for record in event.get('Records', []):
        order = json.loads(record['body'])
        process_order(order)
    return {'statusCode': 200}`,
      },
      {
        type: 'quiz', title: 'Quiz: Observabilidad para Devs',
        quizQuestion: '¿Cuál es la diferencia entre xray_recorder.put_annotation() y put_metadata() en X-Ray?',
        quizOptions: [
          'No hay diferencia, son sinónimos',
          'Las annotations son indexadas (se pueden filtrar en búsquedas); metadata no es indexada',
          'metadata es indexada; annotations no se pueden buscar',
          'put_annotation agrega logs a CloudWatch; put_metadata agrega métricas',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'En X-Ray: annotations son pares clave-valor indexados que puedes usar para filtrar y buscar trazas (ej: buscar todas las trazas con order_id=123). metadata son datos adicionales no indexados para contexto (objetos JSON complejos, no filtrables). Usa annotations para datos que necesitas buscar.',
      },
    ],
  },
  {
    id: 'dva-m7', certId: 'dva', order: 7, title: 'Elastic Beanstalk y Containers para Devs', duration: '55 min',
    description: 'Elastic Beanstalk para deploy simplificado, ECS para desarrolladores, App Runner y CodeDeploy avanzado.',
    topics: ['Elastic Beanstalk environments', '.ebextensions', 'Blue/Green con Beanstalk', 'ECS desde perspectiva dev', 'CodeDeploy hooks'],
    content: [
      {
        type: 'video', title: 'Elastic Beanstalk y Deployment Strategies',
        videoTitle: 'AWS Elastic Beanstalk & CodeDeploy — Deploy sin Dolor', videoDuration: '40 min',
        videoDescription: 'Despliega aplicaciones web y APIs sin gestionar infraestructura con Elastic Beanstalk, y controla estrategias de deployment con CodeDeploy.',
        videoChapters: [
          { time: '0:00', label: 'Elastic Beanstalk: concepto y casos de uso' },
          { time: '7:00', label: 'Environments: Web Server vs Worker' },
          { time: '13:00', label: '.ebextensions: personalizar el entorno con YAML' },
          { time: '20:00', label: 'Deployment policies: All-at-once, Rolling, Immutable' },
          { time: '28:00', label: 'Blue/Green deployments con Beanstalk' },
          { time: '34:00', label: 'CodeDeploy lifecycle hooks: BeforeInstall, AfterInstall, etc.' },
        ],
      },
      {
        type: 'code', title: 'appspec.yml para CodeDeploy en EC2',
        language: 'yaml',
        code: `version: 0.0
os: linux
files:
  - source: /app
    destination: /var/www/html
hooks:
  BeforeInstall:
    - location: scripts/install_deps.sh
      timeout: 180
      runas: root
  AfterInstall:
    - location: scripts/configure_app.sh
      timeout: 60
  ApplicationStart:
    - location: scripts/start_server.sh
      timeout: 30
  ValidateService:
    - location: scripts/validate.sh
      timeout: 30
      # Si este script falla, CodeDeploy hace rollback automático`,
      },
      {
        type: 'quiz', title: 'Quiz: Deployment',
        quizQuestion: 'Usas Elastic Beanstalk con política de deployment "Immutable". ¿Qué sucede durante el deploy?',
        quizOptions: [
          'Actualiza todas las instancias existentes al mismo tiempo (downtime posible)',
          'Lanza instancias NUEVAS con la nueva versión; si pasan health checks, reemplaza las antiguas',
          'Actualiza instancias existentes una por una (rolling)',
          'Crea un nuevo environment completo (Blue/Green)',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Immutable deployment lanza instancias completamente nuevas con la nueva versión en un ASG temporal. Solo cuando las nuevas instancias pasan los health checks, el tráfico se redirige y las instancias viejas terminan. Si falla, simplemente terminas el ASG temporal — el ambiente original no fue tocado.',
      },
    ],
  },
  {
    id: 'dva-m8', certId: 'dva', order: 8, title: 'Seguridad para Desarrolladores', duration: '50 min',
    description: 'Secrets Manager, Parameter Store, KMS en código, Cognito advanced flows y STS AssumeRole.',
    topics: ['Secrets Manager rotation', 'SSM Parameter Store tiers', 'KMS SDK en aplicaciones', 'STS AssumeRole en código', 'CORS en API Gateway'],
    content: [
      {
        type: 'video', title: 'Seguridad en Código AWS',
        videoTitle: 'AWS Security for Developers — Secrets, KMS y IAM en Código', videoDuration: '35 min',
        videoDescription: 'Implementa seguridad correctamente en tus aplicaciones: gestión de secretos, cifrado en código y patrones de autenticación seguros.',
        videoChapters: [
          { time: '0:00', label: 'El error #1 de seguridad en devs: hardcoded credentials' },
          { time: '5:00', label: 'AWS Secrets Manager: rotación automática de secretos' },
          { time: '12:00', label: 'SSM Parameter Store: SecureString vs String' },
          { time: '18:00', label: 'Usar KMS para cifrar/descifrar datos en tu código' },
          { time: '25:00', label: 'STS AssumeRole: acceso cross-account desde código' },
          { time: '30:00', label: 'CORS en API Gateway: configuración correcta' },
        ],
      },
      {
        type: 'code', title: 'Recuperar Secretos con Secrets Manager (Python)',
        language: 'python',
        code: `import boto3
import json
from functools import lru_cache

@lru_cache(maxsize=1)
def get_db_credentials():
    """Cache credentials in Lambda execution environment (warm invocations)"""
    client = boto3.client('secretsmanager')
    response = client.get_secret_value(
        SecretId='prod/myapp/database'
    )
    secret = json.loads(response['SecretString'])
    return secret['username'], secret['password']

def handler(event, context):
    username, password = get_db_credentials()
    # Conectar a la BD con credenciales rotadas automáticamente
    connection = connect_db(username, password)
    # ...`,
      },
      {
        type: 'quiz', title: 'Quiz: Gestión de Secretos',
        quizQuestion: '¿Cuál es la diferencia entre AWS Secrets Manager y SSM Parameter Store SecureString?',
        quizOptions: [
          'No hay diferencia, ambos hacen lo mismo',
          'Secrets Manager tiene rotación automática integrada y cobra por secreto; Parameter Store es más económico pero sin rotación nativa',
          'Parameter Store es más seguro que Secrets Manager',
          'Secrets Manager solo funciona con RDS; Parameter Store funciona con cualquier secreto',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Secrets Manager incluye rotación automática para RDS, Redshift, DocumentDB y secretos genéricos vía Lambda, pero cobra ~$0.40/secreto/mes. SSM Parameter Store SecureString es más económico (gratis para Standard tier) pero no tiene rotación nativa integrada. Usa Secrets Manager cuando necesites rotación automática.',
      },
    ],
  },

  // ─── DVA-C02 Original Modules ───────────────────────────────────────────────
  {
    id: 'dva-m1', certId: 'dva', order: 1, title: 'AWS SDK y CLI para Desarrolladores', duration: '45 min',
    description: 'Cómo interactuar con AWS desde código: SDK, CLI, autenticación y credenciales.',
    topics: ['AWS SDK en Python/Node/Java', 'Credential provider chain', 'Pagination y waiters', 'Retry logic'],
    content: [
      {
        type: 'keypoints', title: 'Cadena de Credenciales AWS SDK',
        points: [
          '1. Variables de entorno (AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY)',
          '2. Credenciales en ~/.aws/credentials (AWS CLI configure)',
          '3. AWS Config file (~/.aws/config)',
          '4. Container credentials (ECS task role)',
          '5. Instance Profile/IMDS (EC2 role) ← PREFERIDA para EC2',
          'Nunca hardcodees credenciales en código → usa IAM Roles siempre'
        ],
      },
      {
        type: 'code', title: 'Ejemplo: Lambda con DynamoDB usando Boto3',
        language: 'python',
        code: `import boto3
from botocore.exceptions import ClientError

dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table('Users')

def handler(event, context):
    try:
        response = table.get_item(
            Key={'userId': event['pathParameters']['userId']}
        )
        item = response.get('Item')
        if not item:
            return {'statusCode': 404, 'body': 'User not found'}
        return {'statusCode': 200, 'body': json.dumps(item)}
    except ClientError as e:
        return {'statusCode': 500, 'body': e.response['Error']['Message']}`,
      },
    ],
  },
  {
    id: 'dva-m2', certId: 'dva', order: 2, title: 'Lambda y Serverless Avanzado', duration: '70 min',
    description: 'Lambda internals, cold starts, concurrencia, layers, SAM y mejores prácticas.',
    topics: ['Modelo de ejecución de Lambda', 'Concurrencia reservada vs provisioned', 'Lambda Layers', 'SAM framework'],
    content: [
      {
        type: 'diagram', title: 'Ciclo de Vida de una Lambda Function',
        diagram: { type: 'serverless', description: 'Cold start: Init → Invoke | Warm: Invoke directo' },
      },
      {
        type: 'keypoints', title: 'Optimización de Lambda',
        points: [
          'Código fuera del handler: se ejecuta solo en cold start (inicializa conexiones DB una vez)',
          'Aumento de memoria = aumento proporcional de CPU (Lambda aloca CPU según memoria)',
          'Usar /tmp (512MB-10GB) para archivos temporales durante la ejecución',
          'Provisioned Concurrency elimina cold starts para funciones con SLA de latencia',
          'Reserved Concurrency limita el máximo de ejecuciones simultáneas (previene throttling de BD)',
          'Layers: comparte código/dependencias entre múltiples funciones (hasta 5 layers por función)'
        ],
      },
    ],
  },
  {
    id: 'dva-m3', certId: 'dva', order: 3, title: 'DynamoDB para Desarrolladores', duration: '65 min',
    description: 'Modelado de datos, índices, operaciones avanzadas, streams y transacciones.',
    topics: ['Single-table design', 'GSI vs LSI', 'Conditional expressions', 'DynamoDB Streams', 'Transactions'],
    content: [
      {
        type: 'diagram', title: 'Modelado Single-Table en DynamoDB',
        diagram: { type: 'storage', description: 'PK + SK permiten múltiples tipos de entidades en una tabla' },
      },
      {
        type: 'comparison', title: 'GSI vs LSI en DynamoDB',
        rows: [
          { feature: 'Tipo', values: ['Local Secondary Index (LSI)', 'Global Secondary Index (GSI)'] },
          { feature: 'Partition Key', values: ['Igual a la tabla', 'Diferente (cualquier atributo)'] },
          { feature: 'Sort Key', values: ['Diferente a la tabla', 'Opcional'] },
          { feature: 'Creación', values: ['Solo al crear la tabla', 'En cualquier momento'] },
          { feature: 'Capacidad', values: ['Comparte con la tabla', 'Propia (independiente)'] },
          { feature: 'Consistencia', values: ['Strong o eventual', 'Solo eventual'] },
        ],
      },
    ],
  },
  {
    id: 'dva-m4', certId: 'dva', order: 4, title: 'CI/CD con AWS Developer Tools', duration: '60 min',
    description: 'CodeCommit, CodeBuild, CodeDeploy, CodePipeline y estrategias de deployment.',
    topics: ['Configurar CodePipeline', 'buildspec.yml', 'appspec.yml', 'Deployment strategies'],
    content: [
      {
        type: 'diagram', title: 'Pipeline CI/CD Completo en AWS',
        diagram: { type: 'pipeline', description: 'CodeCommit → CodeBuild → Tests → CodeDeploy → Producción' },
      },
      {
        type: 'code', title: 'Ejemplo: buildspec.yml para CodeBuild',
        language: 'yaml',
        code: `version: 0.2
phases:
  install:
    runtime-versions:
      nodejs: 18
    commands:
      - npm install
  pre_build:
    commands:
      - echo "Running tests..."
      - npm test
  build:
    commands:
      - echo "Building application..."
      - npm run build
  post_build:
    commands:
      - echo "Build completed"
artifacts:
  files:
    - '**/*'
  base-directory: dist`,
      },
    ],
  },

  // ─── SCS-C02 Modules ─────────────────────────────────────────────────────────
  {
    id: 'scs-m1', certId: 'scs', order: 1, title: 'IAM Avanzado y Gestión de Identidades', duration: '70 min',
    description: 'IAM avanzado, permission boundaries, ABAC, federation y cross-account access.',
    topics: ['Permission Boundaries', 'ABAC con tags', 'IAM Identity Center (SSO)', 'Cross-account roles'],
    content: [
      {
        type: 'diagram', title: 'Flujo Cross-Account con IAM Roles',
        diagram: { type: 'iam', description: 'Cuenta A asume role en Cuenta B via STS AssumeRole' },
      },
      {
        type: 'keypoints', title: 'Estrategias de Acceso Multi-Cuenta',
        points: [
          'Cross-account roles: Cuenta A asume un rol en Cuenta B vía STS (no requiere access keys)',
          'Resource-based policies: S3, SQS, Lambda pueden otorgar acceso desde otra cuenta directamente',
          'IAM Identity Center: SSO centralizado para múltiples cuentas de AWS Organizations',
          'Permission Boundaries: limitan el máximo de permisos que un usuario/rol puede tener',
          'SCPs (Service Control Policies): definen el límite de permisos para cuentas member de la organización'
        ],
      },
    ],
  },
  {
    id: 'scs-m2', certId: 'scs', order: 2, title: 'Cifrado y Protección de Datos', duration: '65 min',
    description: 'KMS, CloudHSM, S3 encryption, SSL/TLS, Secrets Manager y protección de datos.',
    topics: ['KMS key types', 'Envelope encryption', 'S3 server-side encryption', 'Secrets rotation', 'CloudHSM'],
    content: [
      {
        type: 'diagram', title: 'Envelope Encryption en AWS',
        diagram: { type: 'security', description: 'KMS CMK cifra una Data Key; Data Key cifra los datos (eficiencia)' },
      },
      {
        type: 'comparison', title: 'KMS vs CloudHSM',
        rows: [
          { feature: 'Servicio', values: ['AWS KMS', 'CloudHSM'] },
          { feature: 'Tipo de hardware', values: ['Multi-tenant (compartido)', 'Dedicado exclusivo'] },
          { feature: 'FIPS nivel', values: ['140-2 Level 2', '140-2 Level 3'] },
          { feature: 'Control de claves', values: ['AWS gestiona HSM', 'Cliente controla totalmente'] },
          { feature: 'Integración AWS', values: ['Nativa con todos los servicios', 'Manual vía CloudHSM API'] },
          { feature: 'Costo', values: ['Por uso (key + llamadas)', 'Por hora por HSM instance'] },
        ],
      },
    ],
  },
  {
    id: 'scs-m3', certId: 'scs', order: 3, title: 'Detección de Amenazas y Respuesta', duration: '60 min',
    description: 'GuardDuty, Security Hub, Detective, Inspector y automatización de respuesta a incidentes.',
    topics: ['GuardDuty findings types', 'Security Hub standards', 'Detective investigations', 'Automated remediation'],
    content: [
      {
        type: 'diagram', title: 'Ecosistema de Seguridad AWS',
        diagram: { type: 'security', description: 'GuardDuty + Inspector + Macie → Security Hub → EventBridge → Lambda remediation' },
      },
      {
        type: 'comparison', title: 'Servicios de Seguridad: Cuándo Usar Cada Uno',
        rows: [
          { feature: 'Servicio', values: ['GuardDuty', 'Inspector', 'Macie', 'Detective'] },
          { feature: 'Qué detecta', values: ['Amenazas runtime', 'CVEs/vulnerabilidades', 'PII en S3', 'Causa raíz incidente'] },
          { feature: 'Fuente de datos', values: ['CloudTrail, VPC logs, DNS', 'EC2, ECR, Lambda', 'S3 buckets', 'GuardDuty, CloudTrail'] },
          { feature: 'Tipo de control', values: ['Detective', 'Detective+Preventive', 'Detective', 'Detective (forensics)'] },
        ],
      },
    ],
  },

  // ─── CLF-C02 Extra Modules ───────────────────────────────────────────────────
  {
    id: 'clf-m5', certId: 'clf', order: 5, title: 'Facturación y Precios de AWS', duration: '40 min',
    description: 'Modelos de precios, calculadora de costos, AWS Budgets, Cost Explorer y planes de soporte.',
    topics: ['Free Tier', 'On-Demand vs Reserved vs Spot', 'AWS Pricing Calculator', 'Budgets y Cost Explorer', 'Support Plans'],
    content: [
      {
        type: 'video', title: 'Facturación y Precios AWS',
        videoTitle: 'AWS Pricing Models & Cost Management', videoDuration: '28 min',
        videoDescription: 'Aprende los modelos de precios de AWS, cómo usar la calculadora de costos y herramientas de gestión del gasto.',
        videoChapters: [
          { time: '0:00', label: 'Introducción al modelo de precios AWS' },
          { time: '5:30', label: 'Free Tier: qué incluye y qué no' },
          { time: '10:15', label: 'On-Demand, Reserved e Instancias Spot' },
          { time: '16:00', label: 'AWS Pricing Calculator paso a paso' },
          { time: '21:40', label: 'AWS Budgets y alertas de gasto' },
          { time: '25:10', label: 'Planes de soporte: Developer, Business, Enterprise' },
        ],
      },
      {
        type: 'comparison', title: 'Modelos de Compra de EC2',
        rows: [
          { feature: 'Tipo', values: ['On-Demand', 'Reserved (1yr)', 'Reserved (3yr)', 'Spot'] },
          { feature: 'Descuento vs On-Demand', values: ['0%', 'hasta 40%', 'hasta 60%', 'hasta 90%'] },
          { feature: 'Compromiso', values: ['Ninguno', '1 año', '3 años', 'Ninguno'] },
          { feature: 'Interrupción', values: ['No', 'No', 'No', 'Sí (puede interrumpirse)'] },
          { feature: 'Ideal para', values: ['Cargas variables', 'Producción estable', 'BD/producción a largo plazo', 'Batch, tolerante a fallos'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Modelos de Precios',
        quizQuestion: 'Una empresa tiene una aplicación web con tráfico predecible 24/7 en producción. ¿Qué modelo de compra de EC2 le conviene MÁS para optimizar costos?',
        quizOptions: ['On-Demand Instances', 'Reserved Instances (1-3 años)', 'Spot Instances', 'Dedicated Hosts'],
        quizCorrectIndex: 1,
        quizExplanation: 'Las Reserved Instances ofrecen hasta 60% de descuento para cargas de trabajo estables y predecibles como producción 24/7. Spot puede interrumpirse (no apto para producción crítica). On-Demand es más caro para uso constante.',
      },
    ],
  },
  {
    id: 'clf-m6', certId: 'clf', order: 6, title: 'Herramientas y Soporte AWS', duration: '35 min',
    description: 'Consola, CloudShell, Trusted Advisor, Health Dashboard y recursos de soporte técnico.',
    topics: ['AWS Console', 'AWS CLI y CloudShell', 'Trusted Advisor', 'AWS Health Dashboard', 'AWS Support Plans'],
    content: [
      {
        type: 'video', title: 'Herramientas de Gestión AWS',
        videoTitle: 'AWS Management Tools & Support Resources', videoDuration: '22 min',
        videoDescription: 'Domina la consola de AWS, Trusted Advisor y los servicios de soporte disponibles para optimizar tu cuenta.',
        videoChapters: [
          { time: '0:00', label: 'AWS Management Console: navegación eficiente' },
          { time: '4:20', label: 'AWS CLI y CloudShell: automatización desde terminal' },
          { time: '9:00', label: 'Trusted Advisor: los 5 pilares de optimización' },
          { time: '14:30', label: 'AWS Health Dashboard: eventos y alertas de servicios' },
          { time: '18:00', label: 'Plans de soporte y cuándo cada uno tiene sentido' },
        ],
      },
      {
        type: 'keypoints', title: 'Trusted Advisor: Las 5 Categorías',
        points: [
          'Cost Optimization: identifica recursos infrautilizados (instancias idle, EBS no adjuntos, EIPs no usadas)',
          'Performance: detecta problemas de rendimiento (alta utilización de CPU, latencia de EBS)',
          'Security: valida configuraciones inseguras (puertos abiertos, MFA no habilitado, S3 público)',
          'Fault Tolerance: verifica redundancia (Multi-AZ, snapshots de EC2, salud de ASG)',
          'Service Limits: alerta cuando se acerca a los límites de servicio de la cuenta AWS',
          'Solo Business/Enterprise Support tiene acceso completo; Developer y Basic tienen chequeos limitados',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Soporte AWS',
        quizQuestion: '¿Qué servicio de AWS analiza tu cuenta y recomienda acciones para mejorar seguridad, reducir costos y aumentar rendimiento?',
        quizOptions: ['AWS Config', 'AWS Trusted Advisor', 'AWS CloudTrail', 'AWS Inspector'],
        quizCorrectIndex: 1,
        quizExplanation: 'AWS Trusted Advisor analiza tu cuenta en 5 dimensiones (costo, rendimiento, seguridad, tolerancia a fallos, límites de servicio) y da recomendaciones concretas y accionables.',
      },
    ],
  },
  {
    id: 'clf-m7', certId: 'clf', order: 7, title: 'Migración a la Nube', duration: '40 min',
    description: 'Las 6 estrategias de migración (6Rs), AWS Migration Hub, Snow Family y métodos de transferencia.',
    topics: ['6 Rs de migración', 'Rehost / Replatform / Refactor', 'AWS Snow Family', 'AWS Migration Hub', 'DMS'],
    content: [
      {
        type: 'video', title: 'Estrategias de Migración a AWS',
        videoTitle: 'AWS Cloud Migration Strategies (6Rs Explained)', videoDuration: '30 min',
        videoDescription: 'Aprende las 6 estrategias de migración de AWS y cómo elegir la correcta para cada tipo de aplicación.',
        videoChapters: [
          { time: '0:00', label: 'Por qué migrar a AWS: casos de éxito' },
          { time: '5:00', label: 'Rehost (Lift & Shift): la migración más rápida' },
          { time: '10:00', label: 'Replatform y Repurchase: modernización parcial' },
          { time: '17:00', label: 'Refactor / Re-architect: transformación completa' },
          { time: '22:00', label: 'Retire y Retain: qué no migrar' },
          { time: '26:00', label: 'AWS Snow Family: migración de grandes volúmenes de datos' },
        ],
      },
      {
        type: 'comparison', title: 'Las 6 Rs de Migración',
        rows: [
          { feature: 'Estrategia', values: ['Rehost', 'Replatform', 'Refactor', 'Repurchase', 'Retire', 'Retain'] },
          { feature: 'Esfuerzo', values: ['Bajo', 'Medio', 'Alto', 'Medio', 'Ninguno', 'Ninguno'] },
          { feature: 'Beneficio cloud', values: ['Bajo', 'Medio', 'Máximo', 'Medio', 'N/A', 'N/A'] },
          { feature: 'Ejemplo', values: ['VM → EC2', 'App → Elastic Beanstalk', 'Monolito → Microservicios', 'CRM → Salesforce', 'Descontinuar app', 'Cumplimiento/dependencias'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Migración',
        quizQuestion: 'Una empresa quiere mover 500TB de datos on-premises a AWS S3. La conexión a internet es de 100Mbps. ¿Cuál es la solución MÁS eficiente?',
        quizOptions: ['Subir directamente por internet usando AWS CLI', 'AWS Direct Connect', 'AWS Snowball Edge', 'AWS Transfer Family'],
        quizCorrectIndex: 2,
        quizExplanation: '500TB por internet a 100Mbps tomaría ~46 días. AWS Snowball Edge es un dispositivo físico donde cargas los datos localmente y lo envías a AWS por mensajería, llegando en días. Es la opción correcta para migrar grandes volúmenes de datos cuando el ancho de banda es limitado.',
      },
    ],
  },
  {
    id: 'clf-m8', certId: 'clf', order: 8, title: 'Well-Architected Framework', duration: '35 min',
    description: 'Los 6 pilares del Well-Architected Framework de AWS y cómo aplicarlos en tu arquitectura.',
    topics: ['Operational Excellence', 'Security', 'Reliability', 'Performance Efficiency', 'Cost Optimization', 'Sustainability'],
    content: [
      {
        type: 'video', title: 'AWS Well-Architected Framework',
        videoTitle: 'AWS Well-Architected Framework — Los 6 Pilares', videoDuration: '25 min',
        videoDescription: 'Comprende los principios de diseño que AWS recomienda para construir sistemas seguros, eficientes y rentables en la nube.',
        videoChapters: [
          { time: '0:00', label: 'Qué es el Well-Architected Framework y por qué importa' },
          { time: '4:00', label: 'Pilar 1: Operational Excellence — operar y mejorar' },
          { time: '8:00', label: 'Pilar 2: Security — proteger datos y sistemas' },
          { time: '12:00', label: 'Pilar 3: Reliability — recuperarse de fallos' },
          { time: '16:30', label: 'Pilar 4: Performance Efficiency — usar recursos eficientemente' },
          { time: '20:00', label: 'Pilares 5 y 6: Cost Optimization y Sustainability' },
        ],
      },
      {
        type: 'keypoints', title: 'Los 6 Pilares: Principios Clave',
        points: [
          'Operational Excellence: IaC, despliegues pequeños y reversibles, anticipar fallos, mejorar operaciones continuamente',
          'Security: identidad fuerte, trazabilidad, mínimo privilegio, protección en capas, prepararse para eventos de seguridad',
          'Reliability: recuperarse automáticamente, escalar horizontalmente, eliminar SPOFs, gestionar cambios con automatización',
          'Performance Efficiency: usar tecnología serverless, experimentar con frecuencia, diseñar para arquitecturas globales',
          'Cost Optimization: adoptar modelo consumo, medir eficiencia, eliminar gastos innecesarios, usar managed services',
          'Sustainability (6to pilar añadido en 2021): maximizar utilización, minimizar impacto ambiental de workloads',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Well-Architected',
        quizQuestion: 'Una aplicación tiene un único servidor de base de datos sin réplicas. Según el Well-Architected Framework, ¿qué pilar está en riesgo?',
        quizOptions: ['Performance Efficiency', 'Cost Optimization', 'Reliability', 'Sustainability'],
        quizCorrectIndex: 2,
        quizExplanation: 'Reliability (Confiabilidad) requiere eliminar Single Points of Failure (SPOFs). Una base de datos sin réplicas es un SPOF: si falla, la aplicación completa deja de funcionar. La solución es Multi-AZ o read replicas.',
      },
    ],
  },

  // ─── AIF-C01 Extra Modules ───────────────────────────────────────────────────
  {
    id: 'aif-m5', certId: 'aif', order: 5, title: 'Amazon SageMaker para AI Practitioner', duration: '55 min',
    description: 'SageMaker Studio, Canvas, autopilot y los servicios de ML gestionados de AWS.',
    topics: ['SageMaker Studio', 'SageMaker Canvas (no-code)', 'AutoML con Autopilot', 'SageMaker JumpStart', 'Amazon Rekognition/Comprehend'],
    content: [
      {
        type: 'video', title: 'Amazon SageMaker Overview',
        videoTitle: 'Amazon SageMaker — De principiante a ML en la nube', videoDuration: '35 min',
        videoDescription: 'Tour completo de SageMaker: Studio, Canvas (ML sin código), Autopilot y los servicios de IA pre-entrenados de AWS.',
        videoChapters: [
          { time: '0:00', label: 'Ecosistema de ML en AWS: mapa de servicios' },
          { time: '6:00', label: 'SageMaker Studio: entorno de desarrollo ML' },
          { time: '12:00', label: 'SageMaker Canvas: ML sin escribir código' },
          { time: '19:00', label: 'SageMaker Autopilot: AutoML explicado' },
          { time: '26:00', label: 'SageMaker JumpStart: modelos pre-entrenados' },
          { time: '30:00', label: 'AI Services: Rekognition, Comprehend, Polly, Lex' },
        ],
      },
      {
        type: 'comparison', title: 'Servicios de IA Pre-entrenados de AWS',
        rows: [
          { feature: 'Servicio', values: ['Rekognition', 'Comprehend', 'Polly', 'Transcribe', 'Translate'] },
          { feature: 'Tipo de IA', values: ['Computer Vision', 'NLP', 'Text-to-Speech', 'Speech-to-Text', 'Traducción'] },
          { feature: 'Input', values: ['Imágenes/Video', 'Texto', 'Texto', 'Audio', 'Texto'] },
          { feature: 'Caso de uso', values: ['Moderación contenido', 'Análisis sentimiento', 'Accesibilidad', 'Transcripción llamadas', 'Localización apps'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Servicios de IA',
        quizQuestion: 'Una empresa quiere analizar automáticamente el sentimiento de las reseñas de clientes en texto. ¿Qué servicio AWS es el más adecuado?',
        quizOptions: ['Amazon Rekognition', 'Amazon Comprehend', 'Amazon Transcribe', 'Amazon Polly'],
        quizCorrectIndex: 1,
        quizExplanation: 'Amazon Comprehend es el servicio NLP de AWS para analizar texto: detecta sentimiento (positivo/negativo/neutral), extrae entidades, temas y lenguaje. Rekognition es para imágenes/video, Transcribe convierte audio a texto, Polly convierte texto a voz.',
      },
    ],
  },
  {
    id: 'aif-m6', certId: 'aif', order: 6, title: 'Casos de Uso de IA Generativa en Empresas', duration: '45 min',
    description: 'Aplicaciones reales de GenAI: chatbots, generación de código, resumen de documentos y agentes autónomos.',
    topics: ['Chatbots con Bedrock', 'Code generation con CodeWhisperer', 'Document summarization', 'AI Agents', 'ROI de GenAI'],
    content: [
      {
        type: 'video', title: 'GenAI en la Empresa',
        videoTitle: 'Casos de Uso Reales de Generative AI en AWS', videoDuration: '32 min',
        videoDescription: 'Explora casos de uso reales de IA Generativa en empresas: desde chatbots hasta agentes autónomos que ejecutan tareas complejas.',
        videoChapters: [
          { time: '0:00', label: 'Panorama de casos de uso GenAI empresarial' },
          { time: '5:00', label: 'Chatbots inteligentes con Amazon Bedrock' },
          { time: '10:30', label: 'Amazon CodeWhisperer: el copiloto de código AWS' },
          { time: '16:00', label: 'Resumen y extracción de información de documentos' },
          { time: '22:00', label: 'Agents for Bedrock: tareas autónomas multi-paso' },
          { time: '27:00', label: 'Midiendo el ROI de proyectos GenAI' },
        ],
      },
      {
        type: 'keypoints', title: 'Agentes Autónomos con Bedrock Agents',
        points: [
          'Un Agent puede ejecutar tareas multi-paso sin intervención humana (reservar reuniones, consultar BD, generar informes)',
          'Bedrock Agents conecta LLMs con herramientas: APIs externas, bases de datos, código Lambda',
          'Action Groups: define las herramientas/APIs que el agente puede usar (especificado con OpenAPI schema)',
          'Knowledge Bases: el agente puede consultar documentación interna via RAG para responder preguntas',
          'Guardrails: aplica filtros de contenido y restricciones de temas al agente automáticamente',
          'Casos de uso: soporte al cliente nivel 1, análisis financiero, automatización de workflows de IT',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Agentes de IA',
        quizQuestion: '¿Cuál es la diferencia principal entre un chatbot tradicional y un AI Agent con Amazon Bedrock?',
        quizOptions: [
          'El chatbot usa reglas predefinidas; el agente puede razonar y ejecutar acciones multi-paso de forma autónoma',
          'El chatbot usa la nube; el agente funciona on-premises',
          'El chatbot es más caro que el agente',
          'No hay diferencia, son términos equivalentes',
        ],
        quizCorrectIndex: 0,
        quizExplanation: 'Un chatbot tradicional sigue flujos de decisión predefinidos. Un AI Agent puede razonar sobre el objetivo del usuario, planificar los pasos necesarios, llamar herramientas/APIs externas y ejecutar tareas complejas de forma autónoma — sin que programes cada escenario posible.',
      },
    ],
  },
  {
    id: 'aif-m7', certId: 'aif', order: 7, title: 'Prompt Engineering Avanzado', duration: '50 min',
    description: 'Técnicas avanzadas de prompting: zero-shot, few-shot, CoT, RAG, system prompts y evaluación.',
    topics: ['Zero-shot vs Few-shot', 'Chain-of-Thought prompting', 'System prompts', 'Prompt injection', 'Evaluación de outputs'],
    content: [
      {
        type: 'video', title: 'Prompt Engineering con Claude y Bedrock',
        videoTitle: 'Prompt Engineering Avanzado — Técnicas para Mejores Resultados', videoDuration: '38 min',
        videoDescription: 'Domina las técnicas de prompting que transforman modelos ordinarios en herramientas poderosas para tu caso de uso específico.',
        videoChapters: [
          { time: '0:00', label: 'Por qué el prompting importa: ejemplos de impacto' },
          { time: '5:00', label: 'Zero-shot: instrucciones directas sin ejemplos' },
          { time: '10:00', label: 'Few-shot: guiar con ejemplos en el prompt' },
          { time: '16:00', label: 'Chain-of-Thought: hacer razonar paso a paso al modelo' },
          { time: '23:00', label: 'System prompts: definir personalidad y restricciones' },
          { time: '30:00', label: 'Prompt injection attacks y cómo prevenirlos' },
        ],
      },
      {
        type: 'comparison', title: 'Técnicas de Prompting: Cuándo Usar Cada Una',
        rows: [
          { feature: 'Técnica', values: ['Zero-shot', 'Few-shot', 'Chain-of-Thought', 'RAG'] },
          { feature: 'Cuando usar', values: ['Tarea simple/clara', 'Formato específico', 'Razonamiento complejo', 'Datos actualizados/privados'] },
          { feature: 'Costo', values: ['Mínimo tokens', 'Más tokens (ejemplos)', 'Más tokens (razonamiento)', 'Tokens + búsqueda vectorial'] },
          { feature: 'Ejemplo', values: ['Traducir texto', 'Generar JSON con formato fijo', 'Resolver problema matemático', 'Preguntas sobre documentos internos'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Prompt Engineering',
        quizQuestion: 'Necesitas que un modelo clasifique emails de soporte en categorías específicas con formato JSON exacto. ¿Qué técnica de prompting es más efectiva?',
        quizOptions: ['Zero-shot prompting sin ejemplos', 'Few-shot prompting con 3-5 ejemplos del formato deseado', 'Chain-of-Thought con razonamiento largo', 'RAG con base de conocimiento'],
        quizCorrectIndex: 1,
        quizExplanation: 'Few-shot prompting es ideal cuando necesitas un formato de output muy específico. Al mostrar 3-5 ejemplos de (input → JSON esperado), el modelo aprende el formato exacto que necesitas. Zero-shot puede generar JSON inconsistente; CoT es para razonamiento, no formato.',
      },
    ],
  },
  {
    id: 'aif-m8', certId: 'aif', order: 8, title: 'Seguridad y Governance de IA en AWS', duration: '45 min',
    description: 'Guardrails for Bedrock, AWS AI Service Cards, compliance de IA y políticas de uso responsable.',
    topics: ['Guardrails for Bedrock', 'AWS AI Service Cards', 'Modelo de responsabilidad en IA', 'GDPR y datos de entrenamiento', 'Auditabilidad de modelos'],
    content: [
      {
        type: 'video', title: 'Governance y Seguridad en IA Generativa',
        videoTitle: 'AI Governance en AWS — Guardrails, Compliance y Seguridad', videoDuration: '30 min',
        videoDescription: 'Aprende a implementar controles de seguridad y governance en tus aplicaciones de IA generativa para cumplir requisitos regulatorios y éticos.',
        videoChapters: [
          { time: '0:00', label: 'Por qué governance en IA: riesgos reales' },
          { time: '5:00', label: 'Guardrails for Bedrock: configuración de filtros' },
          { time: '11:00', label: 'Tipos de filtros: contenido, PII, temas, groundedness' },
          { time: '18:00', label: 'AWS AI Service Cards: transparencia de modelos' },
          { time: '23:00', label: 'GDPR, HIPAA y datos en aplicaciones de IA' },
          { time: '27:00', label: 'Auditoría y logging de llamadas a Bedrock' },
        ],
      },
      {
        type: 'keypoints', title: 'Guardrails for Bedrock: Tipos de Protección',
        points: [
          'Content filters: bloquea contenido dañino (odio, violencia, contenido adulto) en inputs y outputs',
          'Denied topics: define temas prohibidos para tu caso de uso (ej. competidores, temas legales)',
          'Word filters: bloquea palabras o frases específicas (profanidades, términos sensibles)',
          'PII redaction: detecta y redacta automáticamente información personal identificable (emails, SSN, teléfonos)',
          'Groundedness check: detecta cuando el modelo alucina información no respaldada por el contexto',
          'Sensitive information filters: protege datos de tarjetas de crédito, contraseñas, credenciales',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: AI Governance',
        quizQuestion: 'Un chatbot de atención al cliente usa Bedrock y accidentalmente genera respuestas que incluyen números de seguro social de otros clientes. ¿Qué Guardrail previene esto?',
        quizOptions: ['Content filters para contenido dañino', 'PII redaction (Sensitive Information Filters)', 'Denied topics para temas sensibles', 'Word filters para palabras prohibidas'],
        quizCorrectIndex: 1,
        quizExplanation: 'PII redaction (Sensitive Information Filters) en Guardrails for Bedrock detecta y enmascara automáticamente información personal como números de seguro social, tarjetas de crédito, emails, teléfonos, tanto en el input del usuario como en el output del modelo.',
      },
    ],
  },

  // ─── DOP-C02 Modules ─────────────────────────────────────────────────────────
  {
    id: 'dop-m1', certId: 'dop', order: 1, title: 'Infrastructure as Code Avanzado', duration: '75 min',
    description: 'CloudFormation avanzado, CDK, StackSets, Drift Detection y best practices.',
    topics: ['CloudFormation nested stacks', 'CDK constructs', 'StackSets multi-account', 'Drift detection', 'cfn-guard'],
    content: [
      {
        type: 'diagram', title: 'Arquitectura Multi-Account con StackSets',
        diagram: { type: 'pipeline', description: 'Admin Account → StackSets → Member Accounts (múltiples regiones)' },
      },
      {
        type: 'code', title: 'CloudFormation: Condiciones y Custom Resources',
        language: 'yaml',
        code: `Parameters:
  Environment:
    Type: String
    AllowedValues: [dev, staging, prod]

Conditions:
  IsProd: !Equals [!Ref Environment, prod]

Resources:
  WebServer:
    Type: AWS::EC2::Instance
    Properties:
      InstanceType: !If [IsProd, m5.xlarge, t3.medium]
      DeletionPolicy: !If [IsProd, Retain, Delete]

  DBInstance:
    Type: AWS::RDS::DBInstance
    Properties:
      MultiAZ: !If [IsProd, true, false]
      DeletionProtection: !If [IsProd, true, false]`,
      },
    ],
  },
  {
    id: 'dop-m2', certId: 'dop', order: 2, title: 'Pipelines CI/CD Avanzados', duration: '70 min',
    description: 'CodePipeline avanzado, testing, estrategias de deployment y feature flags.',
    topics: ['Multi-stage pipelines', 'Parallel actions', 'Manual approvals', 'Feature flags con AppConfig'],
    content: [
      {
        type: 'diagram', title: 'Pipeline DevOps End-to-End',
        diagram: { type: 'pipeline', description: 'Commit → Build → Test → Security Scan → Staging → Approval → Canary → Production' },
      },
      {
        type: 'keypoints', title: 'Estrategias de Deployment y Cuándo Usarlas',
        points: [
          'All-at-once: todos los servidores actualizados simultáneamente. Rápido, downtime posible. Solo para dev.',
          'Rolling: actualiza grupos de servidores en secuencia. Menos capacidad durante deploy.',
          'Rolling with extra batch: añade instancias temporales. Mantiene capacidad completa.',
          'Blue/Green: environment paralelo. Rollback instantáneo. Costoso (doble infraestructura temporalmente).',
          'Canary: % del tráfico a nueva versión. Minimiza blast radius. Ideal para producción.',
          'Linear: aumenta gradualmente el % a nueva versión (ej. +10% cada 5 minutos).'
        ],
      },
    ],
  },

  // ─── MLA-C01 Modules ─────────────────────────────────────────────────────────
  {
    id: 'mla-m1', certId: 'mla', order: 1, title: 'SageMaker Studio y Entorno ML', duration: '55 min',
    description: 'SageMaker Studio IDE, Jupyter notebooks gestionados, experimentos y tracking de modelos.',
    topics: ['SageMaker Studio setup', 'Jupyter Labs en SageMaker', 'SageMaker Experiments', 'ML Lineage Tracking', 'SageMaker Domains'],
    content: [
      {
        type: 'video', title: 'Amazon SageMaker Studio',
        videoTitle: 'Amazon SageMaker Studio — El IDE para ML en AWS', videoDuration: '38 min',
        videoDescription: 'Configura tu entorno de ML completo en SageMaker Studio: notebooks, experimentos, tracking y colaboración en equipo.',
        videoChapters: [
          { time: '0:00', label: 'SageMaker Studio: arquitectura y componentes' },
          { time: '6:00', label: 'Configurar Domain, User Profiles y permisos IAM' },
          { time: '13:00', label: 'Jupyter Notebooks: kernel types y instancias' },
          { time: '20:00', label: 'SageMaker Experiments: comparar runs de entrenamiento' },
          { time: '28:00', label: 'ML Lineage: rastrear datos, código y modelos' },
          { time: '33:00', label: 'SageMaker Canvas: ML sin código para analistas' },
        ],
      },
      {
        type: 'keypoints', title: 'SageMaker Studio: Componentes Clave',
        points: [
          'Domain: espacio aislado para un equipo de ML con config de red, seguridad y storage',
          'User Profile: cada data scientist tiene su propio perfil con IAM Role específico',
          'Kernel Gateway: el entorno de ejecución del notebook (instancia EC2 subyacente)',
          'SageMaker Experiments: organiza runs de entrenamiento, compara métricas automáticamente',
          'Model Registry: catálogo de modelos con versiones, aprobación y deployment tracking',
          'SageMaker Pipelines: orquesta el workflow ML completo (preprocesamiento → entrenamiento → deploy)',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: SageMaker Studio',
        quizQuestion: 'Quieres comparar 5 experimentos de entrenamiento con diferentes hiperparámetros y ver cuál tiene mejor accuracy. ¿Qué componente de SageMaker usas?',
        quizOptions: ['SageMaker Model Registry', 'SageMaker Experiments', 'SageMaker Feature Store', 'SageMaker Clarify'],
        quizCorrectIndex: 1,
        quizExplanation: 'SageMaker Experiments rastrea automáticamente métricas, hiperparámetros, artefactos y código de cada run de entrenamiento. Puedes visualizar y comparar todos los experimentos en una tabla o gráfico para identificar el mejor modelo. Es el equivalente a MLflow en el ecosistema SageMaker.',
      },
    ],
  },
  {
    id: 'mla-m2', certId: 'mla', order: 2, title: 'Preparación de Datos y Feature Engineering', duration: '60 min',
    description: 'SageMaker Data Wrangler, Feature Store, Ground Truth para labeling y técnicas de feature engineering.',
    topics: ['SageMaker Data Wrangler', 'Feature Store online vs offline', 'SageMaker Ground Truth labeling', 'Feature transformations', 'Train/validation/test split'],
    content: [
      {
        type: 'video', title: 'Preparación de Datos para ML',
        videoTitle: 'SageMaker Data Prep — Wrangler, Feature Store y Ground Truth', videoDuration: '45 min',
        videoDescription: 'Prepara datos de calidad para tus modelos ML: desde limpieza visual con Data Wrangler hasta almacenamiento de features para reutilización.',
        videoChapters: [
          { time: '0:00', label: 'Por qué la calidad de datos es el 80% del ML' },
          { time: '5:00', label: 'SageMaker Data Wrangler: transformar datos visualmente' },
          { time: '13:00', label: 'Feature engineering: técnicas comunes y cuándo aplicarlas' },
          { time: '21:00', label: 'SageMaker Feature Store: online vs offline store' },
          { time: '29:00', label: 'SageMaker Ground Truth: labeling a escala con humanos' },
          { time: '38:00', label: 'Splits estratificados y manejo de datos desbalanceados' },
        ],
      },
      {
        type: 'comparison', title: 'Feature Store: Online vs Offline Store',
        rows: [
          { feature: 'Tipo', values: ['Online Store', 'Offline Store'] },
          { feature: 'Latencia', values: ['< 10ms (real-time)', 'Segundos-minutos (batch)'] },
          { feature: 'Almacenamiento', values: ['DynamoDB subyacente', 'S3 en formato Parquet'] },
          { feature: 'Caso de uso', values: ['Inferencia en tiempo real', 'Entrenamiento de modelos'] },
          { feature: 'Costo', values: ['Por lectura (relativamente alto)', 'Bajo (S3 storage)'] },
          { feature: 'Actualización', values: ['PutRecord individual', 'Ingestión batch o streaming'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Feature Engineering',
        quizQuestion: 'Un modelo de detección de fraude usa features en tiempo real (saldo actual, última transacción) y features históricas (promedio de gasto 30 días). ¿Cómo gestionar esto con Feature Store?',
        quizOptions: [
          'Solo Online Store para todos los features — latencia baja para todo',
          'Solo Offline Store — más económico',
          'Online Store para features real-time + Offline Store para features históricas de entrenamiento',
          'No usar Feature Store — calcular features en el código de inferencia cada vez',
        ],
        quizCorrectIndex: 2,
        quizExplanation: 'El patrón correcto: Online Store para features de baja latencia usados en inferencia (saldo actual, última transacción). Offline Store para features históricos calculados en batch (promedio 30 días) usados en entrenamiento. Feature Store garantiza que las mismas features usadas en entrenamiento se usen en producción (training-serving skew).',
      },
    ],
  },
  {
    id: 'mla-m3', certId: 'mla', order: 3, title: 'Entrenamiento de Modelos con SageMaker', duration: '65 min',
    description: 'Training jobs, algoritmos built-in, custom containers, Managed Spot Training y debugging con Debugger.',
    topics: ['SageMaker Training API', 'Built-in algorithms (XGBoost, Linear Learner)', 'Custom training containers', 'Managed Spot Training', 'SageMaker Debugger'],
    content: [
      {
        type: 'video', title: 'Entrenamiento en SageMaker',
        videoTitle: 'SageMaker Training Jobs — De Script Local a Escala en la Nube', videoDuration: '48 min',
        videoDescription: 'Entrena modelos a cualquier escala en SageMaker: algoritmos built-in, scripts propios, Spot Instances para ahorrar y Debugger para diagnosticar.',
        videoChapters: [
          { time: '0:00', label: 'Training job: anatomía y ciclo de vida' },
          { time: '7:00', label: 'Algoritmos built-in: XGBoost, Linear Learner, DeepAR' },
          { time: '15:00', label: 'Script mode: entrena tu código Python/TensorFlow/PyTorch' },
          { time: '23:00', label: 'Managed Spot Training: hasta 90% de descuento' },
          { time: '31:00', label: 'SageMaker Debugger: detectar problemas en entrenamiento' },
          { time: '40:00', label: 'Checkpointing: reanudar entrenamiento interrumpido' },
        ],
      },
      {
        type: 'code', title: 'SageMaker Training Job con XGBoost',
        language: 'python',
        code: `import boto3
from sagemaker import get_execution_role
from sagemaker.xgboost import XGBoost

role = get_execution_role()

# Configurar el estimador de XGBoost
xgb_estimator = XGBoost(
    entry_point='train.py',
    framework_version='1.7-1',
    role=role,
    instance_count=1,
    instance_type='ml.m5.xlarge',
    hyperparameters={
        'max_depth': 5,
        'eta': 0.2,
        'objective': 'binary:logistic',
        'num_round': 100,
    },
    # Usar Spot Instances para reducir costo hasta 90%
    use_spot_instances=True,
    max_wait=3600,
    max_run=1800,
    checkpoint_s3_uri='s3://my-bucket/checkpoints/'
)

# Iniciar entrenamiento
xgb_estimator.fit({
    'train': 's3://my-bucket/data/train/',
    'validation': 's3://my-bucket/data/val/'
})`,
      },
      {
        type: 'quiz', title: 'Quiz: Training',
        quizQuestion: 'Un training job de 4 horas cuesta $8 con On-Demand. Con Managed Spot Training puede reducirse hasta 90%. ¿Qué requisito ES IMPRESCINDIBLE para usar Spot Training?',
        quizOptions: [
          'El modelo debe ser un algoritmo built-in de SageMaker',
          'El training job debe implementar checkpointing para reanudar si se interrumpe',
          'El dataset debe estar en Parquet, no en CSV',
          'Spot Training solo funciona para training jobs de más de 2 horas',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Con Managed Spot Training, las instancias Spot pueden ser interrumpidas. El requisito crítico es implementar checkpointing (guardar el estado del modelo periódicamente) para que si se interrumpe, SageMaker pueda reanudar desde el último checkpoint en lugar de empezar desde cero. Sin checkpointing, una interrupción desperdicia todo el progreso.',
      },
    ],
  },
  {
    id: 'mla-m4', certId: 'mla', order: 4, title: 'Hyperparameter Tuning y AutoML', duration: '55 min',
    description: 'SageMaker Hyperparameter Tuning (HPO), Bayesian optimization, SageMaker Autopilot y MLOps basics.',
    topics: ['HPO strategies: Bayesian, Random, Grid', 'Warm starting', 'SageMaker Autopilot', 'Automatic Model Tuning API', 'Early stopping'],
    content: [
      {
        type: 'video', title: 'Hyperparameter Tuning en SageMaker',
        videoTitle: 'SageMaker HPO y Autopilot — Optimización Automática de Modelos', videoDuration: '40 min',
        videoDescription: 'Optimiza automáticamente tus modelos: desde HPO con Bayesian optimization hasta Autopilot que hace todo el ML automáticamente.',
        videoChapters: [
          { time: '0:00', label: 'Qué son los hiperparámetros y por qué importa tuning' },
          { time: '5:00', label: 'HPO strategies: Grid vs Random vs Bayesian' },
          { time: '12:00', label: 'Configurar Automatic Model Tuning en SageMaker' },
          { time: '19:00', label: 'Warm starting: reutilizar resultados de tuning anterior' },
          { time: '26:00', label: 'SageMaker Autopilot: AutoML end-to-end' },
          { time: '33:00', label: 'Interpretar resultados: cómo Autopilot explica sus modelos' },
        ],
      },
      {
        type: 'comparison', title: 'HPO Strategies en SageMaker',
        rows: [
          { feature: 'Estrategia', values: ['Grid Search', 'Random Search', 'Bayesian Optimization'] },
          { feature: 'Exploración', values: ['Exhaustiva (cada combinación)', 'Aleatoria', 'Guiada por resultados previos'] },
          { feature: 'Eficiencia', values: ['Muy baja (escala mal)', 'Media', 'Alta (converge más rápido)'] },
          { feature: 'Costo', values: ['Muy alto', 'Medio', 'Bajo (menos jobs necesarios)'] },
          { feature: 'Recomendado', values: ['Solo para pocos parámetros', 'Baseline rápido', 'Default en SageMaker HPO'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: HPO',
        quizQuestion: 'Ya realizaste un Hyperparameter Tuning job que encontró buenos valores. Quieres refinar la búsqueda alrededor de esos valores sin empezar desde cero. ¿Qué usar?',
        quizOptions: ['Nuevo tuning job con Grid Search en un rango más pequeño', 'Warm Start HPO job con tipo "IDENTICAL_DATA_AND_ALGORITHM"', 'SageMaker Autopilot con los mismos datos', 'Ajustar manualmente basándote en los resultados del primer job'],
        quizCorrectIndex: 1,
        quizExplanation: 'Warm Start permite que un nuevo HPO job use los resultados del job anterior como punto de partida, convergiendo más rápido hacia el óptimo. "IDENTICAL_DATA_AND_ALGORITHM" es para refinar con los mismos datos; "TRANSFER_LEARNING" es para datos o algoritmos diferentes. Reduce el número de jobs necesarios y por lo tanto el costo.',
      },
    ],
  },
  {
    id: 'mla-m5', certId: 'mla', order: 5, title: 'Despliegue de Modelos en Producción', duration: '60 min',
    description: 'SageMaker endpoints, batch transform, multi-model endpoints, model registry y A/B testing.',
    topics: ['Real-time inference endpoints', 'Serverless Inference', 'Batch Transform', 'Multi-Model Endpoints', 'A/B Testing con production variants'],
    content: [
      {
        type: 'video', title: 'Model Deployment en SageMaker',
        videoTitle: 'SageMaker Model Deployment — Real-time, Batch y Serverless', videoDuration: '45 min',
        videoDescription: 'Despliega modelos ML en producción en AWS: elige el modo correcto según tu caso y configura A/B testing para comparar versiones.',
        videoChapters: [
          { time: '0:00', label: 'Modos de despliegue: real-time, batch, serverless, async' },
          { time: '7:00', label: 'Real-time Inference: endpoints y auto-scaling' },
          { time: '14:00', label: 'Serverless Inference: paga solo cuando se usa' },
          { time: '21:00', label: 'Batch Transform: predicciones sobre dataset completo' },
          { time: '29:00', label: 'Multi-Model Endpoints: cientos de modelos en un endpoint' },
          { time: '37:00', label: 'A/B Testing con Production Variants' },
        ],
      },
      {
        type: 'comparison', title: 'Modos de Inferencia en SageMaker',
        rows: [
          { feature: 'Modo', values: ['Real-time', 'Serverless', 'Async', 'Batch Transform'] },
          { feature: 'Latencia', values: ['< 1 segundo', 'Segundos (cold start)', 'Minutos (async)', 'Horas (batch)'] },
          { feature: 'Costo', values: ['Por hora (siempre activo)', 'Por request (cold start)', 'Por hora (mientras procesa)', 'Por hora (job duration)'] },
          { feature: 'Ideal para', values: ['APIs con tráfico constante', 'Tráfico bajo/intermitente', 'Payloads grandes (video/audio)', 'Millones de predicciones offline'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Model Deployment',
        quizQuestion: 'Un modelo de recomendación tiene tráfico muy bajo en horas nocturnas (casi 0) y alto en horas pico. Pagar por un endpoint 24/7 es costoso. ¿Qué modo de inferencia usar?',
        quizOptions: ['Real-time endpoint con auto-scaling a 0', 'SageMaker Serverless Inference', 'Batch Transform con schedule cada hora', 'Multi-Model Endpoint para compartir costos'],
        quizCorrectIndex: 1,
        quizExplanation: 'SageMaker Serverless Inference escala automáticamente incluyendo a 0 cuando no hay tráfico — pagas solo por las requests que se procesan. El cold start (unos segundos) es aceptable para casos de uso donde la latencia no es crítica. Los Real-time endpoints no escalan a 0 aunque uses auto-scaling (mínimo 1 instancia).',
      },
    ],
  },
  {
    id: 'mla-m6', certId: 'mla', order: 6, title: 'MLOps con SageMaker Pipelines', duration: '65 min',
    description: 'SageMaker Pipelines para automatizar el ciclo de vida ML, Model Registry, aprobación y CI/CD para ML.',
    topics: ['SageMaker Pipelines DAG', 'Pipeline steps (Processing, Training, Evaluation)', 'Model Registry con aprobación manual', 'Trigger desde CodePipeline', 'Model Cards'],
    content: [
      {
        type: 'video', title: 'MLOps con SageMaker Pipelines',
        videoTitle: 'MLOps en AWS — SageMaker Pipelines y Model Registry', videoDuration: '48 min',
        videoDescription: 'Implementa MLOps real: automatiza el pipeline ML completo y establece un proceso de aprobación de modelos antes de producción.',
        videoChapters: [
          { time: '0:00', label: 'MLOps: qué es y por qué importa en producción' },
          { time: '6:00', label: 'SageMaker Pipelines: definir el DAG del workflow ML' },
          { time: '14:00', label: 'Steps: Processing, Training, Evaluation, RegisterModel' },
          { time: '23:00', label: 'Model Registry: versiones, grupos y stage lifecycle' },
          { time: '31:00', label: 'Aprobación manual y deploy condicional a producción' },
          { time: '40:00', label: 'Integrar Pipelines con CodePipeline (CI/CD para ML)' },
        ],
      },
      {
        type: 'code', title: 'SageMaker Pipeline básico',
        language: 'python',
        code: `from sagemaker.workflow.pipeline import Pipeline
from sagemaker.workflow.steps import ProcessingStep, TrainingStep
from sagemaker.workflow.model_step import ModelStep
from sagemaker.workflow.condition_step import ConditionStep
from sagemaker.workflow.conditions import ConditionGreaterThanOrEqualTo

# Paso 1: Preprocesamiento
preprocessing_step = ProcessingStep(
    name="Preprocessing",
    processor=sklearn_processor,
    inputs=[ProcessingInput(source="s3://data/raw/", destination="/opt/ml/processing/input")],
    outputs=[ProcessingOutput(source="/opt/ml/processing/output", destination="s3://data/processed/")]
)

# Paso 2: Entrenamiento
training_step = TrainingStep(
    name="Training",
    estimator=xgb_estimator,
    inputs={"train": TrainingInput(s3_data="s3://data/processed/train/")},
    depends_on=[preprocessing_step]
)

# Paso 3: Evaluar y registrar si accuracy > 0.85
condition = ConditionGreaterThanOrEqualTo(
    left=JsonGet(step=eval_step, property_file=evaluation_report, json_path="accuracy"),
    right=0.85
)
condition_step = ConditionStep(
    name="AccuracyCheck",
    conditions=[condition],
    if_steps=[register_model_step],
    else_steps=[fail_step]
)

pipeline = Pipeline(name="MLPipeline", steps=[preprocessing_step, training_step, condition_step])
pipeline.upsert(role_arn=role)`,
      },
      {
        type: 'quiz', title: 'Quiz: MLOps',
        quizQuestion: 'Un nuevo modelo entrenado tiene accuracy de 89% (mejor que el actual en producción con 85%). ¿Qué ocurre automáticamente en un pipeline MLOps bien configurado con SageMaker?',
        quizOptions: [
          'El modelo reemplaza automáticamente al de producción sin intervención',
          'El pipeline registra el modelo en el Model Registry con estado "PendingManualApproval" para revisión del equipo',
          'El pipeline falla porque hay dos modelos con diferentes accuracies',
          'El modelo anterior se elimina automáticamente del endpoint',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Con SageMaker Pipelines + Model Registry, el nuevo modelo se registra con estado "PendingManualApproval". El equipo de ML revisa las métricas, el reporte de evaluación y el Model Card antes de aprobar el deployment. Solo después de la aprobación manual (o automática si se configura) el modelo se despliega a producción. Esto previene que un modelo defectuoso llegue a producción automáticamente.',
      },
    ],
  },
  {
    id: 'mla-m7', certId: 'mla', order: 7, title: 'Model Monitor y Detección de Drift', duration: '55 min',
    description: 'SageMaker Model Monitor para data drift, model quality, bias drift y explainability monitoring.',
    topics: ['Data quality monitoring', 'Model quality monitoring', 'Bias drift con Clarify', 'Feature attribution drift', 'Alertas y remediation'],
    content: [
      {
        type: 'video', title: 'Model Monitoring con SageMaker',
        videoTitle: 'SageMaker Model Monitor — Detectar Drift en Producción', videoDuration: '40 min',
        videoDescription: 'Monitorea tus modelos en producción: detecta cuando los datos cambian, el modelo degrada o aparece bias inesperado.',
        videoChapters: [
          { time: '0:00', label: 'Por qué los modelos degradan en producción: causas' },
          { time: '5:00', label: 'Data Quality Monitor: detectar drift en features de entrada' },
          { time: '12:00', label: 'Model Quality Monitor: monitorear accuracy en tiempo real' },
          { time: '20:00', label: 'Bias Drift Monitor con SageMaker Clarify' },
          { time: '28:00', label: 'Feature Attribution Drift: cambios en importancia de features' },
          { time: '35:00', label: 'Alertas con CloudWatch y remediación automática' },
        ],
      },
      {
        type: 'keypoints', title: 'Tipos de Drift en Modelos ML',
        points: [
          'Data Drift: la distribución de los features de entrada cambia (ej: nuevos patrones de compra post-COVID)',
          'Concept Drift: la relación entre features y target cambia (ej: lo que predice fraude cambia con el tiempo)',
          'Model Quality Drift: las métricas del modelo degradan al comparar predicciones con ground truth real',
          'Bias Drift: el modelo empieza a discriminar un grupo demográfico que antes no afectaba',
          'SageMaker Model Monitor compara datos actuales con un baseline calculado en el momento del deployment',
          'Alerta → retrain pipeline automático → nuevo modelo → aprobación → deployment (ciclo MLOps completo)',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Model Monitor',
        quizQuestion: 'Un modelo de crédito que funciona bien empieza a rechazar solicitudes de un grupo demográfico específico más que antes, aunque sus perfiles son similares. ¿Qué tipo de monitoring detecta esto?',
        quizOptions: ['Data Quality Monitoring', 'Model Quality Monitoring', 'Bias Drift Monitoring con Clarify', 'Feature Attribution Monitoring'],
        quizCorrectIndex: 2,
        quizExplanation: 'Bias Drift Monitoring con SageMaker Clarify detecta cuando las predicciones del modelo empiezan a mostrar disparidad entre grupos (por edad, género, raza, etc.) que no existía al momento del deployment. Es crítico para modelos de alto impacto como crédito, contratación o diagnóstico médico.',
      },
    ],
  },
  {
    id: 'mla-m8', certId: 'mla', order: 8, title: 'Optimización y Costos en ML Engineering', duration: '50 min',
    description: 'Rightsizing de instancias ML, Inferentia/Trainium, compilation con Neo, Graviton para ML y cost optimization.',
    topics: ['AWS Inferentia para inference', 'AWS Trainium para training', 'SageMaker Neo model compilation', 'Instance selection para ML', 'Spot para training jobs'],
    content: [
      {
        type: 'video', title: 'Optimización y Costos en ML',
        videoTitle: 'AWS ML Cost Optimization — Inferentia, Trainium y Spot', videoDuration: '35 min',
        videoDescription: 'Reduce el costo de tus workloads ML hasta 10x: chips personalizados de AWS, compilación de modelos y Spot Instances para training.',
        videoChapters: [
          { time: '0:00', label: 'Landscape de chips para ML en AWS: CPU, GPU, Inferentia, Trainium' },
          { time: '5:00', label: 'AWS Trainium: hasta 50% más barato que GPU para training' },
          { time: '11:00', label: 'AWS Inferentia: hasta 70% más barato que GPU para inference' },
          { time: '18:00', label: 'SageMaker Neo: compilar modelos para hardware objetivo' },
          { time: '24:00', label: 'Seleccionar la instancia correcta para cada workload' },
          { time: '30:00', label: 'Managed Spot Training: hasta 90% descuento con checkpointing' },
        ],
      },
      {
        type: 'comparison', title: 'Opciones de Cómputo para ML en AWS',
        rows: [
          { feature: 'Tipo', values: ['p3/p4 (GPU NVIDIA)', 'Inferentia2 (inf2)', 'Trainium (trn1)', 'g5 (GPU A10G)'] },
          { feature: 'Uso óptimo', values: ['Training flexible', 'Inference production', 'Training LLMs', 'Training + inference medio'] },
          { feature: 'Costo relativo', values: ['Alto (referencia)', 'Hasta 70% más bajo', 'Hasta 50% más bajo', 'Medio'] },
          { feature: 'Frameworks', values: ['TF, PyTorch, JAX', 'Neuron SDK requerido', 'Neuron SDK requerido', 'TF, PyTorch nativo'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: ML Cost Optimization',
        quizQuestion: 'Tienes un modelo BERT en producción sirviendo 10M requests/día. El costo en instancias p3 (GPU NVIDIA) es muy alto. ¿Qué alternativa más económica ofrece AWS?',
        quizOptions: ['Mover el modelo a CPU (instancias m5 grandes)', 'Usar instancias AWS Inferentia2 (inf2) con SageMaker Neo', 'Reducir el número de réplicas del endpoint', 'Usar Lambda en lugar de SageMaker endpoint'],
        quizCorrectIndex: 1,
        quizExplanation: 'AWS Inferentia2 es hardware de AWS optimizado para inferencia de deep learning con hasta 70% menos costo que GPU equivalentes. SageMaker Neo compila el modelo para el hardware Inferentia. Para modelos en producción con alto tráfico como BERT, Inferentia ofrece el mejor costo/performance. Lambda tiene límites de tiempo y memoria inadecuados para BERT.',
      },
    ],
  },

  // ─── SAP-C02 Modules ─────────────────────────────────────────────────────────
  {
    id: 'sap-m1', certId: 'sap', order: 1, title: 'Arquitecturas Multi-Cuenta con Organizations', duration: '70 min',
    description: 'AWS Organizations, Control Tower, landing zones, SCPs y estrategias de estructura multi-cuenta.',
    topics: ['OU design patterns', 'Control Tower landing zones', 'Account Vending Machine', 'SCP inheritance', 'AWS RAM cross-account sharing'],
    content: [
      {
        type: 'video', title: 'Multi-Account Strategy en AWS',
        videoTitle: 'AWS Organizations & Control Tower — Enterprise Multi-Account', videoDuration: '52 min',
        videoDescription: 'Diseña estrategias multi-cuenta para organizaciones enterprise: estructura de OUs, landing zones automatizadas y governance a escala.',
        videoChapters: [
          { time: '0:00', label: 'Por qué multi-cuenta: aislamiento, facturación y governance' },
          { time: '8:00', label: 'OU design: sandbox, workloads, security, infra' },
          { time: '17:00', label: 'Control Tower: landing zones y Account Factory' },
          { time: '26:00', label: 'SCPs: diseño de guardrails preventivos' },
          { time: '36:00', label: 'AWS RAM: compartir recursos entre cuentas' },
          { time: '44:00', label: 'Billing consolidation y cost allocation a escala' },
        ],
      },
      {
        type: 'keypoints', title: 'OU Design Patterns para Enterprise',
        points: [
          'Root OU: contiene solo la Management Account. SCPs aquí aplican a TODA la organización',
          'Security OU: cuentas de log archive, audit y security tooling (GuardDuty, Security Hub delegated admin)',
          'Infrastructure OU: cuentas de red (Transit Gateway, Direct Connect), servicios compartidos (Active Directory)',
          'Workloads OU: sub-OUs por BU o ambiente (prod/dev/staging). Cada equipo tiene su propia cuenta',
          'Sandbox OU: cuentas con más permisos para experimentación, con SCP que impide costos > $X',
          'Account Factory for Terraform (AFT): crea nuevas cuentas con baseline de seguridad como código',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Multi-Account',
        quizQuestion: 'Una nueva regulación prohíbe almacenar datos de clientes fuera de la UE en TODA la organización. ¿Cuál es la forma más eficiente de hacer esto cumplir?',
        quizOptions: [
          'Avisar por email a todos los equipos para que configuren su región manualmente',
          'SCP en el Root OU que deniegue create/launch de recursos en regiones fuera de eu-* ',
          'AWS Config rule en cada cuenta para detectar recursos fuera de la UE',
          'IAM policies en cada cuenta que restrinjan regiones',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'SCP en el Root OU aplica a TODAS las cuentas de la organización automáticamente, incluyendo las nuevas. Una SCP con Condition: "aws:RequestedRegion" != "eu-*" impide crear recursos fuera de la UE en toda la organización con una sola política. SCPs son la única forma de garantizar cumplimiento que ni los administradores de cuenta pueden evadir.',
      },
    ],
  },
  {
    id: 'sap-m2', certId: 'sap', order: 2, title: 'Networking Avanzado para Arquitectos', duration: '75 min',
    description: 'Transit Gateway, Direct Connect, PrivateLink a escala, VPN avanzado y redes híbridas enterprise.',
    topics: ['Transit Gateway hub-and-spoke', 'Direct Connect + VPN failover', 'PrivateLink service endpoints', 'Network segmentation', 'BGP routing policies'],
    content: [
      {
        type: 'video', title: 'Enterprise Networking en AWS',
        videoTitle: 'AWS Enterprise Networking — Transit Gateway, Direct Connect y PrivateLink', videoDuration: '58 min',
        videoDescription: 'Diseña redes enterprise en AWS: conectividad híbrida con Direct Connect, transit routing con TGW y servicios privados con PrivateLink.',
        videoChapters: [
          { time: '0:00', label: 'Evolución del networking: de VPC peering a TGW' },
          { time: '8:00', label: 'Transit Gateway: hub-and-spoke para decenas de VPCs' },
          { time: '18:00', label: 'TGW route tables: segmentación y aislamiento' },
          { time: '28:00', label: 'Direct Connect: tipos de conexión y casos de uso' },
          { time: '38:00', label: 'Direct Connect + VPN: redundancia y failover' },
          { time: '48:00', label: 'PrivateLink: exponer servicios cross-account sin VPC peering' },
        ],
      },
      {
        type: 'comparison', title: 'Opciones de Conectividad Híbrida',
        rows: [
          { feature: 'Opción', values: ['Site-to-Site VPN', 'Direct Connect Standard', 'Direct Connect + BGP'] },
          { feature: 'Tipo de conexión', values: ['Pública (internet cifrado)', 'Privada (fibra dedicada)', 'Privada con routing BGP'] },
          { feature: 'Bandwidth', values: ['Hasta 1.25Gbps', '1Gbps - 100Gbps', 'Igual que DX'] },
          { feature: 'Latencia', values: ['Variable (internet)', 'Consistente y baja', 'Mínima y consistente'] },
          { feature: 'Setup time', values: ['Minutos', 'Semanas-meses', 'Semanas-meses + BGP config'] },
          { feature: 'Ideal para', values: ['Backup, pequeña empresa', 'Producción enterprise', 'Multi-VIF enterprise'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Enterprise Networking',
        quizQuestion: 'Una empresa tiene 50 VPCs en 3 regiones. Necesita que todas puedan comunicarse entre sí y con su datacenter on-premises. ¿Cuál es la arquitectura más escalable?',
        quizOptions: [
          'VPC Peering entre cada par de VPCs (1225 peerings)',
          'Transit Gateway en cada región + peering entre TGWs + Direct Connect al TGW central',
          'Una VPC gigante con subnets para cada equipo',
          'VPN Site-to-Site desde cada VPC al datacenter',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'VPC Peering no escala: 50 VPCs = 1225 conexiones peering que gestionar. Transit Gateway (TGW) usa modelo hub-and-spoke: cada VPC se conecta solo al TGW regional (50 attachments). Los 3 TGWs se conectan entre sí (3 inter-region peerings). Direct Connect se conecta al TGW central. Total: manejable y con routing centralizado.',
      },
    ],
  },
  {
    id: 'sap-m3', certId: 'sap', order: 3, title: 'Estrategias de Migración Enterprise', duration: '70 min',
    description: 'Migration Hub, Application Discovery, DMS avanzado, Snow Family y estrategias de portfolio migration.',
    topics: ['AWS Migration Hub', 'Application Discovery Service agentless/agent', 'Database Migration Service (DMS) CDC', 'MGN Application Migration Service', 'TCO analysis'],
    content: [
      {
        type: 'video', title: 'Migración Enterprise a AWS',
        videoTitle: 'AWS Migration — De On-Premises a Cloud a Escala Enterprise', videoDuration: '55 min',
        videoDescription: 'Planifica y ejecuta migraciones enterprise complejas: descubrimiento de aplicaciones, migración de bases de datos con CDC y análisis TCO.',
        videoChapters: [
          { time: '0:00', label: 'Marco de migración: Assess, Mobilize, Migrate & Modernize' },
          { time: '8:00', label: 'Application Discovery Service: inventariar sin downtime' },
          { time: '16:00', label: 'AWS Migration Hub: visibilidad central de la migración' },
          { time: '24:00', label: 'AWS MGN: Lift & Shift sin reconfigurar servidores' },
          { time: '33:00', label: 'DMS con CDC: migrar BD con mínimo downtime' },
          { time: '44:00', label: 'Snow Family para migración masiva de datos' },
        ],
      },
      {
        type: 'keypoints', title: 'DMS Change Data Capture (CDC) para Migración',
        points: [
          'CDC replica cambios en tiempo real desde la BD origen a destino, minimizando el downtime de cutover',
          'Full load + CDC: primero migra datos existentes (full load), luego replica cambios continuamente',
          'Cutover: cuando replication lag → 0, hacer el switch. Downtime de minutos vs horas/días',
          'Schema Conversion Tool (SCT): convierte esquemas entre engines diferentes (Oracle → Aurora PostgreSQL)',
          'DMS soporta: Oracle, SQL Server, MySQL, PostgreSQL, MongoDB, Cassandra y más como source',
          'Heterogeneous migration (Oracle→PostgreSQL): SCT primero (conversión de código), luego DMS (datos)',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Migración',
        quizQuestion: 'Una empresa necesita migrar una BD Oracle de 10TB a Aurora PostgreSQL con máximo 30 minutos de downtime. ¿Cuál es el proceso correcto?',
        quizOptions: [
          'Export de Oracle → Import a Aurora (muchas horas de downtime)',
          'AWS Database Migration Service con full load primero, luego CDC para sincronización continua, cutover cuando lag = 0',
          'AWS Snow Family para mover los 10TB físicamente',
          'CloudEndure Database Migration con snapshot automático',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'DMS con Full Load + CDC: 1) Inicia full load de los 10TB (puede tardar horas, BD sigue funcionando). 2) Mientras, CDC replica todos los cambios que ocurren durante la migración. 3) Cuando el replication lag llega a 0 (DMS está al día), cutover → apagar Oracle, switch de conexiones a Aurora. Downtime < 30 minutos.',
      },
    ],
  },
  {
    id: 'sap-m4', certId: 'sap', order: 4, title: 'Serverless a Escala y Microservicios', duration: '70 min',
    description: 'Arquitecturas serverless avanzadas, Step Functions Express, Lambda SnapStart, API Gateway avanzado y service mesh.',
    topics: ['Lambda SnapStart para Java', 'Step Functions Express Workflows', 'API Gateway VPC Link', 'Event-driven microservices', 'Service mesh con App Mesh'],
    content: [
      {
        type: 'video', title: 'Serverless Enterprise en AWS',
        videoTitle: 'Enterprise Serverless — Lambda, Step Functions y Event-Driven Patterns', videoDuration: '50 min',
        videoDescription: 'Construye arquitecturas serverless enterprise: optimiza Lambda para Java, orquesta microservicios con Step Functions y diseña patrones event-driven.',
        videoChapters: [
          { time: '0:00', label: 'Serverless a escala: desafíos y patrones de solución' },
          { time: '7:00', label: 'Lambda SnapStart: elimina cold starts en Java 11+' },
          { time: '14:00', label: 'Step Functions Express: 100K+ executions/segundo' },
          { time: '22:00', label: 'Patterns event-driven: Saga, Outbox, CQRS con AWS' },
          { time: '32:00', label: 'API Gateway VPC Link: exponer servicios privados' },
          { time: '42:00', label: 'AWS App Mesh: service mesh para microservicios en ECS/EKS' },
        ],
      },
      {
        type: 'comparison', title: 'Step Functions Standard vs Express',
        rows: [
          { feature: 'Tipo', values: ['Standard Workflows', 'Express Workflows'] },
          { feature: 'Duración max', values: ['1 año', '5 minutos'] },
          { feature: 'Throughput', values: ['2000 executions/seg', '100,000+ executions/seg'] },
          { feature: 'Costo', values: ['Por state transition', 'Por duración + executions (más barato)'] },
          { feature: 'Garantía ejecución', values: ['Exactly-once', 'At-least-once'] },
          { feature: 'Ideal para', values: ['Workflows de negocio largos, aprobaciones', 'Procesamiento IoT, streaming, microservicios'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Serverless Avanzado',
        quizQuestion: 'Un sistema IoT procesa 50,000 eventos por segundo con pequeñas transformaciones y escritura a DynamoDB. ¿Qué orquestador usar?',
        quizOptions: [
          'Step Functions Standard Workflows (confiables y auditables)',
          'Step Functions Express Workflows (alto throughput, bajo costo)',
          'Lambda directamente sin orquestación',
          'SQS + Lambda con concurrencia reservada',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Step Functions Express Workflows soporta 100K+ ejecuciones/segundo y cobra por duración (no por transición de estado), haciéndolo ideal y económico para high-throughput IoT. Standard Workflows tiene límite de 2000 exec/seg y cobraría demasiado por transición para 50K eventos/seg.',
      },
    ],
  },
  {
    id: 'sap-m5', certId: 'sap', order: 5, title: 'Bases de Datos Avanzadas y Analytics', duration: '65 min',
    description: 'Elegir la BD correcta para cada caso, Aurora Serverless v2, DynamoDB advanced, Redshift y patrones CQRS.',
    topics: ['Database selection criteria', 'Aurora Global Database', 'DynamoDB Global Tables', 'Redshift Spectrum', 'CQRS y event sourcing'],
    content: [
      {
        type: 'video', title: 'Advanced Database Architecture',
        videoTitle: 'AWS Database Selection — Guía del Arquitecto Solutions Architect Pro', videoDuration: '52 min',
        videoDescription: 'Domina la selección de bases de datos AWS: criteria de decisión, patterns avanzados y arquitecturas de datos a escala enterprise.',
        videoChapters: [
          { time: '0:00', label: 'Criteria para selección de BD: acceso, escala, consistencia, costo' },
          { time: '8:00', label: 'Aurora Serverless v2: escala a fracciones de ACU' },
          { time: '15:00', label: 'DynamoDB Global Tables: multi-master multi-región' },
          { time: '23:00', label: 'Neptune para grafos: fraud detection y knowledge graphs' },
          { time: '31:00', label: 'Redshift Spectrum: data lake + warehouse unificado' },
          { time: '42:00', label: 'CQRS con DynamoDB + ElastiCache + Redshift' },
        ],
      },
      {
        type: 'comparison', title: 'Cuándo Usar Cada BD AWS',
        rows: [
          { feature: 'BD', values: ['RDS/Aurora', 'DynamoDB', 'ElastiCache', 'Neptune', 'Redshift'] },
          { feature: 'Modelo', values: ['Relacional (SQL)', 'NoSQL key-value/doc', 'In-memory caché', 'Grafos', 'SQL columnar OLAP'] },
          { feature: 'Consistencia', values: ['ACID completo', 'Eventual/strong', 'Eventual', 'ACID transaccional', 'Eventual (OLAP)'] },
          { feature: 'Latencia', values: ['Milisegundos', 'Single-digit ms', 'Microsegundos', 'Milisegundos', 'Segundos (analytics)'] },
          { feature: 'Escala', values: ['Vertical + Aurora 15 RR', 'Horizontal ilimitada', 'Cluster', 'Vertical + read replicas', 'Petabytes'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Database Architecture',
        quizQuestion: 'Una app de redes sociales necesita: 1) guardad posts (escritura muy alta), 2) recomendar amigos por conexiones en común (consultas de grafo), 3) analytics de engagement. ¿Cuál es la combinación correcta?',
        quizOptions: [
          'Solo PostgreSQL en Aurora para todos los casos',
          'DynamoDB (posts) + Amazon Neptune (grafo social) + Redshift (analytics)',
          'MongoDB en EC2 para todo porque soporta documentos, grafos y analytics',
          'DynamoDB para todo con índices secundarios globales',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Polyglot persistence: DynamoDB para posts (escritura alta, NoSQL escala bien). Neptune para el grafo social — las relaciones de amistad son naturalmente un grafo y las queries "amigos en común" son 100x más eficientes en Neptune que en SQL. Redshift para analytics de engagement con datos históricos. Cada BD hace lo que mejor sabe hacer.',
      },
    ],
  },
  {
    id: 'sap-m6', certId: 'sap', order: 6, title: 'Cost Control a Escala Enterprise', duration: '60 min',
    description: 'Billing consolidation, cost allocation avanzada, Reserved Instance portfolio, Savings Plans y FinOps.',
    topics: ['Consolidated billing', 'Cost allocation tags policy', 'RI portfolio management', 'Savings Plans strategies', 'Budgets con acciones automáticas'],
    content: [
      {
        type: 'video', title: 'Enterprise FinOps en AWS',
        videoTitle: 'AWS Cost Management Enterprise — FinOps a Escala', videoDuration: '45 min',
        videoDescription: 'Implementa FinOps en organizaciones enterprise: desde billing consolidado hasta automatización de respuesta a desvíos de presupuesto.',
        videoChapters: [
          { time: '0:00', label: 'FinOps: cultura, visibilidad y optimización de costos cloud' },
          { time: '6:00', label: 'Consolidated billing: ventajas de volumen y RI sharing' },
          { time: '13:00', label: 'Cost Allocation Tags: atribuir costos por equipo/proyecto' },
          { time: '20:00', label: 'RI portfolio: estrategia de Reserved Instances cross-account' },
          { time: '28:00', label: 'Savings Plans: compute, EC2 instance y SageMaker' },
          { time: '37:00', label: 'Budgets Actions: respuesta automática a overspend' },
        ],
      },
      {
        type: 'keypoints', title: 'Estrategias de Reserved Instances en Organizations',
        points: [
          'Consolidated billing comparte RI y Savings Plans automáticamente entre todas las cuentas de la OU',
          'RI de la management account se aplica a cualquier cuenta member que use el mismo tipo de instancia',
          'Convertible RIs ofrecen flexibilidad de cambiar familia, OS o tenancy — ideal para organizaciones con carga variable',
          'RI Marketplace: vende RIs de 1 o 3 años que ya no necesitas si cambias tu arquitectura',
          'Savings Plans Compute cubren EC2, Lambda y Fargate — más flexible que RIs de instancia específica',
          'Cost Anomaly Detection: ML detecta gasto inusual y alerta antes de que el presupuesto explote',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Enterprise Cost',
        quizQuestion: 'Una empresa tiene 50 cuentas AWS en Organizations. Un equipo no tagea sus recursos. ¿Cómo forzar el tagging sin rechazar sus deployments?',
        quizOptions: [
          'SCP que deniegue crear recursos sin tags',
          'AWS Config rule "required-tags" con auto-remediation que añade tags por defecto y alerta',
          'Email mensual al equipo recordándoles que tageen',
          'CloudFormation StackSets que apliquen tags automáticamente',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'AWS Config rule "required-tags" detecta recursos sin los tags requeridos y puede auto-remediar (añadir un tag default como "Team=Unknown") sin interrumpir operaciones. También genera findings en Security Hub para visibilidad. SCP que deniegue recursos sin tags rompería los deployments existentes de CI/CD — demasiado disruptivo para empezar.',
      },
    ],
  },
  {
    id: 'sap-m7', certId: 'sap', order: 7, title: 'Security Architecture Avanzado', duration: '70 min',
    description: 'Zero Trust en AWS, seguridad en Organizations, Detective investigations y security automation avanzado.',
    topics: ['Zero Trust architecture', 'IAM Identity Center (SSO) federation', 'Security Lake y SIEM integration', 'Automated remediation patterns', 'Security Hub custom actions'],
    content: [
      {
        type: 'video', title: 'Security Architecture Pro',
        videoTitle: 'AWS Security Architecture — Zero Trust y Automatización Avanzada', videoDuration: '55 min',
        videoDescription: 'Diseña arquitecturas de seguridad enterprise: Zero Trust, SSO federado para miles de usuarios y automatización completa de respuesta a amenazas.',
        videoChapters: [
          { time: '0:00', label: 'Zero Trust en AWS: principios y servicios que lo implementan' },
          { time: '8:00', label: 'IAM Identity Center: SSO para organizaciones multi-cuenta' },
          { time: '17:00', label: 'Security Lake: OCSF y integración con SIEM de terceros' },
          { time: '26:00', label: 'Amazon Detective: investigar incidentes con ML' },
          { time: '35:00', label: 'Security Hub custom actions + EventBridge automations' },
          { time: '45:00', label: 'Well-Architected Security Review process' },
        ],
      },
      {
        type: 'keypoints', title: 'Zero Trust Architecture Principles en AWS',
        points: [
          '"Never trust, always verify": verifica identidad en cada request, no solo al entrar a la red',
          'AWS IAM implementa ZT: cada llamada API requiere autenticación + autorización, sin importar origen',
          'VPC en ZT: segmenta con Security Groups por servicio, no por zona de red',
          'PrivateLink: servicios se exponen sin necesidad de acceso de red general (ZT para servicios)',
          'IAM Identity Center + MFA obligatorio: verifica al humano en cada sesión, no solo al dispositivo',
          'CloudTrail + GuardDuty + Security Hub: monitoreo continuo (assume breach — siempre hay amenazas activas)',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Security Architecture',
        quizQuestion: 'Un arquitecto pro necesita que un desarrollador acceda a una instancia RDS en producción para debugging urgente sin credenciales de BD permanentes. ¿Cuál es el patrón más seguro?',
        quizOptions: [
          'Compartir las credenciales de RDS temporalmente por Slack',
          'IAM Database Authentication: el desarrollador asume un IAM Role temporal que genera un token RDS válido por 15 minutos',
          'Crear un usuario de BD temporal y eliminarlo después',
          'SSH a la instancia EC2 de la app y acceder desde ahí',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'RDS IAM Authentication: el desarrollador asume un Role (con MFA requerido) que le permite llamar a generate-db-auth-token. El token IAM generado es válido solo 15 minutos y se usa como contraseña de BD. No hay credenciales permanentes, hay auditoría completa en CloudTrail, y el acceso expira automáticamente — Zero Trust para acceso a BD.',
      },
    ],
  },
  {
    id: 'sap-m8', certId: 'sap', order: 8, title: 'Disaster Recovery y Business Continuity Avanzado', duration: '65 min',
    description: 'DR multi-región con Aurora Global, Route 53 ARC, Elastic DR, testing de DR y game days.',
    topics: ['Route 53 Application Recovery Controller', 'Aurora Global Database managed failover', 'AWS Elastic Disaster Recovery', 'DR Testing automation', 'RTO/RPO para SAP exam'],
    content: [
      {
        type: 'video', title: 'Enterprise Disaster Recovery en AWS',
        videoTitle: 'AWS DR Avanzado — Route 53 ARC, Aurora Global y Elastic DRS', videoDuration: '48 min',
        videoDescription: 'Implementa DR enterprise de nivel SAP Pro: failover controlado con Route 53 ARC, bases de datos globales y pruebas automatizadas de resiliencia.',
        videoChapters: [
          { time: '0:00', label: 'DR enterprise: objetivos, compliance y arquitectura' },
          { time: '7:00', label: 'Route 53 ARC: control de failover con readiness checks' },
          { time: '15:00', label: 'Aurora Global Database: managed failover < 1 minuto' },
          { time: '23:00', label: 'AWS Elastic Disaster Recovery (DRS): migrar + proteger servidores' },
          { time: '32:00', label: 'DR automation con Step Functions y Lambda' },
          { time: '40:00', label: 'Game days: probar DR en producción con chaos engineering' },
        ],
      },
      {
        type: 'comparison', title: 'Estrategias DR por Criticidad y Presupuesto',
        rows: [
          { feature: 'Estrategia', values: ['Backup & Restore', 'Pilot Light', 'Warm Standby', 'Multi-Site Active-Active'] },
          { feature: 'RTO típico', values: ['Horas', '< 30 min', '< 5 min', '< 1 min (failover)'] },
          { feature: 'RPO típico', values: ['Horas', 'Minutos', 'Segundos-Minutos', 'Segundos'] },
          { feature: 'Costo mensual', values: ['Mínimo (solo storage)', 'Bajo (infra pequeña siempre activa)', 'Medio', 'Alto (2x infra)'] },
          { feature: 'Servicio AWS clave', values: ['AWS Backup + DRS', 'Pilot Light + Route 53 Failover', 'Aurora Read Replica cross-region', 'Aurora Global + DynamoDB Global Tables + Route 53 ARC'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: DR Pro',
        quizQuestion: 'Route 53 Application Recovery Controller (ARC) Readiness Checks verifica que tu región de DR esté lista ANTES de hacer failover. ¿Qué verifica exactamente?',
        quizOptions: [
          'Solo verifica que las instancias EC2 en DR están encendidas',
          'Verifica que los recursos críticos (EC2, RDS, ELB, ASG) en la región DR tienen suficiente capacidad y configuración correcta para recibir el tráfico de producción',
          'Solo comprueba el estado de Route 53 health checks',
          'Verifica que el backup de S3 es reciente',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'ARC Readiness Checks verifica proactivamente que TODOS los recursos en tu región de DR están listos: capacidad de EC2 suficiente, RDS replication lag aceptable, ELB configurado, ASG límites correctos, etc. El objetivo es detectar "the DR is not ready" ANTES de la crisis, no durante el failover de emergencia.',
      },
    ],
  },

  // ─── ANS-C01 Modules ─────────────────────────────────────────────────────────
  {
    id: 'ans-m1', certId: 'ans', order: 1, title: 'VPC Avanzado y Diseño de Redes', duration: '70 min',
    description: 'Diseño avanzado de VPC: IPAM, VPC sharing, IPv6, Bring Your Own IP y arquitecturas multi-VPC.',
    topics: ['AWS IPAM', 'VPC Sharing con RAM', 'IPv6 en VPC', 'BYOIP (Bring Your Own IP)', 'VPC Design patterns'],
    content: [
      {
        type: 'video', title: 'VPC Avanzado para Networking Specialists',
        videoTitle: 'AWS VPC Advanced Design — IPAM, IPv6 y Architecture Patterns', videoDuration: '52 min',
        videoDescription: 'Domina el diseño avanzado de redes AWS: gestión de IPs a escala, IPv6, compartición de VPCs y arquitecturas para organizations complejas.',
        videoChapters: [
          { time: '0:00', label: 'Principios de diseño de VPC a escala enterprise' },
          { time: '7:00', label: 'AWS IPAM: gestión centralizada de direcciones IP' },
          { time: '15:00', label: 'VPC Sharing con Resource Access Manager' },
          { time: '23:00', label: 'IPv6 en VPC: dual-stack y egress-only IGW' },
          { time: '33:00', label: 'BYOIP: traer tus propias IPs públicas a AWS' },
          { time: '43:00', label: 'VPC design patterns: hub-spoke, flat, híbrido' },
        ],
      },
      {
        type: 'comparison', title: 'VPC Sharing vs VPC Peering vs Transit Gateway',
        rows: [
          { feature: 'Opción', values: ['VPC Peering', 'VPC Sharing (RAM)', 'Transit Gateway'] },
          { feature: 'Transitividad', values: ['No transitivo', 'Recursos en misma VPC', 'Sí (routing centralizado)'] },
          { feature: 'Escala', values: ['Máximo 125 peerings/VPC', 'Múltiples cuentas, 1 VPC', 'Miles de attachments'] },
          { feature: 'Costo', values: ['Solo por datos transferidos', 'Sin costo adicional de red', 'Por attachment + datos'] },
          { feature: 'Ideal para', values: ['2-5 VPCs', 'Múltiples cuentas, mismo espacio red', 'Decenas+ de VPCs'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: VPC Design',
        quizQuestion: 'Una empresa quiere que 20 equipos (cuentas AWS) usen subnets en una VPC centralizada sin que cada equipo necesite gestionar su propia VPC. ¿Qué usar?',
        quizOptions: ['VPC Peering entre la cuenta central y cada equipo', 'Transit Gateway con VPCs individuales', 'VPC Sharing con AWS Resource Access Manager', 'Direct Connect privado para cada cuenta'],
        quizCorrectIndex: 2,
        quizExplanation: 'VPC Sharing via RAM permite que una cuenta "owner" comparta subnets específicas de su VPC con otras cuentas "participant". Los equipos despliegan recursos en las subnets compartidas sin gestionar su propia VPC. Comparten la misma red sin overhead de peering ni de TGW. Ideal para centralizar el networking en una cuenta de infraestructura.',
      },
    ],
  },
  {
    id: 'ans-m2', certId: 'ans', order: 2, title: 'Transit Gateway Avanzado', duration: '70 min',
    description: 'TGW route tables, network segmentation, inter-region peering, TGW Connect y multicast.',
    topics: ['TGW route tables y RT associations', 'Network segmentation con TGW', 'TGW inter-region peering', 'TGW Connect (GRE tunnels)', 'TGW multicast'],
    content: [
      {
        type: 'video', title: 'AWS Transit Gateway Mastery',
        videoTitle: 'Transit Gateway Avanzado — Segmentación, Peering y Connect', videoDuration: '55 min',
        videoDescription: 'Diseña topologías de red complejas con Transit Gateway: segmentación de tráfico, peering multi-región y conexión con dispositivos GRE.',
        videoChapters: [
          { time: '0:00', label: 'TGW route tables: el corazón del routing en TGW' },
          { time: '8:00', label: 'Network segmentation: aislar prod de dev via TGW' },
          { time: '17:00', label: 'Shared services VPC con TGW' },
          { time: '24:00', label: 'TGW inter-region peering: conectar regiones' },
          { time: '33:00', label: 'TGW Connect: terminales SD-WAN via GRE + BGP' },
          { time: '44:00', label: 'TGW multicast para video streaming y finanzas' },
        ],
      },
      {
        type: 'keypoints', title: 'TGW Route Tables: Segmentación de Red',
        points: [
          'Cada attachment (VPC/VPN/DX/Connect) se asocia a una route table y opcionalmente propaga rutas a otras',
          'Para aislar prod de dev: crear 2 route tables. Prod RT no tiene rutas a Dev VPCs y viceversa',
          'Shared Services VPC (DNS, Active Directory): asociada a ambas RTs para que todos puedan acceder',
          'Inspection VPC pattern: todo el tráfico east-west pasa por Inspection VPC (Network Firewall) via TGW',
          'Propagation: los attachments propagan sus CIDRs automáticamente a las route tables configuradas',
          'Static routes: útiles para rutas default (0.0.0.0/0) hacia una Inspection VPC o Internet-facing VPC',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: TGW',
        quizQuestion: 'Quieres que todo el tráfico entre VPCs pase por un Network Firewall central para inspección antes de llegar a destino. ¿Cómo se llama este patrón y qué requiere en TGW?',
        quizOptions: [
          'VPC Peering con Network Firewall en el medio — no requiere TGW',
          'Inspection VPC pattern: ruta default en TGW RT apunta a Inspection VPC con Network Firewall, con appliance mode habilitado',
          'Security Groups centralizados en lugar de Network Firewall',
          'No es posible inspeccionar tráfico east-west entre VPCs en AWS',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Inspection VPC pattern con TGW: 1) Todas las VPCs de carga tienen ruta default (0.0.0.0/0) apuntando al TGW. 2) TGW route table envía ese tráfico a la Inspection VPC (tiene Network Firewall). 3) Network Firewall inspecciona y reenvía. IMPORTANTE: habilitar "Appliance Mode" en el attachment de la Inspection VPC para mantener la simetría del tráfico (mismo AZ para entrada y salida).',
      },
    ],
  },
  {
    id: 'ans-m3', certId: 'ans', order: 3, title: 'Direct Connect y Conectividad Híbrida', duration: '75 min',
    description: 'Direct Connect Gateway, hosted vs dedicated connections, LAG, MACsec y failover con VPN.',
    topics: ['Direct Connect Gateway (DXGW)', 'Dedicated vs Hosted connections', 'Link Aggregation Group (LAG)', 'MACsec encryption', 'DX + VPN failover'],
    content: [
      {
        type: 'video', title: 'AWS Direct Connect Mastery',
        videoTitle: 'AWS Direct Connect — Conectividad Privada Enterprise Avanzada', videoDuration: '58 min',
        videoDescription: 'Domina Direct Connect para conectividad enterprise: Gateway para multi-región, LAG para alta disponibilidad y MACsec para cifrado a nivel de enlace.',
        videoChapters: [
          { time: '0:00', label: 'Direct Connect arquitectura: DX location, VIF types' },
          { time: '8:00', label: 'Private VIF vs Public VIF vs Transit VIF' },
          { time: '16:00', label: 'Direct Connect Gateway: conectar on-prem a múltiples regiones' },
          { time: '24:00', label: 'Link Aggregation Group (LAG): redundancia y ancho de banda' },
          { time: '33:00', label: 'MACsec: cifrado a nivel de enlace físico (L2)' },
          { time: '44:00', label: 'DX + VPN: arquitectura de failover redundante' },
        ],
      },
      {
        type: 'comparison', title: 'Direct Connect: Hosted vs Dedicated Connection',
        rows: [
          { feature: 'Tipo', values: ['Hosted Connection', 'Dedicated Connection'] },
          { feature: 'Velocidades', values: ['50Mbps - 10Gbps', '1Gbps, 10Gbps, 100Gbps'] },
          { feature: 'Aprovisionamiento', values: ['Días (a través de partner)', 'Semanas-meses (desde AWS)'] },
          { feature: 'MACsec', values: ['No disponible', 'Sí (en 10G y 100G)'] },
          { feature: 'LAG support', values: ['No', 'Sí'] },
          { feature: 'Ideal para', values: ['Menos de 1G, flexibilidad', 'Alta velocidad, compliance, MACsec'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Direct Connect',
        quizQuestion: 'Una empresa necesita conectar su datacenter on-premises a múltiples regiones AWS (us-east-1, eu-west-1, ap-southeast-1) con una sola conexión Direct Connect física. ¿Qué usa?',
        quizOptions: ['3 conexiones Direct Connect separadas, una por región', 'Direct Connect Gateway con Transit VIF y Transit Gateway en cada región', 'VPC Peering entre regiones desde la conexión DX', 'AWS Outposts en el datacenter'],
        quizCorrectIndex: 1,
        quizExplanation: 'Direct Connect Gateway (DXGW) permite que UNA conexión Direct Connect acceda a múltiples regiones AWS. Se configura un Transit VIF (requiere TGW) o Private VIFs. Con DX Gateway, el tráfico desde on-prem puede alcanzar VPCs en us-east-1, eu-west-1 y ap-southeast-1 con una sola conexión física y contrato.',
      },
    ],
  },
  {
    id: 'ans-m4', certId: 'ans', order: 4, title: 'DNS Avanzado con Route 53', duration: '65 min',
    description: 'Route 53 Resolver, Private Hosted Zones, DNS Firewall, DNSSEC y DNS híbrido on-premises.',
    topics: ['Route 53 Resolver inbound/outbound', 'Private Hosted Zones cross-account', 'Route 53 DNS Firewall', 'DNSSEC', 'Hybrid DNS architecture'],
    content: [
      {
        type: 'video', title: 'Route 53 DNS Avanzado',
        videoTitle: 'Route 53 Advanced — Resolver, DNS Firewall y Hybrid DNS', videoDuration: '48 min',
        videoDescription: 'Domina DNS en AWS: resolución híbrida entre on-premises y AWS, DNS Firewall para bloquear dominios maliciosos y DNSSEC para integridad.',
        videoChapters: [
          { time: '0:00', label: 'DNS en AWS: Route 53 resolver y VPC +2 resolver' },
          { time: '6:00', label: 'Route 53 Resolver Inbound: DNS desde on-prem a AWS' },
          { time: '13:00', label: 'Route 53 Resolver Outbound: DNS desde AWS a on-prem' },
          { time: '20:00', label: 'Private Hosted Zones: DNS privado multi-VPC y multi-cuenta' },
          { time: '28:00', label: 'Route 53 DNS Firewall: bloquear dominios maliciosos' },
          { time: '38:00', label: 'DNSSEC: firmar zonas para prevenir DNS spoofing' },
        ],
      },
      {
        type: 'keypoints', title: 'Hybrid DNS: Resolución Bidireccional',
        points: [
          'Inbound Resolver Endpoint: permite que servidores on-premises resuelvan nombres AWS (*.aws.internal)',
          'Outbound Resolver Endpoint + Rules: permite que recursos en VPC resuelvan nombres on-premises (*.corp.internal)',
          'Forwarding Rules: "si el dominio es *.corp.com, reenvía la query a estos servidores DNS on-premises"',
          'RAM sharing: comparte los Resolver Rules con otras VPCs y cuentas de la organización',
          'PHZ (Private Hosted Zone): crear zonas privadas que solo se resuelven dentro de las VPCs asociadas',
          'PHZ cross-account: asociar una PHZ de la cuenta A a una VPC de la cuenta B usando CLI (no consola)',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: DNS Híbrido',
        quizQuestion: 'Instancias EC2 en tu VPC necesitan resolver "db.internal.corp.com" que apunta a servidores en tu datacenter on-premises. ¿Qué configurar?',
        quizOptions: [
          'Crear un registro Route 53 en una Public Hosted Zone para db.internal.corp.com',
          'Route 53 Resolver Outbound Endpoint con Forwarding Rule para internal.corp.com → DNS servers on-prem',
          'Route 53 Resolver Inbound Endpoint para que on-prem resuelva AWS',
          'Cambiar el servidor DNS de las instancias EC2 al DNS de on-premises',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Outbound Resolver Endpoint + Forwarding Rule: cuando EC2 consulta *.internal.corp.com, el resolver de la VPC detecta la Forwarding Rule y reenvía la query al servidor DNS on-premises (via DX o VPN) en lugar de intentar resolverlo en AWS. El Inbound Endpoint es para el flujo inverso (on-prem → AWS).',
      },
    ],
  },
  {
    id: 'ans-m5', certId: 'ans', order: 5, title: 'BGP Routing y Protocolos de Red', duration: '70 min',
    description: 'BGP avanzado con Direct Connect, MED y AS-PATH prepending, route filtering y políticas de routing.',
    topics: ['BGP en Direct Connect', 'AS-PATH prepending', 'MED (Multi-Exit Discriminator)', 'BGP communities en AWS', 'Route filters y prefix lists'],
    content: [
      {
        type: 'video', title: 'BGP Avanzado en AWS',
        videoTitle: 'BGP con AWS Direct Connect — Routing Policies y Traffic Engineering', videoDuration: '52 min',
        videoDescription: 'Domina BGP en AWS: controla el flujo de tráfico entre on-premises y AWS usando AS-PATH, MED y communities de AWS para routing preciso.',
        videoChapters: [
          { time: '0:00', label: 'BGP basics: AS, prefixes, attributes y best path selection' },
          { time: '8:00', label: 'BGP en Direct Connect: Private VIF y VGW/TGW' },
          { time: '16:00', label: 'Inbound traffic control: MED para preferir un enlace' },
          { time: '25:00', label: 'Outbound traffic control: AS-PATH prepending' },
          { time: '34:00', label: 'BGP communities de AWS: 7224:8100, 7224:9300, etc.' },
          { time: '44:00', label: 'Route filtering con prefix-list en VGW' },
        ],
      },
      {
        type: 'keypoints', title: 'BGP Communities de AWS con Direct Connect',
        points: [
          '7224:8100 — Anuncia rutas para la región AWS local (solo esta región)',
          '7224:8200 — Anuncia rutas para todas las regiones del continente',
          '7224:9300 — Anuncia rutas globalmente (todas las regiones de AWS)',
          'Usar communities para controlar qué regiones anuncias desde on-prem via tu DX',
          'NO Origin: AWS retira el prefijo del anuncio BGP completamente en esa dirección',
          'MED más bajo = preferido: si tienes 2 DX, pon MED más bajo en el principal para preferirlo',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: BGP',
        quizQuestion: 'Tienes dos conexiones Direct Connect a AWS (activo-pasivo). Quieres que todo el tráfico saliente de AWS use DX-1 y DX-2 solo como failover. ¿Qué técnica BGP usar?',
        quizOptions: [
          'Configurar ECMP (Equal Cost Multi-Path) en ambas conexiones',
          'AS-PATH prepending: añadir AS números extra al anuncio de DX-2 para que AWS lo prefiera menos',
          'MED más alto en DX-1 para que AWS prefiera DX-2',
          'Deshabilitar DX-2 hasta que DX-1 falle',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Para tráfico SALIENTE de AWS hacia on-premises (outbound de AWS): AWS elige el path usando BGP best path selection. AS-PATH prepending en DX-2 (añadir tu AS varias veces: tu_AS tu_AS tu_AS) hace que ese path parezca más largo/peor, así AWS prefiere DX-1 con AS-PATH más corto para enviar tráfico de vuelta.',
      },
    ],
  },
  {
    id: 'ans-m6', certId: 'ans', order: 6, title: 'Network Security Avanzado', duration: '65 min',
    description: 'AWS Network Firewall reglas avanzadas, Firewall Manager multi-cuenta, Shield Advanced y traffic inspection.',
    topics: ['Network Firewall stateful rules', 'Domain list rules', 'Firewall Manager policies', 'Shield Advanced DRT', 'Traffic Mirroring forense'],
    content: [
      {
        type: 'video', title: 'Advanced Network Security en AWS',
        videoTitle: 'AWS Network Security — Firewall Rules, Firewall Manager y Shield', videoDuration: '48 min',
        videoDescription: 'Implementa seguridad de red avanzada: reglas de firewall stateful/stateless, gestión centralizada multi-cuenta y protección DDoS empresarial.',
        videoChapters: [
          { time: '0:00', label: 'Network security en profundidad: capas y servicios' },
          { time: '7:00', label: 'AWS Network Firewall: stateless vs stateful rules' },
          { time: '15:00', label: 'Suricata-compatible stateful rules: detección de threats' },
          { time: '23:00', label: 'Domain list rules: bloquear dominios maliciosos por TLS SNI' },
          { time: '31:00', label: 'AWS Firewall Manager: gestión centralizada multi-cuenta' },
          { time: '40:00', label: 'VPC Traffic Mirroring: copiar tráfico a IDS/SIEM' },
        ],
      },
      {
        type: 'comparison', title: 'Reglas Stateless vs Stateful en Network Firewall',
        rows: [
          { feature: 'Tipo', values: ['Stateless Rules', 'Stateful Rules'] },
          { feature: 'Procesamiento', values: ['Cada paquete independiente', 'Aware de conexiones/sesiones'] },
          { feature: 'Acciones', values: ['Pass, Drop, Forward to Stateful', 'Pass, Drop, Alert, Reject'] },
          { feature: 'Rendimiento', values: ['Muy alto (hardware path)', 'Alto (software path)'] },
          { feature: 'Capacidades', values: ['5-tuple matching básico', 'Suricata IDS, domain lists, protocol anomaly'] },
          { feature: 'Orden de eval', values: ['Se evalúan primero', 'Solo si stateless hace Forward'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Network Security',
        quizQuestion: 'Quieres bloquear acceso a dominios de Command & Control de malware conocidos desde tus VPCs, incluso tráfico HTTPS. ¿Cómo hacerlo con Network Firewall?',
        quizOptions: [
          'Regla stateless que bloquee la IP de los servidores C&C',
          'Domain list rule en Network Firewall que inspeccione el TLS SNI (Server Name Indication)',
          'WAF rule con IP Set de los servidores maliciosos',
          'Security Group rule que bloquee tráfico HTTPS saliente completamente',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Network Firewall Domain List rules pueden inspeccionar el campo SNI (Server Name Indication) en el handshake TLS sin desencriptar el tráfico. Esto permite bloquear "malware-c2.evil.com" aunque el tráfico sea HTTPS. Las IPs cambian con frecuencia (dominios dinámicos), así que filtrar por dominio es más robusto que por IP.',
      },
    ],
  },
  {
    id: 'ans-m7', certId: 'ans', order: 7, title: 'CloudFront Avanzado y CDN Global', duration: '60 min',
    description: 'CloudFront distributions avanzadas, Lambda@Edge, CloudFront Functions, field-level encryption y reports.',
    topics: ['CloudFront cache behaviors', 'Lambda@Edge vs CloudFront Functions', 'Field-Level Encryption', 'Origin Shield', 'Real-time logs con Kinesis'],
    content: [
      {
        type: 'video', title: 'CloudFront Avanzado',
        videoTitle: 'Amazon CloudFront Avanzado — Edge Computing y Seguridad Global', videoDuration: '45 min',
        videoDescription: 'Domina CloudFront para especialistas en networking: edge computing con Lambda@Edge, cifrado a nivel de campo y optimización de cache global.',
        videoChapters: [
          { time: '0:00', label: 'CloudFront arquitectura: PoPs, Regional Edge Caches y Origins' },
          { time: '7:00', label: 'Cache behaviors: múltiples origins y reglas de caché' },
          { time: '14:00', label: 'Lambda@Edge: código en edge locations (alta latencia)' },
          { time: '22:00', label: 'CloudFront Functions: código ultra-ligero (< 1ms)' },
          { time: '30:00', label: 'Field-Level Encryption: cifrar datos sensibles en el edge' },
          { time: '38:00', label: 'Origin Shield: capa adicional de caché para reducir carga' },
        ],
      },
      {
        type: 'comparison', title: 'Lambda@Edge vs CloudFront Functions',
        rows: [
          { feature: 'Tipo', values: ['Lambda@Edge', 'CloudFront Functions'] },
          { feature: 'Runtime', values: ['Node.js, Python', 'JavaScript (ES5.1)'] },
          { feature: 'Latencia', values: ['1-5ms (Lambda cold start)', '< 1ms (siempre caliente)'] },
          { feature: 'Duración max', values: ['5 seg (viewer) / 30 seg (origin)', '1 ms'] },
          { feature: 'Memoria', values: ['128MB - 10GB', '2MB fijo'] },
          { feature: 'Ideal para', values: ['Lógica compleja: A/B testing, auth, URL rewrite pesado', 'Header manipulation, URL normalization, redireccionamientos'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: CloudFront',
        quizQuestion: 'Quieres normalizar las URLs en CloudFront (convertir a lowercase) antes de que lleguen al caché para mejorar el hit rate. La operación tarda < 1ms. ¿Qué usar?',
        quizOptions: ['Lambda@Edge en el viewer request trigger', 'CloudFront Functions en el viewer request event', 'Origin Shield para normalización', 'Cache policy con query string forwarding'],
        quizCorrectIndex: 1,
        quizExplanation: 'CloudFront Functions es perfecto para manipulaciones simples y ultra-rápidas como URL normalization: < 1ms de latencia, siempre caliente (sin cold start), 2MB de código, ~6M requests/seg de throughput. Lambda@Edge sería overkill para esta tarea simple y añadiría latencia innecesaria.',
      },
    ],
  },
  {
    id: 'ans-m8', certId: 'ans', order: 8, title: 'Network Monitoring y Troubleshooting', duration: '65 min',
    description: 'Network Manager, Reachability Analyzer, VPC Flow Logs avanzado, Traffic Mirroring y Network Access Analyzer.',
    topics: ['AWS Network Manager', 'Reachability Analyzer path analysis', 'Traffic Mirroring con filters', 'Network Access Analyzer', 'CloudWatch Network Insights'],
    content: [
      {
        type: 'video', title: 'Network Monitoring y Troubleshooting',
        videoTitle: 'AWS Network Troubleshooting — Network Manager y Reachability Analyzer', videoDuration: '48 min',
        videoDescription: 'Diagnostica y monitorea redes AWS complejas: visibilidad global con Network Manager y análisis de conectividad con Reachability Analyzer.',
        videoChapters: [
          { time: '0:00', label: 'Metodología de troubleshooting de red en AWS' },
          { time: '6:00', label: 'AWS Network Manager: visión global de la topología' },
          { time: '13:00', label: 'Reachability Analyzer: probar conectividad sin enviar tráfico' },
          { time: '21:00', label: 'Network Access Analyzer: auditar acceso no intencional' },
          { time: '29:00', label: 'Traffic Mirroring: captura de paquetes en producción' },
          { time: '38:00', label: 'VPC Flow Logs + Athena: análisis forense de red' },
        ],
      },
      {
        type: 'keypoints', title: 'Reachability Analyzer: Casos de Uso',
        points: [
          'Verifica conectividad entre 2 endpoints sin enviar tráfico real — análisis de configuración estática',
          'Si hay problema, muestra EXACTAMENTE qué componente lo bloquea (Security Group regla X, NACL, Route Table)',
          'Útil antes de lanzar en producción: "¿esta nueva Security Group rule rompe algo?"',
          'Network Access Analyzer encuentra paths no intencionados: "¿hay alguna ruta de internet hacia mi BD?"',
          'No detecta problemas de capacidad (bandwidth), solo problemas de configuración y conectividad',
          'Se puede integrar en CI/CD: ejecutar Reachability Analyzer como test antes de desplegar cambios de red',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Network Troubleshooting',
        quizQuestion: 'Un equipo de seguridad quiere verificar que NO haya ningún path desde internet hacia sus instancias RDS en subnets privadas, antes de un audit. ¿Qué herramienta usar?',
        quizOptions: ['VPC Flow Logs con filtro para la IP de internet', 'AWS Network Access Analyzer con "Internet gateways" como source y RDS como destination', 'GuardDuty para detectar si RDS recibe tráfico de internet', 'Reachability Analyzer desde el IGW a la instancia RDS'],
        quizCorrectIndex: 1,
        quizExplanation: 'Network Access Analyzer escanea toda la topología de red y encuentra TODOS los paths desde un origen (Internet Gateways) a un destino (las instancias RDS) sin enviar tráfico real. Si encuentra paths, los muestra con la ruta exacta. Reachability Analyzer prueba entre 2 endpoints específicos; NAA hace un análisis exhaustivo de todos los paths posibles.',
      },
    ],
  },

  // ─── MLS-C01 Modules ─────────────────────────────────────────────────────────
  {
    id: 'mls-m1', certId: 'mls', order: 1, title: 'Algoritmos de Machine Learning', duration: '70 min',
    description: 'Selección de algoritmos: clasificación, regresión, clustering, reducción de dimensionalidad y sus implementaciones en AWS.',
    topics: ['Algoritmos supervisados: XGBoost, Random Forest', 'Algoritmos no supervisados: K-Means, PCA', 'Naive Bayes y SVM', 'Selección de algoritmos', 'Built-in algorithms SageMaker'],
    content: [
      {
        type: 'video', title: 'Algoritmos de ML para el Exam',
        videoTitle: 'Machine Learning Algorithms — Guía para AWS MLS-C01', videoDuration: '55 min',
        videoDescription: 'Domina la selección y uso de algoritmos ML para el examen de Machine Learning Specialty: cuándo usar cada uno y sus implementaciones en SageMaker.',
        videoChapters: [
          { time: '0:00', label: 'Framework de selección de algoritmos: pregunta correcta' },
          { time: '8:00', label: 'Clasificación: XGBoost, Random Forest, Linear Learner' },
          { time: '18:00', label: 'Regresión: XGBoost, Factorization Machines' },
          { time: '28:00', label: 'Clustering: K-Means, LDA (topic modeling)' },
          { time: '38:00', label: 'Reducción de dimensionalidad: PCA, t-SNE' },
          { time: '47:00', label: 'Anomaly detection: Random Cut Forest, IP Insights' },
        ],
      },
      {
        type: 'comparison', title: 'Built-in Algorithms SageMaker: Casos de Uso',
        rows: [
          { feature: 'Algoritmo', values: ['XGBoost', 'Linear Learner', 'K-Means', 'DeepAR', 'Random Cut Forest'] },
          { feature: 'Tipo', values: ['Clasificación/Regresión', 'Clasificación/Regresión', 'Clustering', 'Forecasting series temporales', 'Anomaly Detection'] },
          { feature: 'Datos tabulares', values: ['Excelente', 'Bueno (datos lineales)', 'N/A', 'Series temporales', 'Sí'] },
          { feature: 'Interpretabilidad', values: ['Media (SHAP)', 'Alta (coeficientes)', 'Media', 'Baja', 'Media'] },
          { feature: 'Caso real', values: ['Churn prediction', 'Credit scoring lineal', 'Customer segmentation', 'Demanda de inventario', 'Fraude, defectos'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Selección de Algoritmos',
        quizQuestion: 'Un retailer quiere predecir la demanda de 10,000 productos para los próximos 30 días, considerando estacionalidad y efectos de vacaciones. ¿Qué algoritmo SageMaker usar?',
        quizOptions: ['Linear Learner para cada producto (10,000 modelos)', 'XGBoost con features de fecha como variables', 'Amazon DeepAR (diseñado específicamente para series temporales con múltiples series)', 'K-Means para agrupar productos similares'],
        quizCorrectIndex: 2,
        quizExplanation: 'DeepAR está diseñado para forecast de múltiples series temporales relacionadas simultáneamente. Aprende patrones globales entre las 10,000 series de productos (estacionalidad, efectos de vacaciones) entrenando con TODAS juntas. Supera a modelos individuales porque aprovecha patrones comunes entre productos. Es la solución correcta para demand forecasting a escala.',
      },
    ],
  },
  {
    id: 'mls-m2', certId: 'mls', order: 2, title: 'Deep Learning y Redes Neuronales', duration: '70 min',
    description: 'CNNs, RNNs, Transformers, frameworks (TensorFlow/PyTorch en SageMaker) y casos de uso de DL.',
    topics: ['CNN para Computer Vision', 'RNN/LSTM para secuencias', 'Transfer Learning', 'SageMaker con TensorFlow/PyTorch', 'Training distribuido'],
    content: [
      {
        type: 'video', title: 'Deep Learning en AWS',
        videoTitle: 'Deep Learning con SageMaker — CNN, RNN y Transfer Learning', videoDuration: '55 min',
        videoDescription: 'Implementa deep learning en producción con SageMaker: desde CNNs para visión hasta Transformers para NLP, con entrenamiento distribuido.',
        videoChapters: [
          { time: '0:00', label: 'Redes neuronales: arquitectura, forward/backward propagation' },
          { time: '8:00', label: 'CNNs: convolución, pooling y clasificación de imágenes' },
          { time: '17:00', label: 'RNNs y LSTMs: memoria para secuencias y texto' },
          { time: '26:00', label: 'Transfer Learning: usar modelos pre-entrenados (ResNet, BERT)' },
          { time: '34:00', label: 'SageMaker con TensorFlow y PyTorch' },
          { time: '44:00', label: 'Entrenamiento distribuido: data parallelism vs model parallelism' },
        ],
      },
      {
        type: 'comparison', title: 'Tipos de Redes Neuronales y Sus Casos de Uso',
        rows: [
          { feature: 'Arquitectura', values: ['CNN', 'RNN/LSTM', 'Transformer', 'Autoencoder'] },
          { feature: 'Tipo de datos', values: ['Imágenes, video', 'Secuencias, texto, audio', 'Texto, código, multimodal', 'Datos tabulares, imágenes'] },
          { feature: 'AWS service', values: ['Rekognition / SageMaker', 'Comprehend / SageMaker', 'Bedrock (Claude, Titan)', 'SageMaker'] },
          { feature: 'Caso de uso', values: ['Clasificación imágenes, OCR', 'NLP, traducción, predicción', 'Generación texto, Q&A', 'Anomaly detection, compresión'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Deep Learning',
        quizQuestion: 'Tienes un dataset de 500 imágenes de defectos industriales para clasificar. No tienes GPU grandes. ¿Cuál es el enfoque más eficiente?',
        quizOptions: [
          'Entrenar una CNN desde cero en 500 imágenes con instancias CPU',
          'Transfer Learning: partir de ResNet50 pre-entrenado en ImageNet y hacer fine-tuning con 500 imágenes',
          'Usar K-Nearest Neighbors con features de las imágenes como vectores',
          'Aumentar el dataset a 10,000 imágenes sintéticas antes de entrenar',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Transfer Learning es la solución correcta: ResNet50 ya aprendió features de bajo nivel (bordes, texturas) en millones de imágenes de ImageNet. Solo necesitas reemplazar las últimas capas y hacer fine-tuning con tus 500 imágenes de defectos. Resultado: mejor accuracy en menos tiempo, con menos datos y sin necesitar GPUs grandes.',
      },
    ],
  },
  {
    id: 'mls-m3', certId: 'mls', order: 3, title: 'Análisis Exploratorio y Estadística para ML', duration: '65 min',
    description: 'EDA, distribuciones estadísticas, detección de outliers, correlación, feature selection y visualización.',
    topics: ['Distribuciones estadísticas', 'Detección de outliers', 'Correlación de Pearson/Spearman', 'Feature selection methods', 'Imbalanced datasets'],
    content: [
      {
        type: 'video', title: 'EDA y Estadística para ML',
        videoTitle: 'Exploratory Data Analysis — EDA Avanzado para MLS-C01', videoDuration: '48 min',
        videoDescription: 'Domina el análisis exploratorio de datos: distribuciones estadísticas, detección de anomalías, correlación y selección de features para ML.',
        videoChapters: [
          { time: '0:00', label: 'EDA pipeline: lo que buscas antes de modelar' },
          { time: '7:00', label: 'Distribuciones: normal, binomial, Poisson y cuándo importa' },
          { time: '14:00', label: 'Outlier detection: IQR, Z-score, isolation forest' },
          { time: '22:00', label: 'Correlación: Pearson vs Spearman y multicolinealidad' },
          { time: '30:00', label: 'Feature selection: filter, wrapper y embedded methods' },
          { time: '40:00', label: 'Imbalanced datasets: SMOTE, class weights, undersampling' },
        ],
      },
      {
        type: 'keypoints', title: 'Técnicas para Datasets Desbalanceados',
        points: [
          'Class imbalance: cuando hay 99% clase A y 1% clase B → el modelo predice siempre A y tiene 99% accuracy falsa',
          'Accuracy no es buena métrica en desbalance: usar Precision, Recall, F1-score, AUC-ROC',
          'Oversampling (SMOTE): genera ejemplos sintéticos de la clase minoritaria',
          'Undersampling: elimina ejemplos de la clase mayoritaria (riesgo de perder información)',
          'Class weights: en SageMaker/XGBoost, aumenta el peso de la clase minoritaria en el loss',
          'AWS SageMaker Clarify detecta imbalance y puede generar reportes de bias en el dataset',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: EDA Estadístico',
        quizQuestion: 'Un modelo de detección de fraude tiene 99.8% de accuracy pero el equipo de negocio dice que muchos fraudes pasan. ¿Qué está mal y qué métrica usar?',
        quizOptions: [
          'El modelo está bien — 99.8% es excelente accuracy',
          'El dataset está desbalanceado (0.2% fraudes). Usar Recall (sensitivity) para minimizar falsos negativos',
          'Faltan features importantes, no es problema de métricas',
          'Cambiar a un modelo más complejo como una red neuronal profunda',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Con 0.2% de fraudes, un modelo que prediga "no fraude" siempre tiene 99.8% accuracy — pero detecta 0 fraudes. El problema es el dataset desbalanceado. Para fraude, lo crítico es minimizar falsos negativos (fraudes que pasan), por eso usas Recall = TP/(TP+FN). También AUC-ROC y Precision-Recall curve son mejores que accuracy.',
      },
    ],
  },
  {
    id: 'mls-m4', certId: 'mls', order: 4, title: 'Evaluación y Métricas de Modelos ML', duration: '60 min',
    description: 'Métricas de clasificación y regresión, bias-variance tradeoff, cross-validation, confusion matrix y model selection.',
    topics: ['Accuracy, Precision, Recall, F1', 'AUC-ROC curve', 'Bias-Variance Tradeoff', 'Cross-validation (k-fold)', 'RMSE, MAE, R²'],
    content: [
      {
        type: 'video', title: 'Métricas y Evaluación de Modelos',
        videoTitle: 'ML Model Evaluation — Métricas, Bias-Variance y Cross-Validation', videoDuration: '45 min',
        videoDescription: 'Evalúa modelos ML correctamente: selecciona las métricas adecuadas, diagnostica sobreajuste y valida modelos de forma robusta.',
        videoChapters: [
          { time: '0:00', label: 'Confusion matrix: TP, FP, TN, FN explicados con ejemplos' },
          { time: '7:00', label: 'Métricas de clasificación: Accuracy, Precision, Recall, F1' },
          { time: '14:00', label: 'Cuándo usar cada métrica según el caso de negocio' },
          { time: '21:00', label: 'AUC-ROC: entender y comparar modelos' },
          { time: '29:00', label: 'Bias-Variance Tradeoff: underfitting vs overfitting' },
          { time: '37:00', label: 'Cross-validation: k-fold para evaluación robusta' },
        ],
      },
      {
        type: 'comparison', title: 'Métricas de Regresión en SageMaker',
        rows: [
          { feature: 'Métrica', values: ['MSE / RMSE', 'MAE', 'R² (R-squared)', 'MAPE'] },
          { feature: 'Qué mide', values: ['Error cuadrático medio', 'Error absoluto medio', 'Varianza explicada por el modelo', 'Error porcentual absoluto medio'] },
          { feature: 'Sensible a outliers', values: ['Muy sensible (cuadra el error)', 'Menos sensible', 'Moderado', 'Sensible a valores cercanos a 0'] },
          { feature: 'Ideal cuando', values: ['Errores grandes son muy malos', 'Todos los errores pesan igual', 'Comparar modelos (0-1, más alto = mejor)', 'Necesitas % de error interpretable'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Evaluación',
        quizQuestion: 'Un modelo de diagnóstico médico (cáncer/no cáncer) tiene Precision = 0.95 y Recall = 0.60. ¿Qué significa esto y es aceptable?',
        quizOptions: [
          'El modelo es bueno: 95% de precisión es excelente',
          'Precision alta (pocos falsos positivos) pero Recall bajo (40% de los cánceres reales no son detectados). En diagnóstico médico, Recall bajo es crítico — no aceptable',
          'El modelo está equilibrado y es aceptable en producción',
          'Hay que mejorar la Precision, el Recall es suficiente',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Precision = 0.95: cuando el modelo dice "cáncer", acierta el 95%. Recall = 0.60: detecta solo el 60% de los cánceres reales (40% de pacientes con cáncer NO son detectados = falsos negativos). En diagnóstico médico, un Recall de 60% es inaceptable — prefieres falsos positivos (que un médico puede descartar) a no detectar cáncer real. Ajusta el threshold para aumentar Recall.',
      },
    ],
  },
  {
    id: 'mls-m5', certId: 'mls', order: 5, title: 'Data Engineering para ML', duration: '65 min',
    description: 'Pipelines de datos para ML: ingesta, transformación, feature store, data versioning y data quality.',
    topics: ['MLOps data pipeline', 'SageMaker Feature Store', 'Apache Iceberg para ML data versioning', 'Data validation con Great Expectations', 'Kinesis para ML en tiempo real'],
    content: [
      {
        type: 'video', title: 'Data Engineering para ML Specialty',
        videoTitle: 'Data Pipelines para ML — Feature Store, Versioning y Quality', videoDuration: '48 min',
        videoDescription: 'Construye pipelines de datos robustos para ML: Feature Store, versionado de datasets y validación de calidad antes del entrenamiento.',
        videoChapters: [
          { time: '0:00', label: 'Data pipeline para ML: de raw a training-ready' },
          { time: '7:00', label: 'Feature Store: online (serving) vs offline (training)' },
          { time: '15:00', label: 'Training-serving skew: el problema más costoso en ML prod' },
          { time: '22:00', label: 'Dataset versioning: S3 + metadata para reproducibilidad' },
          { time: '30:00', label: 'Data validation: detectar problemas antes de entrenar' },
          { time: '38:00', label: 'Streaming features con Kinesis para ML real-time' },
        ],
      },
      {
        type: 'keypoints', title: 'Training-Serving Skew: La Principal Causa de Fallo en ML Prod',
        points: [
          'Skew ocurre cuando los datos en producción son procesados diferente a como se procesaron en entrenamiento',
          'Ejemplo: en training normalizas con mean=100. En prod usas mean=95 → el modelo ve distribución diferente',
          'Solución: SageMaker Feature Store garantiza las mismas transformaciones online y offline',
          'Otra causa: datos faltantes manejados diferente (training = media del train set; prod = 0)',
          'Detección con Model Monitor: alerta si la distribución de features de entrada difiere del baseline',
          'Prevención: code sharing entre pipeline de training y serving; tests de paridad entre ambos',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Data Engineering ML',
        quizQuestion: 'Un modelo de fraude fue entrenado con la feature "días_desde_ultima_transaccion" calculada como promedio del train set cuando es NULL. En producción, cuando es NULL se pone 0. El modelo tiene mal rendimiento. ¿Por qué?',
        quizOptions: [
          'El modelo necesita más datos de entrenamiento',
          'Training-Serving Skew: el valor NULL se imputa diferente en training vs producción, creando distribuciones distintas',
          'El algoritmo XGBoost no maneja valores NULL',
          'Falta normalización de la feature en producción',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Es Training-Serving Skew clásico: durante training, NULL → promedio del dataset (ej: 45 días). En producción, NULL → 0. El modelo "aprendió" que 45 días = comportamiento normal, pero en producción ve 0 días para esos casos, interpretándolo como transacción muy reciente. Solución: misma lógica de imputación en ambos pipelines, idealmente compartiendo código.',
      },
    ],
  },
  {
    id: 'mls-m6', certId: 'mls', order: 6, title: 'MLOps y Productización de Modelos', duration: '65 min',
    description: 'SageMaker Pipelines avanzado, Model Registry, CI/CD para ML, Model Cards y gobernanza de modelos.',
    topics: ['SageMaker Pipelines con condiciones', 'Model approval workflows', 'A/B testing en endpoints', 'Model Cards con Clarify', 'MLflow en AWS'],
    content: [
      {
        type: 'video', title: 'MLOps Avanzado para MLS',
        videoTitle: 'MLOps con SageMaker — CI/CD para Modelos ML en Producción', videoDuration: '50 min',
        videoDescription: 'Implementa MLOps de nivel experto: pipelines automatizados, aprobación de modelos, A/B testing y governance completa para ML en producción.',
        videoChapters: [
          { time: '0:00', label: 'MLOps maturity model: de ad-hoc a fully automated' },
          { time: '7:00', label: 'SageMaker Pipelines con conditional steps' },
          { time: '15:00', label: 'Model Registry: versiones, etapas y aprobación' },
          { time: '23:00', label: 'A/B testing: production variants para comparar modelos' },
          { time: '32:00', label: 'Model Cards: documentar modelos para stakeholders' },
          { time: '42:00', label: 'Trigger de retrain: Model Monitor → EventBridge → Pipeline' },
        ],
      },
      {
        type: 'keypoints', title: 'MLOps Maturity Levels',
        points: [
          'Level 0: sin automatización. Científico entrena manualmente, deploy manual. Solo para PoCs.',
          'Level 1: pipeline de entrenamiento automatizado. Deploy manual con aprobación. Modelos se reentrenan con schedule.',
          'Level 2: pipeline CI/CD completo. Trigger automático al cambiar datos o degradar modelo. Aprobación automática si métricas ok.',
          'Level 3 (AWS Well-Architected ML): A/B testing automático, canary deployments, rollback automático, full audit trail.',
          'SageMaker Pipelines + Model Registry + Model Monitor implementa Level 2-3 completamente.',
          'Separación de roles: Data Scientists en Studio, MLOps Engineers en CodePipeline, prod solo via approvals.',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: MLOps',
        quizQuestion: 'Model Monitor detecta que la accuracy del modelo en producción cayó 15% (de 92% a 77%). ¿Cuál es el flujo de MLOps correcto?',
        quizOptions: [
          'Apagar el modelo y usar reglas heurísticas mientras se investiga',
          'CloudWatch Alarm → EventBridge → trigger SageMaker Pipeline (reentrenamiento con datos recientes) → Model Registry (PendingApproval) → aprobación → deploy del nuevo modelo',
          'Notificar al equipo por email para que decidan qué hacer',
          'Incrementar el threshold de decisión del modelo para compensar el drift',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'El flujo MLOps correcto es completamente automatizado: Model Monitor crea alarma CloudWatch → EventBridge dispara pipeline → pipeline reentrenar con datos más recientes → evalúa nuevo modelo → si métricas > threshold, registra en Model Registry → notifica para aprobación → deploy con A/B testing para validar mejora. El modelo viejo sigue en producción hasta confirmar el nuevo es mejor.',
      },
    ],
  },
  {
    id: 'mls-m7', certId: 'mls', order: 7, title: 'Seguridad y Compliance en ML', duration: '55 min',
    description: 'Privacidad diferencial, cifrado de datos ML, IAM para ML, compliance de modelos y Amazon Macie para datos de entrenamiento.',
    topics: ['Differential privacy en ML', 'Federated learning conceptos', 'SageMaker con VPC', 'Cifrado de modelos y artefactos', 'GDPR en ML training data'],
    content: [
      {
        type: 'video', title: 'ML Security y Compliance',
        videoTitle: 'ML Security en AWS — Privacidad, Cifrado y Governance', videoDuration: '40 min',
        videoDescription: 'Implementa ML seguro y en compliance: protege datos de entrenamiento, cifra artefactos de modelos y cumple regulaciones como GDPR.',
        videoChapters: [
          { time: '0:00', label: 'Threat model para ML: ataques de envenenamiento, inversión, extracción' },
          { time: '6:00', label: 'SageMaker en VPC: aislamiento de red para training e inference' },
          { time: '13:00', label: 'Cifrado de datos en reposo: training data en S3 con KMS' },
          { time: '19:00', label: 'GDPR: el derecho al olvido y el impacto en datasets ML' },
          { time: '26:00', label: 'Diferential privacy: añadir ruido para proteger privacidad individual' },
          { time: '33:00', label: 'Amazon Macie: detectar PII en datasets de entrenamiento' },
        ],
      },
      {
        type: 'keypoints', title: 'GDPR y el Derecho al Olvido en ML',
        points: [
          'GDPR Art.17: usuarios pueden pedir borrado de sus datos personales',
          'Problema ML: si entrenas con datos del usuario, "olvidarlo" requiere reentrenar el modelo (costoso)',
          'Machine unlearning: técnicas para eliminar la influencia de datos específicos sin reentrenar completo',
          'Recomendación AWS: separa datos de entrenamiento. Si hay borrado, versiona y re-entrena periódicamente',
          'Macie puede escanear tus buckets S3 de datos de entrenamiento para detectar PII accidentalmente incluido',
          'SageMaker Feature Store: facilita identificar qué features incluyen datos de qué usuario para eliminación',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: ML Compliance',
        quizQuestion: 'Un usuario europeo pide eliminar todos sus datos bajo GDPR. Sus datos se usaron para entrenar un modelo de recomendación. ¿Cuál es el impacto técnico?',
        quizOptions: [
          'Solo eliminar el registro de la base de datos es suficiente',
          'Hay que borrar los datos del dataset de training, del feature store y reentrenar el modelo para eliminar la influencia del usuario',
          'Los datos anonimizados no requieren ser eliminados del modelo ya entrenado',
          'GDPR no aplica a datos usados en entrenamiento de modelos ML',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'El impacto completo del GDPR Right to Erasure en ML incluye: 1) Eliminar datos raw del storage. 2) Eliminar del Feature Store. 3) Invalidar el modelo entrenado con esos datos. 4) Reentrenar con dataset limpio. Algunos abogan por que si los datos fueron suficientemente anonimizados antes del training, no aplica — pero depende de la interpretación legal y el nivel de anonimización.',
      },
    ],
  },
  {
    id: 'mls-m8', certId: 'mls', order: 8, title: 'Casos de Uso Avanzados de ML en Empresas', duration: '60 min',
    description: 'NLP avanzado, Computer Vision en producción, recomendaciones, fraud detection y diseño de soluciones ML end-to-end.',
    topics: ['NLP pipeline en AWS', 'Computer Vision con Rekognition y SageMaker', 'Sistemas de recomendación con Personalize', 'Fraud detection con SageMaker', 'Diseño de soluciones ML para el examen'],
    content: [
      {
        type: 'video', title: 'Casos de Uso ML Enterprise',
        videoTitle: 'ML Use Cases Avanzados — NLP, CV, Recomendaciones y Fraude', videoDuration: '50 min',
        videoDescription: 'Aplica ML a casos de negocio reales: desde NLP para análisis de documentos hasta detección de fraude en tiempo real con SageMaker.',
        videoChapters: [
          { time: '0:00', label: 'Framework de diseño de soluciones ML para el examen' },
          { time: '7:00', label: 'NLP pipeline: Comprehend + Bedrock + SageMaker' },
          { time: '16:00', label: 'Computer Vision: Rekognition managed + SageMaker custom' },
          { time: '25:00', label: 'Amazon Personalize: recomendaciones en tiempo real' },
          { time: '33:00', label: 'Fraud detection: Random Cut Forest + SageMaker endpoint' },
          { time: '43:00', label: 'Exam tips: cómo responder preguntas de diseño ML' },
        ],
      },
      {
        type: 'comparison', title: 'Managed AI vs Custom ML: Cuándo Usar Cada Uno',
        rows: [
          { feature: 'Enfoque', values: ['AI Managed (Rekognition, Comprehend, Personalize)', 'Custom ML (SageMaker)'] },
          { feature: 'Tiempo de desarrollo', values: ['Días (API call)', 'Semanas-meses'] },
          { feature: 'Personalización', values: ['Limitada (modelos genéricos)', 'Total (tu dominio específico)'] },
          { feature: 'Expertise requerido', values: ['Mínimo (API)', 'ML Engineers, Data Scientists'] },
          { feature: 'Costo', values: ['Por request (escala alto con volumen)', 'Por compute (más económico a gran escala)'] },
          { feature: 'Ideal para', values: ['Casos generales, MVP rápido', 'Dominio específico, alto volumen, precisión crítica'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz Final: Diseño de Solución ML',
        quizQuestion: 'Un banco necesita detectar fraude en transacciones en tiempo real (< 100ms) procesando 10,000 tx/segundo. El modelo ya está entrenado con 95% de recall. ¿Cuál es la arquitectura de inferencia correcta?',
        quizOptions: [
          'Batch Transform job que procesa transacciones cada 5 minutos',
          'SageMaker Real-time Endpoint detrás de API Gateway con auto-scaling, invocado desde el sistema de pagos en cada transacción',
          'SageMaker Serverless Inference para no pagar cuando no hay tráfico',
          'Lambda con el modelo embebido en el código',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Real-time endpoint con auto-scaling: latencia < 10ms (cumple < 100ms), escala a 10K+ tx/seg con auto-scaling basado en InvocationsPerInstance. Serverless tiene cold start de segundos (falla el SLA). Batch no es real-time. Lambda tiene límite de 10GB y cold start problemático a 10K tx/seg. Auto-scaling con múltiples instancias ml.c5.xlarge es la arquitectura correcta.',
      },
    ],
  },

  // ─── SCS-C02 Módulos 4-8 ─────────────────────────────────────────────────────
  {
    id: 'scs-m4', certId: 'scs', order: 4, title: 'Seguridad de Infraestructura y Red', duration: '65 min',
    description: 'WAF, Network Firewall, Shield, VPC security design y protección contra DDoS y ataques L7.',
    topics: ['AWS WAF reglas y Web ACLs', 'AWS Network Firewall con Suricata', 'Shield Standard vs Advanced', 'VPC Security design', 'Firewall Manager centralizado'],
    content: [
      {
        type: 'diagram', title: 'Defense-in-Depth para Aplicaciones Web',
        diagram: { type: 'security', description: 'Internet → Shield → CloudFront+WAF → ALB → SGs → App → RDS' },
      },
      {
        type: 'comparison', title: 'WAF vs Network Firewall vs Shield',
        rows: [
          { feature: 'Servicio', values: ['AWS WAF', 'Network Firewall', 'Shield Advanced'] },
          { feature: 'Capa OSI', values: ['L7 (HTTP/HTTPS)', 'L3-L7 (IP/TCP/payload)', 'L3-L4 DDoS'] },
          { feature: 'Dónde se despliega', values: ['CloudFront, ALB, API GW', 'VPC (subnet dedicada)', 'Automático en edge'] },
          { feature: 'Qué bloquea', values: ['SQLi, XSS, bots, rate limit', 'IPS/IDS, dominios, regex Suricata', 'Floods volumétricos'] },
          { feature: 'Costo', values: ['Por WebACL + reglas + requests', 'Por hora + datos procesados', 'Gratis (Standard) / $3K/mes (Advanced)'] },
        ],
      },
      {
        type: 'keypoints', title: 'AWS WAF: Tipos de Reglas',
        points: [
          'Managed Rule Groups: conjuntos de reglas preconfigurados (AWS Core, SQL DB, Known Bad Inputs)',
          'IP Set rules: bloquea o permite IPs/CIDRs específicos (ej. lista de IPs maliciosas)',
          'Rate-based rules: limita requests por IP por ventana de tiempo (previene brute force y DDoS)',
          'Regex Pattern Sets: bloquea requests que coinciden con patrones específicos en URI, headers, body',
          'Geo Match: bloquea requests de países específicos (compliance geográfico)',
          'Bot Control: detecta y bloquea bots verificados y comunes (scrapers, credential stuffers)',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: WAF y Network Firewall',
        quizQuestion: 'Una empresa quiere implementar reglas IPS/IDS personalizadas con formato Suricata para inspeccionar tráfico entre subredes de la VPC. ¿Qué servicio es el correcto?',
        quizOptions: ['AWS WAF con Managed Rules', 'AWS Network Firewall', 'Security Groups con reglas avanzadas', 'AWS Shield Advanced'],
        quizCorrectIndex: 1,
        quizExplanation: 'AWS Network Firewall es un firewall stateful gestionado que se despliega dentro de la VPC y soporta reglas Suricata IPS/IDS, filtrado por dominio y inspección de payload. WAF opera en L7 HTTP/HTTPS en el edge. Security Groups no inspeccionan el payload ni soportan Suricata. Network Firewall es la única opción para inspección de tráfico este-oeste dentro de la VPC.',
      },
    ],
  },
  {
    id: 'scs-m5', certId: 'scs', order: 5, title: 'Logging de Seguridad y Monitoreo', duration: '60 min',
    description: 'CloudTrail avanzado, Security Lake, VPC Flow Logs, Macie y estrategias de logging centralizado para security.',
    topics: ['CloudTrail: organización y log integrity', 'Amazon Security Lake (OCSF)', 'VPC Flow Logs análisis', 'Macie para PII', 'OpenSearch para SIEM'],
    content: [
      {
        type: 'video', title: 'Security Logging en AWS',
        videoTitle: 'AWS Security Logging — CloudTrail, Security Lake y Análisis Forense', videoDuration: '42 min',
        videoDescription: 'Configura logging de seguridad inmutable y centralizado: desde CloudTrail organization-level hasta un SIEM básico con Security Lake.',
        videoChapters: [
          { time: '0:00', label: 'Por qué los logs son evidencia forense: principios' },
          { time: '6:00', label: 'CloudTrail Organization Trail: captura de todas las cuentas' },
          { time: '13:00', label: 'Log File Integrity Validation + S3 Object Lock WORM' },
          { time: '20:00', label: 'Amazon Security Lake: OCSF y fuentes de datos' },
          { time: '29:00', label: 'VPC Flow Logs: análisis con Athena y OpenSearch' },
          { time: '36:00', label: 'Amazon Macie: descubrimiento de PII en S3' },
        ],
      },
      {
        type: 'keypoints', title: 'Arquitectura de Log Archive Inmutable',
        points: [
          'Cuenta Log Archive separada: atacantes que comprometan otras cuentas no pueden borrar evidencia',
          'CloudTrail Organization Trail: un trail captura eventos de TODAS las cuentas de la org automáticamente',
          'Log File Integrity Validation: SHA-256 hash chain verificable — detecta si alguien tampered los logs',
          'S3 Object Lock Compliance Mode: ni el root de la cuenta puede eliminar objetos antes de la retention period',
          'Amazon Security Lake: normaliza logs en formato OCSF (Open Cybersecurity Schema Framework) para análisis',
          'Athena + Security Lake: ejecuta SQL sobre logs de CloudTrail, VPC Flow Logs, GuardDuty centralizados',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Log Integrity',
        quizQuestion: 'Un auditor requiere evidencia de que los logs de CloudTrail no han sido modificados desde que se crearon. ¿Qué funcionalidad de AWS proporciona esto?',
        quizOptions: ['Activar cifrado SSE-KMS en el bucket de CloudTrail', 'CloudTrail Log File Integrity Validation con digest files verificables', 'Habilitar S3 Versioning en el bucket de CloudTrail', 'Usar CloudWatch Logs en lugar de S3 para los logs'],
        quizCorrectIndex: 1,
        quizExplanation: 'CloudTrail Log File Integrity Validation genera archivos digest firmados digitalmente cada hora con el hash SHA-256 de cada log file. Los digests están encadenados, por lo que cualquier modificación o eliminación de un log puede detectarse verificando la cadena de hashes con el CLI de AWS (aws cloudtrail validate-logs). Cifrado y versionado protegen el acceso pero no prueban integridad.',
      },
    ],
  },
  {
    id: 'scs-m6', certId: 'scs', order: 6, title: 'Governance y Compliance', duration: '60 min',
    description: 'AWS Audit Manager, AWS Config avanzado, Organizations SCPs, compliance frameworks y estrategias multi-cuenta.',
    topics: ['AWS Audit Manager frameworks', 'Config Rules custom y managed', 'SCPs preventivos y SCP inheritance', 'AWS Trusted Advisor security checks', 'Compliance reports automáticos'],
    content: [
      {
        type: 'diagram', title: 'Controles Preventivos vs Detectivos vs Correctivos',
        diagram: { type: 'iam', description: 'SCPs (preventivo) → Config Rules (detectivo) → Lambda/SSM (correctivo)' },
      },
      {
        type: 'comparison', title: 'Config Rules vs SCPs vs IAM Policies',
        rows: [
          { feature: 'Control', values: ['SCP', 'Config Rule', 'IAM Policy'] },
          { feature: 'Tipo', values: ['Preventivo (bloquea)', 'Detectivo (alerta)', 'Preventivo (autoriza)'] },
          { feature: 'Alcance', values: ['Cuentas de la organización', 'Recursos en una cuenta', 'Usuarios/roles específicos'] },
          { feature: 'Puede denegar root', values: ['Sí', 'No (solo detecta)', 'No'] },
          { feature: 'Auto-remediation', values: ['No (bloquea la acción)', 'Sí (via EventBridge → Lambda)', 'No'] },
          { feature: 'Ejemplo', values: ['Deny: eliminar CloudTrail', 'Detecta: S3 bucket público', 'Allow: s3:GetObject en ARN específico'] },
        ],
      },
      {
        type: 'keypoints', title: 'AWS Audit Manager: Cómo Funciona',
        points: [
          'Audit Manager mapea tus controles AWS a frameworks de compliance: PCI-DSS, HIPAA, SOC2, GDPR, CIS',
          'Recopila evidencia automáticamente de Config, CloudTrail, Security Hub y otros servicios',
          'Genera reportes listos para auditores con evidencia de cada control requerido',
          'Custom Frameworks: crea tus propios controles de compliance específicos para tu empresa',
          'Assessment: una evaluación continua de tu postura de compliance con un framework específico',
          'Reducción de trabajo manual: en lugar de recopilar evidencia manualmente, Audit Manager lo automatiza',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Compliance y Governance',
        quizQuestion: '¿Cuál es la diferencia entre una SCP (Service Control Policy) de tipo "Allow list" vs "Deny list"?',
        quizOptions: [
          'No hay diferencia, ambas tienen el mismo efecto',
          'Allow list: solo permite servicios explícitamente listados (más restrictivo); Deny list: permite todo excepto lo denegado (más permisivo)',
          'Deny list solo funciona en la cuenta master; Allow list en cuentas member',
          'Allow list otorga permisos adicionales; Deny list los restringe',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Allow list SCP: se adjunta una SCP que solo permite acciones específicas (ej. solo EC2 y S3). Todo lo demás está implícitamente denegado. Muy restrictivo, ideal para cuentas de sandbox. Deny list SCP: se adjunta una SCP FullAWSAccess y SCPs adicionales que deniegan acciones específicas. Todo está permitido excepto lo denegado. Más flexible, común en producción.',
      },
    ],
  },
  {
    id: 'scs-m7', certId: 'scs', order: 7, title: 'Respuesta a Incidentes Automatizada', duration: '65 min',
    description: 'Automatización de respuesta a incidentes con EventBridge, Lambda, SSM Incident Manager y playbooks.',
    topics: ['GuardDuty findings → auto-remediation', 'SSM Incident Manager runbooks', 'EventBridge rules para security events', 'Lambda para aislamiento de instancias', 'Forensics: snapshots y preservación de evidencia'],
    content: [
      {
        type: 'diagram', title: 'Pipeline de Respuesta a Incidentes',
        diagram: { type: 'security', description: 'GuardDuty Finding → EventBridge → Lambda (isolate) → SNS (notify) → SSM Runbook' },
      },
      {
        type: 'code', title: 'Lambda: Auto-aislamiento de EC2 comprometida',
        language: 'python',
        code: `import boto3

ec2 = boto3.client('ec2')
sns = boto3.client('sns')

def handler(event, context):
    # GuardDuty finding via EventBridge
    finding = event['detail']
    instance_id = finding['resource']['instanceDetails']['instanceId']
    account_id = finding['accountId']
    finding_type = finding['type']

    # 1. Aislar instancia: reemplazar SGs con SG de cuarentena (sin inbound/outbound)
    quarantine_sg = 'sg-quarantine-id'
    ec2.modify_instance_attribute(
        InstanceId=instance_id,
        Groups=[quarantine_sg]
    )

    # 2. Preservar evidencia: snapshot de todos los volúmenes
    volumes = ec2.describe_instance_attribute(
        InstanceId=instance_id, Attribute='blockDeviceMapping'
    )['BlockDeviceMappings']

    for vol in volumes:
        ec2.create_snapshot(
            VolumeId=vol['Ebs']['VolumeId'],
            Description=f'FORENSIC-{instance_id}-{finding_type}',
            TagSpecifications=[{'ResourceType': 'snapshot', 'Tags': [
                {'Key': 'ForensicCase', 'Value': finding['id']},
                {'Key': 'InstanceId', 'Value': instance_id},
            ]}]
        )

    # 3. Notificar al equipo de seguridad
    sns.publish(
        TopicArn='arn:aws:sns:us-east-1:123456789:security-alerts',
        Subject=f'INCIDENT: {finding_type} en {instance_id}',
        Message=f'Instancia aislada. Finding ID: {finding["id"]}. Cuenta: {account_id}'
    )

    return {'status': 'isolated', 'instance': instance_id}`,
      },
      {
        type: 'keypoints', title: 'Pasos de Respuesta a Incidentes en AWS',
        points: [
          '1. Detect: GuardDuty, Security Hub, CloudTrail anomalies, Config non-compliance',
          '2. Contain: aislar recurso comprometido (quarantine SG, revocar credenciales IAM, bloquear IP en WAF)',
          '3. Eradicate: terminar instancia comprometida, rotar secretos, eliminar backdoors',
          '4. Preserve: snapshot de volúmenes para forensics ANTES de terminar la instancia',
          '5. Recover: restaurar desde AMI limpia, validar postura de seguridad',
          '6. Learn: post-mortem, actualizar detección y runbooks para prevenir recurrencia',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Incident Response',
        quizQuestion: 'GuardDuty detecta que una instancia EC2 está realizando llamadas a un dominio de C&C (command and control). ¿Cuál es el primer paso de respuesta correcto?',
        quizOptions: [
          'Terminar inmediatamente la instancia EC2',
          'Aislar la instancia (SG de cuarentena) y tomar snapshot forense ANTES de cualquier otra acción',
          'Revocar los IAM roles asociados a la instancia',
          'Bloquear el dominio C&C en Route 53 Resolver DNS Firewall',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'El primer paso es contención (aislamiento) y preservación de evidencia simultáneamente: cambiar los Security Groups a un SG de cuarentena (sin tráfico) para detener la comunicación, y tomar snapshots EBS para análisis forense. Terminar la instancia sin snapshot pierde evidencia crítica. Revocar IAM y bloquear DNS son pasos válidos pero secundarios al aislamiento y preservación.',
      },
    ],
  },
  {
    id: 'scs-m8', certId: 'scs', order: 8, title: 'Preparación Final y Escenarios del Examen', duration: '70 min',
    description: 'Repaso de escenarios avanzados del examen SCS-C02, tips de estrategia y preguntas tipo examen real.',
    topics: ['Cross-account security patterns', 'Encryption key management scenarios', 'Multi-account security architecture', 'Exam tips y trampas comunes', 'Repaso de todos los dominios'],
    content: [
      {
        type: 'video', title: 'SCS-C02 Exam Prep Final',
        videoTitle: 'AWS Security Specialty — Repaso Final y Estrategia de Examen', videoDuration: '50 min',
        videoDescription: 'Repaso completo de los 6 dominios del SCS-C02 con escenarios del examen real, trampas comunes y estrategia para el día del examen.',
        videoChapters: [
          { time: '0:00', label: 'Distribución de dominios y estrategia de estudio' },
          { time: '7:00', label: 'Dominio 1-2: Threat Detection y Logging (32%)' },
          { time: '15:00', label: 'Dominio 3-4: Infrastructure Security e IAM (36%)' },
          { time: '25:00', label: 'Dominio 5-6: Data Protection y Governance (32%)' },
          { time: '35:00', label: 'Trampas comunes y cómo evitarlas' },
          { time: '43:00', label: 'Simulacro de preguntas estilo examen real' },
        ],
      },
      {
        type: 'keypoints', title: 'Los 10 Conceptos Más Evaluados en SCS-C02',
        points: [
          '1. Evaluación de políticas IAM: Deny explícito > SCP > Permission Boundary > Identity Policy > Resource Policy',
          '2. KMS: CMK vs AWS Managed Key vs Customer Managed Key, envelope encryption, key policies',
          '3. CloudTrail: organization trail, log integrity validation, S3 Object Lock para inmutabilidad',
          '4. GuardDuty + EventBridge + Lambda: patrón de auto-remediation para findings',
          '5. VPC Security: Security Groups stateful vs NACLs stateless, Network Firewall para IPS/IDS',
          '6. S3 security: bucket policies, ACLs legacy, Block Public Access, SSE-S3 vs SSE-KMS vs SSE-C',
          '7. SCPs: control preventivo en Organizations, Deny lists vs Allow lists',
          '8. Secrets Manager vs Parameter Store: cuándo usar cada uno, rotación automática',
          '9. WAF: Web ACLs, managed rules, rate-based rules, georestriction',
          '10. Amazon Inspector: EC2 CVEs, ECR image scanning, Lambda code analysis',
        ],
      },
      {
        type: 'quiz', title: 'Quiz Final SCS-C02',
        quizQuestion: 'Una empresa multinacional necesita que todas sus cuentas AWS (en AWS Organizations) usen únicamente KMS CMKs de la región us-east-1 para cifrar datos. Los equipos de desarrollo no deben poder usar AWS Managed Keys ni CMKs de otras regiones. ¿Cuál es la solución más efectiva?',
        quizOptions: [
          'Crear políticas IAM en cada cuenta que denieguen el uso de claves no autorizadas',
          'SCP que deniegue kms:CreateKey, kms:Encrypt, kms:Decrypt excepto cuando la condición aws:RequestedRegion es us-east-1 y las claves son Customer Managed',
          'Config Rule que detecte y alerte cuando se usen claves de otras regiones',
          'Instruir a los equipos de desarrollo sobre la política de claves de la empresa',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Las SCPs son la única forma de imponer controles preventivos a nivel de organización que ni el root de las cuentas member puede evadir. Una SCP con condición aws:RequestedRegion bloquea operaciones KMS en regiones no autorizadas. Config Rule solo detecta (no previene). Las políticas IAM son por cuenta y los desarrolladores podrían modificarlas si tienen permisos IAM:CreatePolicy. Solo la SCP garantiza el control.',
      },
    ],
  },

  // ─── DOP-C02 Módulos 3-8 ─────────────────────────────────────────────────────
  {
    id: 'dop-m3', certId: 'dop', order: 3, title: 'Monitoreo y Observabilidad DevOps', duration: '65 min',
    description: 'CloudWatch avanzado, X-Ray para microservicios, métricas custom, dashboards y alertas compuestas.',
    topics: ['CloudWatch Metrics y Embedded Metric Format', 'CloudWatch Logs Insights avanzado', 'X-Ray service maps y traces', 'Composite Alarms', 'CloudWatch Synthetics canaries'],
    content: [
      {
        type: 'diagram', title: 'Observabilidad Full-Stack en AWS',
        diagram: { type: 'pipeline', description: 'App → X-Ray Traces + CloudWatch Metrics + Logs → Dashboards → Alarms → SNS → Ops' },
      },
      {
        type: 'comparison', title: 'Métricas vs Logs vs Trazas',
        rows: [
          { feature: 'Tipo', values: ['Métricas', 'Logs', 'Trazas (X-Ray)'] },
          { feature: 'Qué captura', values: ['Valores numéricos en el tiempo', 'Eventos textuales detallados', 'Flujo de requests distribuidos'] },
          { feature: 'Pregunta que responde', values: ['¿Está algo mal?', '¿Qué pasó exactamente?', '¿Por qué es lento?'] },
          { feature: 'Costo (relativo)', values: ['Bajo (por métrica)', 'Medio (por GB ingestado)', 'Medio (por trace)'] },
          { feature: 'Tiempo de retención', values: ['15 meses', 'Configurable (infinito en S3)', '30 días (X-Ray)'] },
        ],
      },
      {
        type: 'code', title: 'CloudWatch Embedded Metric Format (EMF) en Lambda',
        language: 'python',
        code: `import json
import time
from aws_embedded_metrics import metric_scope

@metric_scope
def handler(event, context, metrics):
    start = time.time()

    # Procesar orden
    order_id = event.get('order_id')
    result = process_order(order_id)

    duration_ms = (time.time() - start) * 1000

    # Emitir métricas como logs estructurados (sin costo extra de PutMetricData)
    metrics.put_dimensions({'Service': 'OrderProcessing', 'Environment': 'prod'})
    metrics.put_metric('OrderProcessingTime', duration_ms, 'Milliseconds')
    metrics.put_metric('OrdersProcessed', 1, 'Count')
    metrics.put_metric('OrderValue', result.get('amount', 0), 'None')
    metrics.set_property('OrderId', order_id)

    return result`,
      },
      {
        type: 'quiz', title: 'Quiz: Observabilidad',
        quizQuestion: 'Quieres una alarma que se active SOLO cuando CPU > 80% Y errores de aplicación > 50/min al mismo tiempo. Una alarma individual no es suficiente. ¿Qué usar?',
        quizOptions: ['Dos alarmas separadas enviando al mismo SNS topic', 'CloudWatch Composite Alarm combinando ambas con operador AND', 'Métrica matemática que multiplique CPU por errores', 'EventBridge Rule con condición compuesta'],
        quizCorrectIndex: 1,
        quizExplanation: 'CloudWatch Composite Alarms combinan múltiples alarmas con operadores lógicos (AND, OR, NOT). En este caso: ALARM(cpu-alarm) AND ALARM(error-alarm). Reduce alertas falsas positivas porque solo se activa cuando ambas condiciones son verdaderas simultáneamente. También soporta alertar en INSUFFICIENT_DATA.',
      },
    ],
  },
  {
    id: 'dop-m4', certId: 'dop', order: 4, title: 'Seguridad y Compliance como Código', duration: '60 min',
    description: 'Security as Code: Config Rules, cfn-guard, AWS Security Hub, SCPs y automatización de compliance.',
    topics: ['cfn-guard para IaC security', 'Config Rules custom con Lambda', 'Security Hub standards', 'Auto-remediation con SSM Automation', 'SAST/DAST en pipelines CI/CD'],
    content: [
      {
        type: 'video', title: 'Security as Code en DevOps',
        videoTitle: 'Security as Code — Compliance Automatizado en Pipelines DevOps', videoDuration: '42 min',
        videoDescription: 'Integra seguridad en tu pipeline CI/CD: valida IaC antes del deploy, detecta drift de compliance y auto-remedia incumplimientos automáticamente.',
        videoChapters: [
          { time: '0:00', label: 'DevSecOps: shift-left security en el SDLC' },
          { time: '6:00', label: 'cfn-guard: validar CloudFormation contra políticas de seguridad' },
          { time: '13:00', label: 'Config Rules managed y custom con Lambda' },
          { time: '21:00', label: 'Auto-remediation: Config → SSM Automation Runbook' },
          { time: '30:00', label: 'Security Hub: aggregar y priorizar hallazgos' },
          { time: '37:00', label: 'CodePipeline con Security Gate: bloquear si hay findings críticos' },
        ],
      },
      {
        type: 'code', title: 'cfn-guard: Política de Seguridad para CloudFormation',
        language: 'yaml',
        code: `# security-rules.guard
# Regla: S3 buckets deben tener cifrado habilitado
rule s3_encryption_enabled {
    AWS::S3::Bucket {
        Properties.BucketEncryption exists
        Properties.BucketEncryption.ServerSideEncryptionConfiguration[*].ServerSideEncryptionByDefault.SSEAlgorithm == "aws:kms"
    }
}

# Regla: RDS debe tener Multi-AZ en producción
rule rds_multiaz_required when %env == "prod" {
    AWS::RDS::DBInstance {
        Properties.MultiAZ == true
        Properties.DeletionProtection == true
    }
}

# Regla: Security Groups no deben abrir el puerto 22 al mundo
rule no_ssh_from_internet {
    AWS::EC2::SecurityGroup {
        Properties.SecurityGroupIngress[*] {
            !(FromPort == 22 && CidrIp == "0.0.0.0/0")
        }
    }
}`,
      },
      {
        type: 'quiz', title: 'Quiz: Security as Code',
        quizQuestion: 'Un Config Rule detecta que un bucket S3 tiene acceso público habilitado. ¿Cómo configuras auto-remediation sin intervención manual?',
        quizOptions: [
          'Crear una alarma de CloudWatch que envíe email al equipo de seguridad',
          'Config Rule → SSM Automation Document que ejecuta aws s3api put-public-access-block automáticamente',
          'Lambda que se ejecuta manualmente cuando el equipo recibe la alerta',
          'SCP que bloquee la creación de buckets públicos (retroactivo no funciona)',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'AWS Config soporta auto-remediation: cuando la regla detecta non-compliance, ejecuta automáticamente un SSM Automation Document (runbook). El documento "AWS-ConfigureS3BucketPublicAccessBlock" está disponible como managed runbook y bloquea el acceso público sin intervención humana. La combinación Config Rule + SSM Automation es el patrón estándar de auto-remediation en DevOps/DevSecOps.',
      },
    ],
  },
  {
    id: 'dop-m5', certId: 'dop', order: 5, title: 'Alta Disponibilidad y Fault Tolerance', duration: '70 min',
    description: 'Chaos Engineering con FIS, GameDays, Route 53 failover avanzado, Aurora Global y patrones multi-región.',
    topics: ['AWS Fault Injection Simulator (FIS)', 'Chaos Engineering metodología', 'Route 53 Health Checks y failover', 'Aurora Global Database failover', 'Multi-region Active-Active'],
    content: [
      {
        type: 'diagram', title: 'Arquitectura Multi-Región Active-Active',
        diagram: { type: 'ha', description: 'Route 53 Latency → ALB region-A + ALB region-B → Aurora Global (primary + secondary)' },
      },
      {
        type: 'keypoints', title: 'Chaos Engineering con AWS FIS',
        points: [
          'FIS (Fault Injection Simulator): inyecta fallas controladas en producción/staging para validar resiliencia',
          'Experimentos FIS: terminar instancias EC2, inyectar latencia de red, hacer fail a AZs enteras, throttlear APIs',
          'Stop Conditions: si una métrica CloudWatch cruza un threshold, FIS detiene el experimento automáticamente',
          'GameDays: ejercicios planificados donde el equipo practica responder a incidentes simulados',
          'Principio: el sistema debe comportarse como está documentado bajo condiciones de falla',
          'Progresión: primero en staging, luego en producción con blast radius mínimo (baja en el % afectado)',
        ],
      },
      {
        type: 'comparison', title: 'Estrategias de Failover Multi-Región',
        rows: [
          { feature: 'Estrategia', values: ['Route 53 Failover', 'Global Accelerator', 'CloudFront Origin Failover'] },
          { feature: 'Tipo de tráfico', values: ['DNS (HTTP/HTTPS/cualquier)', 'TCP/UDP anycast', 'HTTP/HTTPS estático/dinámico'] },
          { feature: 'TTL/switchover', values: ['Según TTL DNS (segundos)', 'Sub-segundo (anycast)', 'Según cache TTL'] },
          { feature: 'Health check', values: ['Route 53 Health Checks', 'Endpoint health automático', 'Origin response codes'] },
          { feature: 'Ideal para', values: ['Apps web con DNS control', 'Gaming, IoT, latencia crítica', 'CDN con failover de origen'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: HA y Fault Tolerance',
        quizQuestion: 'Ejecutas un experimento de Chaos Engineering terminando instancias EC2 aleatoriamente. El Auto Scaling Group reemplaza las instancias en 3 minutos, pero el health check del ALB tarda 5 minutos en detectar la nueva instancia como healthy. ¿Cuál es el problema y la solución?',
        quizOptions: [
          'El problema es el ASG; solución: aumentar el número mínimo de instancias',
          'El health check del ALB tarda demasiado; solución: reducir el HealthCheckIntervalSeconds y el threshold de healthy checks en el Target Group',
          'Chaos Engineering no debería usarse en producción; usar solo en staging',
          'El problema es el tipo de instancia; usar instancias más grandes que fallen menos',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'El cuello de botella es el health check lento del ALB. Solución: reducir HealthCheckIntervalSeconds (de 30 a 10 segundos) y HealthyThresholdCount (de 5 a 2 checks exitosos). Esto permite que el ALB detecte y sirva tráfico a la nueva instancia en ~20 segundos en lugar de 5 minutos. El Chaos Engineering ha revelado exactamente este tipo de configuración subóptima.',
      },
    ],
  },
  {
    id: 'dop-m6', certId: 'dop', order: 6, title: 'Respuesta a Incidentes y Runbooks', duration: '60 min',
    description: 'SSM Incident Manager, runbooks de automatización, OpsCenter, EventBridge para eventos operacionales.',
    topics: ['SSM Incident Manager', 'OpsCenter OpsItems', 'EventBridge operacional', 'SSM Automation Runbooks', 'On-call y escalation policies'],
    content: [
      {
        type: 'video', title: 'Incident Management con Systems Manager',
        videoTitle: 'AWS Systems Manager — Incident Manager y Automatización de Runbooks', videoDuration: '40 min',
        videoDescription: 'Responde a incidentes más rápido con SSM Incident Manager: runbooks automáticos, colaboración en tiempo real y métricas de SLA.',
        videoChapters: [
          { time: '0:00', label: 'MTTD y MTTR: métricas de incident management' },
          { time: '6:00', label: 'SSM Incident Manager: crear un response plan' },
          { time: '13:00', label: 'OpsCenter: agregar y gestionar OpsItems operacionales' },
          { time: '20:00', label: 'Runbooks de automatización: SSM Automation Documents' },
          { time: '28:00', label: 'EventBridge: disparar respuesta automática a eventos AWS' },
          { time: '35:00', label: 'Post-incident analysis y action items' },
        ],
      },
      {
        type: 'keypoints', title: 'SSM Incident Manager: Conceptos Clave',
        points: [
          'Response Plan: define qué hacer cuando ocurre un incidente (runbook, contacts, escalation)',
          'Incident: evento activo con timeline, involucrados, métricas de impacto y estado',
          'Runbook: lista de pasos automáticos y manuales para resolver el incidente',
          'Contact: persona o equipo a notificar (SMS, email, PagerDuty, OpsGenie)',
          'Engagement Plan: escalation si el contacto primario no responde en X minutos',
          'Post-incident analysis: plantilla automática con timeline del incidente, causas y acciones preventivas',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Incident Response',
        quizQuestion: 'Una alarma de CloudWatch detecta que el error rate de una API Lambda supera el 20%. Quieres que automáticamente: 1) Se abra un incidente en Incident Manager, 2) Se ejecute un runbook de diagnóstico, 3) Se notifique al equipo de guardia. ¿Cómo implementas esto?',
        quizOptions: [
          'La alarma envía email al equipo; el equipo hace el resto manualmente',
          'CloudWatch Alarm → EventBridge → Lambda → SSM StartIncident API + SSM StartAutomationExecution + SNS',
          'CloudWatch Alarm → SNS → PagerDuty únicamente',
          'Config Rule que detecta errores altos y crea OpsItems',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'El patrón es: CloudWatch Alarm (ALARM state) → EventBridge Rule → Lambda orquestador que llama: 1) ssm:StartIncident para abrir el incidente automáticamente con el Response Plan configurado (que incluye el runbook y los contactos). SSM Incident Manager ejecuta el runbook y notifica al equipo automáticamente según el engagement plan. Todo sin intervención humana en los primeros minutos críticos.',
      },
    ],
  },
  {
    id: 'dop-m7', certId: 'dop', order: 7, title: 'Contenedores y GitOps en DevOps', duration: '70 min',
    description: 'CI/CD para contenedores ECS/EKS, GitOps con ArgoCD y Flux, Image scanning en ECR y Blue/Green con CodeDeploy.',
    topics: ['CodePipeline para ECS deployments', 'ECR Image scanning con Inspector', 'EKS con Helm y GitOps', 'Blue/Green ECS con CodeDeploy', 'Amazon CodeCatalyst'],
    content: [
      {
        type: 'diagram', title: 'Pipeline GitOps para Contenedores',
        diagram: { type: 'pipeline', description: 'Git commit → CodeBuild (build+scan) → ECR → CodeDeploy → ECS Blue/Green' },
      },
      {
        type: 'code', title: 'CodePipeline: Deploy Blue/Green en ECS',
        language: 'yaml',
        code: `# taskdef.json — Task Definition para ECS
{
  "family": "my-app",
  "containerDefinitions": [{
    "name": "app",
    "image": "<IMAGE1_NAME>",
    "portMappings": [{"containerPort": 8080, "protocol": "tcp"}],
    "environment": [{"name": "ENV", "value": "production"}],
    "logConfiguration": {
      "logDriver": "awslogs",
      "options": {
        "awslogs-group": "/ecs/my-app",
        "awslogs-region": "us-east-1",
        "awslogs-stream-prefix": "ecs"
      }
    }
  }],
  "cpu": "256", "memory": "512",
  "networkMode": "awsvpc",
  "requiresCompatibilities": ["FARGATE"]
}

# appspec.yaml — CodeDeploy para ECS Blue/Green
version: 0.0
Resources:
  - TargetService:
      Type: AWS::ECS::Service
      Properties:
        TaskDefinition: <TASK_DEFINITION>
        LoadBalancerInfo:
          ContainerName: "app"
          ContainerPort: 8080
Hooks:
  - BeforeAllowTraffic: "arn:aws:lambda:us-east-1:123:function:validate-green"
  - AfterAllowTraffic: "arn:aws:lambda:us-east-1:123:function:smoke-test"`,
      },
      {
        type: 'keypoints', title: 'ECR Image Scanning y Seguridad de Contenedores',
        points: [
          'ECR Basic Scanning: escaneo manual o en push usando Clair. Detecta CVEs conocidos.',
          'ECR Enhanced Scanning: usa Amazon Inspector para escaneo continuo (no solo en push). Detecta nuevas CVEs incluso en imágenes viejas.',
          'Práctica: bloquear el pipeline si hay CVEs críticos/altos usando CodeBuild + Inspector findings API',
          'Immutable tags: activa ECR immutable image tags para evitar que se sobreescriba una imagen taggeada',
          'ECR Lifecycle Policies: elimina automáticamente imágenes viejas para reducir costos de almacenamiento',
          'VPC Endpoint para ECR: evita que las instancias ECS descarguen imágenes por internet público',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: CI/CD para Contenedores',
        quizQuestion: 'Tu pipeline hace deploy Blue/Green a ECS con CodeDeploy. El hook AfterAllowTraffic ejecuta smoke tests que fallan. ¿Qué hace CodeDeploy automáticamente?',
        quizOptions: [
          'Detiene el deployment y espera intervención manual',
          'Revierte automáticamente el tráfico al environment Blue (versión anterior) y marca el deployment como fallido',
          'Intenta el deployment 3 veces antes de fallar',
          'Envía notificación pero mantiene el tráfico en Green (nueva versión)',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Si cualquier hook de lifecycle (BeforeAllowTraffic, AfterAllowTraffic) falla (función Lambda devuelve error o timeout), CodeDeploy ejecuta automáticamente rollback: devuelve el 100% del tráfico al environment Blue original y termina las tareas Green. Esto garantiza zero-downtime incluso cuando el deployment falla en producción.',
      },
    ],
  },
  {
    id: 'dop-m8', certId: 'dop', order: 8, title: 'Preparación Final DOP-C02', duration: '70 min',
    description: 'Repaso de todos los dominios del DOP-C02, escenarios complejos de examen y tips para el día del examen.',
    topics: ['Los 6 dominios del DOP-C02 repaso', 'Escenarios de arquitectura DevOps compleja', 'Tips anti-trampas del examen', 'Preguntas de práctica avanzadas'],
    content: [
      {
        type: 'video', title: 'DOP-C02 Exam Prep Final',
        videoTitle: 'DevOps Engineer Professional — Repaso Final y Exam Strategy', videoDuration: '52 min',
        videoDescription: 'Consolida todo lo aprendido: dominios clave, patrones de arquitectura DevOps más evaluados y estrategia para aprobar DOP-C02.',
        videoChapters: [
          { time: '0:00', label: 'Distribución de dominios DOP-C02 y pesos' },
          { time: '8:00', label: 'SDLC Automation (22%): CodePipeline avanzado' },
          { time: '16:00', label: 'Configuration Management & IaC (17%): CloudFormation + CDK' },
          { time: '24:00', label: 'Monitoring & Logging (15%) y Policies (10%)' },
          { time: '32:00', label: 'Incident Response (18%) y HA/Fault Tolerance (18%)' },
          { time: '42:00', label: 'Preguntas tramposas y cómo identificarlas' },
        ],
      },
      {
        type: 'keypoints', title: 'Top Patrones Evaluados en DOP-C02',
        points: [
          'CI/CD multi-stage: CodePipeline con parallel actions, manual approvals y gates de seguridad',
          'IaC avanzado: CloudFormation StackSets cross-account, CDK constructs, cfn-guard para security',
          'Deployment strategies: canary vs linear vs blue/green — cuándo y por qué cada uno',
          'Auto-remediation: Config Rule → EventBridge → Lambda / SSM Automation Runbook',
          'HA: Chaos Engineering con FIS, Route 53 failover, Aurora Global Database failover',
          'Multi-account: Control Tower landing zones, StackSets para compliance baseline, RAM para compartir recursos',
          'Contenedores DevOps: ECR scanning, CodeDeploy Blue/Green en ECS, GitOps',
          'Observabilidad: CloudWatch Composite Alarms, EMF, X-Ray sampling rules, Synthetics canaries',
        ],
      },
      {
        type: 'quiz', title: 'Quiz Final DOP-C02',
        quizQuestion: 'Una empresa tiene 200 cuentas AWS en Organizations. Necesita desplegar automáticamente una nueva Config Rule en todas las cuentas cuando una nueva OU se crea. ¿Cuál es la solución más automatizada?',
        quizOptions: [
          'Script que itera sobre todas las cuentas y aplica la Config Rule manualmente',
          'CloudFormation StackSets con Organizations integration y auto-deployment habilitado para nuevas cuentas de la OU',
          'AWS Control Tower que despliega guardrails automáticamente',
          'Lambda que ejecuta AWS CLI en cada cuenta usando cross-account roles',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'CloudFormation StackSets con Organizations integration permite: 1) Desplegar automáticamente en todas las cuentas existentes de una OU. 2) Con "Automatic deployment" habilitado, las nuevas cuentas que se añadan a la OU reciben el Stack automáticamente sin intervención. Control Tower también automatiza, pero StackSets es la respuesta más precisa para desplegar Config Rules específicas.',
      },
    ],
  },

  // ─── DEA-C01 Módulos 1-8 ─────────────────────────────────────────────────────
  {
    id: 'dea-m1', certId: 'dea', order: 1, title: 'Fundamentos de Data Engineering en AWS', duration: '55 min',
    description: 'Arquitectura de data lakes, principios de data engineering, S3 como base del lake y AWS Glue Data Catalog.',
    topics: ['Data Lake vs Data Warehouse vs Data Lakehouse', 'S3 como data lake foundation', 'AWS Glue Data Catalog', 'Lake Formation overview', 'Formatos de archivo: Parquet, ORC, Avro'],
    content: [
      {
        type: 'diagram', title: 'Arquitectura de Data Lake en AWS',
        diagram: { type: 'storage', description: 'Sources → S3 (raw/processed/curated) → Glue Catalog → Athena/Redshift/EMR' },
      },
      {
        type: 'comparison', title: 'Data Lake vs Data Warehouse vs Lakehouse',
        rows: [
          { feature: 'Arquitectura', values: ['Data Lake (S3)', 'Data Warehouse (Redshift)', 'Lakehouse (S3 + Iceberg)'] },
          { feature: 'Schema', values: ['Schema-on-read', 'Schema-on-write', 'Schema-on-write (flexible)'] },
          { feature: 'Datos soportados', values: ['Todos (raw, semi, structured)', 'Solo estructurados', 'Todos con transacciones ACID'] },
          { feature: 'Costo', values: ['Bajo (S3 almacenamiento)', 'Alto (cómputo MPP siempre)', 'Bajo-medio'] },
          { feature: 'Ideal para', values: ['Exploración, ML, archivos', 'BI y reportes críticos', 'BI + ML + streaming unificado'] },
        ],
      },
      {
        type: 'keypoints', title: 'Formatos de Archivo para Analytics',
        points: [
          'Parquet: columnar, compresión excelente, ideal para Athena y Redshift Spectrum. Reduce datos escaneados 80-95%.',
          'ORC: columnar optimizado para Hive/Spark. Similar a Parquet pero mejor con Hive. Soporta ACID.',
          'Avro: row-based, excelente para streaming (Kafka). Schema evolution robusto. Ideal para ingestión.',
          'JSON: legible por humanos, schema flexible, pero caro en Athena (escanea todo el archivo).',
          'CSV: simple pero sin compresión nativa eficiente. Evitar para analytics a gran escala.',
          'Regla: convierte a Parquet con snappy compression en el landing stage del ETL para máxima eficiencia.',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Fundamentos',
        quizQuestion: 'Un data lake en S3 almacena 50TB de logs en formato JSON sin comprimir. Las consultas con Athena son lentas y costosas (escanean el dataset completo). ¿Cuál es la solución más efectiva?',
        quizOptions: [
          'Mover todos los datos a Redshift para consultas más rápidas',
          'Usar AWS Glue para convertir los JSON a Parquet con particionamiento por fecha y compresión snappy',
          'Aumentar el número de columnas en el JSON para más información por archivo',
          'Usar Kinesis Data Firehose para reenviar los datos a S3 en paralelo',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Convertir JSON a Parquet con snappy compression: 1) Columnar storage — Athena lee solo las columnas necesarias (no todo el archivo). 2) Compresión — reduce el tamaño 70-80%, disminuyendo costo (Athena cobra por bytes escaneados). 3) Particionamiento por fecha — las consultas con filtro de fecha escanean solo particiones relevantes. Esta optimización puede reducir costos de Athena en 95%.',
      },
    ],
  },
  {
    id: 'dea-m2', certId: 'dea', order: 2, title: 'Ingesta de Datos: Streaming y Batch', duration: '65 min',
    description: 'Kinesis Data Streams, Kinesis Firehose, MSK (Kafka), AppFlow y estrategias de ingesta batch vs streaming.',
    topics: ['Kinesis Data Streams: shards y retention', 'Kinesis Firehose: destinos y transformación', 'Amazon MSK (Kafka gestionado)', 'AWS AppFlow para SaaS', 'Batch vs Streaming: cuándo usar cada uno'],
    content: [
      {
        type: 'video', title: 'Ingesta de Datos en AWS',
        videoTitle: 'AWS Data Ingestion — Kinesis, MSK y AppFlow', videoDuration: '48 min',
        videoDescription: 'Aprende a ingestar datos de cualquier fuente en AWS: streaming en tiempo real con Kinesis y MSK, y batch con AppFlow y DataSync.',
        videoChapters: [
          { time: '0:00', label: 'Batch vs Streaming: cuándo usar cada paradigma' },
          { time: '7:00', label: 'Kinesis Data Streams: shards, retención y consumidores' },
          { time: '15:00', label: 'Kinesis Firehose: entrega automática sin gestionar consumidores' },
          { time: '23:00', label: 'Amazon MSK: Kafka gestionado para casos avanzados' },
          { time: '32:00', label: 'AWS AppFlow: integrar SaaS (Salesforce, Slack) con AWS' },
          { time: '40:00', label: 'Decisión: Kinesis vs MSK vs SQS para streaming' },
        ],
      },
      {
        type: 'comparison', title: 'Kinesis Data Streams vs Firehose vs MSK',
        rows: [
          { feature: 'Servicio', values: ['Kinesis Data Streams', 'Kinesis Firehose', 'Amazon MSK'] },
          { feature: 'Gestión', values: ['Gestionado (shards)', 'Totalmente gestionado', 'Gestionado (brokers)'] },
          { feature: 'Latencia', values: ['Milisegundos', 'Buffer: 60s - 15min', 'Milisegundos'] },
          { feature: 'Consumidores', values: ['Múltiples (Lambda, KCL, Flink)', 'Solo destinos predefinidos', 'Cualquier app Kafka'] },
          { feature: 'Replay', values: ['Sí (hasta 365 días)', 'No (entrega y elimina)', 'Sí (configurable)'] },
          { feature: 'Ideal para', values: ['Procesamiento custom multi-consumidor', 'Entrega simple a S3/Redshift', 'Migrar ecosistema Kafka existente'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Ingesta de Datos',
        quizQuestion: 'Una aplicación necesita ingestar eventos de clickstream (10,000 eventos/segundo) y: 1) Procesarlos en tiempo real para detección de fraude, 2) Archivarlos en S3 para análisis histórico. ¿Cuál es la mejor arquitectura?',
        quizOptions: [
          'SQS para buffer → Lambda para procesamiento → S3 para archivo',
          'Kinesis Data Streams → Lambda (real-time fraud detection) Y Kinesis Firehose (desde el mismo stream → S3 archive)',
          'Kinesis Firehose directo a S3, luego Lambda que lee S3 para fraude',
          'DynamoDB Streams → Lambda → S3',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Kinesis Data Streams permite múltiples consumidores del mismo stream: Lambda para detección de fraude en tiempo real (<1s) Y Kinesis Firehose como consumidor que archiva a S3 (con buffer de 60-900s). Ambos leen del mismo stream independientemente. SQS no tiene múltiples consumidores independientes. Firehose directo a S3 no permite procesamiento real-time en paralelo.',
      },
    ],
  },
  {
    id: 'dea-m3', certId: 'dea', order: 3, title: 'ETL con AWS Glue', duration: '65 min',
    description: 'AWS Glue ETL jobs (Spark y Python Shell), Glue Studio, crawlers, Data Quality y Glue Workflows.',
    topics: ['Glue Jobs: Spark vs Python Shell', 'Glue Studio (no-code/low-code ETL)', 'Glue Crawlers para schema discovery', 'Glue Data Quality rules', 'Glue Workflows y triggers'],
    content: [
      {
        type: 'video', title: 'AWS Glue ETL Profundo',
        videoTitle: 'AWS Glue — ETL Serverless para Data Engineers', videoDuration: '50 min',
        videoDescription: 'Domina AWS Glue: crea jobs ETL con Spark, descubre esquemas automáticamente con crawlers y orquesta pipelines complejos con Workflows.',
        videoChapters: [
          { time: '0:00', label: 'Glue arquitectura: catalog, jobs, crawlers y connections' },
          { time: '7:00', label: 'Glue Jobs: DPUs, workers y tipos (Standard, G.1X, G.2X)' },
          { time: '14:00', label: 'ETL con PySpark en Glue: transformaciones comunes' },
          { time: '22:00', label: 'Glue Studio: pipeline visual sin código' },
          { time: '30:00', label: 'Crawlers: auto-discovery de esquemas en S3, RDS, JDBC' },
          { time: '40:00', label: 'Glue Data Quality: DQ rules y validación automática' },
        ],
      },
      {
        type: 'code', title: 'Glue Job: ETL JSON a Parquet con transformaciones',
        language: 'python',
        code: `import sys
from awsglue.transforms import *
from awsglue.utils import getResolvedOptions
from pyspark.context import SparkContext
from awsglue.context import GlueContext
from awsglue.dynamicframe import DynamicFrame
from pyspark.sql.functions import col, to_date, upper, trim

args = getResolvedOptions(sys.argv, ['JOB_NAME'])
sc = SparkContext()
glueContext = GlueContext(sc)
spark = glueContext.spark_session

# Leer desde S3 usando el Data Catalog
datasource = glueContext.create_dynamic_frame.from_catalog(
    database="raw_db",
    table_name="events_json",
    push_down_predicate="partition_date >= '2024-01-01'"  # filtro en particiones
)

# Convertir a DataFrame para transformaciones con Spark SQL
df = datasource.toDF()

# Transformaciones
df_clean = df \
    .filter(col("user_id").isNotNull()) \
    .withColumn("event_date", to_date(col("timestamp"))) \
    .withColumn("country", upper(trim(col("country")))) \
    .drop("_raw_json")  # eliminar columna redundante

# Volver a DynamicFrame y escribir en Parquet particionado
df_out = DynamicFrame.fromDF(df_clean, glueContext, "df_out")
glueContext.write_dynamic_frame.from_options(
    frame=df_out,
    connection_type="s3",
    connection_options={
        "path": "s3://processed-data/events/",
        "partitionKeys": ["event_date", "country"]
    },
    format="parquet",
    format_options={"compression": "snappy"}
)`,
      },
      {
        type: 'quiz', title: 'Quiz: Glue ETL',
        quizQuestion: '¿Cuál es la diferencia entre un Glue Job de tipo "Spark" y "Python Shell"?',
        quizOptions: [
          'Python Shell es más rápido; Spark es para datos pequeños',
          'Spark: distribuido (múltiples DPUs, procesa TB/PB), ideal para big data. Python Shell: single node (1 DPU), ideal para tareas simples como mover archivos o llamar APIs.',
          'Son idénticos en capacidad pero difieren en el lenguaje de programación',
          'Spark requiere Kubernetes; Python Shell funciona sin infraestructura',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Glue Spark Jobs usan Apache Spark distribuido: escala horizontalmente con múltiples DPUs (Data Processing Units), cada DPU = 4 vCPUs + 16GB RAM. Procesa datasets de TB a PB. Glue Python Shell corre en un solo nodo con hasta 1 DPU. Ideal para ETL simple: mover archivos, llamar APIs externas, ejecutar SQL en Redshift. Para big data, siempre Spark.',
      },
    ],
  },
  {
    id: 'dea-m4', certId: 'dea', order: 4, title: 'Data Warehousing con Amazon Redshift', duration: '65 min',
    description: 'Redshift arquitectura MPP, distribución y sort keys, Redshift Spectrum, concurrency scaling y Redshift Serverless.',
    topics: ['Redshift columnar storage y MPP', 'Distribution styles: EVEN, KEY, ALL', 'Sort keys: compound vs interleaved', 'Redshift Spectrum para S3', 'Redshift Serverless vs provisioned'],
    content: [
      {
        type: 'video', title: 'Amazon Redshift Deep Dive',
        videoTitle: 'Amazon Redshift — Data Warehouse a Escala de Petabytes', videoDuration: '52 min',
        videoDescription: 'Domina Redshift: desde la arquitectura MPP hasta optimización de queries con distribution keys y sort keys para máxima performance.',
        videoChapters: [
          { time: '0:00', label: 'Redshift arquitectura: leader node, compute nodes, slices' },
          { time: '8:00', label: 'Columnar storage: por qué es 10x más rápido para analytics' },
          { time: '15:00', label: 'Distribution styles: EVEN, KEY y ALL — cuándo usar cada uno' },
          { time: '24:00', label: 'Sort keys: compound vs interleaved — impacto en queries' },
          { time: '33:00', label: 'Redshift Spectrum: query de S3 desde Redshift' },
          { time: '43:00', label: 'Redshift Serverless: auto-scaling sin gestionar clusters' },
        ],
      },
      {
        type: 'comparison', title: 'Distribution Styles en Redshift',
        rows: [
          { feature: 'Estilo', values: ['EVEN', 'KEY', 'ALL'] },
          { feature: 'Cómo distribuye', values: ['Round-robin entre nodos', 'Por valor de una columna', 'Copia completa en cada nodo'] },
          { feature: 'Join performance', values: ['Colocation shuffle (lento)', 'Excelente si join por la misma key', 'Excelente (datos locales)'] },
          { feature: 'Cuándo usar', values: ['Tablas sin patrón de join claro', 'Tablas grandes con join frecuente', 'Tablas de dimensión pequeñas'] },
          { feature: 'Ejemplo', values: ['Tabla de logs random', 'Fact table por customer_id', 'Tabla de países (200 filas)'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Redshift',
        quizQuestion: 'Una tabla de órdenes (500M filas) se une frecuentemente a una tabla de clientes (10M filas) por customer_id. Las queries son lentas por data movement entre nodos. ¿Cuál es la optimización correcta?',
        quizOptions: [
          'DISTKEY ALL en ambas tablas para tener todos los datos en cada nodo',
          'DISTKEY customer_id en la tabla de órdenes y DISTKEY customer_id en la tabla de clientes para colocation del join',
          'DISTSTYLE EVEN en ambas tablas y aumentar el número de nodos',
          'Mover la tabla de clientes a ElastiCache para acceso más rápido',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Cuando dos tablas grandes se unen frecuentemente por la misma columna, usar DISTKEY con esa columna en ambas tablas garantiza que las filas con el mismo customer_id estén en el mismo nodo (colocation). Esto elimina el data movement entre nodos durante el join, que es la causa principal de la lentitud. DISTALL solo es apropiado para tablas pequeñas (dimensión).',
      },
    ],
  },
  {
    id: 'dea-m5', certId: 'dea', order: 5, title: 'Consultas y Analytics: Athena, EMR y QuickSight', duration: '60 min',
    description: 'Athena serverless SQL, EMR para big data con Spark/Hive, QuickSight para BI y Amazon OpenSearch.',
    topics: ['Athena: particionamiento y optimización', 'EMR clusters y tipos de nodos', 'Spark en EMR vs Glue', 'QuickSight SPICE y datasets', 'OpenSearch para log analytics'],
    content: [
      {
        type: 'comparison', title: 'Athena vs EMR vs Redshift para Consultas',
        rows: [
          { feature: 'Servicio', values: ['Athena', 'EMR', 'Redshift'] },
          { feature: 'Tipo', values: ['Serverless SQL sobre S3', 'Cluster Spark/Hive/Presto', 'Data Warehouse MPP'] },
          { feature: 'Gestión', values: ['Zero gestión', 'Alta (cluster sizing, tuning)', 'Media (provisioned) o ninguna (serverless)'] },
          { feature: 'Costo', values: ['Por bytes escaneados ($5/TB)', 'Por hora de cluster (variable)', 'Por hora de nodo (costoso para batch)'] },
          { feature: 'Ideal para', values: ['Queries ad-hoc, exploración', 'ML, Spark custom, datos masivos', 'BI crítico, queries frecuentes'] },
        ],
      },
      {
        type: 'keypoints', title: 'Optimizaciones Clave de Athena',
        points: [
          'Particionamiento: divide datos en S3 por fecha/región/categoría. Queries con filtros de partición reducen escaneo drásticamente.',
          'Formato columnar: Parquet/ORC reducen bytes escaneados 80-95% vs JSON/CSV.',
          'Compresión: snappy (rápido) o gzip (más comprimido). Siempre comprimir datos en S3.',
          'Columnar pruning: SELECT solo las columnas necesarias (no SELECT *).',
          'Workgroups: aísla usuarios, aplica límites de costo y habilita query result reuse.',
          'CTAS (Create Table As Select): materializa resultados de queries lentas como tablas Parquet para reusar.',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Analytics',
        quizQuestion: 'Tienes logs en S3 particionados por año/mes/día. Una query de Athena que filtra por `WHERE fecha = "2024-01-15"` sigue escaneando todos los datos. ¿Por qué y cómo solucionarlo?',
        quizOptions: [
          'Athena no soporta filtros en columnas de fecha. Usar Redshift.',
          'El particionamiento en S3 existe pero no está registrado en el Glue Data Catalog. Ejecutar MSCK REPAIR TABLE o añadir particiones manualmente.',
          'Las columnas de fecha necesitan un sort key. Recrear la tabla con sort key en Glue.',
          'Athena siempre escanea todos los datos, no soporta partition pruning.',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'El particionamiento físico en S3 (carpetas year=2024/month=01/day=15/) solo funciona si está registrado en el Glue Data Catalog. Si añadiste particiones manualmente a S3 sin actualizar el Catalog, Athena no sabe que existen. Solución: ejecutar ALTER TABLE ADD PARTITION o MSCK REPAIR TABLE (descubre y añade todas las particiones automáticamente). En adelante, usar Kinesis Firehose o Glue que actualizan el Catalog automáticamente.',
      },
    ],
  },
  {
    id: 'dea-m6', certId: 'dea', order: 6, title: 'Migración y Transferencia de Datos', duration: '55 min',
    description: 'AWS DMS, AWS DataSync, Snow Family y estrategias de migración de bases de datos a AWS.',
    topics: ['AWS DMS: full-load y CDC', 'Schema Conversion Tool (SCT)', 'AWS DataSync para NFS/SMB/S3', 'Snow Family: Snowcone, Snowball, Snowmobile', 'AWS Transfer Family (SFTP/FTPS)'],
    content: [
      {
        type: 'video', title: 'Migración de Datos a AWS',
        videoTitle: 'AWS Data Migration — DMS, DataSync y Snow Family', videoDuration: '45 min',
        videoDescription: 'Migra datos on-premises a AWS con mínimo downtime: bases de datos con DMS, archivos con DataSync y petabytes físicamente con Snow Family.',
        videoChapters: [
          { time: '0:00', label: 'Estrategias de migración: cuándo usar qué servicio' },
          { time: '6:00', label: 'AWS DMS: full-load + CDC para migración con mínimo downtime' },
          { time: '14:00', label: 'Schema Conversion Tool: convertir Oracle a Aurora PostgreSQL' },
          { time: '22:00', label: 'AWS DataSync: migrar filesystems NFS/SMB a S3/EFS/FSx' },
          { time: '31:00', label: 'Snow Family: Snowcone (8TB), Snowball Edge (80TB), Snowmobile (100PB)' },
          { time: '38:00', label: 'AWS Transfer Family: SFTP managed para S3 y EFS' },
        ],
      },
      {
        type: 'comparison', title: 'Cuándo Usar DMS vs DataSync vs Snow',
        rows: [
          { feature: 'Servicio', values: ['AWS DMS', 'AWS DataSync', 'Snow Family'] },
          { feature: 'Tipo de datos', values: ['Bases de datos (SQL/NoSQL)', 'Archivos (NFS, SMB, HDFS)', 'Cualquier (físico)'] },
          { feature: 'Mecanismo', values: ['Replicación lógica (SQL+CDC)', 'Transferencia de red acelerada', 'Dispositivo físico enviado por correo'] },
          { feature: 'Caso de uso', values: ['Migrar BD con mínimo downtime', 'Migrar filesystems on-prem a S3/EFS', 'Cuando la red es demasiado lenta (>1 semana)'] },
          { feature: 'Velocidad', values: ['Depende de BD y red', 'Hasta 10x más rápido que cp manual', 'Snowball: 100GB/hora de carga local'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Migración',
        quizQuestion: 'Una empresa necesita migrar una base de datos Oracle on-premises (5TB) a Amazon Aurora PostgreSQL. El negocio no puede tener downtime mayor a 30 minutos. ¿Cuál es la estrategia correcta?',
        quizOptions: [
          'Dump completo de Oracle → subir a S3 → importar en Aurora (requiere horas de downtime)',
          'AWS SCT para convertir el schema → AWS DMS full-load inicial → habilitar CDC → en ventana de mantenimiento, apuntar aplicación a Aurora',
          'AWS DataSync para copiar los archivos de data de Oracle a Aurora directamente',
          'Snowball Edge para transferir la base de datos físicamente a AWS',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'El patrón de migración con mínimo downtime: 1) AWS SCT convierte el schema Oracle a Aurora PostgreSQL (DDL, stored procedures, tipos de datos). 2) DMS full-load: copia inicial de todos los datos (puede tomar horas/días, sin downtime). 3) DMS CDC (Change Data Capture): replica cambios en tiempo real mientras la BD original sigue activa. 4) Ventana de 30 min: detener escrituras, aplicar últimos cambios CDC, actualizar connection string de la app. Downtime = tiempo de esa ventana final.',
      },
    ],
  },
  {
    id: 'dea-m7', certId: 'dea', order: 7, title: 'Seguridad y Gobernanza de Datos', duration: '60 min',
    description: 'Lake Formation permisos granulares, cifrado de datos en tránsito y reposo, Macie para PII y compliance de datos.',
    topics: ['Lake Formation column-level y row-level security', 'Cifrado S3, Redshift y Glue', 'Amazon Macie para clasificación PII', 'Data mesh y gobernanza centralizada', 'Audit logging de acceso a datos'],
    content: [
      {
        type: 'diagram', title: 'Lake Formation: Permisos Granulares de Datos',
        diagram: { type: 'iam', description: 'IAM + Lake Formation → Table/Column/Row level permissions sobre S3/Glue Catalog' },
      },
      {
        type: 'comparison', title: 'IAM solo vs IAM + Lake Formation',
        rows: [
          { feature: 'Control', values: ['Solo IAM (S3 policies)', 'IAM + Lake Formation'] },
          { feature: 'Granularidad', values: ['A nivel de bucket/prefix S3', 'Tabla, columna, fila del Data Catalog'] },
          { feature: 'Column-level security', values: ['No soportado', 'Soportado (ocultar columnas)'] },
          { feature: 'Row-level filtering', values: ['No soportado', 'Soportado (filtrar filas por condición)'] },
          { feature: 'Cross-account sharing', values: ['Complejo (S3 bucket policy)', 'Simplificado (RAM + Lake Formation)'] },
          { feature: 'Ejemplo', values: ['Leer s3://bucket/path/*', 'Leer columna salary solo si role=HR'] },
        ],
      },
      {
        type: 'keypoints', title: 'Amazon Macie: Descubrimiento de PII',
        points: [
          'Macie escanea S3 automáticamente usando ML para detectar PII: SSNs, tarjetas de crédito, emails, teléfonos',
          'Hallazgos: sensitive data findings (encontró PII) y policy findings (bucket público, sin cifrado)',
          'Custom identifiers: defines regex o listas de palabras para detectar PII específico de tu empresa',
          'Integra con Security Hub: centraliza hallazgos de Macie con otros servicios de seguridad',
          'Frecuencia de escaneo: one-time (bajo demanda) o scheduled (periódico para datos nuevos)',
          'Uso típico DEA: escanear datasets de entrenamiento ML antes de usarlos para detectar PII accidental',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Seguridad de Datos',
        quizQuestion: 'Un data lake tiene una tabla de empleados con columnas: employee_id, name, salary, ssn, department. El equipo de Finance puede ver salary pero no ssn. El equipo de HR ve todas las columnas. ¿Cómo implementas esto?',
        quizOptions: [
          'Crear dos tablas S3 diferentes, una para Finance y otra para HR',
          'AWS Lake Formation column-level security: Grant SELECT en columnas específicas por grupo IAM',
          'S3 bucket policies que restringen acceso a prefijos específicos por equipo',
          'Glue jobs que generan vistas diferentes para cada equipo',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Lake Formation column-level security permite otorgar permisos de SELECT en columnas específicas de una tabla del Glue Data Catalog. Para Finance: GRANT SELECT ON TABLE employees COLUMNS (employee_id, name, salary, department). Para HR: GRANT SELECT ON TABLE employees (todas las columnas). Cuando Finance consulta la tabla vía Athena o Redshift Spectrum, Lake Formation automáticamente oculta la columna ssn.',
      },
    ],
  },
  {
    id: 'dea-m8', certId: 'dea', order: 8, title: 'Orquestación y Operaciones de Datos', duration: '60 min',
    description: 'Amazon MWAA (Airflow), AWS Step Functions para pipelines, EventBridge Scheduler y observabilidad de pipelines de datos.',
    topics: ['Amazon MWAA: Airflow gestionado', 'Step Functions para ETL pipelines', 'EventBridge Scheduler vs MWAA', 'Monitoreo de Glue jobs con CloudWatch', 'DataOps y calidad de datos en producción'],
    content: [
      {
        type: 'comparison', title: 'MWAA vs Step Functions vs Glue Workflows',
        rows: [
          { feature: 'Servicio', values: ['Amazon MWAA (Airflow)', 'Step Functions', 'Glue Workflows'] },
          { feature: 'Ideal para', values: ['Pipelines complejos multi-tool, equipo con Airflow expertise', 'Orquestación AWS-native con visualización', 'Pipelines 100% Glue (jobs + crawlers)'] },
          { feature: 'Complejidad', values: ['Alta (gestión de entorno)', 'Media', 'Baja (solo Glue)'] },
          { feature: 'Integración', values: ['Cualquier herramienta vía operadores', 'Cualquier servicio AWS via SDK', 'Solo servicios Glue'] },
          { feature: 'Scheduling', values: ['Sí (cron nativo)', 'No (necesita EventBridge)', 'Sí (triggers)'] },
        ],
      },
      {
        type: 'keypoints', title: 'Mejores Prácticas de DataOps en AWS',
        points: [
          'Data Quality Gates: antes de cargar datos en producción, valida con Glue Data Quality o Great Expectations',
          'Idempotencia: los ETL jobs deben poder re-ejecutarse sin duplicar datos (usa OVERWRITE por partición)',
          'Monitoreo: CloudWatch Metrics para Glue (GlueVersion, success/failure), DQ failures como alarmas',
          'Catalogación automática: Glue Crawlers descubren nuevos datos automáticamente y actualizan el Catalog',
          'Data lineage: Glue registra la procedencia de los datos transformados en el Lineage Graph',
          'Cost optimization: apaga clusters EMR después de procesar (transient clusters), usa Glue Spot workers',
        ],
      },
      {
        type: 'quiz', title: 'Quiz Final DEA-C01',
        quizQuestion: 'Tienes un pipeline ETL con Glue que falla intermitentemente. Al revisar los logs en CloudWatch, ves OutOfMemoryError en el Spark executor. ¿Cuál es la causa más probable y la solución?',
        quizOptions: [
          'El cluster de Glue está muy lejos de S3. Moverlos a la misma AZ.',
          'Los worker types del Glue job son insuficientes. Cambiar de G.1X (4vCPU/16GB) a G.2X (8vCPU/32GB) workers, o aumentar el número de workers.',
          'Falta un index en la tabla de destino de Redshift.',
          'El formato Parquet consume más memoria que JSON. Cambiar a CSV.',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'OutOfMemoryError en Spark ocurre cuando las particiones de datos son demasiado grandes para la memoria disponible por worker. Soluciones: 1) Upgradar worker type (G.1X → G.2X = doble RAM). 2) Aumentar numberOfWorkers para paralelizar más (particiones más pequeñas). 3) Reparticionar el dataset con repartition(n) antes de operaciones costosas. 4) Revisar skew de datos (una partición mucho más grande que otras).',
      },
    ],
  },

  // ─── SOA-C02 Módulos 1-8 ─────────────────────────────────────────────────────
  {
    id: 'soa-m1', certId: 'soa', order: 1, title: 'Monitoreo y Alertas con CloudWatch', duration: '65 min',
    description: 'CloudWatch Metrics, Alarms, Dashboards, Logs Insights y estrategias de observabilidad para SysOps.',
    topics: ['CloudWatch Agent para métricas custom', 'Dashboards multi-account', 'Composite Alarms y alarmas matemáticas', 'Logs Insights queries', 'CloudWatch Synthetics para endpoint monitoring'],
    content: [
      {
        type: 'diagram', title: 'Stack de Monitoreo AWS para SysOps',
        diagram: { type: 'ha', description: 'EC2+Lambda+RDS → CloudWatch Metrics → Alarms → SNS → Ops team / Auto-remediation' },
      },
      {
        type: 'comparison', title: 'Métricas Built-in vs Custom en CloudWatch',
        rows: [
          { feature: 'Tipo', values: ['Built-in (gratuitas)', 'Custom (costo adicional)'] },
          { feature: 'Ejemplos EC2', values: ['CPUUtilization, NetworkIn, DiskReadOps', 'MemoryUtilization, DiskUsedPercent'] },
          { feature: 'Cómo enviarlas', values: ['AWS automáticamente', 'CloudWatch Agent o PutMetricData API'] },
          { feature: 'Granularidad', values: ['1 minuto (básico) o 1 segundo (detailed monitoring)', 'Hasta 1 segundo (high resolution)'] },
          { feature: 'Retención', values: ['15 meses', '15 meses (estándar) o 3h (high resolution)'] },
        ],
      },
      {
        type: 'keypoints', title: 'CloudWatch Agent: Métricas de Sistema',
        points: [
          'Instalar CloudWatch Agent en EC2 para métricas que el hypervisor no puede ver: memoria RAM, disco usado',
          'Configuración: JSON file que define qué métricas recopilar y con qué frecuencia (10s, 30s, 60s)',
          'SSM Parameter Store: almacena la config del Agent centralmente para todas las instancias',
          'CloudWatch Agent también puede recopilar logs del sistema operativo (syslog, Windows Event Log)',
          'Troubleshooting: el Agent escribe sus propios logs en /opt/aws/amazon-cloudwatch-agent/logs/',
          'High Resolution Metrics: CloudWatch soporta métricas con granularidad de 1 segundo para alarmas más reactivas',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: CloudWatch',
        quizQuestion: 'Una instancia EC2 tiene CPUUtilization al 20% pero la aplicación está muy lenta. El equipo sospecha que está quedándose sin memoria RAM. ¿Cómo confirman esto con CloudWatch?',
        quizOptions: [
          'La métrica MemoryUtilization ya está disponible en CloudWatch por defecto',
          'Instalar CloudWatch Agent en la instancia y configurarlo para recopilar la métrica mem_used_percent',
          'Usar AWS Compute Optimizer para ver el uso de RAM histórico',
          'CloudWatch no puede monitorear RAM; usar un agente de terceros (Datadog, New Relic)',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'CloudWatch NO incluye métricas de memoria RAM de EC2 por defecto (restricción del hypervisor: AWS no puede ver lo que ocurre dentro del OS). Para monitorear RAM, CPU steal, espacio en disco, procesos: instalar el CloudWatch Agent en la instancia. El Agent envía estas métricas como métricas custom usando el prefijo "CWAgent" (ej: CWAgent/mem_used_percent).',
      },
    ],
  },
  {
    id: 'soa-m2', certId: 'soa', order: 2, title: 'EC2, Auto Scaling y Gestión Operacional', duration: '65 min',
    description: 'Gestión de instancias EC2, Auto Scaling avanzado, launch templates, Instance Scheduler y EC2 Image Builder.',
    topics: ['Launch Templates vs Launch Configurations', 'Scaling policies: target tracking, step, scheduled', 'Lifecycle hooks en ASG', 'EC2 Image Builder', 'Instance Scheduler para cost savings'],
    content: [
      {
        type: 'video', title: 'EC2 y Auto Scaling Operacional',
        videoTitle: 'EC2 SysOps — Auto Scaling Avanzado y Gestión de Instancias', videoDuration: '48 min',
        videoDescription: 'Gestiona EC2 a escala como SysOps Engineer: auto scaling inteligente, lifecycle hooks para zero-downtime y automatización de AMIs con Image Builder.',
        videoChapters: [
          { time: '0:00', label: 'Launch Templates: la evolución de Launch Configurations' },
          { time: '6:00', label: 'Auto Scaling policies: target tracking vs step scaling' },
          { time: '13:00', label: 'Lifecycle hooks: ejecutar acciones durante scale-in/out' },
          { time: '21:00', label: 'Warm pools: instancias pre-inicializadas para scale-out rápido' },
          { time: '29:00', label: 'EC2 Image Builder: AMIs automáticas con parches' },
          { time: '38:00', label: 'Instance Scheduler: apagar instancias fuera de horario' },
        ],
      },
      {
        type: 'comparison', title: 'Políticas de Auto Scaling',
        rows: [
          { feature: 'Política', values: ['Target Tracking', 'Step Scaling', 'Scheduled'] },
          { feature: 'Cómo funciona', values: ['Mantiene una métrica en el target (ej. CPU=60%)', 'Escala en pasos según alarmas CloudWatch', 'Escala en hora/día/fecha específica'] },
          { feature: 'Configuración', values: ['Solo define la métrica target', 'Define rangos de alarma y capacidad', 'Define cron y capacidad deseada'] },
          { feature: 'Ideal para', values: ['Mayoría de casos (más simple)', 'Cargas con picos abruptos conocidos', 'Picos predecibles (Black Friday 9am)'] },
          { feature: 'Velocidad de respuesta', values: ['Reactivo (1-3 min)', 'Reactivo (1-3 min)', 'Proactivo (pre-escala)'] },
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Auto Scaling',
        quizQuestion: 'Durante el scale-in de un ASG, una instancia EC2 está procesando una transacción importante que tarda 5 minutos. El scale-in termina la instancia inmediatamente, perdiendo la transacción. ¿Cómo se evita esto?',
        quizOptions: [
          'Aumentar el cooldown period del ASG a 10 minutos',
          'Implementar un Lifecycle Hook en el evento autoscaling:EC2_INSTANCE_TERMINATING que pause la terminación hasta que la instancia señale que completó su trabajo',
          'Usar Reserved Instances para que el ASG no pueda terminarlas',
          'Configurar connection draining en el ALB a 10 minutos',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Lifecycle Hooks pausan el proceso de terminación (o lanzamiento) y ponen la instancia en estado "Terminating:Wait". Durante ese tiempo, la instancia puede: completar transacciones en curso, drenar conexiones, guardar estado. Cuando termina, envía CompleteLifecycleAction o el hook timeout (heartbeat timeout) continúa la terminación. Connection draining solo aplica al tráfico del ALB, no a procesos internos.',
      },
    ],
  },
  {
    id: 'soa-m3', certId: 'soa', order: 3, title: 'Almacenamiento y Backup en AWS', duration: '60 min',
    description: 'EBS avanzado, S3 operations, AWS Backup, EFS y estrategias de backup y retention para SysOps.',
    topics: ['EBS tipos y performance (gp3 vs io2)', 'EBS Snapshots y AMIs', 'AWS Backup centralizado', 'S3 Lifecycle y Glacier', 'EFS performance modes'],
    content: [
      {
        type: 'comparison', title: 'Tipos de Volumen EBS',
        rows: [
          { feature: 'Tipo', values: ['gp3 (SSD general)', 'io2 Block Express', 'st1 (HDD throughput)', 'sc1 (HDD cold)'] },
          { feature: 'IOPS máximo', values: ['16,000', '256,000', '500', '250'] },
          { feature: 'Throughput máx', values: ['1,000 MB/s', '4,000 MB/s', '500 MB/s', '250 MB/s'] },
          { feature: 'Precio relativo', values: ['Bajo', 'Muy alto', 'Medio-bajo', 'Más barato'] },
          { feature: 'Ideal para', values: ['Boot volumes, apps generales', 'BD críticas (Oracle, SAP)', 'Big data, Kafka, Hadoop', 'Archivos accedidos raramente'] },
        ],
      },
      {
        type: 'keypoints', title: 'AWS Backup: Backup Centralizado',
        points: [
          'AWS Backup centraliza backups de EC2, EBS, RDS, DynamoDB, EFS, FSx, S3 y servicios on-premises',
          'Backup Plans: define frecuencia (cada hora, diario, semanal) y retention period por tipo de recurso',
          'Backup Vault: almacén cifrado de backups con WORM (Vault Lock) para compliance',
          'Vault Lock: una vez configurado, nadie (incluido root) puede eliminar backups antes del retention period',
          'Cross-account backup: copia backups a otra cuenta de AWS para protección adicional',
          'Cross-region backup: replica backups en otra región para DR (RTO/RPO compliance)',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Almacenamiento y Backup',
        quizQuestion: 'Un regulador requiere que los backups de bases de datos no puedan ser eliminados antes de 7 años, ni siquiera por el equipo de IT. ¿Qué solución de AWS garantiza esto?',
        quizOptions: [
          'S3 Versioning en el bucket de backups con MFA Delete habilitado',
          'AWS Backup Vault Lock en modo Compliance con retention mínima de 7 años',
          'IAM Policy que deniega a todos los usuarios la acción de eliminar backups',
          'Almacenar backups en S3 Glacier Deep Archive con Lifecycle Policy de 7 años',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'AWS Backup Vault Lock en modo Compliance crea un vault inmutable: una vez configurado el retention period mínimo, NADIE puede eliminar los recovery points antes de ese período, incluyendo el usuario root de AWS y AWS Support. En modo Governance, los usuarios con permisos especiales pueden eliminar el lock. Solo Compliance garantiza el requisito regulatorio de no-eliminación absoluta.',
      },
    ],
  },
  {
    id: 'soa-m4', certId: 'soa', order: 4, title: 'Redes y Conectividad Operacional', duration: '65 min',
    description: 'Troubleshooting de VPC, Direct Connect, VPN site-to-site, Route 53 y herramientas de diagnóstico de red.',
    topics: ['VPC troubleshooting methodology', 'Reachability Analyzer', 'VPC Flow Logs para diagnóstico', 'Direct Connect vs VPN operational', 'Network Manager para visibilidad global'],
    content: [
      {
        type: 'video', title: 'Network Troubleshooting en AWS',
        videoTitle: 'VPC Networking SysOps — Troubleshooting y Diagnóstico de Red', videoDuration: '45 min',
        videoDescription: 'Diagnostica y resuelve problemas de conectividad en AWS rápidamente: metodología sistemática con Reachability Analyzer y VPC Flow Logs.',
        videoChapters: [
          { time: '0:00', label: 'Metodología de troubleshooting de red en capas OSI' },
          { time: '7:00', label: 'VPC Reachability Analyzer: sin enviar tráfico real' },
          { time: '14:00', label: 'VPC Flow Logs: interpretar registros ACCEPT y REJECT' },
          { time: '22:00', label: 'Security Groups vs NACLs: el troubleshooting de siempre' },
          { time: '30:00', label: 'Direct Connect: monitoreo de conexiones físicas' },
          { time: '38:00', label: 'Network Manager: visibilidad global de tu red AWS' },
        ],
      },
      {
        type: 'keypoints', title: 'Metodología de Troubleshooting de Conectividad',
        points: [
          '1. Verificar Security Groups: inbound del destino y outbound del origen (stateful → retorno automático)',
          '2. Verificar NACLs: inbound Y outbound de ambas subredes (stateless → ambas direcciones requeridas)',
          '3. Verificar Route Tables: ¿la subred tiene ruta al destino? ¿Internet Gateway, NAT, VPN, TGW?',
          '4. Reachability Analyzer: analiza la configuración completa de red en segundos sin enviar tráfico',
          '5. VPC Flow Logs: si muestra REJECT, el problema es SG o NACL. Si no aparece tráfico, problema de routing.',
          '6. Verificar que la instancia tiene IP pública / Elastic IP si necesita acceso desde internet',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Troubleshooting de Red',
        quizQuestion: 'Una instancia EC2 en una subred privada no puede conectarse a internet para descargar actualizaciones. VPC Flow Logs muestra tráfico de la instancia pero sin respuesta. ¿Cuál es la causa más probable?',
        quizOptions: [
          'El Security Group de la instancia bloquea el tráfico saliente',
          'Falta NAT Gateway en la subred pública y la Route Table de la subred privada no tiene ruta a través del NAT',
          'La instancia no tiene una Elastic IP asignada',
          'El Internet Gateway no está adjunto a la VPC',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Las instancias en subredes privadas necesitan NAT Gateway (o NAT Instance) para acceder a internet. Los síntomas: el tráfico sale de la instancia (aparece en Flow Logs) pero no llega porque no hay ruta de retorno. Verificar: 1) NAT Gateway existe en subred pública y está activo. 2) Route Table de la subred privada tiene ruta 0.0.0.0/0 → NAT Gateway. Las instancias privadas NO deben tener Elastic IP (eso las haría públicas).',
      },
    ],
  },
  {
    id: 'soa-m5', certId: 'soa', order: 5, title: 'AWS Systems Manager para SysOps', duration: '65 min',
    description: 'Systems Manager: Patch Manager, Session Manager, Run Command, State Manager y Automation Runbooks.',
    topics: ['SSM Agent y managed instances', 'Session Manager: acceso seguro sin SSH', 'Patch Manager: patch baselines y compliance', 'Run Command para operaciones a escala', 'State Manager para configuración continua'],
    content: [
      {
        type: 'diagram', title: 'Systems Manager: El SysOps Toolkit',
        diagram: { type: 'ha', description: 'SSM Agent → Session Manager (no SSH) + Patch Manager + Run Command + State Manager' },
      },
      {
        type: 'comparison', title: 'Session Manager vs SSH/RDP tradicional',
        rows: [
          { feature: 'Acceso', values: ['SSH/RDP (puerto 22/3389)', 'Session Manager (SSM Agent)'] },
          { feature: 'Firewall', values: ['Requiere inbound port abierto', 'Sin puertos inbound (HTTPS outbound)'] },
          { feature: 'Credenciales', values: ['SSH keys o contraseñas', 'IAM (roles y políticas)'] },
          { feature: 'Auditoría', values: ['Difícil de auditar', 'Sesiones registradas en CloudTrail y S3'] },
          { feature: 'Bastion host', values: ['Requiere bastión en red pública', 'No requiere bastión'] },
          { feature: 'Seguridad', values: ['Mayor superficie de ataque', 'Zero open ports, IAM-controlled'] },
        ],
      },
      {
        type: 'keypoints', title: 'Patch Manager: Gestión de Parches a Escala',
        points: [
          'Patch Baseline: define qué parches aplicar (todos críticos, solo seguridad, lista aprobada/bloqueada)',
          'Patch Group: etiqueta instancias con "Patch Group" para aplicar baselines específicas por grupo',
          'Maintenance Window: ventana de tiempo para aplicar parches (ej. domingos 2am-4am)',
          'Compliance Report: estado de parches de cada instancia (Compliant/Non-Compliant/Missing)',
          'Patch ahora vs Maintenance Window: Run Command permite parchear instancias inmediatamente para emergencias',
          'Soporte: Windows (WSUS/Microsoft Update), Amazon Linux, RHEL, Ubuntu, SUSE, Debian',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Systems Manager',
        quizQuestion: 'Un auditor necesita evidencia de que TODAS las instancias EC2 tienen los parches de seguridad críticos de los últimos 30 días aplicados. ¿Cómo obtienes este reporte con AWS Systems Manager?',
        quizOptions: [
          'Conectarse a cada instancia con Session Manager y ejecutar "yum check-update" manualmente',
          'SSM Patch Manager Compliance Dashboard: muestra el estado de parches de todas las instancias con fecha del último parche',
          'CloudTrail buscar eventos de "yum update" en los logs de las instancias',
          'AWS Config Rule "ec2-instance-detailed-monitoring-enabled" detecta instancias sin parches',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'SSM Patch Manager genera un Patch Compliance Report que muestra para cada instancia: patch baseline aplicada, parches instalados (con fecha), parches faltantes y estado de compliance. Este reporte puede exportarse y es exactamente lo que un auditor necesita como evidencia. También se puede acceder desde AWS Config vía la regla "ec2-managedinstance-patch-compliance-status-check".',
      },
    ],
  },
  {
    id: 'soa-m6', certId: 'soa', order: 6, title: 'Seguridad Operacional y Compliance', duration: '60 min',
    description: 'GuardDuty para detección de amenazas, AWS Config para compliance, IAM Access Analyzer y Trusted Advisor.',
    topics: ['GuardDuty operational findings', 'AWS Config rules y remediation', 'IAM Access Analyzer', 'AWS Trusted Advisor security checks', 'AWS Health Dashboard y eventos planificados'],
    content: [
      {
        type: 'video', title: 'Seguridad Operacional en AWS',
        videoTitle: 'SysOps Security — GuardDuty, Config y Access Analyzer', videoDuration: '42 min',
        videoDescription: 'Mantén tu entorno AWS seguro desde la perspectiva operacional: detecta amenazas, valida compliance y gestiona el acceso correctamente.',
        videoChapters: [
          { time: '0:00', label: 'Postura de seguridad operacional: los 4 pilares' },
          { time: '6:00', label: 'GuardDuty: tipos de findings que afectan SysOps' },
          { time: '13:00', label: 'AWS Config: detectar drift de configuración' },
          { time: '20:00', label: 'IAM Access Analyzer: findings de acceso externo' },
          { time: '29:00', label: 'Trusted Advisor: los checks de seguridad más importantes' },
          { time: '36:00', label: 'AWS Health Dashboard: eventos que impactan tu cuenta' },
        ],
      },
      {
        type: 'keypoints', title: 'GuardDuty: Findings Relevantes para SysOps',
        points: [
          'UnauthorizedAccess:IAMUser/ConsoleLoginSuccess.B: login exitoso desde IP inusual (posible credenciales comprometidas)',
          'Recon:EC2/Portscan: una instancia EC2 está realizando port scanning (posiblemente comprometida)',
          'CryptoCurrency:EC2/BitcoinTool.B: instancia EC2 haciendo minería de criptomonedas',
          'Backdoor:EC2/XORDDOS: instancia EC2 infectada con malware DDoS',
          'InstanceCredentialExfiltration: credenciales del role de EC2 usadas desde fuera de AWS',
          'Respuesta: aislar instancia → snapshot forense → notificar → investigar (ver módulo de Incident Response)',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Seguridad Operacional',
        quizQuestion: 'IAM Access Analyzer reporta que un bucket S3 es accesible por "Principal": "*" (cualquiera en internet). El equipo dice que es intencional para contenido público. ¿Cuál es la acción correcta?',
        quizOptions: [
          'Ignorar el finding — es un falso positivo y no hay que hacer nada',
          'Archivar el finding en Access Analyzer con una justificación de negocio aprobada para excluirlo de futuros reportes',
          'Eliminar el acceso público aunque el negocio lo necesite por motivos de seguridad',
          'Deshabilitar Access Analyzer para esa región para evitar falsos positivos',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Access Analyzer permite "archivar" findings que representan acceso intencional y aprobado. Al archivar, se documenta la justificación de negocio y el finding no aparece en futuros reportes activos. Esto es crucial para auditorías: diferencia entre acceso no autorizado (finding activo) y acceso público intencional y documentado (finding archivado con aprobación). Ignorar sin archivar es mala práctica.',
      },
    ],
  },
  {
    id: 'soa-m7', certId: 'soa', order: 7, title: 'Disaster Recovery y Alta Disponibilidad', duration: '65 min',
    description: 'Estrategias de DR en AWS, RDS Multi-AZ operacional, Route 53 failover y AWS Elastic Disaster Recovery.',
    topics: ['RTO y RPO en práctica', 'RDS: failover Multi-AZ manual y automático', 'Route 53 Health Checks operacionales', 'AWS Elastic Disaster Recovery (DRS)', 'Runbooks de DR y GameDays'],
    content: [
      {
        type: 'comparison', title: 'RDS Multi-AZ vs Read Replicas (operacional)',
        rows: [
          { feature: 'Propósito', values: ['Multi-AZ', 'Read Replicas'] },
          { feature: 'Objetivo', values: ['Alta disponibilidad (HA)', 'Performance (scale reads)'] },
          { feature: 'Failover', values: ['Automático (~60 segundos)', 'Manual (promote replica)'] },
          { feature: 'Replicación', values: ['Síncrona (sin pérdida de datos)', 'Asíncrona (posible lag)'] },
          { feature: 'Lectura en standby', values: ['No (standby es pasivo)', 'Sí (endpoint de lectura)'] },
          { feature: 'Cross-region', values: ['No (misma región)', 'Sí (hasta 5 regiones)'] },
        ],
      },
      {
        type: 'keypoints', title: 'AWS Elastic Disaster Recovery (DRS)',
        points: [
          'DRS replica servidores on-premises o de otras nubes hacia AWS en tiempo real con replicación continua de bloques',
          'RPO de segundos: los datos se replican continuamente, no en snapshots periódicos',
          'RTO de minutos: lanza instancias EC2 desde los bloques replicados cuando ocurre un desastre',
          'Failback: después de recuperarte, DRS replica los cambios de vuelta a on-premises',
          'No requiere instancias siempre activas: los datos se almacenan en EBS staging volumes de bajo costo',
          'Testing no-disruptivo: lanza instancias de prueba en una VPC aislada sin afectar la replicación productiva',
        ],
      },
      {
        type: 'quiz', title: 'Quiz: Disaster Recovery',
        quizQuestion: 'La base de datos RDS Multi-AZ de producción hace failover automático. La aplicación experimenta 2 minutos de errores durante el failover. ¿Cómo reduce el tiempo de interrupción para las aplicaciones?',
        quizOptions: [
          'Aumentar el número de instancias RDS Multi-AZ a 3 nodos',
          'Implementar retry logic con exponential backoff en la aplicación y usar un connection pool con reconexión automática al endpoint de RDS (que siempre apunta a la primaria)',
          'Migrar a RDS Single-AZ para eliminar el tiempo de failover',
          'Usar ElastiCache en frente de RDS para que el caché sirva durante el failover',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'RDS Multi-AZ failover: AWS actualiza el endpoint DNS para apuntar al standby (~60s). El problema es que las aplicaciones con conexiones establecidas las pierden. Solución: 1) La app debe usar el endpoint de RDS (no la IP), para que DNS resuelva automáticamente a la nueva primaria. 2) Connection pool con reconnection automática. 3) Retry logic con exponential backoff para reintentar operaciones fallidas durante el failover. Con estas medidas, el impacto visible baja de 2 min a segundos.',
      },
    ],
  },
  {
    id: 'soa-m8', certId: 'soa', order: 8, title: 'Costos, Performance y Preparación SOA-C02', duration: '65 min',
    description: 'Optimización de costos desde SysOps, Compute Optimizer, Cost Explorer, y repaso final del examen SOA-C02.',
    topics: ['Compute Optimizer recomendaciones', 'Cost Allocation Tags', 'S3 Intelligent-Tiering operacional', 'AWS Budgets y alertas', 'Repaso SOA-C02 dominios y tips de examen'],
    content: [
      {
        type: 'video', title: 'SOA-C02 Exam Prep y Cost Optimization',
        videoTitle: 'SysOps Administrator — Costos, Performance y Examen Final', videoDuration: '50 min',
        videoDescription: 'Consolida tu preparación para el SOA-C02: optimización de costos desde SysOps y repaso de todos los dominios del examen.',
        videoChapters: [
          { time: '0:00', label: 'Compute Optimizer: recomendaciones de rightsizing con ML' },
          { time: '8:00', label: 'Cost Explorer: analizar gastos por servicio, tag y cuenta' },
          { time: '15:00', label: 'AWS Budgets: alertas proactivas antes de overspend' },
          { time: '22:00', label: 'Cost Allocation Tags: atribuir costos a proyectos/equipos' },
          { time: '30:00', label: 'Repaso dominios SOA-C02 y distribución de peso' },
          { time: '42:00', label: 'Exam tips y preguntas trampa comunes en SOA-C02' },
        ],
      },
      {
        type: 'keypoints', title: 'Top Conceptos Evaluados en SOA-C02',
        points: [
          '1. CloudWatch: métricas custom con Agent (RAM, disco), Composite Alarms, Logs Insights, Synthetics',
          '2. Systems Manager: Session Manager (no SSH), Patch Manager compliance, Run Command, Automation',
          '3. Auto Scaling: Lifecycle Hooks, warm pools, target tracking, cooldown vs warm-up period',
          '4. Backup: AWS Backup centralized, Vault Lock compliance, cross-region/cross-account backup',
          '5. Seguridad: GuardDuty findings operacionales, Config auto-remediation, IAM Access Analyzer',
          '6. DR: RDS Multi-AZ failover operacional, Route 53 Health Checks, Elastic Disaster Recovery',
          '7. Networking: troubleshooting metodología, Reachability Analyzer, VPC Flow Logs análisis',
          '8. SOA incluye exam labs (hands-on): práctica real en consola AWS, no solo preguntas de opción múltiple',
        ],
      },
      {
        type: 'quiz', title: 'Quiz Final SOA-C02',
        quizQuestion: 'SOA-C02 tiene "exam labs" además de preguntas de opción múltiple. Un lab pide: "Configura un CloudWatch Alarm que envíe notificación SNS cuando MemoryUtilization supere 80% en la instancia i-0123456789". ¿Cuál es el primer paso que debes realizar en la consola?',
        quizOptions: [
          'Crear el CloudWatch Alarm directamente en la consola de CloudWatch',
          'Instalar y configurar el CloudWatch Agent en la instancia EC2 para que envíe la métrica MemoryUtilization (no está disponible por defecto)',
          'Crear una métrica matemática en CloudWatch que calcule MemoryUtilization desde métricas existentes',
          'Habilitar Detailed Monitoring en la instancia EC2 para obtener métricas de RAM',
        ],
        quizCorrectIndex: 1,
        quizExplanation: 'Paso 1: Instalar CloudWatch Agent en la instancia (MemoryUtilization NO existe por defecto). Sin el Agent, la métrica no existe y no puedes crear el alarm. Pasos: 1) Instalar CW Agent via SSM Run Command. 2) Configurar Agent con config JSON incluyendo mem_used_percent. 3) Verificar que la métrica aparece en CloudWatch (namespace CWAgent). 4) Crear el alarm sobre esa métrica. 5) Configurar SNS como acción del alarm. Detailed Monitoring solo aumenta la frecuencia de métricas existing a 1 minuto, no agrega RAM.',
      },
    ],
  },
];

export function getModulesByCert(certId: string): CourseModule[] {
  return courseModules
    .filter(m => m.certId === certId)
    .sort((a, b) => a.order - b.order);
}

export function getModuleById(id: string): CourseModule | undefined {
  return courseModules.find(m => m.id === id);
}
