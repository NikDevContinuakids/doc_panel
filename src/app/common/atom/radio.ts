import { Component, Input } from "@angular/core";

@Component({
  selector: "radiobuttonCon",
  template: `
    <div [formGroup]="form">
    <div
          class="form-check form-check-inline"
          *ngFor="let opt of field.options"
        >
          <input
            class="form-check-input"
            type="radio"
            [formControlName]="field.name"
            [id]="field.name"
            [value]="opt.key"
          />
          <label class="form-check-label" [attr.for]="field.name">
            {{ opt.label }}
          </label>
        </div>
    </div>
  `,
})
export class RadioButtonComponent {
  @Input() field: any = {};
  @Input() form: any;
  constructor() {}
  ngOnInit() {}
}
