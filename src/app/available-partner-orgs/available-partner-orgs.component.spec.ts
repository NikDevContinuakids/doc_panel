import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AvailablePartnerOrgsComponent } from './available-partner-orgs.component';

describe('AvailablePartnerOrgsComponent', () => {
  let component: AvailablePartnerOrgsComponent;
  let fixture: ComponentFixture<AvailablePartnerOrgsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AvailablePartnerOrgsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AvailablePartnerOrgsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
