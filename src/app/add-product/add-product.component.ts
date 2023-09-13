import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';

import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.scss']
})
export class AddProductComponent implements OnInit {

  public forms: any[] = [];
  public form: FormGroup;
  submitButtonTitle: string;
  formData: any;
  Id: string;
  title: string;

  myFiles: any[] = [];
  columnData :any[] = [];
  rowData :any[] = [];

  constructor(private histservice: historyService,
    private route: ActivatedRoute,
    private api: ApiService,
    private toast: NgToastService,
    private router: Router) { }

  ngOnInit(): void {


    ApiService.productAboutEdit.subscribe((data: string) => {
      this.Id = data;
      this.router.navigate(
        ['.'],
        {
          relativeTo: this.route,
          queryParams: { Id: data },
          queryParamsHandling: 'merge'
        });
    });

    if(!this.Id){
      this.getFormFields();
      this.title='Add Product';
      this.submitButtonTitle = 'Submit';
    } else {
     this.title = 'Edit Product';
     this.submitButtonTitle = 'Update';
     this.EditData(this.Id);
   }
  }

  EditData(Id){
    this.histservice.EditproductCatalogForm(Id).subscribe(data => {
      if (data.hasOwnProperty('result')) {
        this.forms = [];
        this.forms.push(data['result']);
      }

    });
  }

  getFormFields() {
    this.histservice.AddproductCatalogForm().subscribe(data => {
      if (data.hasOwnProperty('result')) {
        this.forms = [];
        this.forms.push(data['result']);
      } else if (data.hasOwnProperty('err')) {

      }
    });
  }


  onFileChange(event: any) {

    if (event.target.files) {
      let fileFormate = '';
      let fileformat = ['csv', 'xls', 'xlsx', 'pdf', 'jpg', 'jpeg', 'gif','png'];
      for (var i = 0; i < event.target.files.length; i++) {
        // fileFormate = event.target.files[i].name.split('.')[1];
        let lastIndex = event.target.files[i].name.lastIndexOf('.');
        fileFormate = event.target.files[i].name.substring((lastIndex + 1), event.target.files[i].name.length);
        if (fileformat.includes(fileFormate)) {
          this.myFiles.push(<File>(event.target as HTMLInputElement).files[i]);
        }
      }
    }
  }

  SubmitData(data) {
    this.formData = new FormData();
    let obj = {
      'branch': data.branch,
      'ItemName': data.ItemName,
      'ItemType': data.ItemType,
      'LoyalityPoints':data.LoyalityPoints,
      'Description':data.Description,
      'Manufacturer':data.Manufacturer,
      'BestSuitedFor':data.BestSuitedFor,
      'Recommendation':data.Recommendation,
      'Ingredients':data.Ingredients,
      'Categories':data.Categories,
      'ID':''
    }
    if (this.Id)
    obj["ID"] =this.Id;

    this.formData.append('data', JSON.stringify(obj));
    if(this.myFiles.length > 0){
    for (var i = 0; i < this.myFiles.length; i++) {
      this.formData.append("files[]", this.myFiles[i], this.myFiles[i].name);
    }
    } else {
    this.forms;
    this.formData.append("files[]", '','');
    }
    this.histservice.submitproductCatalogForm(this.formData).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
            ApiService.closeModal4.next('1')
    });
  }


}


