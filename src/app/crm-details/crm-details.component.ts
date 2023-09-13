import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { CRMService } from '../common/services/crm.service';
import { DoctorService } from '../common/services/doctor.service';
import { historyService } from '../common/services/history.service';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { ChangeEvent } from '@ckeditor/ckeditor5-angular/ckeditor.component';
import CKEditorInspector from '@ckeditor/ckeditor5-inspector';
import { MediaEmbed } from '@ckeditor/ckeditor5-media-embed';

@Component({
  selector: 'app-crm-details',
  templateUrl: './crm-details.component.html',
  styleUrls: ['./crm-details.component.scss'],
})
export class CrmDetailsComponent implements OnInit {
  MenuItem: any[] = [];
  fields: any[] = [];
  forms: any[] = [];
  columnData: any[] = [];
  rowData: any[] = [];
  columnData2: any[] = [];
  rowData2: any[] = [];
  submitButtonTitle = 'Submit';
  id: number;
  showSpinner = false;
  formData :any
  @ViewChild('closebutton') closebutton;
  @ViewChild('closebutton1') closebutton1;
  @ViewChild('closebutton2') closebutton2;
  myFiles: any[]=[];
  visitId: any;
  form3:FormGroup
  myFiles2: any[] = [];
  myFiles3: any[] = [];
  form2:FormGroup;
  formData2: any;
  formData3=new FormData();
  editor = ClassicEditor;
  data: any = `<p>Hello, world!</p>`;

  constructor(private histService: historyService, private crmService: CRMService, private obj_DoctorService: DoctorService,
    private histservice:historyService,
    private router: Router, private toast: NgToastService, private fb:FormBuilder) {
      this.form3=this.fb.group({
        title:new FormControl(''),
        thumbnail:new FormControl(''),
        description: new FormControl('')
      })
      this.form2=new FormGroup({
        file:new FormControl('')
      })
    }

  ngOnInit(): void {
    debugger;
    let tokn = localStorage.getItem('AuthToken');
    if (tokn == null) {
      this.router.navigate(['/']);
    }
    else {
      this.showSpinner = true;
      this.userRightsData();

      this.getMenuItems();
      this.getDashboardItems();
      this.getBroadcastForm();
      this.getBroadcastDetails();
      this.getArticleDetails()
    }

  }

  getMenuItems() {
    this.MenuItem = [
      {
        "type": "button ",
        "label": "Dashboard",
        "target": "v-pills-dashboard",
        "MenuID": "v-pills-dashboard-tab",
        "path": ""
      },
      {
        "type": "button ",
        "label": "Broadcast",
        "target": "v-pills-broadcast",
        "MenuID": "v-pills-broadcast-tab",
        "path": ""
      },
      {
        "type": "button ",
        "label": "Analytics",
        "target": "v-pills-analytics",
        "MenuID": "v-pills-analytics-tab",
        "path": ""
      },
      {
        "type": "button ",
        "label": "Articles",
        "target": "v-pills-articals",
        "MenuID": "v-pills-articals-tab",
        "path": ""
      }
    ]
    // this.crmService.getCRMMenu().subscribe((response) => {
    //   this.MenuItem = response['result'];
    // });
  }

  getBroadcastDetails() {
    this.crmService.getBroadcastDetails().subscribe((response) => {
      this.columnData = Object.keys(response['result'][0]);
      this.columnData.splice(0, 1);
      this.rowData = response['result'];
    });
  }
  getArticleDetails() {
    this.crmService.getAllArticles().subscribe((response) => {
      this.columnData2 = Object.keys(response['result'][0]);
      this.columnData2.splice(0, 1);
      this.rowData2 = response['result'];
    });
  }

  getDashboardItems() {

    this.crmService.crmdashboardcard().subscribe((response) => {
      this.showSpinner = false;
      this.fields = response['result'];
    });
  }

