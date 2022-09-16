import { Component, Input } from "@angular/core";

@Component({
  selector: "field-builder",
  template: `
    <div [formGroup]="form">
      <label class="form-label" [attr.for]="field.label" *ngIf="!field.align"> {{ field.label }} </label>
      <div [ngSwitch]="field.type" *ngIf="!field.align">
        <textbox *ngSwitchCase="'text'" [field]="field" [form]="form"></textbox>
        <textareaCon *ngSwitchCase="'textarea'" [field]="field" [form]="form"></textareaCon>
        <datalistCon *ngSwitchCase="'datalist'" [field]="field" [form]="form"></datalistCon>
        <checkboxCon *ngSwitchCase="'checkbox'" [field]="field" [form]="form"></checkboxCon>
        <radiobuttonCon *ngSwitchCase="'radiobutton'" [field]="field" [form]="form"></radiobuttonCon>
        <dropdown *ngSwitchCase="'dropdown'" [field]="field" [form]="form"></dropdown>
        <date-com *ngSwitchCase="'datetime-local'" [field]="field" [form]="form"></date-com>
      </div>

      <div class="row" *ngIf="field.align && field.type == 'row'">
        <div [ngClass]="child.className" *ngFor="let child of field.childControl">
          <label class="form-label" [attr.for]="child.label"> {{ child.label }} </label>
          <div [ngSwitch]="child.type">
            <textbox *ngSwitchCase="'text'" [field]="child" [form]="form"></textbox>
            <textareaCon *ngSwitchCase="'textarea'" [field]="child" [form]="form"></textareaCon>
            <datalistCon *ngSwitchCase="'datalist'" [field]="child" [form]="form"></datalistCon>
            <checkboxCon *ngSwitchCase="'checkbox'" [field]="child" [form]="form"></checkboxCon>
            <radiobuttonCon *ngSwitchCase="'radiobutton'" [field]="child" [form]="form"></radiobuttonCon>
            <dropdown *ngSwitchCase="'dropdown'" [field]="child" [form]="form"></dropdown>
            <date-com *ngSwitchCase="'datetime-local'" [field]="child" [form]="form"></date-com>
          </div>
        </div>
      </div>

      <!-- <div class="mb-3">
            <label for="exampleFormControlInput1" class="form-label">Clinic Timing</label>
              <div class="row">
                <div [ngClass]="child.className" *ngFor="let child of field.childControl">
                  <div [ngSwitch]="child.type">
                    <textbox *ngSwitchCase="'text'" [field]="child" [form]="form"></textbox>
                    <textareaCon *ngSwitchCase="'textarea'" [field]="child" [form]="form"></textareaCon>
                    <datalistCon *ngSwitchCase="'datalist'" [field]="child" [form]="form"></datalistCon>
                    <checkboxCon *ngSwitchCase="'checkbox'" [field]="child" [form]="form"></checkboxCon>
                    <radiobuttonCon *ngSwitchCase="'radiobutton'" [field]="child" [form]="form"></radiobuttonCon>
                    <dropdown *ngSwitchCase="'dropdown'" [field]="child" [form]="form"></dropdown>
                  </div>
                </div>
              </div>
          </div> -->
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
