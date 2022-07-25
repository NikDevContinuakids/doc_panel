import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OTSensoryProfileComponent } from './otsensory-profile.component';

describe('OTSensoryProfileComponent', () => {
  let component: OTSensoryProfileComponent;
  let fixture: ComponentFixture<OTSensoryProfileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OTSensoryProfileComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OTSensoryProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
