import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewPartnerOrgsComponent } from './view-partner-orgs.component';

describe('ViewPartnerOrgsComponent', () => {
  let component: ViewPartnerOrgsComponent;
  let fixture: ComponentFixture<ViewPartnerOrgsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewPartnerOrgsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewPartnerOrgsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
