import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddPartnerOrgsComponent } from './add-partner-orgs.component';

describe('AddPartnerOrgsComponent', () => {
  let component: AddPartnerOrgsComponent;
  let fixture: ComponentFixture<AddPartnerOrgsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddPartnerOrgsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddPartnerOrgsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
