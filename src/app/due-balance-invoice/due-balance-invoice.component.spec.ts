import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DueBalanceInvoiceComponent } from './due-balance-invoice.component';

describe('DueBalanceInvoiceComponent', () => {
  let component: DueBalanceInvoiceComponent;
  let fixture: ComponentFixture<DueBalanceInvoiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DueBalanceInvoiceComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DueBalanceInvoiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
