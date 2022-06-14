import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormControl, FormGroup, Validators } from "@angular/forms";
import { BehaviorSubject } from "rxjs";
import { CommonFuntion } from "./commonFunction";

@Component({
  selector: "dynamic-form-builder",
  templateUrl: './dynamic-form-builder.component.html',
})

// <form
// (ngSubmit)="submitData($event)"
// [formGroup]="form"
// class="form-horizontal"
// >
// <div *ngFor="let field of fields" class="mb-3">
//   <field-builder [field]="field" [form]="form"></field-builder>
// </div>
// <div class="col-auto">
//   <button type="submit" class="btn btn-primary">Submit</button>
// </div>
// </form>

// (ngSubmit)="onSubmit.emit(this.form)"

export class DynamicFormBuilderComponent {
  @Output() onSubmit = new EventEmitter();
  @Input() fields: any[] = [];
  @Input() submitButtonTitle: string;
  form: FormGroup;
  submitted = false;
  @Input() events = new BehaviorSubject(0);
  meridian = true;
  time = {hour: 13, minute: 30};

  constructor(private commonFuntion: CommonFuntion) {}

  fieldsCtrls = {};
  ngOnInit() {
    this.fieldsCtrls = {};
    for (const f of this.fields) {
      if(f.hasOwnProperty('childControl')) {
        for (const cf of f.childControl) {
          this.bindControl(cf);
        }
      }
      else {
        this.bindControl(f);
      }
      // if (f.type !== "checkbox") {
      //     this.fieldsCtrls[f.name] = new FormControl(
      //       f.value || "",
      //       this.commonFuntion.bindValidations(f.validations || [])
      //     );
      // } else {
      //   const opts = {};
      //   for (const opt of f.options) {
      //     opts[opt.key] = new FormControl(opt.value);
      //   }
      //   this.fieldsCtrls[f.name] = new FormGroup(opts);
      // }
    }

    this.form = new FormGroup(this.fieldsCtrls);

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

  bindControl(f: any) {
    if (f.type == 'table') {
      // this.fieldsCtrls[f.name] = new FormArray([
      //   ...f.rowData.map(
      //     (r, index) => {
      //       new FormGroup(
      //         Object.entries(r).reduce((acc, [k, v]) => {
      //           acc[k] = new FormControl(v || "", []);
      //           return acc;
      //         }, {})
      //       )
      //     }
      //   )
      // ]);
    } else if (f.type !== 'checkbox') {
      this.fieldsCtrls[f.name] = new FormControl(
        f.value,
        this.commonFuntion.bindValidations(f.validations || [])
      );
    } else {
      const opts = {};
      for (const opt of f.options) {
        opts[opt.key] = new FormControl(opt.value);
      }
      this.fieldsCtrls[f.name] = new FormGroup(opts);
    }

    if (f.hasOwnProperty('showToggle')) {
      this.bindControl(f.showToggle);
    }
  }
  
  // bindControl(f: any) {
  //   if (f.type !== "checkbox") {
  //       this.fieldsCtrls[f.name] = new FormControl(
  //         f.value || "",
  //         this.commonFuntion.bindValidations(f.validations || [])
  //       );
  //   } else {
  //     const opts = {};
  //     for (const opt of f.options) {
  //       opts[opt.key] = new FormControl(opt.value);
  //     }
  //     this.fieldsCtrls[f.name] = new FormGroup(opts);
  //   }
  // }

  get formControls() {
    return this.form.controls;
  }

  toggleMeridian() {
    this.meridian = !this.meridian;
  }

  // bindValidations(validations: any) {
  //   if (validations.length > 0) {
  //     const validList = [];
  //     validations.forEach(valid => {
  //       // validList.push(valid.validator);
  //       validList.push(this.validationsType(valid.name));
  //     });
  //     return validList;
  //   }
  //   return null;
  // }

  // validationsType(validatorName) {
  //   switch(validatorName){
  //     case 'required':
  //       return Validators.required;
  //     case 'email':
  //       return Validators.email;
  //   }
  //   return null;
  // }

  submitData(event: Event) {
    event.preventDefault();
    event.stopPropagation();
    debugger;
    this.submitted = true;
    if (this.form.valid) {
      this.onSubmit.emit(this.form.value);
      this.submitted = false;
    }
    // else {
    //   this.validateAllFormFields(this.form);
    //   // this.submitted = false;
    // }
  }

  validateAllFormFields(formGroup: FormGroup) {
    Object.keys(formGroup.controls).forEach(field => {
      const control = formGroup.get(field);
      control.markAsTouched({ onlySelf: true });
    });
  }

  ngDistroy() {
    this.events.unsubscribe();
  }
}
