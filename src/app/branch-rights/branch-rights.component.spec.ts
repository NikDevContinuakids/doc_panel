import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BranchRightsComponent } from './branch-rights.component';

describe('BranchRightsComponent', () => {
  let component: BranchRightsComponent;
  let fixture: ComponentFixture<BranchRightsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BranchRightsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BranchRightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
