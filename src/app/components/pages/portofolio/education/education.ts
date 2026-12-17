import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, signal } from '@angular/core';

interface EducationItem {
  number: string;
  degree: string;
  institution: string;
  period: string;
  description: string;
  type: string;
  status?: string;
}

interface CertificationItem {
  number: string;
  name: string;
  institution: string;
  year: string;
  category: string;
  description: string;
}

@Component({
  selector: 'app-education',
  imports: [],
  templateUrl: './education.html',
  styleUrl: './education.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Education {
  isVisible = signal(false);

  education: EducationItem[] = [
    {
      number: '01',
      degree: 'Ingeniería en Informática',
      institution: 'INSTITUCIÓN POR COMPLETAR',
      period: 'PERÍODO POR COMPLETAR',
      description:
        'Formación profesional en ingeniería de software, desarrollo de sistemas, bases de datos, arquitectura y tecnologías de información.',
      type: 'FORMACIÓN PROFESIONAL',
      status: 'TÍTULO PROFESIONAL'
    },
    {
      number: '02',
      degree: 'Diplomado / Especialización',
      institution: 'INSTITUCIÓN POR COMPLETAR',
      period: 'PERÍODO POR COMPLETAR',
      description:
        'Formación de posgrado orientada al fortalecimiento de conocimientos y competencias profesionales.',
      type: 'FORMACIÓN COMPLEMENTARIA'
    },
    {
      number: '03',
      degree: 'Maestría / Posgrado',
      institution: 'INSTITUCIÓN POR COMPLETAR',
      period: 'PERÍODO POR COMPLETAR',
      description:
        'Estudios de especialización y profundización profesional.',
      type: 'POSGRADO'
    }
  ];

  certifications: CertificationItem[] = [
    {
      number: '01',
      name: 'Arquitectura de Software',
      institution: 'INSTITUCIÓN POR COMPLETAR',
      year: 'AÑO POR CONFIRMAR',
      category: 'ARQUITECTURA',
      description:
        'Formación relacionada con diseño de soluciones, patrones arquitectónicos y construcción de sistemas mantenibles.'
    },
    {
      number: '02',
      name: 'Cloud Computing y Kubernetes',
      institution: 'INSTITUCIÓN POR COMPLETAR',
      year: 'AÑO POR CONFIRMAR',
      category: 'CLOUD NATIVE',
      description:
        'Formación en contenedores, orquestación y despliegue de aplicaciones.'
    },
    {
      number: '03',
      name: 'Desarrollo Backend e Integración',
      institution: 'INSTITUCIÓN POR COMPLETAR',
      year: 'AÑO POR CONFIRMAR',
      category: 'DESARROLLO',
      description:
        'Formación en desarrollo de servicios, APIs REST e integración de sistemas.'
    }
  ];

  constructor(private destroyRef: DestroyRef) {
    afterNextRender(() => {
      const section = document.querySelector('#education');

      if (!section) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            this.isVisible.set(true);
            observer.disconnect();
          }
        },
        { threshold: 0.1 }
      );

      observer.observe(section);

      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
