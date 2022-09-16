import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostTreatmentComponent } from './post-treatment.component';

describe('PostTreatmentComponent', () => {
  let component: PostTreatmentComponent;
  let fixture: ComponentFixture<PostTreatmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostTreatmentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PostTreatmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
