import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BigModelCodeComponent } from './big-model-code.component';

describe('BigModelCodeComponent', () => {
  let component: BigModelCodeComponent;
  let fixture: ComponentFixture<BigModelCodeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BigModelCodeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BigModelCodeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