  getBroadcastForm() {

    this.crmService.AddBrodcastForm().subscribe((response) => {
      this.submitButtonTitle = 'Submit';
      this.forms = [];
      this.forms.push(response['result']);
    });
  }
  getArticalsForm(){

  }
  secondFileChange(event:any){
    let fileFormate = '';
    let fileformat = ['csv','xls', 'xlsx','pdf','jpg','jpeg','gif'];
    for (var i = 0; i < event.target.files.length; i++) {
      fileFormate = event.target.files[i].name.split('.')[1];
      if (fileformat.includes(fileFormate)) {
        this.myFiles2.push(<File>(event.target as HTMLInputElement).files[i]);
      }
    }
  }
   submit(data){
    this.formData2 = new FormData();
    for (var i = 0; i < this.myFiles2.length; i++) {
      this.formData2.append("files[]", this.myFiles2[i],this.myFiles2[i].name);
    }
    this.histService.submitDSMVASDCriteriass(this.formData2).subscribe(response => {
      if(response.msg){
        this.toast.success({detail:"Success",summary:response.msg,duration:ApiService.PopupTimeout});
      } else{
        this.toast.error({detail:"Error Message",summary:response.err,duration:ApiService.PopupTimeout});
      }
      ApiService.closeModal11.next('1')

    });
  }

submitForm() {
  debugger;
    console.log(this.formData);
  }
  onFileSelected(event: any) {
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
  BroadcastFileSelected(event: any) {
    if (event.target.files) {
      let fileFormate = '';
      let fileformat = ['csv', 'xls', 'xlsx', 'pdf', 'jpg', 'jpeg', 'gif','png'];
      for (var i = 0; i < event.target.files.length; i++) {
        // fileFormate = event.target.files[i].name.split('.')[1];
        let lastIndex = event.target.files[i].name.lastIndexOf('.');
        fileFormate = event.target.files[i].name.substring((lastIndex + 1), event.target.files[i].name.length);
        if (fileformat.includes(fileFormate)) {
          this.myFiles3.push(<File>(event.target as HTMLInputElement).files[i]);
        }
      }
    }
  }
  rightsData;
  rightsDataView;
  rightsDataAdd;
  rightsDataDelete;
  rightsDataActive;
  rightsDataEdit;
  notRights;
  userRightsData() {
    let pageUrl;
    pageUrl = this.router.url.split('/');
    pageUrl = pageUrl[2];
    let obj = {};
    obj['pageUrl'] = pageUrl;
    this.obj_DoctorService.userRightsData(obj).subscribe((response) => {
      this.showSpinner = false;

      this.rightsData = response['result'];
      this.rightsDataView = response['result'][0]['Assign'];
      this.rightsDataAdd = response['result'][1]['Assign'];
      this.rightsDataEdit = response['result'][2]['Assign'];
      this.rightsDataDelete = response['result'][3]['Assign'];
      this.rightsDataActive = response['result'][4]['Assign'];

      if (this.rightsDataView == false && this.rightsDataAdd == false
        && this.rightsDataDelete == false && this.rightsDataActive == false && this.rightsDataEdit == false) {
        this.notRights = 'You are not allowed to this page';
      }
    });
  }


  getEditBroadcastForm(id: number) {

    this.crmService.EditBrodcastForm(id).subscribe((response) => {
      this.submitButtonTitle = 'Update';
      this.id = id;
      this.forms = [];
      this.forms.push(response['result']);
      // this.getBroadcastForm();
    });
  }

  SubmitData(data) {


    // this.formData = new FormData();
    // if (this.PID != null && this.PID != undefined && this.PID != "") {
    this.formData3.append('msg',data.msg);
    // this.formData.append('description',this.formData.description);
    // this.formData.append('pastmedications',data.pastmedications);
    // this.formData.append('Id',this.visitId ==undefined ? '': this.visitId);
    if(this.myFiles3.length > 0){
      for (var i = 0; i < this.myFiles3.length; i++) {
        this.formData3.append("files[]", this.myFiles3[i], this.myFiles3[i].name);
      }
    } else {
      this.forms;
      this.formData3.append("files[]", '','');
    }
    if (this.submitButtonTitle == 'Update') {

      data['ID'] = this.id;

      this.crmService.submitBrodcastForms(this.formData3).subscribe((response) => {

        if (response.hasOwnProperty('msg')) {
          this.toast.success({
            detail: 'Success',
            summary: response['msg'],
            duration: ApiService.PopupTimeout,
          });
        } else if (response.hasOwnProperty('err')) {
          this.toast.error({
            detail: 'Error Message',
            summary: response['err'],
            duration: ApiService.PopupTimeout,
          });
        }
        this.closePoup2();
        // ApiService.closeModal11.next('1')
        this.getBroadcastDetails();
        ApiService.broadcastSubject.next('');
      });
    } else {
      this.crmService.submitBrodcastForms(this.formData3).subscribe((response) => {

        if (response.hasOwnProperty('msg')) {
          this.toast.success({
            detail: 'Success',
            summary: response['msg'],
            duration: ApiService.PopupTimeout,
          });
        } else if (response.hasOwnProperty('err')) {
          this.toast.error({
            detail: 'Error Message',
            summary: response['err'],
            duration: ApiService.PopupTimeout,
          });
        }
        this.closePoup();
        // ApiService.closeModal11.next('1')
        this.getBroadcastDetails();
        ApiService.broadcastSubject.next('');
      });
    }
  }


  SubmitData2(data) {
  debugger;
    let input = {
      'title': data.title,
      'description': data.description,
    }
    this.formData = new FormData();
    this.formData.append('data',JSON.stringify(input));
    if(this.myFiles.length > 0){
      for (var i = 0; i < this.myFiles.length; i++) {
        this.formData.append("files[]", this.myFiles[i], this.myFiles[i].name);
      }
    } else {
      this.forms;
      this.formData.append("files[]", '','');
    }

    this.histservice.submitArticles(this.formData).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        this.form3.reset()
        this.myFiles=[]
        this.getArticleDetails()
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
      this.closePoup2();
    });
    // this.histservice.submitServicesForm(this.formData).subscribe(response => {
    //   if(response.hasOwnProperty('msg')){
    //     this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
    //   } else if(response.hasOwnProperty('err')){
    //     this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
    //   }
    //   document.getElementById('closebuttonl').click();

