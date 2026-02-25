### FASE 3 — UI/UX

---

#### PROMPT 3.1 — User Flows

**Objetivo**: Mapear los flujos principales de cada rol de usuario.
**Cuándo usarlo**: Inicio de Fase 3, antes de diseñar pantallas.
**Inputs**:
```
- User stories del prompt 0.4
- Roles: tenant_admin, manager, owner, tenant_user (inquilino)
```

**Prompt (copy-paste)**:
```
Actúa como un UX Lead diseñando flujos de usuario para un SaaS de property management.

Roles del sistema:
- tenant_admin: administrador de la inmobiliaria (acceso total)
- manager: gestor operativo (propiedades asignadas)
- owner: propietario (ve sus propiedades, estados de cuenta, reportes)
- tenant_user: inquilino (ve su contrato, paga renta, reporta incidencias)

Genera flujos detallados (paso a paso) para:

1. ONBOARDING:
   - Admin registra nueva inmobiliaria → configura → crea primer propiedad
   - Admin invita a un manager/propietario/inquilino

2. GESTIÓN DE PROPIEDADES:
   - Crear propiedad → agregar unidades → asignar propietario
   - Publicar unidad disponible → recibir prospecto → crear contrato

3. CICLO DE RENTA MENSUAL:
   - Sistema genera cargos → inquilino sube comprobante → admin verifica →
     marca como pagado → actualiza estado de cuenta

4. MOROSIDAD:
   - Renta vencida → notificación → recargo automático → seguimiento

5. MANTENIMIENTO:
   - Inquilino reporta → se crea ticket → asignar proveedor →
     seguimiento → cierre con evidencia

6. REPORTES:
   - Admin genera reporte de ocupación / morosidad / estado de cuenta
   - Propietario consulta su estado de cuenta

Para cada flujo entrega:
- Diagrama de flujo en texto (con decisiones y bifurcaciones)
- Pantallas involucradas (nombre de cada vista)
- Datos que se necesitan en cada paso
- Casos de error y cómo manejarlos
- Notificaciones que se disparan

Formato: Markdown con diagramas de flujo ASCII y tablas.
```

**Output esperado**: 6+ flujos detallados con pantallas y datos requeridos.
**Checklist de calidad**:
- [ ] Todos los roles tienen al menos 2 flujos
- [ ] Cada flujo tiene happy path y error paths
- [ ] Se identifican todas las pantallas necesarias
- [ ] Las notificaciones están mapeadas
- [ ] Los datos requeridos en cada paso son explícitos

---

#### PROMPT 3.2 — Navigation & Information Architecture

**Objetivo**: Diseñar la estructura de navegación y menú del sistema.
**Cuándo usarlo**: Después de los user flows.
**Inputs**:
```
- Flujos del prompt 3.1
- Roles del sistema
- Menú actual del prototipo (sidebar que ya creamos)
```

**Prompt (copy-paste)**:
```
Actúa como un Information Architect para un SaaS de property management.

Con base en los siguientes flujos de usuario:
{{PEGAR RESUMEN DE FLUJOS DEL PROMPT 3.1}}

Diseña la arquitectura de información completa:

1. SITEMAP: árbol completo de todas las páginas organizadas jerárquicamente
   Formato: indentado con URLs

2. NAVEGACIÓN POR ROL: qué ve cada rol en el menú sidebar
   Tabla: [Sección, Ítem, URL, Roles que lo ven, Icono sugerido]

3. BREADCRUMBS: patrón de breadcrumbs para cada nivel de profundidad

4. ACCIONES RÁPIDAS: qué acciones frecuentes deben estar accesibles
   desde cualquier página (ej: crear ticket, buscar propiedad)

5. DASHBOARD POR ROL: qué widgets/KPIs ve cada rol al entrar
   - tenant_admin: ocupación, morosidad, ingresos, tickets abiertos
   - manager: propiedades asignadas, tickets, cobros pendientes
   - owner: estado de cuenta, ingresos, mantenimientos
   - tenant_user: próximo pago, tickets, contrato

6. BÚSQUEDA GLOBAL: qué se puede buscar y cómo se muestran resultados

Formato: Markdown con árboles de texto, tablas y listas.
```

**Output esperado**: Sitemap completo + navegación por rol + dashboards por rol.
**Checklist de calidad**:
- [ ] El sitemap cubre todas las pantallas de los flujos
- [ ] Cada rol ve solo lo que le corresponde
- [ ] Los dashboards son relevantes para cada rol
- [ ] La jerarquía tiene máximo 3 niveles de profundidad
- [ ] Hay mecanismo de búsqueda global

---

#### PROMPT 3.3 — Wireframes (ASCII)

**Objetivo**: Crear wireframes textuales de las pantallas principales.
**Cuándo usarlo**: Después de IA y navegación.
**Inputs**:
```
- Sitemap del prompt 3.2
- Flujos del prompt 3.1
- Pantallas prioritarias: dashboard, lista de propiedades, detalle de propiedad,
  crear contrato, pagos/comprobantes, tickets mantenimiento
```

