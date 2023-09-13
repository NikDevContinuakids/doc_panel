import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { NgToastService } from 'ng-angular-popup';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-add-promotion',
  templateUrl: './add-promotion.component.html',
  styleUrls: ['./add-promotion.component.scss']
})
export class AddPromotionComponent implements OnInit {
  public forms: any[] = [];
  public form: FormGroup;
  title: string;
  submitButtonTitle: string;
  Id: string;
  formData: any;
  myFiles: any[] = [];
 public arr: any[] = [1,2,3,4,5]
  constructor(private histservice: historyService,
    private route: ActivatedRoute,
    private api: ApiService,
    private toast: NgToastService,
    private router: Router,
  ) { }

  ngOnInit(): void {
    ApiService.promotionEdit.subscribe((data: string) => {

      this.Id = data;
      this.router.navigate(
        ['.'],
        {
          relativeTo: this.route,
          queryParams: { Id: data },
          queryParamsHandling: 'merge'
        });
    });

    if (!this.Id) {
      this.getFormFields();
      this.title = 'Add Promotion';
      this.submitButtonTitle = 'Submit';
    } else {
      this.title = 'Edit Promotion';
      this.submitButtonTitle = 'Update';
      this.EditData(this.Id);
    }

    // this.route.queryParams.subscribe(params => {
    //   // 
    //   this.Id = params['Id'];
    //   if (!this.Id) {
    //     this.getFormFields();
    //     this.title = 'Add Promotion';
    //     this.submitButtonTitle = 'Submit';
    //   } else {
    //     this.title = 'Edit Promotion';
    //     this.submitButtonTitle = 'Update';
    //     this.EditData(this.Id);
    //   }
    // });
  }

  EditData(Id) {
    this.histservice.EditPromotionsForms(Id).subscribe(data => {
      if (data.hasOwnProperty('result')) {
        this.forms = [];
        this.forms.push(data['result']);
      }

      // alert(JSON.stringify(data['result']));
    });
  }

  getFormFields() {
    this.histservice.AddPromotionsForms().subscribe(data => {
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
      let fileformat = ['csv', 'xls', 'xlsx', 'pdf', 'jpg', 'jpeg', 'gif'];
      for (var i = 0; i < event.target.files.length; i++) {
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
      'PromoName': data.PromoName,
      'PromoType': data.PromoType,
      'TagLine': data.TagLine,
      'Description': data.Description,
      'StartDate': data.StartDate,
      'EndDate': data.EndDate,
      'DiscountPercent': data.DiscountPercent,
      'ID': ''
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
    this.histservice.submitPromotionForm(this.formData).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }        ApiService.closeModal5.next('1')
    });
  }
}
