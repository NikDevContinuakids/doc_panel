import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DownSyndromeComponent } from './down-syndrome.component';

describe('DownSyndromeComponent', () => {
  let component: DownSyndromeComponent;
  let fixture: ComponentFixture<DownSyndromeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DownSyndromeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DownSyndromeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
