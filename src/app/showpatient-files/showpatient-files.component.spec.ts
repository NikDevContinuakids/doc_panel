import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowpatientFilesComponent } from './showpatient-files.component';

describe('ShowpatientFilesComponent', () => {
  let component: ShowpatientFilesComponent;
  let fixture: ComponentFixture<ShowpatientFilesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ShowpatientFilesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ShowpatientFilesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
