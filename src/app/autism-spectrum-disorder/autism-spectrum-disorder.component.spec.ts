import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AutismSpectrumDisorderComponent } from './autism-spectrum-disorder.component';

describe('AutismSpectrumDisorderComponent', () => {
  let component: AutismSpectrumDisorderComponent;
  let fixture: ComponentFixture<AutismSpectrumDisorderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AutismSpectrumDisorderComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AutismSpectrumDisorderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
