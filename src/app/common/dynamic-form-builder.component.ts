import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormArray, FormControl, FormGroup, Validators } from "@angular/forms";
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
  @Output() onSubmit = new EventEmitter(); //going
  @Input() fields: any[] = [];             //coming
  @Input() submitButtonTitle: string;
  form: FormGroup;
  submitted = false;
  @Input() events = new BehaviorSubject(0);
  meridian = true;
  time = { hour: 13, minute: 30 };

  constructor(private commonFuntion: CommonFuntion) { }

  fieldsCtrls = {};
  ngOnInit() {
    this.fieldsCtrls = {};
    for (const f of this.fields) {
      if (f.hasOwnProperty('childControl')) {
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

  private checkboxListCtrls(optionData, selectedData): FormArray {
    const arr = optionData.map(opt => {
      return new FormControl(false);
    });
    return new FormArray(arr);
  }

  bindControl(f: any) {
    if (f.type == 'table') {
      f.rowData.forEach((row, index) => {
        let GroupName = ('slots' + '_' + row['Day']);
        this.fieldsCtrls[GroupName] = new FormArray([this.createSlotFormGroup(row['Day'], 0)])
      });
    } else if (f.type == 'table1') {
      f.rowData.forEach((row, index) => {
        let GroupName = ('slots' + '_' + row['Day']);
        this.fieldsCtrls[GroupName] = new FormArray([this.createSlotFormGroup1(row['Day'], 0)])
      });
    } else if (f.type == 'table2') {
      f.rowData.forEach((row, index) => {
        let GroupName = ('slots' + '_' + row['Day']);
        this.fieldsCtrls[GroupName] = new FormArray([this.createSlotFormGroup2(row['Day'], 0)])
      });
    } else if (f.type !== 'checkbox') {
      this.fieldsCtrls[f.name] = new FormControl(
        f.value,
        this.commonFuntion.bindValidations(f.validations || [])
      );
    } else  {
      this.fieldsCtrls[f.name] = this.checkboxListCtrls(f.options, f.value);

      // const opts = {};
      // for (const opt of f.options) {
      //   opts[opt.key] = new FormControl(opt.value);
      // }
      // this.fieldsCtrls[f.name] = new FormGroup(opts);
    }

    if (f.hasOwnProperty('showToggle')) {
      this.bindControl(f.showToggle);
    }
  }


  // bindControl(f: any) {
  //   if (f.type == 'table') {
  //     // this.fieldsCtrls[f.name] = new FormArray([
  //     //   ...f.rowData.map(
  //     //     (r, index) => {
  //     //       new FormGroup(
  //     //         Object.entries(r).reduce((acc, [k, v]) => {
  //     //           acc[k] = new FormControl(v || "", []);
  //     //           return acc;
  //     //         }, {})
  //     //       )
  //     //     }
  //     //   )
  //     // ]);
  //   } else if (f.type !== 'checkbox') {
  //     this.fieldsCtrls[f.name] = new FormControl(
  //       f.value,
  //       this.commonFuntion.bindValidations(f.validations || [])
  //     );
  //   } else {
  //     const opts = {};
  //     for (const opt of f.options) {
  //       opts[opt.key] = new FormControl(opt.value);
  //     }
  //     this.fieldsCtrls[f.name] = new FormGroup(opts);
  //   }

  //   if (f.hasOwnProperty('showToggle')) {
  //     this.bindControl(f.showToggle);
  //   }
  // }

  // bindControl(f: any) {
  //   if (f.type == 'table') {
  //     f.rowData.forEach((row, index) => {
  //       let GroupName = ('slots' + '_' + row['Day']);
  //       this.fieldsCtrls[GroupName] = new FormArray([this.createSlotFormGroup(row['Day'], 0)])
  //     });
  //   } else if (f.type !== 'checkbox') {
  //     this.fieldsCtrls[f.name] = new FormControl(
  //       f.value,
  //       this.commonFuntion.bindValidations(f.validations || [])
  //     );
  //   } else {
  //     const opts = {};
  //     for (const opt of f.options) {
  //       opts[opt.key] = new FormControl(opt.value);
  //     }
  //     this.fieldsCtrls[f.name] = new FormGroup(opts);
  //   }

  //   if (f.hasOwnProperty('showToggle')) {
  //     this.bindControl(f.showToggle);
  //   }
  // }

  private createSlotFormGroup(row, index): FormGroup {
    let obj = {};
    obj['FromSlot'] = new FormControl('', Validators.required)
    obj['ToSlot'] = new FormControl('', Validators.required)
    return new FormGroup(obj)
  }

  public addSlotFormGroup(arrayName, row, index) {
    const slots = this.form.get(arrayName) as FormArray;
    slots.push(this.createSlotFormGroup(row, slots.length));
  }

  public removeOrClearSlot(arrayName: any, i: number) {
    const slot = this.form.get(arrayName) as FormArray
    if (slot.length > 1) {
      slot.removeAt(i)
    } else {
      slot.reset()
    }
  }

  private createSlotFormGroup1(row, index): FormGroup {
    let obj = {};
    obj['servicename'] = new FormControl('', Validators.required)
    obj['price'] = new FormControl('', Validators.required)
    obj['session'] = new FormControl('', Validators.required)
    obj['totalcost'] = new FormControl('', Validators.required)
    obj['validmonth'] = new FormControl('', Validators.required)
    return new FormGroup(obj)
  }

  public addSlotFormGroup1(arrayName, row, index) {
    const slots = this.form.get(arrayName) as FormArray;
    slots.push(this.createSlotFormGroup1(row, slots.length));
  }

  public removeOrClearSlot1(arrayName: any, i: number) {
    const slot = this.form.get(arrayName) as FormArray
    if (slot.length > 1) {
      slot.removeAt(i)
    } else {
      slot.reset()
    }
  }

  private createSlotFormGroup2(row, index): FormGroup {
    let obj = {};
    obj['paymentmode'] = new FormControl('', Validators.required)
    obj['amount'] = new FormControl('', Validators.required)
    obj['transactionid'] = new FormControl('', Validators.required)
    return new FormGroup(obj)
  }

  public addSlotFormGroup2(arrayName, row, index) {
    const slots = this.form.get(arrayName) as FormArray;
    slots.push(this.createSlotFormGroup2(row, slots.length));
  }

  public removeOrClearSlot2(arrayName: any, i: number) {
    const slot = this.form.get(arrayName) as FormArray
    if (slot.length > 1) {
      slot.removeAt(i)
    } else {
      slot.reset()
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
      this.fields.forEach(data => {
        if (data.type == "checkbox") {
          let checkBoxValues = this.form.value[data.formControlName];
          let obj = {};
          data.options.forEach((element, index) => {
            if (checkBoxValues[index])
              obj[element.key] = checkBoxValues[index];
          });
          this.form.value[data.formControlName] = obj;
        }
      });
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
