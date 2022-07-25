import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VinelandSocialMaturityScaleComponent } from './vineland-social-maturity-scale.component';

describe('VinelandSocialMaturityScaleComponent', () => {
  let component: VinelandSocialMaturityScaleComponent;
  let fixture: ComponentFixture<VinelandSocialMaturityScaleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VinelandSocialMaturityScaleComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VinelandSocialMaturityScaleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
