import { DatePipe } from "@angular/common";
import { Component, EventEmitter, Input, Output, ViewChild } from "@angular/core";
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from "@angular/forms";
import { NgToastService } from "ng-angular-popup";
import { IDropdownSettings } from "ng-multiselect-dropdown";
import { BehaviorSubject } from "rxjs";
import { CommonFuntion } from "./commonFunction";
import { ApiService } from "./services/api.service";
import { DoctorService } from "./services/doctor.service";
// import {  IDropdownSettings } from "ng-multiselect-dropdown";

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
  @Output() onSubmit = new EventEmitter(); // going
  @Input() fields: any[] = [];             // coming
  @Input() submitButtonTitle: string;
  form: FormGroup;
  submitted = false;
  @Input() events = new BehaviorSubject(0);
  meridian = true;
  time = { hour: 13, minute: 30 };
  selectedItems = [];
  dropdownList = [];
  dropdownSettings:IDropdownSettings={};
  dropDownForm:FormGroup;
  // dropdownSettings :IDropdownSettings;
  constructor(private commonFuntion: CommonFuntion,
    private obj_doctorService: DoctorService,private datePipe: DatePipe,
    private toast: NgToastService,private fb: FormBuilder) { }

  fieldsCtrls = {};
  todayDate;
  ngOnInit() {
    this.fieldsCtrls = {};
    for (const f of this.fields) {
      if (f.hasOwnProperty('childControl')) {
        for (const cf of f.childControl) {
          this.bindControl(cf);
        }
      }
      if (f.hasOwnProperty('childControls')) {
        this.bindControls(f.childControls, f.name);
      }
      else {
        this.bindControl(f);
      }

    }

    Object.keys(this.fieldsCtrls).map(x => { if(!x){ delete this.fieldsCtrls[x]; }});
    this.form = new FormGroup(this.fieldsCtrls);

    this.todayDate=this.datePipe.transform(new Date(), 'yyyy-MM-dd');

    this.dropdownSettings = {
      idField: 'key',
      textField: 'label',
      allowSearchFilter: true,
      singleSelection: true,
      closeDropDownOnSelection:true
    };

  }

  private checkboxListCtrls(optionData, selectedData): FormArray {
    const arr = optionData.map(opt => {
      return new FormControl(false);
    });
    return new FormArray(arr);
  }

  bindControls(childControls: any, formControlName: string) {
    let obj = {};
    childControls.forEach((row, index) => {
      obj[row.type + '_' + index] = new FormControl('', Validators.required);
    });
    this.fieldsCtrls[formControlName] = new FormArray([new FormGroup(obj)])
  }

  public addFormGroup(arrayName) {
    const ctrls = this.form.get(arrayName) as FormArray;
    ctrls.push(this.createFormGroup(Object.keys(ctrls['controls'][0]['controls'])));
  }

  private createFormGroup(childControls): FormGroup {
    let obj = {};
    childControls.forEach((row, index) => {
      obj[row] = new FormControl('', Validators.required);
    });
    return new FormGroup(obj)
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
  isButtonDisabled = false;
  submitData(event: Event) {
    
    event.preventDefault();
    event.stopPropagation();
    this.submitted = true;
    if (this.form.valid) {
      this.isButtonDisabled = true;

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
      setTimeout(() => {
        this.isButtonDisabled = false;
      }, 2000); // Enable the button after 2 seconds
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

  AppointmentDetails: any;
  getAppointmentDetails(event, key) {
    if(event.hasOwnProperty(key)) {
      this.obj_doctorService.getAllAppointmentDetail({id: event[key]}).subscribe(response => {
        this.AppointmentDetails = response['result'][0];
      })
    }
  }

  getData(data, key) {
    if(data.hasOwnProperty(key))
      return data[key]
    else return ''
  }

  @ViewChild('closebutton') closebutton;
  closePoup(){
    this.closebutton.nativeElement.click();
  }

  cancelAppointment(Id: number){
    this.obj_doctorService.cancelAppointment(Id).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
    });
  }

  checkInAppointment(Id: number){
    this.obj_doctorService.checkInAppointment(Id).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
    });
  }

  checkOutAppointment(Id: number){
    this.obj_doctorService.checkOutAppointment(Id).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
    });
  }

  copyAppointment(Id: number){
    this.obj_doctorService.copyAppointment(Id).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
    });
  }
}
