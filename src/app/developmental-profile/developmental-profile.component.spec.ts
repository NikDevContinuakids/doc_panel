import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DevelopmentalProfileComponent } from './developmental-profile.component';

describe('DevelopmentalProfileComponent', () => {
  let component: DevelopmentalProfileComponent;
  let fixture: ComponentFixture<DevelopmentalProfileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DevelopmentalProfileComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DevelopmentalProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
