import { Component, Input } from '@angular/core';

@Component({
  selector: 'date-com',
  template: `
    <div [formGroup]="form">
      <input
        type="date"
        class="form-control"
        [id]="field.name"
        [name]="field.name"
        [formControlName]="field.name"
        autocomplete="off"
      />
    </div>
  `,
})

export class DateComponent {
  @Input() field: any = {};
  @Input() form: any;
  constructor() {}
  ngOnInit() {}
}
