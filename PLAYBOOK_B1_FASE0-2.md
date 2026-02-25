## SECCIÓN B: CATÁLOGO COMPLETO DE PROMPTS

---

### FASE 0 — DESCUBRIMIENTO

---

#### PROMPT 0.1 — Stakeholder Questions

**Objetivo**: Generar las preguntas clave para validar supuestos antes de construir.
**Cuándo usarlo**: Antes de cualquier diseño o código. Día 1.
**Inputs**:
```
- Tipo de negocio: {{administración de inmuebles / desarrollo / mixto}}
- Mercado: MX, mixto (residencial + comercial)
- Usuarios objetivo: {{administradores, propietarios, inquilinos, proveedores}}
- Problemas actuales: {{describe cómo se gestiona hoy — Excel, WhatsApp, etc.}}
```

**Prompt (copy-paste)**:
```
Actúa como un Product Manager senior especializado en PropTech SaaS para LatAm.

Estoy construyendo un SaaS multi-tenant para administración de inmuebles en México
(residencial + comercial). Mi stack es Python + Flask + SQLAlchemy + PostgreSQL.

Genera un cuestionario de descubrimiento con máximo 30 preguntas organizadas en:
1. NEGOCIO: modelo actual, dolor principal, cómo cobran, comisiones, número de
   propiedades/unidades que manejan, crecimiento esperado
2. OPERACIÓN: flujo de renta (desde prospecto hasta cobro), mantenimiento,
   renovaciones, morosidad, conciliación, reportes a propietarios
3. USUARIOS & ROLES: quién usa qué, permisos, acceso móvil vs desktop
4. REGULATORIO: contratos tipo, retención de datos, LFPDPPP, facturación
5. INTEGRACIONES: qué usan hoy (bancos, WhatsApp, email, contabilidad)
6. EXPECTATIVAS: qué odian de herramientas actuales, qué sería "wow"

Para cada pregunta indica:
- La pregunta exacta
- Por qué importa (impacto en diseño)
- Valor por defecto si no responden (asunción razonable)

Formato: tabla Markdown con columnas [#, Categoría, Pregunta, Impacto, Default]
```

**Output esperado**: Tabla Markdown con ~30 preguntas categorizadas.
**Checklist de calidad**:
- [ ] Cubre los 6 ejes (negocio, operación, usuarios, regulatorio, integraciones, expectativas)
- [ ] Cada pregunta tiene impacto claro en una decisión de diseño
- [ ] Los defaults son razonables para MX
- [ ] No hay preguntas redundantes

---

#### PROMPT 0.2 — Competitive Analysis

**Objetivo**: Mapear competidores para identificar diferenciadores y funcionalidades estándar.
**Cuándo usarlo**: Fase 0, después del cuestionario stakeholder.
**Inputs**:
```
- Competidores conocidos: {{Homie, inMob, Witei, Properati, AppFolio, Buildium}}
- Mercado: MX, inmobiliarias pequeñas-medianas
```

**Prompt (copy-paste)**:
```
Actúa como un analista de producto senior en PropTech.

Analiza el mercado de software de administración de inmuebles en México y LatAm.
Competidores a considerar: Homie, inMob, Witei, Properati, AppFolio, Buildium,
Rent Manager, y cualquier otro relevante que conozcas.

Entrega:
1. MATRIZ COMPETITIVA: tabla con columnas [Competidor, Mercado, Precio aprox,
   Fortalezas, Debilidades, Features clave, Multi-tenant, API pública]
2. FEATURES ESTÁNDAR: lista de funcionalidades que TODOS tienen (table stakes)
3. GAPS DE MERCADO MX: qué no resuelven bien para inmobiliarias mexicanas
   pequeñas-medianas (50-500 unidades)
4. DIFERENCIADORES SUGERIDOS: 5 ideas concretas para destacar
5. PRICING BENCHMARK: rangos de precio por unidad/usuario en MX

Formato: Markdown con tablas y listas. Sé específico con datos reales.
```

