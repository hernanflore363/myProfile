import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, signal } from '@angular/core';

interface SkillCategory {
  number: string;
  title: string;
  description: string;
  technologies: string[];
  featured?: boolean;
}

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
  changeDetection:ChangeDetectionStrategy.OnPush
})
export class Skills {
  private readonly destroyRef = inject(DestroyRef);
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  readonly isVisible = signal(false);

  readonly skillCategories: SkillCategory[] = [
    {
      number: '01',
      title: 'Arquitectura de Software',
      description:
        'Diseño de arquitecturas escalables, modulares y orientadas al dominio.',
      technologies: [
        'Microservicios',
        'Domain-Driven Design',
        'Clean Architecture',
        'Arquitectura Hexagonal',
        'SOLID',
        'Patrones de Diseño',
        'Modelo C4'
      ],
      featured: true
    },
    {
      number: '02',
      title: 'Desarrollo Backend',
      description:
        'Construcción de servicios, APIs y soluciones backend para entornos empresariales.',
      technologies: [
        'Node.js',
        'NestJS',
        'Golang',
        'Java',
        'TypeScript',
        'JavaScript',
        'APIs REST',
        'JSON'
      ],
      featured: true
    },
    {
      number: '03',
      title: 'Integración y Mensajería',
      description:
        'Integración de plataformas, comunicación entre servicios y procesamiento de eventos.',
      technologies: [
        'Apache Kafka',
        'Arquitectura Orientada a Eventos',
        'API Gateway',
        'WebSockets',
        'MCP',
        'Function Calling'
      ]
    },
    {
      number: '04',
      title: 'Bases de Datos y Almacenamiento',
      description:
        'Modelado, persistencia y optimización de datos relacionales y no relacionales.',
      technologies: [
        'Oracle Database',
        'PostgreSQL',
        'MySQL',
        'SQL Server',
        'MongoDB',
        'Redis'
      ]
    },
    {
      number: '05',
      title: 'DevOps y Cloud Native',
      description:
        'Contenerización, orquestación y despliegue de aplicaciones e infraestructura.',
      technologies: [
        'Docker',
        'Kubernetes',
        'CI/CD',
        'Git',
        'Linux',
        'K3d'
      ]
    },
    {
      number: '06',
      title: 'Desarrollo Frontend',
      description:
        'Desarrollo de interfaces web modernas e integración con servicios backend.',
      technologies: [
        'Angular',
        'TypeScript',
        'HTML5',
        'SCSS',
        'Tailwind CSS'
      ]
    },
    {
      number: '07',
      title: 'Inteligencia Artificial',
      description:
        'Integración de capacidades de inteligencia artificial en aplicaciones y asistentes inteligentes.',
      technologies: [
        'OpenAI API',
        'Integración de LLM',
        'MCP',
        'Agentes de IA',
        'Function Calling'
      ]
    }
  ];

  constructor() {
    afterNextRender(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            this.isVisible.set(true);
            observer.disconnect();
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(this.elementRef.nativeElement);
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
