import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartnerOrgsComponent } from './partner-orgs.component';

describe('PartnerOrgsComponent', () => {
  let component: PartnerOrgsComponent;
  let fixture: ComponentFixture<PartnerOrgsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PartnerOrgsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PartnerOrgsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