**Output esperado**: Análisis competitivo con matriz, gaps y diferenciadores.
**Checklist de calidad**:
- [ ] Incluye al menos 6 competidores con datos reales
- [ ] Identifica al menos 3 gaps específicos del mercado MX
- [ ] Los diferenciadores son viables para un equipo pequeño
- [ ] El pricing benchmark es realista para MX

---

#### PROMPT 0.3 — PRD Generation

**Objetivo**: Generar el Product Requirements Document completo.
**Cuándo usarlo**: Después de validar supuestos con stakeholders.
**Inputs**:
```
- Respuestas del cuestionario 0.1: {{pegar respuestas o resumen}}
- Insights del análisis competitivo 0.2: {{pegar diferenciadores elegidos}}
- Decisiones tomadas: {{qué incluir, qué excluir}}
```

**Prompt (copy-paste)**:
```
Actúa como un Chief Product Officer creando el PRD fundacional de un SaaS.

Con base en el siguiente contexto, genera un PRD completo:

CONTEXTO:
- Producto: SaaS multi-tenant para administración de inmuebles en MX
- Stack: Python + Flask + SQLAlchemy + PostgreSQL
- Mercado: inmobiliarias pequeñas-medianas MX, mixto (residencial + comercial)
- Escala MVP: 50-500 unidades, 1-5 inmobiliarias, ~10 usuarios
- Pagos: comprobante manual (upload + check del admin) para MVP
- Seguridad: nivel máximo (MFA, RBAC, auditoría, cifrado)
- Compliance: LFPDPPP

{{PEGAR RESPUESTAS DEL CUESTIONARIO 0.1 AQUÍ}}
{{PEGAR INSIGHTS DEL ANÁLISIS 0.2 AQUÍ}}

ESTRUCTURA DEL PRD:
1. Visión y misión del producto
2. Problema que resuelve (con datos)
3. Personas/usuarios objetivo (con perfiles detallados)
4. Módulos funcionales (lista completa con descripción de cada uno)
5. Requisitos no funcionales (performance, seguridad, escalabilidad, i18n)
6. Restricciones y dependencias
7. Métricas de éxito (KPIs del producto)
8. Riesgos y mitigaciones
9. Roadmap de alto nivel (MVP → v1 → v2)
10. Fuera de alcance (explícito)

Formato: Markdown profesional con headers, tablas y listas. Mínimo 2000 palabras.
```

**Output esperado**: PRD Markdown completo (~2000-3000 palabras).
**Checklist de calidad**:
- [ ] Cubre los 10 puntos de la estructura
- [ ] Las personas son realistas para MX
- [ ] Los módulos cubren: propiedades, contratos, inquilinos, propietarios, rentas, mantenimiento, reportes, admin
- [ ] El roadmap tiene 3 fases claras con criterios de corte
- [ ] Los requisitos no funcionales incluyen seguridad explícita

---

#### PROMPT 0.4 — MVP Scope Definition

**Objetivo**: Definir con precisión qué entra en el MVP y qué no.
**Cuándo usarlo**: Después del PRD, antes de empezar diseño técnico.
**Inputs**:
```
- PRD del prompt 0.3: {{pegar o referenciar}}
- Restricciones: {{tiempo, equipo, presupuesto}}
- Must-haves del cliente: {{funcionalidades innegociables}}
```

**Prompt (copy-paste)**:
```
Actúa como un Product Manager que debe definir el MVP más inteligente posible.

Dado el PRD de un SaaS de administración de inmuebles (MX, mixto), con estas
restricciones:
- Equipo: 1 desarrollador full-stack + Claude AI como copilot
- Tiempo: 10-12 semanas para MVP funcional
- Stack: Python + Flask + SQLAlchemy + PostgreSQL
- Pagos: solo upload de comprobante + verificación manual del admin

Genera:
1. MVP SCOPE TABLE: tabla con columnas [Módulo, Feature, Prioridad (P0/P1/P2),
   MVP (Sí/No), Justificación, Esfuerzo estimado (S/M/L/XL)]
   - P0 = sin esto no hay producto
   - P1 = necesario para primeros clientes
   - P2 = puede esperar a v1

2. USER STORIES MVP: para cada feature P0 y P1, escribe user stories en formato:
   "Como [rol], quiero [acción], para [beneficio]"
   Con criterios de aceptación (Given/When/Then)

3. OUT OF SCOPE EXPLÍCITO: lista clara de qué NO entra y por qué

4. RIESGOS DEL CORTE: qué problemas puede causar dejar cosas fuera

Formato: Markdown con tablas. Sé brutalmente honesto sobre qué cortar.
```