**Prompt (copy-paste)**:
```
Actúa como un UI Designer creando wireframes textuales (ASCII mockups).

Para el SaaS de property management, crea wireframes ASCII detallados de estas
pantallas clave:

1. DASHBOARD (tenant_admin) - con KPIs, gráficas, actividad reciente
2. LISTA DE PROPIEDADES - con filtros, búsqueda, tabla/cards
3. DETALLE DE PROPIEDAD - tabs (info, unidades, contratos, mantenimiento)
4. DETALLE DE UNIDAD - info, inquilino actual, historial pagos
5. CREAR/EDITAR CONTRATO - formulario multi-step
6. PAGOS DEL MES - lista de cobros, status, acción de verificar comprobante
7. VERIFICAR COMPROBANTE - ver imagen + datos del pago + aprobar/rechazar
8. LISTA DE TICKETS - filtros por status/prioridad/propiedad
9. DETALLE DE TICKET - timeline, asignación, evidencias
10. ESTADO DE CUENTA (propietario) - ingresos, egresos, comisiones, balance

Para cada wireframe incluye:
- Layout ASCII con cajas, tablas, botones, inputs
- Anotaciones de comportamiento (qué pasa al hacer click)
- Responsive: cómo se adapta en mobile (descripción)
- Datos que se muestran (campos específicos)
- Acciones disponibles (botones, links)
- Estados vacíos (qué se muestra si no hay datos)

Formato: bloques de código ASCII monoespaciado para cada wireframe.
```

**Output esperado**: 10 wireframes ASCII con anotaciones de comportamiento.
**Checklist de calidad**:
- [ ] Las 10 pantallas están cubiertas
- [ ] Los wireframes muestran campos reales (no lorem ipsum)
- [ ] Hay anotaciones de interactividad
- [ ] Se mencionan estados vacíos
- [ ] Se describe adaptación mobile

---

#### PROMPT 3.4 — Component Library

**Objetivo**: Definir el sistema de componentes reutilizables (CSS/HTML).
**Cuándo usarlo**: Antes de implementar las pantallas.
**Inputs**:
```
- Wireframes del prompt 3.3
- Stack frontend: Jinja2 + CSS custom (no framework CSS)
```

**Prompt (copy-paste)**:
```
Actúa como un Frontend Architect definiendo un design system ligero.

Para el SaaS de property management (Jinja2 templates + CSS custom, sin framework),
diseña un sistema de componentes reutilizables.

Entrega:

1. DESIGN TOKENS: tabla con variables CSS
   [Token, Valor, Uso]
   Cubrir: colores (primary, secondary, success, warning, danger, neutral),
   tipografía (sizes, weights), espaciado, border-radius, sombras, breakpoints

2. COMPONENTES BASE: para cada uno, entrega HTML + CSS
   - Buttons (primary, secondary, danger, ghost, sizes, disabled, loading)
   - Inputs (text, select, textarea, checkbox, radio, file upload, date)
   - Cards (standard, KPI, stat)
   - Tables (sortable headers, pagination, empty state, row actions)
   - Badges/Tags (status colors: activo, pendiente, vencido, etc.)
   - Modals (confirm, form, alert)
   - Alerts/Toast (success, error, warning, info)
   - Progress bars
   - Tabs
   - Breadcrumbs
   - Pagination
   - Empty states
   - Avatar (con iniciales)
   - Dropdown menu
   - Sidebar nav item (active, with submenu, with badge)

3. LAYOUTS: templates base
   - App layout (sidebar + topbar + content)
   - Auth layout (centrado, sin sidebar)
   - Form layout (single column, two column)
   - List page layout (filters + table)
   - Detail page layout (header + tabs + content)

4. JINJA2 MACROS: código de macros reutilizables para componentes comunes
   (ej: macro para render de table, form field, pagination, etc.)

Formato: bloques de código HTML + CSS. Funcional y copy-paste ready.
```

**Output esperado**: Design system completo con ~15 componentes + 5 layouts + macros.
**Checklist de calidad**:
- [ ] Los tokens cubren colores, tipografía, espaciado
- [ ] Los componentes son consistentes en estilo
- [ ] Los estados (hover, active, disabled, loading) están cubiertos
- [ ] Los layouts cubren todas las páginas tipo
- [ ] Las macros Jinja2 son reutilizables
- [ ] Responsive está considerado

---

### FASE 4 — IMPLEMENTACIÓN CORE

---

#### PROMPT 4.1 — Sprint: Auth & Tenant Setup

**Objetivo**: Implementar autenticación, multi-tenant y RBAC.
**Cuándo usarlo**: Primera implementación. Sprint 1.
**Inputs**:
```
- Auth architecture del prompt 2.2
- Database schema del prompt 1.5
- Security policies del prompt 2.3
- Multi-tenant strategy del prompt 1.2
```

