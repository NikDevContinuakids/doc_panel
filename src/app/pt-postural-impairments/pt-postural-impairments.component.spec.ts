import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PTPosturalImpairmentsComponent } from './pt-postural-impairments.component';

describe('PTPosturalImpairmentsComponent', () => {
  let component: PTPosturalImpairmentsComponent;
  let fixture: ComponentFixture<PTPosturalImpairmentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PTPosturalImpairmentsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PTPosturalImpairmentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
