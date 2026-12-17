import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, signal } from '@angular/core';

interface ExperienceItem {
  period: string;
  position: string;
  company: string;
  description: string;
  technologies?: string[];
  current?: boolean;
}

@Component({
  selector: 'app-experience',
  imports: [],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Experience {
  isVisible = signal(false);

  experiences: ExperienceItem[] = [
    {
      period: '2025 – 2026',
      position: 'Arquitecto de Software',
      company: 'Banco Ganadero S.A.',
      description:
        'Diseño y evolución de arquitecturas para plataformas estratégicas; definición de contratos de APIs con OpenAPI; integraciones REST y comunicación mediante eventos con Kafka; trabajo con Kubernetes, Kong API Gateway y observabilidad con Grafana. Coordinación técnica con equipos de ciberseguridad y riesgo.',
      technologies: [
        'Arquitectura de Software',
        'OpenAPI',
        'Kafka',
        'Kubernetes',
        'Kong',
        'Grafana'
      ],
      current: true
    },
    {
      period: '2025 – 2025',
      position: 'Fundador / Líder de Proyecto',
      company: 'AgroLink360',
      description:
        'Liderazgo de una plataforma tecnológica orientada a la economía circular, diseño de arquitectura basada en microservicios y eventos, definición de integraciones y evolución del producto.',
      technologies: [
        'Microservicios',
        'Arquitectura de Eventos',
        'Integración de Sistemas'
      ],
      current: true
    },
    {
      period: '2023 – 2025',
      position: 'Senior Developer Full Stack',
      company: 'Shipedge',
      description:
        'Desarrollo y mantenimiento de microservicios con Node.js y Golang en entornos distribuidos; optimización de integraciones backend, comunicación entre servicios y refactorización de componentes.',
      technologies: [
        'Node.js',
        'Golang',
        'Microservicios',
        'APIs REST'
      ]
    },
    {
      period: 'PERÍODO POR CONFIRMAR',
      position: 'Desarrollador / Senior Developer',
      company: 'TELECEL',
      description:
        'Despliegue y gestión de aplicaciones en Kubernetes, trabajando con Pods, Deployments y Services.',
      technologies: [
        'Kubernetes',
        'Pods',
        'Deployments',
        'Services'
      ]
    },
    {
      period: '2022 – 2023',
      position: 'Catedrático Universitario',
      company: 'Universidad San Francisco de Asís',
      description:
        'Formación de estudiantes en desarrollo de software, programación y fundamentos de arquitectura, promoviendo buenas prácticas y pensamiento lógico.',
      technologies: [
        'Desarrollo de Software',
        'Programación',
        'Arquitectura'
      ]
    },
    {
      period: '2022',
      position: 'Ingeniero de Software',
      company: 'Clínica Alemana',
      description:
        'Desarrollo de APIs REST y servicios backend para integración de sistemas y mantenimiento de componentes de software en el entorno de salud.',
      technologies: [
        'Backend',
        'APIs REST',
        'Integración de Sistemas'
      ]
    },
    {
      period: '2021 – 2022',
      position: 'Administrador de Sistemas',
      company: 'Minera Tupiza',
      description:
        'Administración y mantenimiento de infraestructura tecnológica, soporte a la continuidad operativa y atención de incidencias de sistemas.',
      technologies: [
        'Administración de Sistemas',
        'Infraestructura TI',
        'Soporte Técnico'
      ]
    },
    {
      period: '2019 – 2021',
      position: 'Analista de Sistemas',
      company: 'Seguro Social Universitario de Potosí',
      description:
        'Integración de sistemas institucionales y plataformas externas mediante APIs; desarrollo de servicios backend y procedimientos almacenados; interoperabilidad entre módulos administrativos, clínicos y de registro.',
      technologies: [
        'Backend',
        'APIs REST',
        'Bases de Datos',
        'Integración de Sistemas'
      ]
    },
    {
      period: 'NOV. 2018 – DIC. 2018',
      position: 'Desarrollador de Software',
      company: 'Asamblea Legislativa Departamental de Potosí',
      description:
        'Desarrollo y mantenimiento de aplicaciones institucionales, implementación de funcionalidades y atención de requerimientos funcionales y técnicos.',
      technologies: [
        'Desarrollo de Software',
        'Aplicaciones Institucionales'
      ]
    }
  ];

  constructor(private destroyRef: DestroyRef) {
    afterNextRender(() => {
      const section = document.querySelector('#experience');

      if (!section) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            this.isVisible.set(true);
            observer.disconnect();
          }
        },
        { threshold: 0.08 }
      );

      observer.observe(section);

      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
