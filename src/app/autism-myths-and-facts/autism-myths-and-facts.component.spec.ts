import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AutismMythsAndFactsComponent } from './autism-myths-and-facts.component';

describe('AutismMythsAndFactsComponent', () => {
  let component: AutismMythsAndFactsComponent;
  let fixture: ComponentFixture<AutismMythsAndFactsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AutismMythsAndFactsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AutismMythsAndFactsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
