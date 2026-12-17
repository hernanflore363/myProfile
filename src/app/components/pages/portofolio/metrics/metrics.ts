import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, signal } from '@angular/core';

interface ExpertiseItem {
  number: string;
  title: string;
  description: string;
  keywords: string[];
  icon: string;
}

@Component({
  selector: 'app-metrics',
  imports: [],
  templateUrl: './metrics.html',
  styleUrl: './metrics.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Metrics {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);

  readonly isVisible = signal(false);

  readonly expertiseItems: ExpertiseItem[] = [
    {
      number: '01',
      title: 'Arquitectura de software',
      description:
        'Diseño de soluciones escalables, resilientes y orientadas al negocio.',
      keywords: ['Microservices', 'DDD', 'Clean Architecture'],
      icon: 'architecture'
    },
    {
      number: '02',
      title: 'Integración empresarial',
      description:
        'Conectividad entre plataformas, APIs y ecosistemas empresariales.',
      keywords: ['REST APIs', 'Kafka', 'API Gateway'],
      icon: 'integration'
    },
    {
      number: '03',
      title: 'Backend & distributed systems',
      description:
        'Desarrollo de servicios robustos y sistemas distribuidos de alto rendimiento.',
      keywords: ['Node.js', 'Go', 'NestJS'],
      icon: 'backend'
    },
    {
      number: '04',
      title: 'DevOps & cloud native',
      description:
        'Automatización, contenerización y despliegue de aplicaciones modernas.',
      keywords: ['Docker', 'Kubernetes', 'CI/CD'],
      icon: 'cloud'
    }
  ];

  constructor() {
    afterNextRender(() => {
      const element = this.elementRef.nativeElement;

      if (!('IntersectionObserver' in window)) {
        this.isVisible.set(true);
        return;
      }

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            this.isVisible.set(true);
            observer.unobserve(element);
          }
        },
        {
          threshold: 0.15
        }
      );

      observer.observe(element);

      this.destroyRef.onDestroy(() => {
        observer.disconnect();
      });
    });
  }
}
