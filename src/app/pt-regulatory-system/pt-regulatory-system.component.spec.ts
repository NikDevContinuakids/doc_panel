import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PTRegulatorySystemComponent } from './pt-regulatory-system.component';

describe('PTRegulatorySystemComponent', () => {
  let component: PTRegulatorySystemComponent;
  let fixture: ComponentFixture<PTRegulatorySystemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PTRegulatorySystemComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PTRegulatorySystemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
