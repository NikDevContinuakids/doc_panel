import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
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
  constructor(private histservice: historyService,
    private route: ActivatedRoute,
    private api: ApiService,

    private router: Router,
  ) { }

  ngOnInit(): void {
    ApiService.promotionEdit.subscribe((data: string) => {
      debugger;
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
    //   debugger;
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
      // alert(JSON.stringify(data['result'])); 
    });
  }

  onFileChange(event: any) {
    if (event.target.files) {
      let fileFormate = '';
      let fileformat = ['csv', 'xls', 'xlsx', 'pdf', 'jpg', 'jpeg', 'gif'];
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

    debugger;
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
      
      alert(response.msg);   
      this.api.onFirstComponentButtonClick();

    }); 
  }
}
