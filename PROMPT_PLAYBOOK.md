# PROMPT PLAYBOOK — SaaS Multi-Tenant Property Management

> **Producto**: Web App SaaS para administración de inmobiliarias (MX, mixto)
> **Stack**: Python + Flask + SQLAlchemy + PostgreSQL
> **Escala MVP**: 50-500 unidades, 1-5 inmobiliarias, ~10 usuarios
> **Pagos MVP**: Comprobante manual (upload + check del admin)
> **Seguridad**: Nivel máximo (MFA, RBAC, auditoría, cifrado, hardening)
> **Idioma principal**: ES (preparado para i18n EN)
> **Compliance**: LFPDPPP (MX), OWASP ASVS, preparado para SOC2

### ASUNCIONES (por falta de datos explícitos)
- **ASUNCIÓN**: Base de datos PostgreSQL (mejor soporte multi-tenant con schemas)
- **ASUNCIÓN**: Deploy en AWS (EC2/ECS + RDS) o DigitalOcean para MVP
- **ASUNCIÓN**: WhatsApp y email como canales de notificación post-MVP
- **ASUNCIÓN**: Facturación SAT/CFDI como fase post-MVP
- **ASUNCIÓN**: Firma digital de contratos como fase post-MVP

---

## SECCIÓN A: ROADMAP DE EJECUCIÓN (Prompt Chain)

### Fase 0 — Descubrimiento (Semana 1)
| # | Prompt | Objetivo |
|---|--------|----------|
| 0.1 | Stakeholder Questions | Validar supuestos y definir alcance real |
| 0.2 | Competitive Analysis | Analizar competidores MX (inMob, Homie, Witei) |
| 0.3 | PRD Generation | Documento de producto completo |
| 0.4 | MVP Scope Definition | Definir qué entra y qué no en MVP |

### Fase 1 — Arquitectura y Diseño (Semana 2)
| # | Prompt | Objetivo |
|---|--------|----------|
| 1.1 | Domain Model | Entidades, relaciones, bounded contexts |
| 1.2 | Multi-Tenant Strategy | Estrategia de aislamiento de datos |
| 1.3 | C4 Architecture Diagram | Diagramas Context, Container, Component |
| 1.4 | ADR: Architectural Decisions | Decisiones clave documentadas |
| 1.5 | Database Schema | Esquema completo PostgreSQL |
| 1.6 | API Contract Design | OpenAPI spec para todos los endpoints |

### Fase 2 — Seguridad Base (Semana 2-3)
| # | Prompt | Objetivo |
|---|--------|----------|
| 2.1 | Threat Model (STRIDE) | Identificar amenazas por componente |
| 2.2 | Auth & Session Architecture | MFA, JWT/sessions, RBAC granular |
| 2.3 | Security Policies | Rate limiting, CORS, headers, cifrado |
| 2.4 | Secrets Management | Gestión de credenciales y variables |

### Fase 3 — UI/UX (Semana 3)
| # | Prompt | Objetivo |
|---|--------|----------|
| 3.1 | User Flows | Flujos principales por rol |
| 3.2 | Navigation & IA | Arquitectura de información y menú |
| 3.3 | Wireframes (ASCII) | Wireframes textuales de pantallas clave |
| 3.4 | Component Library | Sistema de componentes reutilizables |

### Fase 4 — Implementación Core (Semanas 4-8)
| # | Prompt | Objetivo |
|---|--------|----------|
| 4.1 | Sprint: Auth & Tenant Setup | Login, registro, MFA, tenant isolation |
| 4.2 | Sprint: Properties & Units | CRUD propiedades, unidades, amenidades |
| 4.3 | Sprint: Tenants & Owners | Inquilinos, propietarios, documentos |
| 4.4 | Sprint: Contracts & Leases | Contratos, renovaciones, términos |
| 4.5 | Sprint: Rent & Payments | Rentas, comprobantes, conciliación manual |
| 4.6 | Sprint: Maintenance & Tickets | Tickets, órdenes de trabajo, evidencias |
| 4.7 | Sprint: Reports & Dashboard | Reportes, estados de cuenta, KPIs |
| 4.8 | Sprint: Notifications | Email, alertas internas, recordatorios |

### Fase 5 — Testing & QA (Semana 9)
| # | Prompt | Objetivo |
|---|--------|----------|
| 5.1 | Test Strategy | Plan de testing completo |
| 5.2 | Unit Tests Generation | Tests unitarios por módulo |
| 5.3 | Integration Tests | Tests de integración API |
| 5.4 | E2E Test Scenarios | Flujos end-to-end críticos |
| 5.5 | Data Seeding | Datos de prueba realistas |

### Fase 6 — DevOps & Deploy (Semana 10)
| # | Prompt | Objetivo |
|---|--------|----------|
| 6.1 | CI/CD Pipeline | GitHub Actions, linting, tests, deploy |
| 6.2 | Infrastructure as Code | Docker, Terraform/Pulumi |
| 6.3 | Environment Setup | Dev, staging, production |
| 6.4 | Monitoring & Alerting | Logging, métricas, health checks |

### Fase 7 — SaaS & Comercialización (Semana 11-12)
| # | Prompt | Objetivo |
|---|--------|----------|
| 7.1 | Tenant Onboarding Flow | Registro self-service de inmobiliarias |
| 7.2 | Plans & Billing | Planes, límites, billing interno |
| 7.3 | Admin Super-Panel | Panel de administración del SaaS |
| 7.4 | Documentation | Manual usuario, API docs, admin guide |

### Fase 8 — Auditoría & Launch (Semana 12+)
| # | Prompt | Objetivo |
|---|--------|----------|
| 8.1 | Security Audit | Revisión OWASP, pentest checklist |
| 8.2 | Performance Audit | Load testing, optimización, caching |
| 8.3 | Code Quality Audit | Deuda técnica, refactoring |
| 8.4 | Launch Checklist | Checklist pre-producción |

---
