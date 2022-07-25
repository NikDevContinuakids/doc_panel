import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PTMovementSystemComponent } from './pt-movement-system.component';

describe('PTMovementSystemComponent', () => {
  let component: PTMovementSystemComponent;
  let fixture: ComponentFixture<PTMovementSystemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PTMovementSystemComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PTMovementSystemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