**Prompt (copy-paste)**:
```
Actúa como un Staff Engineer implementando el módulo de auth y multi-tenant.

Stack: Python + Flask + SQLAlchemy + PostgreSQL
Requisitos: ver prompt 2.2 (auth) y prompt 1.2 (multi-tenant)

Implementa TODO el código funcional para:

1. MODELOS (app/models/):
   - user.py: User, Role, Permission, UserRole, PasswordHistory
   - tenant.py: Tenant, TenantSettings
   - auth.py: Session, MFADevice, LoginAttempt

2. MIDDLEWARE (app/middleware/):
   - tenant_context.py: resolver tenant desde subdomain o header
   - auth_middleware.py: verificar sesión, cargar usuario, CSRF

3. ROUTES (app/routes/auth.py):
   - POST /auth/register (crear tenant + admin user)
   - POST /auth/login (con rate limiting y lockout)
   - POST /auth/logout
   - POST /auth/mfa/setup (generar QR TOTP)
   - POST /auth/mfa/verify
   - POST /auth/password/reset-request
   - POST /auth/password/reset-confirm
   - GET /auth/me (usuario actual + permisos)

4. DECORADORES (app/utils/auth.py):
   - @login_required
   - @roles_required(*roles)
   - @permission_required(resource, action)
   - @tenant_required

5. SERVICES (app/services/auth_service.py):
   - Lógica de negocio: create_tenant, register_user, authenticate,
     verify_mfa, handle_failed_login, check_lockout

6. TEMPLATES:
   - auth/login.html, auth/register.html, auth/mfa_setup.html,
     auth/password_reset.html

7. TESTS (tests/test_auth.py):
   - Test login success/failure, lockout, MFA flow, RBAC check,
     tenant isolation, CSRF protection

Entrega código completo, funcional, con imports y configuración.
Cada archivo debe ser copy-paste ready.
```

**Output esperado**: ~10 archivos Python completos + templates + tests.
**Checklist de calidad**:
- [ ] Password hashing usa argon2 o bcrypt
- [ ] MFA implementa TOTP con pyotp
- [ ] Rate limiting funciona
- [ ] Account lockout después de 5 intentos
- [ ] Tenant isolation verificada en cada query
- [ ] CSRF protection activo
- [ ] Tests cubren happy path y error cases

---

#### PROMPT 4.2 — Sprint: Properties & Units

**Objetivo**: Implementar CRUD de propiedades y unidades.
**Cuándo usarlo**: Sprint 2, después de auth.
**Inputs**:
```
- Database schema: Property, Unit, PropertyPhoto, Amenity
- API contract del prompt 1.6
- Wireframes del prompt 3.3
```

**Prompt (copy-paste)**:
```
Actúa como un full-stack developer implementando el módulo de propiedades.

Stack: Python + Flask + SQLAlchemy + PostgreSQL + Jinja2
Auth: ya implementado (usar decoradores @login_required, @tenant_required,
@permission_required)

Implementa:

1. MODELOS (app/models/property.py):
   - Property: nombre, dirección (calle, colonia, CP, ciudad, estado),
     tipo (residencial/comercial/mixto), total_units, fotos, propietario,
     estado (activa/inactiva), campos de auditoría
   - Unit: número/nombre, piso, metros2, recámaras, baños, estacionamientos,
     renta_mensual, depósito, estado (disponible/ocupada/mantenimiento),
     inquilino_actual, contrato_actual
   - PropertyPhoto: url, orden, tipo (fachada/interior/plano)
   - Amenity: nombre, tipo, aplica_a (property/unit)

2. ROUTES (app/routes/properties.py):
   - GET /properties (lista con filtros: tipo, estado, ciudad, búsqueda)
   - POST /properties (crear)
   - GET /properties/<id> (detalle con unidades)
   - PUT /properties/<id> (editar)
   - DELETE /properties/<id> (soft delete)
   - POST /properties/<id>/units (crear unidad)
   - PUT /properties/<id>/units/<unit_id>
   - POST /properties/<id>/photos (upload foto)
   - DELETE /properties/<id>/photos/<photo_id>

3. SERVICES (app/services/property_service.py):
   - CRUD con validaciones de negocio
   - Búsqueda y filtrado
   - Upload y procesamiento de fotos (resize, thumbnail)
   - Cálculos: ocupación por propiedad, renta total esperada

4. TEMPLATES:
   - properties/list.html (tabla con filtros, paginación, acciones)
   - properties/detail.html (tabs: info, unidades, fotos)
   - properties/form.html (crear/editar propiedad)
   - properties/units/form.html (crear/editar unidad)

5. TESTS (tests/test_properties.py):
   - CRUD completo, filtros, paginación
   - Tenant isolation (no ver propiedades de otro tenant)
   - Permisos por rol
   - Upload de fotos (tipos válidos e inválidos)

Código completo, funcional, copy-paste ready.
```

**Output esperado**: Módulo de propiedades completo (~6 archivos).
**Checklist de calidad**:
- [ ] Todas las queries filtran por tenant
- [ ] Soft delete implementado
- [ ] Upload de fotos valida tipo MIME y tamaño
- [ ] Paginación funciona
- [ ] Tests de tenant isolation incluidos

---

#### PROMPT 4.3 — Sprint: Tenants & Owners

**Objetivo**: Implementar gestión de contactos (inquilinos, propietarios, proveedores).
**Cuándo usarlo**: Sprint 3.
**Inputs**:
```
- Database schema: TenantProfile, Owner, Supplier
- API contract del prompt 1.6
```

