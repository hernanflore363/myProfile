import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Skillsclear } from './skillsclear';

describe('Skillsclear', () => {
  let component: Skillsclear;
  let fixture: ComponentFixture<Skillsclear>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Skillsclear],
    }).compileComponents();

    fixture = TestBed.createComponent(Skillsclear);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