**Output esperado**: Tabla de scope con ~40-60 features priorizadas + user stories P0/P1.
**Checklist de calidad**:
- [ ] Hay máximo 15-20 features marcadas como MVP
- [ ] Cada user story tiene criterios de aceptación
- [ ] El out-of-scope es explícito y justificado
- [ ] El esfuerzo total es realista para 10-12 semanas

---

### FASE 1 — ARQUITECTURA Y DISEÑO

---

#### PROMPT 1.1 — Domain Model

**Objetivo**: Modelar todas las entidades del dominio y sus relaciones.
**Cuándo usarlo**: Inicio de Fase 1, base para todo el diseño técnico.
**Inputs**:
```
- PRD y MVP scope de Fase 0
- Módulos confirmados: {{lista de módulos del MVP}}
```

**Prompt (copy-paste)**:
```
Actúa como un Domain-Driven Design expert modelando un SaaS de property management.

Contexto:
- SaaS multi-tenant para administración de inmuebles en MX
- Módulos MVP: autenticación/tenants, propiedades/unidades, inquilinos, propietarios,
  contratos/leases, rentas/cobros (comprobante manual), mantenimiento/tickets,
  reportes/dashboard, notificaciones internas
- Stack: Python + Flask + SQLAlchemy + PostgreSQL
- Multi-tenant con schema separation por tenant

Genera:
1. BOUNDED CONTEXTS: identifica los bounded contexts del dominio con sus
   responsabilidades (máximo 6-8 para MVP)

2. ENTITY CATALOG: tabla con columnas [Entidad, Bounded Context, Atributos clave,
   Relaciones, Notas]
   Incluye TODAS las entidades: Tenant, User, Role, Permission, Property, Unit,
   TenantProfile (inquilino), Owner, Contract/Lease, RentCharge, Payment,
   PaymentProof, MaintenanceTicket, WorkOrder, Document, AuditLog, Notification

3. AGGREGATE ROOTS: identifica los aggregates y sus boundaries

4. DOMAIN EVENTS: lista de eventos de dominio relevantes
   (ej: "ContractSigned", "PaymentVerified", "TicketCreated")

5. DIAGRAMA DE RELACIONES (texto): representación ASCII de las relaciones
   principales entre entidades

Formato: Markdown con tablas y diagramas ASCII. Sé exhaustivo en atributos.
```

**Output esperado**: Catálogo de ~15-20 entidades con atributos, relaciones y diagrama ASCII.
**Checklist de calidad**:
- [ ] Todas las entidades tienen tenant_id o mecanismo de aislamiento
- [ ] Los bounded contexts no tienen más de 5 entidades cada uno
- [ ] Hay entidad AuditLog para trazabilidad
- [ ] Las relaciones son claras (1:N, N:M)
- [ ] Los domain events cubren acciones críticas de negocio

---

#### PROMPT 1.2 — Multi-Tenant Strategy

**Objetivo**: Definir la estrategia de aislamiento multi-tenant.
**Cuándo usarlo**: Después del domain model, antes del schema de BD.
**Inputs**:
```
- Escala: 1-5 tenants en MVP, 100+ en v2
- Stack: PostgreSQL + SQLAlchemy
- Requisito: aislamiento fuerte de datos entre tenants
```

