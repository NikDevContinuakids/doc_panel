import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PerceptualAndVisualMotorAbilityComponent } from './perceptual-and-visual-motor-ability.component';

describe('PerceptualAndVisualMotorAbilityComponent', () => {
  let component: PerceptualAndVisualMotorAbilityComponent;
  let fixture: ComponentFixture<PerceptualAndVisualMotorAbilityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PerceptualAndVisualMotorAbilityComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PerceptualAndVisualMotorAbilityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
