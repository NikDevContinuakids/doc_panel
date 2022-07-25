import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PTPosturalSystemBOSComponent } from './ptpostural-system-bos.component';

describe('PTPosturalSystemBOSComponent', () => {
  let component: PTPosturalSystemBOSComponent;
  let fixture: ComponentFixture<PTPosturalSystemBOSComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PTPosturalSystemBOSComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PTPosturalSystemBOSComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
