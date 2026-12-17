import { EducationItem, Experience, Project, SkillGroup } from "../models/portfolio.models";

export const PROJECTS: Project[] = [
  { id:'vamos', title:'Programa Vamos — Yolo Pago & Gana Móvil', category:'architecture', summary:'Arquitectura de software para plataformas digitales.', description:'Participación en definición de arquitectura, documentación C4, diseño de microservicios e integración basada en eventos.', technologies:['Software Architecture','C4 Model','Microservices','Kafka','API Design'], featured:true },
  { id:'agrolink', title:'AgroSfera360 / AgroLink360', category:'agtech', summary:'Tecnología para agricultura y economía circular.', description:'Iniciativa AgTech con liderazgo técnico, diseño de arquitectura, definición de integraciones y evolución del producto.', technologies:['AgTech','Microservices','Events','Product Architecture'], featured:true },
  { id:'sales', title:'Sistema de Ventas — Avitem Importaciones', category:'backend', summary:'Sistema de gestión comercial.', description:'Desarrollo de una solución web con frontend Angular, backend NestJS y persistencia MySQL, con automatización de integración continua.', technologies:['Angular','NestJS','MySQL','GitHub Actions'] },
  { id:'colegio', title:'Inscripciones en Línea — Colegio Alemán Cochabamba', category:'education', summary:'Digitalización del proceso de inscripción.', description:'Solución para apoyar la gestión de inscripciones en línea de la institución educativa.', technologies:['Web Application','Backend','Digital Processes'] },
  { id:'ssup', title:'Plataforma de Atención Digital — Seguro Social Universitario', category:'health', summary:'Citas, interconsultas y telemedicina.', description:'Plataforma de atención que integra Fichaje en Línea, interconsultas entre especialidades y telemedicina con Jitsi Meet, contemplando también el acceso presencial para pacientes sin smartphone.', technologies:['REST API','Telemedicine','Jitsi Meet','Backend','Healthcare'] }
];

export const EXPERIENCES: Experience[] = [
  { period:'2026 – ACTUALIDAD', role:'Arquitecto de Software', company:'Banco Ganadero S.A.', description:'Diseño y evolución de arquitecturas para plataformas estratégicas; contratos de APIs con OpenAPI; integraciones REST y eventos con Kafka; Kubernetes, Kong API Gateway y observabilidad con Grafana; coordinación técnica con ciberseguridad y riesgo.' },
  { period:'2025 – ACTUALIDAD', role:'Fundador / Líder de Proyecto', company:'AgroLink360', description:'Liderazgo de una plataforma tecnológica de economía circular, diseño de arquitectura basada en microservicios y eventos, definición de integraciones y evolución del producto.' },
  { period:'2023 – 2025', role:'Senior Developer Full Stack', company:'Shipedge', description:'Desarrollo y mantenimiento de microservicios con Node.js y Golang en entornos distribuidos; optimización de integraciones backend, comunicación entre servicios y refactorización de componentes.' },
  { period:'PERÍODO POR CONFIRMAR', role:'Desarrollador / Senior Developer', company:'TELECEL', description:'Despliegue y gestión de aplicaciones en Kubernetes, trabajando con Pods, Deployments y Services.' },
  { period:'2022 – 2023', role:'Catedrático Universitario', company:'Universidad San Francisco de Asís', description:'Formación de estudiantes en desarrollo de software, programación y fundamentos de arquitectura.' },
  { period:'2022', role:'Ingeniero de Software', company:'Clínica Alemana', description:'Desarrollo de APIs REST y servicios backend para integración de sistemas y mantenimiento de componentes de software en el entorno de salud.' },
  { period:'2021 – 2022', role:'Administrador de Sistemas', company:'Minera Tupiza', description:'Administración y mantenimiento de infraestructura tecnológica, continuidad operativa y atención de incidencias.' },
  { period:'2019 – 2021', role:'Analista de Sistemas', company:'Seguro Social Universitario, Potosí', description:'Integración de sistemas institucionales y plataformas externas mediante APIs; servicios backend y procedimientos almacenados; interoperabilidad entre módulos administrativos, clínicos y de registro.' },
  { period:'NOV. 2018 – DIC. 2018', role:'Desarrollador de Software', company:'Asamblea Legislativa Departamental de Potosí', description:'Desarrollo y mantenimiento de aplicaciones institucionales, implementación de funcionalidades y atención de requerimientos funcionales y técnicos.' }
];

export const SKILL_GROUPS: SkillGroup[] = [
  { title:'Arquitectura de Software', description:'Diseño de soluciones escalables y mantenibles.', technologies:['Microservices','Distributed Systems','C4 Model','Clean Architecture','Design Patterns'] },
  { title:'Integración Empresarial', description:'Interoperabilidad y comunicación entre plataformas.', technologies:['REST APIs','OpenAPI','Apache Kafka','API Gateway','Event-Driven'] },
  { title:'Backend Engineering', description:'Desarrollo de servicios y lógica de negocio.', technologies:['Golang','Node.js','NestJS','Java / Spring Boot','.NET','SQL'] },
  { title:'DevOps & Cloud Native', description:'Automatización, contenedores y operación.', technologies:['Docker','Kubernetes','Jenkins','GitHub Actions','SonarQube','Trivy'] },
  { title:'Frontend Engineering', description:'Interfaces web modernas y reactivas.', technologies:['Angular','TypeScript','JavaScript','HTML','SCSS'] },
  { title:'Data & Observability', description:'Persistencia, monitoreo y diagnóstico.', technologies:['MySQL','PostgreSQL','SQL Server','Oracle','Grafana'] }
];

export const EDUCATION: EducationItem[] = [
  { period:'2008 – 2018 · 2018 – 2019', title:'Ingeniería Informática', institution:'Universidad Autónoma Tomás Frías (UATF) · Licenciatura y Título en Provisión Nacional.' },
  { period:'2020 – 2021', title:'Diplomado en Educación Superior Basado en Competencias', institution:'Universidad Autónoma Tomás Frías (UATF).' },
  { period:'2024 – 2025', title:'Maestría en Inteligencia Artificial e Implementación de Modelos', institution:'Universidad Católica de Murcia.', status:'EN PAUSA' }
];

export const CERTIFICATIONS = [
  { provider:'LINKEDIN LEARNING · 2025', title:'Arquitectura de software: De desarrollador a arquitecto' },
  { provider:'LINKEDIN LEARNING · 2025', title:'Diseño de sistemas de software esencial' },
  { provider:'WIZER · 2024', title:'Seguridad Web: XSS (Cross Site Scripting)' },
  { provider:'EDUTIN ACADEMY · 2026', title:'Scrum Master · Angular Avanzado · Liderazgo (en curso)' }
];
