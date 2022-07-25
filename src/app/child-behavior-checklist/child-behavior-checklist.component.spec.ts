import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChildBehaviorChecklistComponent } from './child-behavior-checklist.component';

describe('ChildBehaviorChecklistComponent', () => {
  let component: ChildBehaviorChecklistComponent;
  let fixture: ComponentFixture<ChildBehaviorChecklistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChildBehaviorChecklistComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChildBehaviorChecklistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
