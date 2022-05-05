import { Component, Input } from "@angular/core";

@Component({
  selector: "field-builder",
  template: `
    <div [formGroup]="form">
      <label class="form-label" [attr.for]="field.label">
        {{ field.label }}
      </label>
      <div [ngSwitch]="field.type">
        <textbox *ngSwitchCase="'text'" [field]="field" [form]="form"></textbox>
        <textareaCon *ngSwitchCase="'textarea'" [field]="field" [form]="form"></textareaCon>
        <datalistCon *ngSwitchCase="'datalist'" [field]="field" [form]="form"></datalistCon>
        <checkboxCon *ngSwitchCase="'checkbox'" [field]="field" [form]="form"></checkboxCon>
        <radiobuttonCon *ngSwitchCase="'radiobutton'" [field]="field" [form]="form"></radiobuttonCon>
        <dropdown *ngSwitchCase="'dropdown'" [field]="field" [form]="form"></dropdown>
      </div>
    </div>
  `,
})
export class fieldBuildercomponent {
  @Input() field: any;
  @Input() form: any;
  @Input() item: any;

  constructor() {}

  ngOnInit() {}
}
