import { Component, Input } from "@angular/core";

@Component({
  selector: "textbox",
  template: `
    <div [formGroup]="form">
      <input
        *ngIf="!field.multiline"
        [attr.type]="field.type"
        class="form-control"
        [id]="field.name"
        [name]="field.name"
        [formControlName]="field.name"
      />
      <textarea *ngIf="field.multiline" class="form-control" [name]="field.name" [id]="field.name"
        [formControlName]="field.name" rows="5" ></textarea>
    </div>
  `,
})
export class TextboxComponent {
  @Input() field: any = {};
  @Input() form: any;
  constructor() {}
  ngOnInit() {}
}
