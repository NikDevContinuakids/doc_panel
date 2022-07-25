import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RavenStandardProgressiveMatricesComponent } from './raven-standard-progressive-matrices.component';

describe('RavenStandardProgressiveMatricesComponent', () => {
  let component: RavenStandardProgressiveMatricesComponent;
  let fixture: ComponentFixture<RavenStandardProgressiveMatricesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RavenStandardProgressiveMatricesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RavenStandardProgressiveMatricesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