**Prompt (copy-paste)**:
```
Actúa como un full-stack developer implementando el módulo de contactos.

Stack: Python + Flask + SQLAlchemy + PostgreSQL + Jinja2

Implementa el módulo de contactos con 3 tipos: Inquilinos, Propietarios, Proveedores.

1. MODELOS (app/models/contacts.py):
   - Contact (base): nombre, email, teléfono, RFC (opcional), CURP (opcional),
     dirección, notas, documentos, estado (activo/inactivo), tipo
   - TenantProfile (inquilino): contact + referencias, INE, comprobante domicilio,
     contrato_vigente, historial_pagos, saldo, score_pago
   - Owner (propietario): contact + CLABE, banco, comisión_pct,
     propiedades[], balance
   - Supplier (proveedor): contact + especialidad, calificación,
     órdenes_completadas, costo_promedio

2. ROUTES (app/routes/contacts.py):
   - GET /contacts?type=tenant|owner|supplier (lista unificada con filtro)
   - POST /contacts (crear con tipo)
   - GET /contacts/<id> (detalle)
   - PUT /contacts/<id>
   - DELETE /contacts/<id> (soft delete)
   - POST /contacts/<id>/documents (upload documentos)
   - GET /contacts/<id>/history (historial de interacciones)

3. SERVICES (app/services/contact_service.py):
   - CRUD con validaciones (RFC válido MX, teléfono MX, email)
   - Score de pago para inquilinos (calculado de historial)
   - Balance de propietario
   - Búsqueda full-text

4. TEMPLATES:
   - contacts/list.html (tabs por tipo, búsqueda, tabla)
   - contacts/detail.html (info, documentos, historial)
   - contacts/form.html (campos dinámicos según tipo)

5. TESTS: CRUD, validaciones MX (RFC, CURP), tenant isolation, upload docs.

Código completo, funcional, con validaciones específicas para México.
```

**Output esperado**: Módulo de contactos completo.
**Checklist de calidad**:
- [ ] Validación de RFC mexicano (persona física y moral)
- [ ] Validación de CURP
- [ ] Validación de teléfono MX (+52, 10 dígitos)
- [ ] Documentos almacenados de forma segura
- [ ] Soft delete no borra documentos

---

#### PROMPT 4.4 — Sprint: Contracts & Leases

**Objetivo**: Implementar gestión de contratos de arrendamiento.
**Cuándo usarlo**: Sprint 4.
**Inputs**:
```
- Database schema: Contract/Lease
- User stories de contratos del prompt 0.4
```

**Prompt (copy-paste)**:
```
Actúa como un full-stack developer implementando el módulo de contratos.

Stack: Python + Flask + SQLAlchemy + PostgreSQL + Jinja2

Implementa gestión completa de contratos de arrendamiento:

1. MODELOS (app/models/contract.py):
   - Contract: unit_id, tenant_id (inquilino), owner_id,
     fecha_inicio, fecha_fin, renta_mensual, deposito, dia_pago,
     incremento_anual_pct, penalización_retraso_pct, dias_gracia,
     estado (borrador/activo/renovado/terminado/cancelado),
     documentos_adjuntos[], cláusulas_especiales, moneda (MXN),
     campos de auditoría
   - ContractRenewal: contract_id, fecha_renovación, nueva_renta,
     nuevo_fin, aprobado_por
   - ContractTermination: contract_id, fecha_terminación, motivo,
     penalización, devolucion_deposito

2. ROUTES (app/routes/contracts.py):
   - GET /contracts (lista con filtros: estado, propiedad, vencimiento)
   - POST /contracts (crear borrador)
   - GET /contracts/<id> (detalle)
   - PUT /contracts/<id> (editar borrador)
   - POST /contracts/<id>/activate (activar contrato)
   - POST /contracts/<id>/renew (crear renovación)
   - POST /contracts/<id>/terminate (terminar anticipadamente)
   - GET /contracts/expiring?days=30 (contratos por vencer)

3. SERVICES (app/services/contract_service.py):
   - Validaciones: no overlap de contratos en misma unidad
   - Activación: cambia estado de unidad a "ocupada", asigna inquilino
   - Terminación: calcula penalizaciones, libera unidad
   - Renovación: aplica incremento, genera nuevo período
   - Alerta de vencimiento próximo (contratos a 30/60/90 días)
   - Cálculo de depósito a devolver (con deducciones)

4. TEMPLATES:
   - contracts/list.html (con badges de estado, filtros)
   - contracts/detail.html (timeline del contrato, acciones)
   - contracts/form.html (wizard multi-step: unidad → inquilino → términos)
   - contracts/renew_modal.html
   - contracts/terminate_modal.html

5. TESTS: crear, activar, renovar, terminar, no-overlap, vencimientos.

Código completo con reglas de negocio inmobiliarias MX.
```

**Output esperado**: Módulo de contratos completo con reglas de negocio.
**Checklist de calidad**:
- [ ] No permite contratos superpuestos en la misma unidad
- [ ] Activar contrato actualiza el estado de la unidad
- [ ] Terminar contrato libera la unidad
- [ ] Renovación aplica incremento correctamente
- [ ] Alertas de vencimiento funcionan
- [ ] Estado de contrato tiene transiciones válidas

---

#### PROMPT 4.5 — Sprint: Rent & Payments

**Objetivo**: Implementar cargos de renta y verificación de comprobantes.
**Cuándo usarlo**: Sprint 5.
**Inputs**:
```
- Database schema: RentCharge, Payment, PaymentProof
- Flujo de pago: generar cargo → inquilino sube comprobante → admin verifica
```

