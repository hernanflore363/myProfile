import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { About } from './about/about';
import { ArchitectureLab } from './architecture-lab/architecture-lab';
import { Contact } from './contact/contact';
import { Education } from './education/education';
import { Experience } from './experience/experience';
import { Hero } from './hero/hero';
import { Metrics } from './metrics/metrics';
import { Skills } from './skills/skills';
import { Projects } from './projects/projects';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-portofolio',
  imports: [Hero, Metrics, About, Skills, ArchitectureLab, Contact, Education, Experience, Projects, RouterLink],
  templateUrl: './portofolio.html',
  styleUrl: './portofolio.css',
  changeDetection:ChangeDetectionStrategy.OnPush
})
export default class Portofolio {
  menuOpen = signal(false);

  toggleMenu(): void {
    this.menuOpen.update(value => !value);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
