import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParentConcernFormComponent } from './parent-concern-form.component';

describe('ParentConcernFormComponent', () => {
  let component: ParentConcernFormComponent;
  let fixture: ComponentFixture<ParentConcernFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ParentConcernFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ParentConcernFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
