import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CkAutismScreeningComponent } from './ck-autism-screening.component';

describe('CkAutismScreeningComponent', () => {
  let component: CkAutismScreeningComponent;
  let fixture: ComponentFixture<CkAutismScreeningComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CkAutismScreeningComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CkAutismScreeningComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
