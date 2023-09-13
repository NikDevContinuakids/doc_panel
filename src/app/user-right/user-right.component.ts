import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { IDropdownSettings } from 'ng-multiselect-dropdown';
import { CommonFuntion } from '../common/commonFunction';
import { ApiService } from '../common/services/api.service';
import { UserRigthsService } from '../common/services/user-rights.service';

@Component({
  selector: 'app-user-right',
  templateUrl: './user-right.component.html',
  styleUrls: ['./user-right.component.scss'],
})

export class UserRightComponent implements OnInit {
  @Input() editData;
  public searchflds: any[] = [];
  columnData: any[] = [];
  rowData: any[] = [];
  rigthsForm: FormGroup = new FormGroup({});
  fieldsCtrls: any = [];
  tableFields = [];
  forms: any[] = [];
  form: FormGroup;
  submitButtonTitle = 'Submit';
  fields = [];
  @Output() closePoup = new EventEmitter();
  dropdownSettings:IDropdownSettings={};
  dropdownList = [];
  selectedItems=[];
  dropDownForm:FormGroup;
  showSpinner = false;
  constructor(
    private userRightsService: UserRigthsService,
    private commonFuntion: CommonFuntion,
    private router: Router,
    private toast: NgToastService,private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    
    if(!this.editData){
      (async () => {
        this.getField();
        this.getRights();
      })();
    }else{

    }
   

    this.dropdownSettings = {
      idField: 'key',
      textField: 'label',
    };

  }

  getField() {
    this.userRightsService.getPolicyCreationForm().subscribe((data) => {
      this.fields = [];
      this.fieldsCtrls = {};
      this.fields = data['result'];
      this.fieldsCtrls = {};
      for (const f of this.fields) {
        if (f.hasOwnProperty('childControl')) {
          for (const cf of f.childControl) {
            this.bindControl(cf);
          }
        } else {
          this.bindControl(f);
        }
      }
      this.form = new FormGroup(this.fieldsCtrls);
    });
  }
  changeView(e){
    
let x=e.target.checked
for(let i=0;i<this.getFormArray('arrayName').length;i++){
  this.getFormArray('arrayName').at(i).patchValue({
    View:x
  })
}

  }
  changeAdd(e){
    
let x=e.target.checked
for(let i=0;i<this.getFormArray('arrayName').length;i++){
  this.getFormArray('arrayName').at(i).patchValue({
    Add:x
  })
}

  }
  changeEdit(e){
    
let x=e.target.checked
for(let i=0;i<this.getFormArray('arrayName').length;i++){
  this.getFormArray('arrayName').at(i).patchValue({
    Edit:x
  })
}

  }
  changeDelete(e){
    
let x=e.target.checked
for(let i=0;i<this.getFormArray('arrayName').length;i++){
  this.getFormArray('arrayName').at(i).patchValue({
    Delete:x
  })
}

  }
  changeActive(e){
    
let x=e.target.checked
for(let i=0;i<this.getFormArray('arrayName').length;i++){
  this.getFormArray('arrayName').at(i).patchValue({
    Active:x
  })
}

  }
 

  getRights() {
    this.userRightsService.getRights().subscribe((response) => {
      
      // this.tableFields = response;
      this.tableFields = response;
      this.bindCtrls(this.rigthsForm, this.tableFields);
    });
  }

  bindControl(f: any) {
    if (f.type !== 'checkbox') {
      this.fieldsCtrls[f.name] = new FormControl(
        f.value,
        this.commonFuntion.bindValidations(f.validations || [])
      );
    } else {
      this.fieldsCtrls[f.name] = this.checkboxListCtrls(f.options);
    }
  }

  checkboxListCtrls(optionData): FormArray {
    const arr = optionData.map((opt) => {
      return new FormControl(false);
    });
    return new FormArray(arr);
  }

  bindCtrls(group: FormGroup, fields: any[]) {
    for (let f of fields) {
      group.addControl(f.name, new FormArray([]));
      const array = group.get(f.name) as FormArray;
      if (f.value) {
        f.value.forEach((x) => array.push(this.addGroupArray(f.children, x)));
        array.patchValue(f.value);
      }
    }
  }

  addGroupArray(fields: any[], values: any) {
    const group: FormGroup = new FormGroup({});
    fields.forEach((x) => {
      group.addControl(
        x.name,
        new FormControl(values[x.name], x.required ? Validators.required : null)
      );
    });
    return group;
  }

  getFormGroup(field: string) {
    return this.rigthsForm.get(field) as FormGroup;
  }

  getFormArray(field: string) {
    return this.rigthsForm.get(field) as FormArray;
  }

  onSubmit() {
    
    let modifiedFormData = [];
    this.tableFields.forEach((element, i) => {
      let rights = element['children']
        .filter((x) => {
          return x.type == 'checkbox';
        })
        .map((x) => x.name);
      let headers = Object.keys(element['value'][0])
        .filter((x) => {
          return typeof element['value'][0][x] != 'boolean';
        })
        .map((x) => x);
      let initialObject = Object.assign.apply(
        null,
        headers.map((x) => ({ [x]: '' }))
      );
      let formData = this.rigthsForm.value[element.name];
      for (let index = 0; index < formData.length; index++) {
        let copyObj = Object.assign({}, initialObject);
        headers.forEach((ele) => {
          copyObj[ele] =
            ele == 'PageId'
              ? this.tableFields[i]['value'][index][ele]
              : formData[index][ele];
        });
        rights.forEach((x) => {
          let obj = {};
          obj['rights'] =
            element['rigthsId'][x] + ',' + (formData[index][x] ? 1 : 0);
          modifiedFormData.push(Object.assign({}, copyObj, obj));
        });
      }
    });
    let obj = {};
    obj = Object.assign({}, this.form.value);
    // let branch = obj['Branch'];
    // let ParentPolicy = obj['ParentPolicy'];
    // let User = obj['User'];

    // let titles = branch.map(obj => obj.key)
    // let titles2 = ParentPolicy.map(obj => obj.key)
    // let titles3 = User.map(obj => obj.key)
    obj['rights'] = modifiedFormData;
    this.showSpinner=true
    this.userRightsService.submitUserRights(obj).subscribe(data => {
      if(data.hasOwnProperty('msg')){
        // this.router.navigate(['/user-right']);
        // this.toast.success({detail:"Success",summary:data['msg'],duration:5000});
        this.toast.success({detail:"Success",summary:data['msg'],duration:2000});


        this.closePoups();

        // this.getField();
        // this.getRights();
      } else if(data.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:data['err'],duration:ApiService.PopupTimeout});
      }
      this.showSpinner=false
    });

  }

  closePoups(){
    this.closePoup.emit();
  }
}
