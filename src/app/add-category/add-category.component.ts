import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { historyService } from '../common/services/history.service';


@Component({
  selector: 'app-add-category',
  templateUrl: './add-category.component.html',
  styleUrls: ['./add-category.component.scss']
})
export class AddCategoryComponent implements OnInit {
  public forms: any[] = [];
  public form: FormGroup;
  myFiles: any[] = [];
  formData: any;
  submitButtonTitle: string;
  ID: string;

  constructor(
    private histservice: historyService,
    private route: ActivatedRoute

  ) { }

  ngOnInit(): void {
    // this.route.queryParams.subscribe(params => {
    //   this.ID = params['PID'];
    // });

    this.submitButtonTitle = 'Submit';

    this.getFormFields();
  }

  getFormFields() {
    this.histservice.AddServiceCategoryForm().subscribe(data => {
      this.forms.push(data['result']);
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
      'categoryName': data.categoryName,
      'description': data.description,
      'ID': ''
    }
    this.formData.append('data', JSON.stringify(obj));
    for (var i = 0; i < this.myFiles.length; i++) {
      this.formData.append("files[]", this.myFiles[i], this.myFiles[i].name);
    }
    this.histservice.submitServiceCategoryForm(this.formData).subscribe(response => {
      alert(response.msg);
    });
  }
}
