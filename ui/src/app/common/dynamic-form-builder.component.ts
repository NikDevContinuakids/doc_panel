import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormControl, FormGroup, Validators } from "@angular/forms";
import { BehaviorSubject } from "rxjs";

@Component({
  selector: "dynamic-form-builder",
  template: `
    <form
      (ngSubmit)="onSubmit.emit(this.form)"
      [formGroup]="form"
      class="form-horizontal"
    >
      <div *ngFor="let field of fields" class="mb-3">
        <field-builder [field]="field" [form]="form"></field-builder>
      </div>
      <div class="col-auto">
        <button type="submit" class="btn btn-primary">Submit</button>
      </div>
    </form>
  `,
})
export class DynamicFormBuilderComponent {
  @Output() onSubmit = new EventEmitter();
  @Input() fields: any[] = [];
  form: FormGroup;
  @Input() events = new BehaviorSubject(0);

  constructor() {}

  ngOnInit() {
    const fieldsCtrls = {};
    for (const f of this.fields) {
      if (f.type !== "checkbox") {
        if(f.controlType == 'text') {
          fieldsCtrls[f.name] = new FormControl(
            f.value || "",
            [(f.required ? Validators.required : null)]
          );
        } else if (f.controlType == 'email') {
          fieldsCtrls[f.name] = new FormControl(
            f.value || "",
            [(f.required ? Validators.required : null), Validators.email]
          );
        } else if (f.controlType == 'mobile') {
          fieldsCtrls[f.name] = new FormControl(
            f.value || "",
            [(f.required ? Validators.required : null), Validators.pattern('[0-9]{10}'), Validators.min(1000000000)]
          );
        } else if(f.controlType == 'textarea')
        {
          fieldsCtrls[f.name] = new FormControl(
            f.value || "",
            [(f.required ? Validators.required : null)]
          );
        }
      } else {
        const opts = {};
        for (const opt of f.options) {
          opts[opt.key] = new FormControl(opt.value);
        }
        fieldsCtrls[f.name] = new FormGroup(opts);
      }
    }
    this.form = new FormGroup(fieldsCtrls);

    this.events.subscribe((data) => {
      // const filterData = this.objDynamicService.getDataUsingId(data);
      // if (filterData) {
      // this.SubmitText = 'Update';
      // this.EditId = filterData[0].id;
      this.form.patchValue({
        // firstName: filterData[0].firstName,
        // lastName: filterData[0].lastName,
        // email: filterData[0].email,
        // address: filterData[0].address,
        // city: filterData[0].city,
        // pincode: filterData[0].pincode,
        // picture: filterData[0].picture,
        // country: filterData[0].country,
        // gender: filterData[0].gender,
        // hobby: filterData[0].hobby
      });
      // }
    });
  }

  ngDistroy() {
    this.events.unsubscribe();
  }
}
