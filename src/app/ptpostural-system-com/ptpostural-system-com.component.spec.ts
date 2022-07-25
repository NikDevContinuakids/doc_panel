import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PTPosturalSystemCOMComponent } from './ptpostural-system-com.component';

describe('PTPosturalSystemCOMComponent', () => {
  let component: PTPosturalSystemCOMComponent;
  let fixture: ComponentFixture<PTPosturalSystemCOMComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PTPosturalSystemCOMComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PTPosturalSystemCOMComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
