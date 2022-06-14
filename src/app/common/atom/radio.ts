import { Component, Input } from "@angular/core";

@Component({
  selector: "radiobuttonCon",
  template: `
    <div [formGroup]="form">
      <div [formGroupName]="field.name">
        <div *ngFor="let opt of field.options" class="form-check form-check-inline">
          <label class="form-check-label">
            <input
              [formControlName]="opt.key"
              class="form-check-input"
              type="radio"
              [attr.id]="opt.name"
              [attr.value]="opt.value"
            />
            {{ opt.label }}
          </label>
        </div>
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
