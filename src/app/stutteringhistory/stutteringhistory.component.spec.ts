import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StutteringhistoryComponent } from './stutteringhistory.component';

describe('StutteringhistoryComponent', () => {
  let component: StutteringhistoryComponent;
  let fixture: ComponentFixture<StutteringhistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StutteringhistoryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(StutteringhistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