**Prompt (copy-paste)**:
```
Actúa como un arquitecto de software especializado en SaaS multi-tenant.

Contexto:
- SaaS de property management, MX
- Stack: Python + Flask + SQLAlchemy + PostgreSQL
- Escala: 1-5 tenants MVP, escalar a 100+ tenants
- Requisito: aislamiento fuerte, ningún tenant puede ver datos de otro
- Compliance: LFPDPPP (datos personales aislados por responsable)

Evalúa las 3 estrategias y recomienda la mejor:
A) Database-per-tenant (BD separada por tenant)
B) Schema-per-tenant (schema PostgreSQL por tenant)
C) Shared schema con tenant_id (Row-Level Security)

Para cada estrategia entrega:
1. Cómo funciona con SQLAlchemy (código conceptual)
2. Pros y contras (tabla)
3. Implicaciones en: migrations, backups, queries, onboarding, costo
4. Límite práctico de tenants
5. Complejidad de implementación (1-5)

Luego entrega la RECOMENDACIÓN FINAL con:
- Estrategia elegida y justificación
- Patrón de implementación en Flask (middleware/context)
- Cómo manejar migrations entre tenants
- Cómo hacer onboarding de nuevo tenant
- Cómo prevenir data leaks entre tenants
- Query patterns seguros (examples)
- Código ejemplo del middleware de tenant resolution

Formato: Markdown con tablas comparativas y bloques de código Python.
```

**Output esperado**: Análisis comparativo + recomendación con código de implementación.
**Checklist de calidad**:
- [ ] Las 3 estrategias están evaluadas con pros/contras
- [ ] La recomendación tiene justificación clara
- [ ] Hay código ejemplo funcional del middleware
- [ ] Se aborda explícitamente la prevención de data leaks
- [ ] Se cubre el flujo de onboarding de nuevo tenant

---

#### PROMPT 1.3 — C4 Architecture Diagram

**Objetivo**: Documentar la arquitectura del sistema en los 3 niveles C4.
**Cuándo usarlo**: Después de definir tenant strategy.
**Inputs**:
```
- Stack: Python + Flask + SQLAlchemy + PostgreSQL
- Tenant strategy: {{resultado del prompt 1.2}}
- Integraciones MVP: email (SMTP), file storage (local/S3)
- Integraciones futuras: WhatsApp, SAT/CFDI, payment gateways
```

**Prompt (copy-paste)**:
```
Actúa como un arquitecto de software senior. Genera diagramas C4 en formato
texto/ASCII para un SaaS de property management.

Stack: Python + Flask + SQLAlchemy + PostgreSQL
Tenant strategy: {{PEGAR ESTRATEGIA ELEGIDA}}
Deploy target: AWS (o DigitalOcean para MVP)

Genera los 3 niveles:

1. CONTEXT DIAGRAM (C4 Level 1):
   - Actores: Admin inmobiliaria, Propietario, Inquilino, Proveedor mantenimiento
   - Sistema: "PropManager SaaS"
   - Sistemas externos: Email (SMTP), File Storage, (futuro: WhatsApp, SAT, Pagos)
   Formato: diagrama ASCII con cajas y flechas

2. CONTAINER DIAGRAM (C4 Level 2):
   - Web App (Flask + Jinja2 templates)
   - API Backend (Flask blueprints)
   - Database (PostgreSQL)
   - File Storage (S3/local)
   - Background Jobs (Celery/RQ si aplica, o cron)
   - Cache (Redis si aplica para MVP, o in-memory)
   Formato: diagrama ASCII con protocolos y puertos

3. COMPONENT DIAGRAM (C4 Level 3) para el API Backend:
   - Auth module
   - Tenant module
   - Properties module
   - Contracts module
   - Payments module
   - Maintenance module
   - Reports module
   - Notifications module
   Formato: diagrama ASCII mostrando dependencias entre componentes

Para cada diagrama incluye una tabla de tecnologías:
[Componente, Tecnología, Responsabilidad, Puerto/Protocolo]
```

**Output esperado**: 3 diagramas ASCII + tablas de tecnologías.
**Checklist de calidad**:
- [ ] Los 3 niveles C4 están presentes
- [ ] Todos los actores del dominio aparecen
- [ ] Los protocolos de comunicación son explícitos
- [ ] La separación de responsabilidades es clara
- [ ] Se muestran las integraciones externas (actuales y futuras)

---

