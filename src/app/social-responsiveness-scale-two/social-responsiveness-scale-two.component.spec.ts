import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SocialResponsivenessScaleTwoComponent } from './social-responsiveness-scale-two.component';

describe('SocialResponsivenessScaleTwoComponent', () => {
  let component: SocialResponsivenessScaleTwoComponent;
  let fixture: ComponentFixture<SocialResponsivenessScaleTwoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SocialResponsivenessScaleTwoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SocialResponsivenessScaleTwoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