    // });
    // }
    // else{
    //   if (this.PID != null && this.PID != undefined && this.PID != "") {
    //     this.formData.append('PID',this.PID);
    //   }
    //   else {
    //     this.formData.append('PID',"1");
    //   }

    //   this.formData.append('pastinvestigations',data.pastinvestigations);
    //   this.formData.append('pasttreatments',data.pasttreatments);
    //   this.formData.append('pastmedications',data.pastmedications);
    //   for (var i = 0; i < this.myFiles.length; i++) {
    //     this.formData.append("files[]", this.myFiles[i],this.myFiles[i].name);
    //   }
    //   this.histservice.submitPastHistoryForm(this.formData).subscribe(response => {
    //     if(response.hasOwnProperty('msg')){
    //       this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
    //     } else if(response.hasOwnProperty('err')){
    //       this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
    //     }
    //     document.getElementById('closebuttonl').click();
    //   });
    // }
  }




  deleteBroadcast(clinicId: any) {
    try {
      if (confirm('Are you sure to delete this?')) {
        this.crmService.deleteBroadcast(clinicId).subscribe((response) => {
          if (response.hasOwnProperty('msg')) {
            this.toast.success({
              detail: 'Success',
              summary: response['msg'],
              duration: ApiService.PopupTimeout,
            });
          } else if (response.hasOwnProperty('err')) {
            this.toast.error({
              detail: 'Error Message',
              summary: response['err'],
              duration: ApiService.PopupTimeout,
            });
          }
          this.getBroadcastDetails();
          ApiService.broadcastSubject.next('');
        });
      }
    } catch (e) { }
  }
  deleteArticle(clinicId: any) {
    try {
      if (confirm('Are you sure to delete this?')) {
        this.crmService.deleteArticle(clinicId).subscribe((response) => {
          if (response.hasOwnProperty('msg')) {
            this.toast.success({
              detail: 'Success',
              summary: response['msg'],
              duration: ApiService.PopupTimeout,
            });
          } else if (response.hasOwnProperty('err')) {
            this.toast.error({
              detail: 'Error Message',
              summary: response['err'],
              duration: ApiService.PopupTimeout,
            });
          }
          this.getArticleDetails();
        });
      }
    } catch (e) { }
  }
  // openModal(headerName, id) {
  //   ApiService.promotionEdit.next(id);
  //   this.headerName = headerName;
  //   this.AdBannerCom.loadComponent(headerName);
  // }

  closePoup() {
    if (this.closebutton) {
      this.closebutton.nativeElement.click();
    }
  }
  closePoup2() {
    if (this.closebutton) {
      this.closebutton1.nativeElement.click();
    }
  }
  closePoup3() {
    if (this.closebutton2) {
      this.closebutton2.nativeElement.click();
    }
  }
}
