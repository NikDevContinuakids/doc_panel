import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OTAdditionalInfoComponent } from './otadditional-info.component';

describe('OTAdditionalInfoComponent', () => {
  let component: OTAdditionalInfoComponent;
  let fixture: ComponentFixture<OTAdditionalInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OTAdditionalInfoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OTAdditionalInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
