import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddSessionNoteComponent } from './add-session-note.component';

describe('AddSessionNoteComponent', () => {
  let component: AddSessionNoteComponent;
  let fixture: ComponentFixture<AddSessionNoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddSessionNoteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddSessionNoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
