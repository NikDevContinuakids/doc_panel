import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PTMusculoskeletalSystemComponent } from './pt-musculoskeletal-system.component';

describe('PTMusculoskeletalSystemComponent', () => {
  let component: PTMusculoskeletalSystemComponent;
  let fixture: ComponentFixture<PTMusculoskeletalSystemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PTMusculoskeletalSystemComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PTMusculoskeletalSystemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
