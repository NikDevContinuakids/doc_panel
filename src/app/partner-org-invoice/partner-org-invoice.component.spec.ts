import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartnerOrgInvoiceComponent } from './partner-org-invoice.component';

describe('PartnerOrgInvoiceComponent', () => {
  let component: PartnerOrgInvoiceComponent;
  let fixture: ComponentFixture<PartnerOrgInvoiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PartnerOrgInvoiceComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PartnerOrgInvoiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
