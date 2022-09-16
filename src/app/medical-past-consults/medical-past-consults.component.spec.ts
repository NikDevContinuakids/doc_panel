import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicalPastConsultsComponent } from './medical-past-consults.component';

describe('MedicalPastConsultsComponent', () => {
  let component: MedicalPastConsultsComponent;
  let fixture: ComponentFixture<MedicalPastConsultsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MedicalPastConsultsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MedicalPastConsultsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