**Prompt (copy-paste)**:
```
Actúa como un full-stack developer implementando el módulo de cobros y pagos.

Stack: Python + Flask + SQLAlchemy + PostgreSQL + Jinja2
IMPORTANTE: En MVP los pagos son MANUALES (upload de comprobante + verificación).

Implementa:

1. MODELOS (app/models/payment.py):
   - RentCharge: contract_id, unit_id, tenant_id, periodo (mes/año),
     monto_base, recargos, descuentos, monto_total, fecha_vencimiento,
     estado (pendiente/parcial/pagado/vencido/cancelado),
     dias_gracia, fecha_pago
   - Payment: rent_charge_id, monto, fecha_pago, método (transferencia/
     efectivo/cheque/otro), referencia, notas, verificado_por, verificado_at,
     estado (pendiente_verificación/aprobado/rechazado)
   - PaymentProof: payment_id, archivo_url, tipo_archivo, tamaño,
     uploaded_at, uploaded_by

2. ROUTES (app/routes/payments.py):
   - GET /payments/charges (lista de cargos con filtros)
   - POST /payments/charges/generate (generar cargos del mes para todos
     los contratos activos)
   - GET /payments/charges/<id> (detalle del cargo)
   - POST /payments/charges/<id>/pay (inquilino sube comprobante)
   - POST /payments/<id>/verify (admin aprueba/rechaza pago)
   - GET /payments/pending-verification (comprobantes por verificar)
   - GET /payments/overdue (cargos vencidos / morosos)
   - GET /payments/statement/<tenant_id> (estado de cuenta inquilino)
   - GET /payments/owner-statement/<owner_id> (estado de cuenta propietario)

3. SERVICES (app/services/payment_service.py):
   - Generación masiva de cargos mensuales (cron job o manual)
   - Cálculo de recargos por retraso (según contrato)
   - Verificación de comprobante (aprobar/rechazar con notas)
   - Estado de cuenta: historial completo por inquilino
   - Owner statement: ingresos - comisión = neto a pagar
   - Detección de morosidad
   - Conciliación: qué cargos están pendientes

4. TEMPLATES:
   - payments/charges.html (lista de cargos del mes, estado)
   - payments/verify.html (ver comprobante + aprobar/rechazar)
   - payments/upload_proof.html (inquilino sube comprobante)
   - payments/statement.html (estado de cuenta)
   - payments/owner_statement.html (reporte para propietario)
   - payments/overdue.html (lista de morosos)

5. TESTS: generación de cargos, recargos, upload comprobante,
   verificación, estado de cuenta, owner statement.

Código completo. Los montos deben manejarse en centavos (integer)
para evitar errores de punto flotante.
```

**Output esperado**: Módulo de pagos completo con lógica de negocio.
**Checklist de calidad**:
- [ ] Montos en centavos (integer), NO float
- [ ] Recargos calculados correctamente según días de retraso
- [ ] Comprobante se almacena de forma segura (no en webroot)
- [ ] Solo admin puede verificar comprobantes
- [ ] Estado de cuenta es preciso
- [ ] Owner statement descuenta comisión correctamente
- [ ] Generación masiva de cargos es idempotente (no duplica)

---

#### PROMPT 4.6 — Sprint: Maintenance & Tickets

**Objetivo**: Implementar sistema de tickets de mantenimiento.
**Cuándo usarlo**: Sprint 6.
**Inputs**:
```
- Database schema: MaintenanceTicket, WorkOrder
- Flujo de mantenimiento del prompt 3.1
```

**Prompt (copy-paste)**:
```
Actúa como un full-stack developer implementando tickets de mantenimiento.

Stack: Python + Flask + SQLAlchemy + PostgreSQL + Jinja2

Implementa:

1. MODELOS (app/models/maintenance.py):
   - MaintenanceTicket: property_id, unit_id, reported_by,
     título, descripción, categoría (plomería/electricidad/pintura/
     cerrajería/limpieza/otro), prioridad (baja/media/alta/urgente),
     estado (abierto/asignado/en_progreso/esperando_aprobación/
     completado/cerrado/cancelado), assigned_to (supplier_id),
     fotos_evidencia[], costo_estimado, costo_real,
     fecha_reporte, fecha_resolución, notas_resolución
   - WorkOrder: ticket_id, supplier_id, descripción_trabajo,
     fecha_programada, costo_aprobado, estado, evidencias[]
   - TicketComment: ticket_id, user_id, mensaje, adjuntos[], fecha

2. ROUTES (app/routes/maintenance.py):
   - GET /maintenance/tickets (lista con filtros)
   - POST /maintenance/tickets (crear — inquilino o admin)
   - GET /maintenance/tickets/<id> (detalle con timeline)
   - PUT /maintenance/tickets/<id> (actualizar estado/asignación)
   - POST /maintenance/tickets/<id>/comments (agregar comentario)
   - POST /maintenance/tickets/<id>/assign (asignar proveedor)
   - POST /maintenance/tickets/<id>/approve-cost (aprobar costo)
   - POST /maintenance/tickets/<id>/complete (marcar completado)
   - POST /maintenance/tickets/<id>/evidence (subir evidencia)
   - GET /maintenance/dashboard (KPIs: abiertos, tiempo promedio, etc.)

3. SERVICES (app/services/maintenance_service.py):
   - Crear ticket con notificación automática al admin
   - Asignar proveedor con costo estimado
   - Flujo de aprobación de costos
   - Timeline del ticket (historial de cambios)
   - KPIs: tickets abiertos, tiempo promedio de resolución,
     costo promedio por categoría, tickets por propiedad

4. TEMPLATES:
   - maintenance/list.html (kanban o tabla, filtros)
   - maintenance/detail.html (timeline, comentarios, evidencias)
   - maintenance/form.html (crear ticket con upload fotos)
   - maintenance/dashboard.html (KPIs y gráficas)

5. TESTS: crear, asignar, completar, timeline, KPIs, permisos por rol.

Código completo. El inquilino solo puede crear tickets y ver los suyos.
```

