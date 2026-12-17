import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, signal } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export default class About {
  private readonly elementRef = inject(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  isVisible = signal(false);

  ngAfterViewInit(): void {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.isVisible.set(true);
            observer.disconnect();
          }
        });
      },
      {
        threshold: 0.15
      }
    );

    const element = this.elementRef.nativeElement.querySelector(
      '.profile-intro'
    );

    if (element) {
      observer.observe(element);
    }

    this.destroyRef.onDestroy(() => {
      observer.disconnect();
    });
  }
}
