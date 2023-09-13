import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WechslerIndividualAchievementTestComponent } from './wechsler-individual-achievement-test.component';

describe('WechslerIndividualAchievementTestComponent', () => {
  let component: WechslerIndividualAchievementTestComponent;
  let fixture: ComponentFixture<WechslerIndividualAchievementTestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WechslerIndividualAchievementTestComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(WechslerIndividualAchievementTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