#### PROMPT 1.4 — ADR: Architectural Decisions

**Objetivo**: Documentar decisiones arquitectónicas clave con justificación.
**Cuándo usarlo**: Después de los diagramas C4.
**Inputs**:
```
- Decisiones tomadas hasta ahora (stack, tenant strategy, etc.)
```

**Prompt (copy-paste)**:
```
Actúa como un arquitecto senior que documenta ADRs (Architecture Decision Records).

Para el SaaS de property management (Python + Flask + SQLAlchemy + PostgreSQL, MX),
genera ADRs para las siguientes decisiones usando el formato:

## ADR-XXX: [Título]
- **Estado**: Aceptado
- **Contexto**: por qué se necesita esta decisión
- **Decisión**: qué se decidió
- **Alternativas consideradas**: qué más se evaluó (con pros/contras breves)
- **Consecuencias**: qué implica esta decisión (positivas y negativas)
- **Fecha**: {{fecha}}

Decisiones a documentar:
1. ADR-001: Elección de stack (Python + Flask vs alternatives)
2. ADR-002: Estrategia multi-tenant ({{resultado 1.2}})
3. ADR-003: Estrategia de autenticación (sessions vs JWT vs hybrid)
4. ADR-004: Manejo de archivos/comprobantes (local vs S3 vs DB)
5. ADR-005: Monolito modular vs microservicios para MVP
6. ADR-006: Estrategia de migraciones multi-tenant
7. ADR-007: Patrón de autorización (RBAC vs ABAC)
8. ADR-008: Estrategia de auditoría y logging

Formato: Markdown, un ADR completo por decisión.
```

**Output esperado**: 8 ADRs completos en formato Markdown.
**Checklist de calidad**:
- [ ] Cada ADR tiene todas las secciones del formato
- [ ] Las alternativas son reales y relevantes
- [ ] Las consecuencias incluyen trade-offs honestos
- [ ] Las decisiones son coherentes entre sí

---

#### PROMPT 1.5 — Database Schema

**Objetivo**: Generar el esquema completo de base de datos con migraciones.
**Cuándo usarlo**: Después del domain model y tenant strategy.
**Inputs**:
```
- Entity catalog del prompt 1.1
- Tenant strategy del prompt 1.2
- Stack: PostgreSQL + SQLAlchemy + Alembic
```

**Prompt (copy-paste)**:
```
Actúa como un DBA senior + SQLAlchemy expert.

Con base en el siguiente catálogo de entidades, genera el esquema completo de BD:
{{PEGAR ENTITY CATALOG DEL PROMPT 1.1}}

Tenant strategy: {{PEGAR ESTRATEGIA DEL PROMPT 1.2}}

Genera:
1. MODELOS SQLALCHEMY: código Python completo para cada modelo con:
   - Tipos de datos correctos (UUID para PKs, no integers auto-increment)
   - Índices (incluyendo índices compuestos para queries frecuentes)
   - Constraints (unique, check, foreign keys con ON DELETE)
   - Campos de auditoría en TODOS los modelos: created_at, updated_at,
     created_by, is_active
   - Tenant isolation (tenant_id + RLS o schema, según estrategia)
   - Soft delete (is_deleted + deleted_at) en entidades que lo requieran
   - Relaciones SQLAlchemy (relationship, back_populates)

2. MIGRATION INICIAL: script Alembic para la migración inicial

3. ÍNDICES RECOMENDADOS: tabla [Tabla, Índice, Columnas, Tipo, Justificación]

4. QUERIES CRÍTICAS: las 10 queries más frecuentes y cómo optimizarlas

5. SEED DATA: datos iniciales necesarios (roles, permisos, tenant demo)

Formato: bloques de código Python para modelos, SQL para migrations,
tablas Markdown para índices y queries.
```

**Output esperado**: Modelos SQLAlchemy completos + migración + índices.
**Checklist de calidad**:
- [ ] Todos los modelos tienen tenant isolation
- [ ] UUIDs como primary keys (no auto-increment integers)
- [ ] Campos de auditoría en todos los modelos
- [ ] Índices para foreign keys y queries frecuentes
- [ ] Soft delete donde aplica (no en audit logs)
- [ ] Las relaciones son bidireccionales
- [ ] La migración es ejecutable

