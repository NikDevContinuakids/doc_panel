import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PTFunctionalAbilitiesComponent } from './ptfunctional-abilities.component';

describe('PTFunctionalAbilitiesComponent', () => {
  let component: PTFunctionalAbilitiesComponent;
  let fixture: ComponentFixture<PTFunctionalAbilitiesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PTFunctionalAbilitiesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PTFunctionalAbilitiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
