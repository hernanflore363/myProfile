import { afterNextRender, Component, DestroyRef, inject, signal } from '@angular/core';
import { PortofolioServ } from '../portofolio-serv';

interface Project {
  number: string;
  category: string;
  name: string;
  subtitle: string;
  description: string;
  technologies: string[];
  highlights: string[];
  featured?: boolean;
  status: string;
}

interface EngineeringPrinciple {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  concepts: string[];
  icon: string;
}

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  isVisible = signal(false);
  projects: Project[] = [
    {
      number: '01',
      category: 'FINTECH · PAGOS DIGITALES',
      name: 'Yolo Pago & Gana Móvil',
      subtitle: 'Soluciones para pagos digitales',
      description:
        'Participación en el desarrollo de soluciones tecnológicas orientadas a servicios financieros y experiencias de pago digital.',
      technologies: [
        'Backend',
        'APIs REST',
        'Integración',
        'Arquitectura de Software'
      ],
      highlights: [
        'Integración de servicios',
        'Desarrollo de funcionalidades backend',
        'Comunicación entre plataformas'
      ],
      featured: true,
      status: 'PROYECTO DESTACADO'
    },
    {
      number: '02',
      category: 'AGROTECH · TRANSFORMACIÓN DIGITAL',
      name: 'AgroSfera360 / AgroLink360',
      subtitle: 'Tecnología aplicada al sector agropecuario',
      description:
        'Iniciativa tecnológica orientada a conectar procesos y servicios del entorno agropecuario mediante soluciones digitales.',
      technologies: [
        'Node.js',
        'APIs REST',
        'JavaScript',
        'Integración de Sistemas'
      ],
      highlights: [
        'Digitalización de procesos',
        'Integración de funcionalidades',
        'Diseño de soluciones tecnológicas'
      ],
      status: 'AGROTECH'
    },
    {
      number: '03',
      category: 'GESTIÓN COMERCIAL · RETAIL',
      name: 'Sistema de Ventas',
      subtitle: 'Avitem Importaciones',
      description:
        'Desarrollo de una solución para apoyar la gestión comercial y los procesos operativos relacionados con las ventas.',
      technologies: [
        'Backend',
        'Bases de Datos',
        'APIs REST',
        'Desarrollo Web'
      ],
      highlights: [
        'Gestión de información comercial',
        'Procesamiento de operaciones',
        'Automatización de procesos'
      ],
      status: 'SISTEMA EMPRESARIAL'
    },
    {
      number: '04',
      category: 'EDTECH · GESTIÓN ACADÉMICA',
      name: 'Inscripciones en Línea',
      subtitle: 'Colegio Alemán Cochabamba',
      description:
        'Plataforma digital orientada a facilitar los procesos de inscripción y gestión de información académica.',
      technologies: [
        'Angular',
        'Backend',
        'APIs REST',
        'Bases de Datos'
      ],
      highlights: [
        'Digitalización de inscripciones',
        'Gestión de información',
        'Experiencia de usuario web'
      ],
      status: 'EDTECH'
    },
    {
      number: '05',
      category: 'HEALTHTECH · SALUD DIGITAL',
      name: 'Plataforma de Atención Digital',
      subtitle: 'Seguro Social Universitario de Potosí',
      description:
        'Plataforma para gestionar citas médicas, interconsultas y servicios de telemedicina, conectando procesos de atención mediante herramientas digitales.',
      technologies: [
        'Node.js',
        'APIs REST',
        'Jitsi Meet',
        'Integración de Sistemas'
      ],
      highlights: [
        'Gestión de citas en línea',
        'Interconsultas entre especialidades',
        'Integración de telemedicina',
        'Alternativas de atención presencial y digital'
      ],
      featured: true,
      status: 'SALUD DIGITAL'
    }
  ];

  constructor(private destroyRef: DestroyRef) {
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

      const section = document.querySelector('#projects');

      if (section) {
        observer.observe(section);
      }

      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
