import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import{NgToastService} from 'ng-angular-popup'
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-add-product-category',
  templateUrl: './add-product-category.component.html',
  styleUrls: ['./add-product-category.component.scss']
})
export class AddProductCategoryComponent implements OnInit {
  public forms: any[] = [];
  public form: FormGroup;
  myFiles: any[] = [];
  formData: any;
  submitButtonTitle: string;
  Id: string;
  title: string;
  constructor(private histservice: historyService,
    private route: ActivatedRoute,
    private api: ApiService,
    private toast: NgToastService,

    private router: Router) { }

  ngOnInit(): void {
    ApiService.productCategoryEdit.subscribe((data: string) => {
      // if (data) {
        this.Id = data;
        this.router.navigate(
          ['.'],
          {
            relativeTo: this.route,
            queryParams: { Id: data },
            queryParamsHandling: 'merge'
          });
      // }
    });
    if (!this.Id) {
      this.getFormFields();
      this.title = 'Add Category';
      this.submitButtonTitle = 'Submit';
    } else {
      this.title = 'Edit Category';
      this.submitButtonTitle = 'Update';
      this.EditData(this.Id);
    }
  }

  EditData(Id) {
    this.histservice.editproductCatalogCategoryForm(Id).subscribe(data => {
      if (data.hasOwnProperty('result')) {
        this.forms = [];
        this.forms.push(data['result']);
      }

      // alert(JSON.stringify(data['result']));
    });
  }

  getFormFields() {
    this.histservice.AddproductCatalogCategoryForm().subscribe(data => {
      if (data.hasOwnProperty('result')) {
        this.forms = [];
        this.forms.push(data['result']);
      } else if (data.hasOwnProperty('err')) {

      }
      // alert(JSON.stringify(data['result']));
    });
  }

  onFileChange(event: any) {
    if (event.target.files) {
      let fileFormate = '';
      let fileformat = ['csv', 'xls', 'xlsx', 'pdf', 'jpg', 'jpeg', 'gif', 'png'];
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
      'CategoryName': data.CategoryName,
      'Discription': data.Discription,
      'Id': ''
    }

    if (this.Id)
      obj["Id"] = this.Id;

    this.formData.append('data', JSON.stringify(obj));
    if (this.myFiles.length > 0) {
      for (var i = 0; i < this.myFiles.length; i++) {
        this.formData.append("files[]", this.myFiles[i], this.myFiles[i].name);
      }
    } else {
      this.forms;
      this.formData.append("files[]", this.myFiles[i], this.myFiles[i].name);
    }
    this.histservice.submitproductCatalogCategoryForm(this.formData).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
            ApiService.closeModal3.next('1');

    });
  }

}
