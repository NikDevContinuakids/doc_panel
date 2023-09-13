import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LanguageExposureFormComponent } from './language-exposure-form.component';

describe('LanguageExposureFormComponent', () => {
  let component: LanguageExposureFormComponent;
  let fixture: ComponentFixture<LanguageExposureFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LanguageExposureFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LanguageExposureFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
