import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OTHandFunctionsComponent } from './othand-functions.component';

describe('OTHandFunctionsComponent', () => {
  let component: OTHandFunctionsComponent;
  let fixture: ComponentFixture<OTHandFunctionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OTHandFunctionsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OTHandFunctionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
