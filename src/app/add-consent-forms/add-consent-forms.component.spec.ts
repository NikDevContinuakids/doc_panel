import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddConsentFormsComponent } from './add-consent-forms.component';

describe('AddConsentFormsComponent', () => {
  let component: AddConsentFormsComponent;
  let fixture: ComponentFixture<AddConsentFormsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddConsentFormsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddConsentFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