---

#### PROMPT 1.6 — API Contract Design

**Objetivo**: Diseñar todos los endpoints de la API con contratos claros.
**Cuándo usarlo**: Después del schema de BD.
**Inputs**:
```
- Modelos de BD del prompt 1.5
- User stories del prompt 0.4
- Roles: super_admin, tenant_admin, manager, owner, tenant_user
```

**Prompt (copy-paste)**:
```
Actúa como un API architect diseñando una REST API profesional.

Contexto: SaaS de property management, Python + Flask
Autenticación: session-based con CSRF protection
Roles: super_admin, tenant_admin, manager, owner, tenant_user

Genera el contrato API completo:

1. ENDPOINT CATALOG: tabla con columnas
   [Método, Ruta, Descripción, Roles permitidos, Request body, Response,
    Códigos HTTP]

   Módulos a cubrir:
   - Auth: login, logout, register, MFA setup/verify, password reset,
     session management
   - Tenants: CRUD tenant, settings, onboarding
   - Users: CRUD usuarios del tenant, roles, permisos
   - Properties: CRUD propiedades, unidades, amenidades, fotos
   - Contacts: CRUD inquilinos, propietarios, proveedores
   - Contracts: CRUD contratos, renovaciones, terminaciones
   - Payments: cargos de renta, upload comprobante, verificación manual,
     estados de cuenta, historial
   - Maintenance: CRUD tickets, asignación, estados, evidencias (fotos)
   - Reports: dashboard KPIs, estado de cuenta por propietario,
     morosidad, ocupación
   - Notifications: listar, marcar como leída
   - Audit: log de actividad

2. CONVENCIONES API:
   - Naming conventions (plural, kebab-case)
   - Paginación (cursor vs offset)
   - Filtrado y ordenamiento
   - Formato de errores estándar
   - Versionado (URL vs header)
   - Rate limiting por endpoint

3. REQUEST/RESPONSE EXAMPLES: para los 5 endpoints más complejos,
   muestra JSON de request y response completos

Formato: Markdown con tablas y bloques JSON.
```

**Output esperado**: Catálogo de ~60-80 endpoints con contratos completos.
**Checklist de calidad**:
- [ ] Todos los módulos MVP tienen endpoints
- [ ] Cada endpoint tiene roles permitidos
- [ ] Los códigos HTTP son correctos (201 create, 204 delete, etc.)
- [ ] Hay convenciones consistentes
- [ ] Los ejemplos JSON son realistas
- [ ] Hay endpoints de auditoría

---

### FASE 2 — SEGURIDAD BASE

---

#### PROMPT 2.1 — Threat Model (STRIDE)

**Objetivo**: Identificar amenazas de seguridad por componente del sistema.
**Cuándo usarlo**: Inicio de Fase 2, antes de implementar auth.
**Inputs**:
```
- Diagramas C4 del prompt 1.3
- Flujo de datos del sistema
```

**Prompt (copy-paste)**:
```
Actúa como un Security Architect realizando threat modeling con STRIDE.

Sistema: SaaS multi-tenant de property management
Stack: Python + Flask + SQLAlchemy + PostgreSQL
Datos sensibles: datos personales (LFPDPPP), contratos, comprobantes de pago,
información financiera de rentas

Usando la metodología STRIDE, analiza cada componente:

COMPONENTES A ANALIZAR:
1. Web Frontend (Jinja2 templates + JS)
2. API Backend (Flask)
3. Autenticación y sesiones
4. Base de datos (PostgreSQL multi-tenant)
5. File Storage (comprobantes, fotos, documentos)
6. Comunicación entre componentes

Para cada componente, genera una tabla:
[Categoría STRIDE, Amenaza específica, Severidad (C/H/M/L),
 Mitigación recomendada, Prioridad MVP (P0/P1/P2)]

Donde STRIDE =
- S: Spoofing (suplantación de identidad)
- T: Tampering (manipulación de datos)
- R: Repudiation (negación de acciones)
- I: Information Disclosure (fuga de información)
- D: Denial of Service (denegación de servicio)
- E: Elevation of Privilege (escalación de privilegios)

Además entrega:
1. DATA FLOW DIAGRAM: diagrama ASCII del flujo de datos sensibles
2. TRUST BOUNDARIES: dónde están las fronteras de confianza
3. TOP 10 RIESGOS: los 10 riesgos más críticos ordenados por severidad
4. MITIGACIONES P0: las mitigaciones que DEBEN estar en MVP

Formato: Markdown con tablas, diagrama ASCII, listas priorizadas.
```

