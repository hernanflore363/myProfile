import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, signal } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Hero {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);
  readonly isVisible = signal(false);

  constructor() {
    afterNextRender(() => {
      const element = this.elementRef.nativeElement;
      if (!('IntersectionObserver' in window)) {
        setTimeout(() => {
          this.isVisible.set(true);
          return;
        }, 1000);
      }
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            this.isVisible.set(true);
            observer.unobserve(element);
          }
        },
        {
          threshold: 0.12
        }
      );
      observer.observe(element);
      this.destroyRef.onDestroy(() => {
        observer.disconnect();
      });
    });
  }
}
