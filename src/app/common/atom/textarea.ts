import { Component, Input } from "@angular/core";

@Component({
  selector: "textareaCon",
  template: `
    <div [formGroup]="form">
      <textarea
        class="form-control"
        [attr.rows]="field.rows"
        [id]="field.name"
        [name]="field.name"
        [formControlName]="field.name"
        autocomplete="off"
      ></textarea>
    </div>
  `,
})

export class TextareaComponent {
  @Input() field: any = {};
  @Input() form: any;
  constructor() {}
  ngOnInit() {}
}
