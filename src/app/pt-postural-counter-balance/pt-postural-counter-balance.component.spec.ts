import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PTPosturalCounterBalanceComponent } from './pt-postural-counter-balance.component';

describe('PTPosturalCounterBalanceComponent', () => {
  let component: PTPosturalCounterBalanceComponent;
  let fixture: ComponentFixture<PTPosturalCounterBalanceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PTPosturalCounterBalanceComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PTPosturalCounterBalanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
