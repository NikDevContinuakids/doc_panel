import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SequinFormBoardTestComponent } from './sequin-form-board-test.component';

describe('SequinFormBoardTestComponent', () => {
  let component: SequinFormBoardTestComponent;
  let fixture: ComponentFixture<SequinFormBoardTestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SequinFormBoardTestComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SequinFormBoardTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