**Output esperado**: Módulo de mantenimiento completo.
**Checklist de calidad**:
- [ ] Inquilino solo ve sus tickets
- [ ] Admin ve todos los tickets del tenant
- [ ] El timeline registra cada cambio de estado
- [ ] Las evidencias (fotos) se almacenan seguramente
- [ ] Los KPIs se calculan correctamente
- [ ] Las transiciones de estado son válidas

---

#### PROMPT 4.7 — Sprint: Reports & Dashboard

**Objetivo**: Implementar reportes y dashboard con KPIs.
**Cuándo usarlo**: Sprint 7.
**Inputs**:
```
- Todos los módulos anteriores (propiedades, pagos, contratos, tickets)
- Dashboards por rol del prompt 3.2
```

**Prompt (copy-paste)**:
```
Actúa como un full-stack developer implementando reportes y dashboard.

Stack: Python + Flask + SQLAlchemy + PostgreSQL + Jinja2

Implementa:

1. SERVICES (app/services/report_service.py):
   Métodos para calcular:
   - Tasa de ocupación (por propiedad, global)
   - Ingresos del mes/período (cobrados vs esperados)
   - Morosidad: monto vencido, # inquilinos morosos, aging (30/60/90+ días)
   - Tickets: abiertos, cerrados este mes, tiempo promedio resolución
   - Contratos: próximos a vencer (30/60/90 días)
   - Owner statement: ingresos - egresos - comisión por propietario
   - Comparativo mes a mes (últimos 6-12 meses)

2. ROUTES (app/routes/reports.py):
   - GET /dashboard (dashboard principal por rol)
   - GET /reports/occupancy (reporte de ocupación)
   - GET /reports/income (reporte de ingresos)
   - GET /reports/overdue (reporte de morosidad)
   - GET /reports/maintenance (reporte de mantenimiento)
   - GET /reports/contracts-expiring (contratos por vencer)
   - GET /reports/owner-statement/<owner_id> (estado de cuenta propietario)
   - GET /reports/export/<report_type>?format=csv|pdf (exportar)

3. TEMPLATES:
   - dashboard/admin.html (KPIs, gráficas CSS puras, tablas resumen)
   - dashboard/owner.html (balance, propiedades, ingresos)
   - dashboard/tenant.html (próximo pago, tickets, contrato)
   - reports/occupancy.html
   - reports/income.html
   - reports/overdue.html (con aging buckets)
   - reports/owner_statement.html (printable)

4. EXPORTACIÓN:
   - CSV para tablas de datos
   - HTML printable para estados de cuenta (CSS para impresión)

5. TESTS: cálculos de KPIs con datos de prueba, exportación CSV.

Código completo. Las gráficas deben ser CSS puro (no JS libraries)
para el MVP, usando los componentes de barras que ya tenemos.
```

**Output esperado**: Dashboard + 6 reportes + exportación.
**Checklist de calidad**:
- [ ] Dashboard diferente por rol
- [ ] KPIs calculados con queries eficientes
- [ ] Exportación CSV funciona
- [ ] Owner statement es printable
- [ ] Los reportes filtran por tenant correctamente
- [ ] Aging de morosidad tiene buckets correctos (30/60/90+)

---

#### PROMPT 4.8 — Sprint: Notifications

**Objetivo**: Implementar sistema de notificaciones internas y por email.
**Cuándo usarlo**: Sprint 8.
**Inputs**:
```
- Eventos de todos los módulos anteriores
- Domain events del prompt 1.1
```

**Prompt (copy-paste)**:
```
Actúa como un full-stack developer implementando el sistema de notificaciones.

Stack: Python + Flask + SQLAlchemy + PostgreSQL + Jinja2

Implementa:

1. MODELOS (app/models/notification.py):
   - Notification: user_id, tipo, título, mensaje, data (JSON),
     leída (bool), fecha, link (URL interna), prioridad
   - NotificationPreference: user_id, tipo_notificación, canal
     (in_app/email), habilitado

2. EVENTOS QUE GENERAN NOTIFICACIONES:
   - Renta vencida → inquilino + admin
   - Comprobante subido → admin
   - Pago verificado (aprobado/rechazado) → inquilino
   - Ticket de mantenimiento creado → admin
   - Ticket asignado → proveedor (si tiene cuenta)
   - Ticket completado → inquilino + admin
   - Contrato por vencer (30 días) → admin + inquilino
   - Nuevo usuario invitado → usuario

3. SERVICES (app/services/notification_service.py):
   - create_notification(user, tipo, data)
   - send_email_notification(user, template, data) — usando Flask-Mail o SMTP
   - get_unread_count(user)
   - mark_as_read(notification_id)
   - mark_all_as_read(user)
   - Batch: notificaciones diarias de resumen (cron)

4. ROUTES (app/routes/notifications.py):
   - GET /notifications (lista con paginación)
   - GET /notifications/unread-count (para badge en header)
   - POST /notifications/<id>/read
   - POST /notifications/mark-all-read
   - GET /notifications/preferences
   - PUT /notifications/preferences

5. TEMPLATES:
   - notifications/list.html
   - notifications/dropdown.html (partial para header)
   - emails/ (templates de email HTML para cada tipo)

6. EMAIL TEMPLATES (Jinja2 para emails):
   - base_email.html (layout responsive para email)
   - rent_due.html, payment_verified.html, ticket_update.html,
     contract_expiring.html, welcome.html

7. TESTS: crear notificación, envío email (mock SMTP), preferencias.

Código completo. Email debe funcionar con SMTP genérico.
```

