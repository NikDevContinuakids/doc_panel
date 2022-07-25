import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CognitivePrerequitesComponent } from './cognitive-prerequites.component';

describe('CognitivePrerequitesComponent', () => {
  let component: CognitivePrerequitesComponent;
  let fixture: ComponentFixture<CognitivePrerequitesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CognitivePrerequitesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CognitivePrerequitesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
