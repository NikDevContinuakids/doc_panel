import { Component, Input } from "@angular/core";

@Component({
  selector: "datalistCon",
  template: `
    <div [formGroup]="form">
      <input
        class="form-control"
        [attr.list]="field.name + 'options'"
        [id]="field.name"
        [name]="field.name"
        placeholder="Type to search..."
        [formControlName]="field.name"
      />
      <datalist [id]="field.name + 'options'">
        <option *ngFor="let item of field.options" [value]="item.Name">
          {{ item.Name }}
        </option>
      </datalist>
    </div>
  `,
})
export class DataListComponent {
  @Input() field: any = {};
  @Input() form: any;
  constructor() {}
  ngOnInit() {}
}