**Output esperado**: Análisis STRIDE completo con ~30-40 amenazas identificadas.
**Checklist de calidad**:
- [ ] Todas las categorías STRIDE cubiertas para cada componente
- [ ] Las mitigaciones son específicas (no genéricas)
- [ ] El data flow diagram muestra datos sensibles
- [ ] Los trust boundaries están claramente definidos
- [ ] Las mitigaciones P0 son implementables en el MVP

---

#### PROMPT 2.2 — Auth & Session Architecture

**Objetivo**: Diseñar el sistema de autenticación, sesiones y autorización.
**Cuándo usarlo**: Después del threat model.
**Inputs**:
```
- Threat model del prompt 2.1
- Roles: super_admin, tenant_admin, manager, owner, tenant_user
- Requisito: MFA obligatorio para admins
```

**Prompt (copy-paste)**:
```
Actúa como un Security Engineer especializado en autenticación y autorización.

Diseña el sistema completo de auth para un SaaS multi-tenant (Flask + PostgreSQL).

REQUISITOS:
- MFA obligatorio para roles admin/manager, opcional para otros
- Session-based auth (no JWT para web app server-rendered)
- RBAC granular con permisos por recurso
- Tenant isolation total (un usuario pertenece a un tenant)
- Super-admin puede impersonate tenants (para soporte)
- Password policy: mínimo 12 chars, complejidad, no reuso últimas 5
- Account lockout después de 5 intentos fallidos
- Session timeout: 30 min inactividad, 8 horas máximo

Entrega:
1. FLUJO DE AUTENTICACIÓN: diagrama paso a paso de login (con y sin MFA)
2. MODELO DE SESIONES: qué se almacena, dónde, TTL, rotación
3. MODELO RBAC: tabla de roles, permisos, y matriz de acceso
   [Rol, Recurso, Create, Read, Update, Delete, Notas]
4. IMPLEMENTACIÓN FLASK: código Python para:
   - Decoradores (@login_required, @roles_required, @permission_required)
   - Middleware de tenant context
   - Password hashing (argon2/bcrypt)
   - MFA con TOTP (pyotp)
   - CSRF protection
   - Session configuration
   - Account lockout logic
   - Brute force protection
5. TABLAS DE BD: modelos SQLAlchemy para User, Role, Permission, Session,
   MFADevice, LoginAttempt
6. SECURITY HEADERS: lista completa de headers HTTP a configurar

Formato: Markdown con diagramas ASCII, tablas y código Python funcional.
```

**Output esperado**: Arquitectura de auth completa con código implementable.
**Checklist de calidad**:
- [ ] MFA está cubierto (setup, verify, recovery codes)
- [ ] La matriz RBAC cubre todos los recursos y roles
- [ ] El código usa argon2 o bcrypt (no MD5/SHA)
- [ ] Hay protección contra brute force
- [ ] Las sesiones tienen TTL y rotación
- [ ] CSRF está implementado
- [ ] Los security headers están listados

---

#### PROMPT 2.3 — Security Policies

**Objetivo**: Definir todas las políticas de seguridad técnicas del sistema.
**Cuándo usarlo**: Después de auth architecture.
**Inputs**:
```
- Threat model del prompt 2.1
- Auth architecture del prompt 2.2
```

