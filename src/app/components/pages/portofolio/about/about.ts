import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, signal } from '@angular/core';

interface ProfileHighlight {
  number: string;
  title: string;
  description: string;
}

interface ProfileFocus {
  label: string;
  technologies: string[];
}

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class About {
  private readonly destroyRef = inject(DestroyRef);
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  readonly isVisible = signal(false);
  readonly highlights: ProfileHighlight[] = [
    {
      number: '01',
      title: 'Visión arquitectónica',
      description:
        'Diseño soluciones tecnológicas considerando escalabilidad, mantenibilidad, seguridad y evolución del negocio.'
    },
    {
      number: '02',
      title: 'Experiencia técnica',
      description:
        'Desarrollo e integración de servicios backend, APIs REST, microservicios y sistemas distribuidos.'
    },
    {
      number: '03',
      title: 'Orientación a resultados',
      description:
        'Transformo necesidades de negocio en soluciones tecnológicas funcionales, sostenibles y preparadas para crecer.'
    }
  ];

  readonly profileFocus: ProfileFocus[] = [
    {
      label: 'Arquitectura',
      technologies: ['Microservices', 'DDD', 'Clean Architecture']
    },
    {
      label: 'Backend & Integration',
      technologies: ['Node.js', 'NestJS', 'Go', 'REST APIs', 'Kafka']
    },
    {
      label: 'Cloud Native',
      technologies: ['Docker', 'Kubernetes', 'CI/CD']
    }
  ];
  constructor() {
    afterNextRender(() => {
      const element = this.elementRef.nativeElement;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            this.isVisible.set(true);
            observer.disconnect();
          }
        },
        { threshold: 0.15 }
      );
      observer.observe(element);
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
