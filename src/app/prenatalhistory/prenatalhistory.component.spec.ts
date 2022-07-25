import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrenatalhistoryComponent } from './prenatalhistory.component';

describe('PrenatalhistoryComponent', () => {
  let component: PrenatalhistoryComponent;
  let fixture: ComponentFixture<PrenatalhistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrenatalhistoryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PrenatalhistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
