import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NICHQVanderbiltADHDParentComponent } from './nichq-vanderbilt-adhd-parent.component';

describe('NICHQVanderbiltADHDParentComponent', () => {
  let component: NICHQVanderbiltADHDParentComponent;
  let fixture: ComponentFixture<NICHQVanderbiltADHDParentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NICHQVanderbiltADHDParentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NICHQVanderbiltADHDParentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