**Prompt (copy-paste)**:
```
Actúa como un CISO definiendo políticas de seguridad técnicas para un SaaS.

Sistema: SaaS multi-tenant property management (Flask + PostgreSQL, MX)
Compliance: LFPDPPP, OWASP ASVS Level 2, preparándose para SOC2

Genera políticas técnicas detalladas para:

1. RATE LIMITING: tabla [Endpoint/grupo, Límite, Ventana, Acción al exceder]
   (login, API general, uploads, password reset, etc.)

2. CORS POLICY: orígenes permitidos, métodos, headers, credentials

3. CSP (Content Security Policy): directivas completas

4. CIFRADO:
   - En tránsito: TLS config (versiones, cipher suites)
   - En reposo: qué campos cifrar (AES-256-GCM), key management
   - Hashing: algoritmos por tipo de dato

5. FILE UPLOAD SECURITY:
   - Tipos permitidos (MIME + extensión)
   - Tamaño máximo
   - Sanitización de nombres
   - Almacenamiento (nunca en webroot)
   - Escaneo de malware
   - Prevención de path traversal

6. INPUT VALIDATION:
   - Reglas por tipo de campo (email, teléfono MX, RFC, CURP, montos)
   - Sanitización de HTML/XSS
   - SQL injection prevention
   - SSRF prevention

7. LOGGING & AUDIT:
   - Qué eventos loggear (lista completa)
   - Formato de logs (structured JSON)
   - Qué NUNCA loggear (passwords, tokens, datos sensibles)
   - Retención de logs
   - Campos del audit trail

8. BACKUP & DR:
   - Frecuencia de backups
   - Retención
   - Testing de restauración
   - RPO y RTO objetivos

Formato: Markdown con tablas detalladas y ejemplos de configuración.
```

**Output esperado**: Documento de políticas técnicas con ~8 secciones.
**Checklist de calidad**:
- [ ] Rate limiting cubre todos los endpoints sensibles
- [ ] CSP es estricta (no unsafe-inline/unsafe-eval si posible)
- [ ] El cifrado usa algoritmos modernos (AES-256, Argon2)
- [ ] File upload tiene validación de MIME Y extensión
- [ ] Los logs nunca contienen datos sensibles
- [ ] Hay política de backup con RPO/RTO definidos

---

#### PROMPT 2.4 — Secrets Management

**Objetivo**: Definir cómo se gestionan credenciales y secretos.
**Cuándo usarlo**: Antes de empezar implementación.
**Inputs**:
```
- Stack: Flask + PostgreSQL
- Deploy target: {{AWS / DigitalOcean / VPS}}
- CI/CD: GitHub Actions
```

**Prompt (copy-paste)**:
```
Actúa como un DevSecOps engineer configurando secrets management.

Sistema: Flask SaaS, deploy en {{AWS/DigitalOcean}}, CI/CD con GitHub Actions.

Entrega:
1. INVENTARIO DE SECRETOS: tabla [Secreto, Dónde se usa, Rotación, Formato]
   (DB credentials, secret key, SMTP, API keys, encryption keys, etc.)

2. ESTRATEGIA POR AMBIENTE:
   - Development: .env + python-dotenv, NUNCA en git
   - Staging: env vars del host o secrets manager
   - Production: AWS Secrets Manager / Vault / env vars cifrados

3. .ENV TEMPLATE: archivo .env.example con TODOS los secretos necesarios
   (valores dummy, nunca reales)

4. CONFIGURACIÓN FLASK: código Python para cargar secretos de forma segura
   con validación de que existen y fallback a errores claros

5. CI/CD SECRETS: cómo configurar secrets en GitHub Actions

6. ROTACIÓN: plan de rotación de secretos (qué, cada cuánto, cómo)

7. GITGUARDIAN / PRE-COMMIT: hook para prevenir commit de secretos

Formato: Markdown con bloques de código y tablas.
```

**Output esperado**: Plan de secrets management con configuración y código.
**Checklist de calidad**:
- [ ] Todos los secretos están inventariados
- [ ] .env.example tiene todos los campos necesarios
- [ ] Hay pre-commit hook para detectar secretos
- [ ] La configuración Flask valida que los secretos existan
- [ ] Hay plan de rotación
