import { Component, Input } from "@angular/core";

@Component({
  selector: "checkboxCon",
  template: `
    <form [formGroup]="form">
      <div [formGroupName]="field.name">
        <div *ngFor="let opt of field.options" class="form-check form-check-inline">
          <label class="form-check-label">
            <input
              [formControlName]="opt.key"
              class="form-check-input"
              type="checkbox"
              [attr.id]="opt.name"
              [attr.value]="opt.value"
            />
            {{ opt.label }}
          </label>
        </div>
      </div>
    </form>
  `,
})
export class CheckboxComponent {
  @Input() field: any = {};
  @Input() form: any;
  constructor() {}
  ngOnInit() {}
}
