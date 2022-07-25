import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgmaticSkillsExamComponent } from './progmatic-skills-exam.component';

describe('ProgmaticSkillsExamComponent', () => {
  let component: ProgmaticSkillsExamComponent;
  let fixture: ComponentFixture<ProgmaticSkillsExamComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProgmaticSkillsExamComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProgmaticSkillsExamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
