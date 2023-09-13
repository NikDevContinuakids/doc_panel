import { Component, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
    // tslint:disable-next-line: component-selector
    selector: 'dropdown',
    template: `
   
    <form [formGroup]="form">
   
    <ng-select  [id]="field.name"
      
      [formControlName]="field.formControlName"
     >
        <ng-option placeholder="Select" *ngFor="let opt of field.options" [value]="opt.key">{{opt.label}}</ng-option>
     </ng-select>
  </form>
    `
})
export class DropDownComponent {
  @Input() field: any = {};
  @Input() form: FormGroup;
  // dropdownList = [];
  selectedItems = [];
  dropdownSettings = {};
  constructor() { }
  ngOnInit() {
    // this.dropdownList = [
      // { item_id: 1, item_text: 'Mumbai' },
      // { item_id: 2, item_text: 'Bangaluru' },
      // { item_id: 3, item_text: 'Pune' },
      // { item_id: 4, item_text: 'Navsari' },
      // { item_id: 5, item_text: 'New Delhi' }
    // ];
    // this.selectedItems = [
    //   // { item_id: 3, item_text: 'Pune' },
    //   // { item_id: 4, item_text: 'Navsari' }
    // ];
    // this.dropdownSettings = {
    //   singleSelection: false,
    //   idField: 'field.options.key',
    //    formControlName:"field.name",
    //   textField: 'field.options.label',
    //   selectAllText: 'Select All',
    //   unSelectAllText: 'UnSelect All',
    //   itemsShowLimit: 3,
    //   allowSearchFilter: true
    // };
  }

  // onItemSelect(item: any) {
  //   console.log(item);
  // }
  // onSelectAll(items: any) {
  //   console.log(items);
  // }
  // onItemDeSelect(item: any) {
  //   console.log(item);
  // }


  // $(document).ready(=>(){
  //   $('select').selectpicker();
  // })
}
// <div [formGroup]="form">
//       <ng-multiselect-dropdown-angular7
//       [placeholder]="'custom placeholder'"
//       [data]="field.options"
//       [formControlName]="field.name"
//       [settings]="dropdownSettings"
//     >
//     </ng-multiselect-dropdown-angular7>
//       </div>
// <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-select@1.13.14/dist/css/bootstrap-select.min.css">
// <form [formGroup]="form">
// <ng-multiselect-dropdown #multiSelect
// [placeholder]="'Select City'" 
// [data]="field.options" 
// [id]="field.name" 
// [formControl]="field.name"
// [settings]="dropdownSettings"

// >
// </ng-multiselect-dropdown>
// <angular2-multiselect
// [data]="field.options"
// [(ngModel)]="selectedItems"
// [settings]="dropdownSettings"
// >
// </angular2-multiselect>
// <select class="form-select " [id]="field.name" [formControlName]="field.name">
// <option value="" disabled selected hidden>Please Select</option>
// <option *ngFor="let opt of field.options" [value]="opt.key">{{opt.label}}</option>
// </select>