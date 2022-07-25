import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PTPosturalSystemAlignmentComponent } from './ptpostural-system-alignment.component';

describe('PTPosturalSystemAlignmentComponent', () => {
  let component: PTPosturalSystemAlignmentComponent;
  let fixture: ComponentFixture<PTPosturalSystemAlignmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PTPosturalSystemAlignmentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PTPosturalSystemAlignmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
