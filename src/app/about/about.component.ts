import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdService } from '../common/dynamic-contents-files/ad.service';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';
import { ServicesComponent } from '../services/services.component';
@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent implements OnInit {
  // @ViewChild('closebutton') closebutton;
  @Input() childProperty: string;

  public forms: any[] = [];
  public form: FormGroup;
  submitButtonTitle: string;
  formData: any;
  Id: string;
  title: string;

  myFiles: any[] = [];
  PID: string;
    constructor(    private histservice: historyService,private adService: AdService, 
          private route: ActivatedRoute,
          private api: ApiService,
    private router: Router
    ) { }
    columnData :any[] = [];
    rowData :any[] = [];

  ngOnInit(): void {
    // let myCompOneObj = new ServicesComponent  ( histservice:AdService, ActivatedRoute, historyService);

    ApiService.serviceEdit.subscribe((data: string) => {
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
     this.title='Add Service';
     this.submitButtonTitle = 'Submit';
   } else {
    this.title = 'Edit Service';
    this.submitButtonTitle = 'Update';
    this.EditData(this.Id);
   }


    
  }
EditData(Id){
  this.histservice.EditServicesForm(Id).subscribe(data => {
    if (data.hasOwnProperty('result')) {
      this.forms = [];
      this.forms.push(data['result']);
    }

    // alert(JSON.stringify(data['result'])); 
  });
}

getFormFields() {
  this.histservice.AddServicesForm().subscribe(data => {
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
    debugger;
    this.formData = new FormData();
    let obj = {
      'fee': data.fee,
      'duration': data.duration,
      'bonus': data.bonus,
      'suitedFor':data.suitedFor,
      'categories':data.categories,
      'serviceOptions':data.serviceOptions,
      'Branch':data.Branch,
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
    this.histservice.submitServicesForm(this.formData).subscribe(response => {
      alert(response.msg);
      this.api.onFirstComponentButtonClick();
    // ApiService.sendClickEvent();
    //   let myCompOneObj = new ServicesComponent();
    //   this.data = myCompOneObj.myFunctionOne();
      // this.childProperty;
      // this.getFormFields();

      // if (this.closebutton) {
      //   this.closebutton.nativeElement.click();
      // }
    });
  }



}
