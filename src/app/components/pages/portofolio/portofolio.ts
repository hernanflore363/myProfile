import { ChangeDetectionStrategy, Component } from '@angular/core';
import { About } from './about/about';
import { ArchitectureLab } from './architecture-lab/architecture-lab';
import { Contact } from './contact/contact';
import { Education } from './education/education';
import { Experience } from './experience/experience';
import { Hero } from './hero/hero';
import { Metrics } from './metrics/metrics';
import { Skills } from './skills/skills';
import { Projects } from './projects/projects';

@Component({
  selector: 'app-portofolio',
  imports: [Hero, Metrics, About, Skills, ArchitectureLab, Contact, Education, Experience, Projects],
  templateUrl: './portofolio.html',
  styleUrl: './portofolio.css',
  changeDetection:ChangeDetectionStrategy.OnPush
})
export default class Portofolio {}