**Output esperado**: Sistema de notificaciones completo (in-app + email).
**Checklist de calidad**:
- [ ] Todos los eventos críticos generan notificación
- [ ] Email templates son responsive
- [ ] El usuario puede configurar preferencias
- [ ] Badge de unread count funciona
- [ ] Notificaciones respetan tenant isolation
- [ ] SMTP funciona con configuración genérica

---

### FASE 5 — TESTING & QA

---

#### PROMPT 5.1 — Test Strategy

**Objetivo**: Definir el plan de testing completo.
**Cuándo usarlo**: Inicio de Fase 5, antes de escribir tests masivos.
**Inputs**:
```
- Todos los módulos implementados
- Stack: pytest + pytest-cov + factory_boy
```

**Prompt (copy-paste)**:
```
Actúa como un QA Lead definiendo la estrategia de testing.

Sistema: SaaS de property management (Flask + PostgreSQL)
Módulos: auth, properties, contacts, contracts, payments, maintenance,
reports, notifications

Genera:
1. TEST PYRAMID: distribución recomendada (unit/integration/e2e)

2. TEST PLAN POR MÓDULO: tabla con
   [Módulo, # Unit tests, # Integration tests, # E2E tests,
    Casos críticos, Coverage target]

3. CONFIGURACIÓN PYTEST:
   - conftest.py con fixtures (app, client, db, authenticated_user,
     tenant, sample_property, sample_contract, etc.)
   - Factory definitions (factory_boy) para cada modelo
   - Configuración de BD de test (crear/destruir por test)

4. SECURITY TEST CASES: lista de tests específicos de seguridad
   - Tenant isolation (no cross-tenant data access)
   - RBAC (cada rol solo accede a lo suyo)
   - CSRF protection
   - SQL injection attempts
   - XSS attempts
   - File upload malicioso
   - Rate limiting
   - Session hijacking

5. EDGE CASES CRÍTICOS: tabla de casos borde por módulo

6. CI INTEGRATION: cómo correr tests en GitHub Actions

Formato: Markdown con tablas, bloques de código Python para config.
```

**Output esperado**: Plan de testing + configuración pytest + fixtures.
**Checklist de calidad**:
- [ ] Todos los módulos tienen plan de testing
- [ ] Los security tests son explícitos
- [ ] Las fixtures crean datos realistas
- [ ] Hay configuración de CI
- [ ] El coverage target es >= 80%

---

#### PROMPT 5.2 — Unit Tests Generation

**Objetivo**: Generar tests unitarios para todos los services.
**Cuándo usarlo**: Después de la estrategia de testing.
**Inputs**:
```
- Código de services implementados (auth, property, contact, contract,
  payment, maintenance, report, notification)
- Fixtures del prompt 5.1
```

**Prompt (copy-paste)**:
```
Actúa como un QA Engineer escribiendo tests unitarios exhaustivos.

Para el SaaS de property management, genera tests unitarios para TODOS
los services. Usa pytest + factory_boy.

Para cada service, cubre:
- Happy path de cada método
- Validaciones (inputs inválidos, datos faltantes)
- Edge cases (listas vacías, valores límite, fechas pasadas)
- Errores esperados (not found, permission denied, duplicate)
- Reglas de negocio (no overlap contratos, recargos correctos, etc.)

Módulos a cubrir:
1. tests/unit/test_auth_service.py
2. tests/unit/test_property_service.py
3. tests/unit/test_contact_service.py
4. tests/unit/test_contract_service.py
5. tests/unit/test_payment_service.py
6. tests/unit/test_maintenance_service.py
7. tests/unit/test_report_service.py
8. tests/unit/test_notification_service.py

Cada archivo debe tener mínimo 15 test cases.
Usa parametrize para variaciones.
Mock de dependencias externas (email, file storage).

Código completo, funcional, copy-paste ready.
```

**Output esperado**: ~8 archivos de test con 120+ test cases totales.
**Checklist de calidad**:
- [ ] Cada service tiene >= 15 tests
- [ ] Happy path y error paths cubiertos
- [ ] Mocks correctos para dependencias externas
- [ ] Parametrize usado para variaciones
- [ ] Los tests son independientes (no dependen del orden)

---

#### PROMPT 5.3 — Integration Tests

