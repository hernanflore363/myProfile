import { computed, Service, signal } from '@angular/core';

export type ProjectCategory =
    | 'all'
    | 'backend'
    | 'frontend'
    | 'architecture'
    | 'agtech';

export interface Project {
    id: number;
    title: string;
    description: string;
    category: ProjectCategory;
    technologies: string[];
}

@Service()
export class PortofolioServ {
    private readonly selectedCategory = signal<ProjectCategory>('all');

    readonly projects = signal<Project[]>([
        {
            id: 1,
            title: 'Yolo Pago & Gana Móvil',
            description: 'Arquitectura de microservicios e integración de eventos.',
            category: 'architecture',
            technologies: ['Microservices', 'Kafka', 'REST API']
        },
        {
            id: 2,
            title: 'AgroSfera360',
            description: 'Plataforma tecnológica para el sector agrícola.',
            category: 'agtech',
            technologies: ['Angular', 'NestJS', 'MySQL']
        },
        {
            id: 3,
            title: 'Sistema de Ventas',
            description: 'Sistema de gestión comercial.',
            category: 'backend',
            technologies: ['Angular', 'NestJS', 'MySQL']
        }
    ]);

    readonly category = this.selectedCategory.asReadonly();

    readonly filteredProjects = computed(() => {
        const category = this.selectedCategory();

        if (category === 'all') {
            return this.projects();
        }

        return this.projects().filter(
            project => project.category === category
        );
    });

    setCategory(category: ProjectCategory): void {
        this.selectedCategory.set(category);
    }
}
