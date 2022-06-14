import { Component, Input } from "@angular/core";

@Component({
  selector: "textbox",
  template: `
    <div [formGroup]="form">
      <input
        [attr.type]="field.type"
        class="form-control"
        [id]="field.name"
        [name]="field.name"
        [formControlName]="field.name"
        autocomplete="off"
      />
    </div>
  `,
})

export class TextboxComponent {
  @Input() field: any = {};
  @Input() form: any;
  constructor() {}
  ngOnInit() {}
}