**Objetivo**: Generar tests de integración para las rutas/API.
**Cuándo usarlo**: Después de los unit tests.
**Inputs**:
```
- Rutas implementadas de todos los módulos
- API contract del prompt 1.6
```

**Prompt (copy-paste)**:
```
Actúa como un QA Engineer escribiendo tests de integración.

Genera tests de integración que prueban las rutas Flask completas
(request → middleware → route → service → DB → response).

Usar el test client de Flask. Cada test debe:
- Hacer request HTTP real al endpoint
- Verificar status code, headers, body
- Verificar efecto en BD (datos creados/modificados)
- Probar autenticación (con y sin sesión)
- Probar autorización (rol correcto e incorrecto)

Archivos:
1. tests/integration/test_auth_routes.py
2. tests/integration/test_property_routes.py
3. tests/integration/test_contract_routes.py
4. tests/integration/test_payment_routes.py
5. tests/integration/test_maintenance_routes.py
6. tests/integration/test_report_routes.py

Incluye tests de:
- CRUD completo por módulo
- Paginación y filtros
- Upload de archivos
- Tenant isolation (usuario de tenant A no accede a datos de tenant B)
- CSRF protection (request sin token falla)

Código completo con fixtures de autenticación.
```

**Output esperado**: ~6 archivos de integration tests.
**Checklist de calidad**:
- [ ] Cada módulo tiene tests de integración
- [ ] Auth testing (con/sin sesión, roles)
- [ ] Tenant isolation verificada
- [ ] CSRF protection verificada
- [ ] Upload de archivos testeado

---

#### PROMPT 5.4 — E2E Test Scenarios

**Objetivo**: Definir y crear tests end-to-end para flujos completos.
**Cuándo usarlo**: Después de integration tests.
**Inputs**:
```
- User flows del prompt 3.1
```

**Prompt (copy-paste)**:
```
Actúa como un QA Lead diseñando tests end-to-end.

Para el SaaS de property management, define E2E test scenarios que cubran
flujos completos de negocio.

Genera:
1. SCENARIO LIST: tabla con [#, Nombre, Flujo, Precondiciones, Pasos,
   Resultado esperado, Prioridad]

Flujos críticos a cubrir:
- Onboarding: registro → login → crear propiedad → crear unidad
- Contrato completo: crear inquilino → crear contrato → activar → unidad ocupada
- Ciclo de pago: generar cargos → inquilino sube comprobante → admin verifica → pagado
- Morosidad: cargo vencido → recargo aplicado → aparece en reporte morosos
- Mantenimiento: inquilino crea ticket → admin asigna → completar → cerrar
- Renovación: contrato por vencer → renovar → nuevo período
- Terminación: terminar contrato → calcular penalización → liberar unidad

2. TEST CODE: implementa los 7 escenarios como tests de Selenium o
   simplemente como tests de Flask client que simulan el flujo completo
   (request por request, paso a paso).

Código completo. Cada test E2E debe ser auto-contenido (setup + execute + verify).
```

**Output esperado**: 7 E2E test scenarios con código.
**Checklist de calidad**:
- [ ] Los 7 flujos críticos están cubiertos
- [ ] Cada test es auto-contenido
- [ ] Los pasos siguen el flujo real del usuario
- [ ] Los asserts verifican estado final en BD
- [ ] Precondiciones están claras

---

#### PROMPT 5.5 — Data Seeding

**Objetivo**: Crear datos de prueba realistas para desarrollo y demos.
**Cuándo usarlo**: Junto con testing o para demos.
**Inputs**:
```
- Modelos de BD implementados
- Contexto: inmobiliaria mexicana típica
```

**Prompt (copy-paste)**:
```
Actúa como un data engineer creando seed data realista.

Para el SaaS de property management (MX), genera un script de seeding
que cree datos realistas para una inmobiliaria demo.

DATOS A GENERAR:
- 1 Tenant: "Inmobiliaria Demo S.A. de C.V."
- 5 Usuarios: 1 admin, 1 manager, 2 propietarios, 1 inquilino
- 3 Propiedades:
  - Edificio residencial (8 departamentos)
  - Local comercial (4 locales)
  - Casa individual
- 12 Unidades con datos realistas (m2, precio MX, amenidades)
- 3 Propietarios con datos MX (RFC, CLABE)
- 8 Inquilinos con datos MX
- 8 Contratos (6 activos, 1 vencido, 1 próximo a vencer)
- Historial de 6 meses de cargos y pagos
- 10 Tickets de mantenimiento (varios estados)
- 5 Proveedores (plomero, electricista, pintor, etc.)
- Notificaciones de ejemplo

El script debe:
- Usar SQLAlchemy para insertar datos
- Ser idempotente (puede correrse múltiples veces)
- Generar datos consistentes (montos, fechas, estados coherentes)
- Usar nombres/direcciones realistas de México

Archivo: scripts/seed.py (ejecutable con `python scripts/seed.py`)
```

**Output esperado**: Script de seeding completo con datos realistas MX.
**Checklist de calidad**:
- [ ] Datos realistas para MX (nombres, direcciones, RFC, CLABE)
- [ ] Montos realistas en MXN
- [ ] El historial de pagos es coherente (no pagos futuros)
- [ ] Es idempotente
- [ ] Cubre todos los modelos del sistema
