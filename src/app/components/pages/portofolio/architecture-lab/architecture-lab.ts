import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, signal } from '@angular/core';

interface GatewayCapability {
  id: string;
  title: string;
  description: string;
  icon: string;
  technologies: string[];
}
interface ArchitectureLayer {
  number: string;
  title: string;
  description: string;
  technologies: string[];
  icon: string;
}
interface ArchitecturePrinciple {
  number: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-architecture-lab',
  imports: [],
  templateUrl: './architecture-lab.html',
  styleUrl: './architecture-lab.css',
  changeDetection:ChangeDetectionStrategy.OnPush
})
export class ArchitectureLab {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);
  readonly isVisible = signal(false);
  readonly architectureLayers: ArchitectureLayer[] = [
    {
      number: '01',
      title: 'Experience Layer',
      description: 'Canales e interfaces de interacción con los usuarios.',
      technologies: ['Angular', 'Web Apps', 'Mobile'],
      icon: 'monitor'
    },
    {
      number: '02',
      title: 'API & Access Layer',
      description: 'Exposición, seguridad y gestión de solicitudes.',
      technologies: ['REST APIs', 'API Gateway', 'Authentication'],
      icon: 'network'
    },
    {
      number: '03',
      title: 'Business Services',
      description: 'Lógica de negocio organizada en servicios independientes.',
      technologies: ['Node.js', 'NestJS', 'Golang', 'Microservices'],
      icon: 'boxes'
    },
    {
      number: '04',
      title: 'Integration & Events',
      description: 'Comunicación entre servicios y procesamiento de eventos.',
      technologies: ['Kafka', 'WebSockets', 'Event-Driven'],
      icon: 'workflow'
    },
    {
      number: '05',
      title: 'Data Layer',
      description: 'Persistencia, gestión y acceso a la información.',
      technologies: ['Oracle', 'PostgreSQL', 'MongoDB', 'Redis'],
      icon: 'database'
    },
    {
      number: '06',
      title: 'Infrastructure',
      description: 'Contenerización, orquestación y operación.',
      technologies: ['Docker', 'Kubernetes', 'CI/CD'],
      icon: 'cloud'
    }
  ];

  readonly principles: ArchitecturePrinciple[] = [
    {
      number: '01',
      title: 'Separation of Concerns',
      description:
        'Separar responsabilidades para reducir el acoplamiento y facilitar la evolución del sistema.'
    },
    {
      number: '02',
      title: 'Scalability & Resilience',
      description:
        'Diseñar componentes capaces de crecer y recuperarse ante fallos.'
    },
    {
      number: '03',
      title: 'Loose Coupling',
      description:
        'Establecer contratos claros y mecanismos de comunicación entre componentes.'
    },
    {
      number: '04',
      title: 'Maintainability',
      description:
        'Aplicar estándares y patrones que faciliten la comprensión y el mantenimiento.'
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
        { threshold: 0.12 }
      );
      observer.observe(this.elementRef.nativeElement);
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }




  capabilities: GatewayCapability[] = [
    {
      id: 'services',
      title: 'SERVICES',
      description: 'Business logic',
      icon: 'server',
      technologies: ['Microservices', 'REST APIs']
    },
    {
      id: 'events',
      title: 'EVENTS',
      description: 'Event-driven communication',
      icon: 'activity',
      technologies: ['Apache Kafka', 'WebSockets']
    },
    {
      id: 'identity',
      title: 'IDENTITY',
      description: 'Authentication & authorization',
      icon: 'shield',
      technologies: ['OAuth 2.0', 'JWT']
    }
  ];

  dataTechnologies = [
    'Relational databases',
    'NoSQL',
    'Cache'
  ];

  platformTechnologies = [
    'Docker',
    'Kubernetes',
    'Observability'
  ];
}
