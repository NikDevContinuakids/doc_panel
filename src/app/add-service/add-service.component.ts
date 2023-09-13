import { JsonpClientBackend } from '@angular/common/http';
import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdService } from '../common/dynamic-contents-files/ad.service';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';
import { ServicesComponent } from '../services/services.component';

@Component({
  selector: 'app-add-service',
  templateUrl: './add-service.component.html',
  styleUrls: ['./add-service.component.scss']
})
export class AddServiceComponent implements OnInit {
  @Input() childProperty: string;

  public forms: any[] = [];
  public PreTreatmentForms: any[] = [];
  public PostTreatmentForms: any[] = [];
  public videoForms: any[] = [];
  public form: FormGroup;
  public form2: FormGroup;
  public formPost: FormGroup;
  public formdata: FormGroup;
  public formdata2: FormGroup;
  public formGlobal: FormGroup;

  submitButtonTitle: string;
  formData = new FormData();
  data: any;
  columnData :any[] = [];
  rowData :any[] = [];
  Id: string;
  title: string;
 public myFiles: any[] = [];
  myFiles2: any[] = [];
  public forms4: any[]=[];
  splits:any;
  test: any;
  about: any;
  // formData: FormData;
  fields: any;
  forms5: any;
  public submitted = false;
  // formGlobal: FormGroup;
  // public test: any =  this.myFiles[0]['name'];




  constructor( private histservice: historyService,private adService: AdService,
    private route: ActivatedRoute,
    private api: ApiService,
    private toast: NgToastService,
    private fb: FormBuilder,
    private router: Router) {




  // this.formGlobal = this.fb.group({
  //   name: [],
  //   PreTreatmentForm: this.fb.array([
  //   this.fb.control(null)
  //   ])
  // });
  // this.formGlobal = this.fb.group({
  //   name2: [],
  //   PostTreatmentForm: this.fb.array([
  //   this.fb.control(null)
  //   ])
  // })

//   this.formGlobal = this.fb.group({

//  });
//    this.formGlobal = this.fb.group({
//   name: [],
//   PreTreatmentForm: this.fb.array([
//   this.fb.control(null)
//   ]),
//   PostTreatmentForm: this.fb.array([
//     this.fb.control(null)
//     ])
// });
// this.formGlobal = this.fb.group({
//   name: [],
//   PostTreatmentForm: this.fb.array([
//   this.fb.control(null)
//   ])
// });
}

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


  //  if(!this.Id){
  //   // this.aboutgetFormFields();
  //    this.title='Add Service';
  //    this.submitButtonTitle = 'Submit';
  //  } else {
  //   this.title = 'Edit Service';
  //   this.submitButtonTitle = 'Update';
  //   this.aboutEditData(this.Id);
  //  }

   ApiService.preTreatmentEdit.subscribe((data: string) => {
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
   this.PreTreatmentGetFormFields();
   this.title='Add Service';
   this.submitButtonTitle = 'Submit';
 } else {
  this.title = 'Edit Service';
  this.submitButtonTitle = 'Update';
  this.PreTreatmentEditData(this.Id);
 }

 this.postTreatmentGetFormFields();
 this.getBranch();
this.ServiceNames();

//  this.formGlobal = this.fb.group({
//   filectrl : new FormControl(null,Validators.required),
// Branch: new  FormControl(null,Validators.required),
// fee:new FormControl(null,Validators.required),
// duration:new FormControl(null,Validators.required),
// bonus:new FormControl(null,Validators.required),
// suitedFor:new FormControl(null,Validators.required),
// categories:new FormControl(null,Validators.required),
// serviceOptions:new FormControl(null,Validators.required),
// image : new FormControl(),
// video : new FormControl(),
//   PreTreatmentForm: this.fb.array([
//     this.fb.control(null)
//   ]),
//   PostTreatmentForm: this.fb.array([
//       this.fb.control(null)
//       ])
// })

//  this.formGlobal = new FormGroup({
//   form: new FormGroup ({
//     filectrl : new FormControl(null,Validators.required),
//     Branch: new  FormControl(null,Validators.required),
//     fee:new FormControl(null,Validators.required),
//     duration:new FormControl(null,Validators.required),
//     bonus:new FormControl(null,Validators.required),
//     suitedFor:new FormControl(null,Validators.required),
//     categories:new FormControl(null,Validators.required),
//     serviceOptions:new FormControl(null,Validators.required)

//   })
//  });
//  this.form= new FormGroup ({
//   filectrl : new FormControl(null,Validators.required),
//   Branch: new  FormControl(null,Validators.required),
//   fee:new FormControl(null,Validators.required),
//   duration:new FormControl(null,Validators.required),
//   bonus:new FormControl(null,Validators.required),
//   suitedFor:new FormControl(null,Validators.required),
//   categories:new FormControl(null,Validators.required),
//   serviceOptions:new FormControl(null,Validators.required)

// });


//  this.formdata= new FormGroup ({
//   video : new FormControl()
// });
this.VideosGetFormFields();

// this.formdata2= new FormGroup ({
//   image : new FormControl()
// });

// this.formGlobal = new FormGroup ({
  // filectrl : new FormControl(null,Validators.required),
  // Branch: new  FormControl(null,Validators.required),
  // fee:new FormControl(null,Validators.required),
  // duration:new FormControl(null,Validators.required),
  // bonus:new FormControl(null,Validators.required),
  // suitedFor:new FormControl(null,Validators.required),
  // categories:new FormControl(null,Validators.required),
  // serviceOptions:new FormControl(null,Validators.required),
  // image : new FormControl(),
  // video : new FormControl(),

// })

this.formGlobal = this.fb.group({
  filectrl : new FormControl(null,Validators.required),
serviceId: new  FormControl(null,Validators.required),
fee:new FormControl(null,[Validators.required,Validators.pattern('[0-9,.]{1,10}')]),
duration:new FormControl(null,[Validators.required,Validators.pattern('[0-9]{1,10}')]),
bonus:new FormControl(null,Validators.pattern('[0-9,.]{1,10}')),
suitedFor:new FormControl(null),
categories:new FormControl(null),
serviceOptions:new FormControl(null),
PreTreatmentForm: this.fb.array([
  this.fb.control(null)
]),
PostTreatmentForm: this.fb.array([
    this.fb.control(null)
    ]),
image : new FormControl(),
video : new FormControl(),

})

  }

  getBranch(){
    this.histservice.getAllBranchDtl().subscribe(data=>{
      this.forms4=(data['result']);
    });
  }

  ServiceNames(){
    this.histservice.ServiceNames().subscribe(data=>{
      this.forms5=(data['result']);
    });
  }



  aboutEditData(Id){
    this.histservice.EditServicesForm(Id).subscribe(data => {
      if (data.hasOwnProperty('result')) {
        this.forms = [];
        this.forms.push(data['result']);
      }

      // alert(JSON.stringify(data['result']));
    });
  }

  PreTreatmentEditData(Id){
    this.histservice.EditservicePreTreatmentForm(Id).subscribe(data => {
      if (data.hasOwnProperty('result')) {
        this.PreTreatmentForms = [];
        this.PreTreatmentForms.push(data['result']);
      }

      // alert(JSON.stringify(data['result']));
    });
  }


  aboutgetFormFields() {
    this.histservice.AddServicesForm().subscribe(data => {
      if (data.hasOwnProperty('result')) {
        this.forms = [];
        this.forms.push(data['result']);
      } else if (data.hasOwnProperty('err')) {

      }
      // alert(JSON.stringify(data['result']));
    });
  }

  PreTreatmentGetFormFields() {
    this.histservice.AddservicePreTreatmentForm().subscribe(data => {
      if (data.hasOwnProperty('result')) {
        this.PreTreatmentForms = [];
        this.PreTreatmentForms.push(data['result']);
      } else if (data.hasOwnProperty('err')) {

      }
    });
  }

  postTreatmentGetFormFields() {
    this.histservice.AddservicePostTreatmentForm().subscribe(data => {
      this.PostTreatmentForms.push(data['result']);
      // alert(JSON.stringify(data['result']));
    });
  }

  VideosGetFormFields() {
    this.histservice.AddServicePackageVideoLink().subscribe(data => {
      this.videoForms.push(data['result']);
      // alert(JSON.stringify(data['result']));
    });
  }




  addForm(): void {
    (this.formGlobal.get('PreTreatmentForm') as FormArray).push(
      this.fb.control(null)
    );
  }

  removeForm(index) {
    (this.formGlobal.get('PreTreatmentForm') as FormArray).removeAt(index);
  }

  getPreTreatmentFormControls(): AbstractControl[] {
    return (<FormArray> this.formGlobal.get('PreTreatmentForm')).controls
  }

  addPostForm(): void {
    (this.formGlobal.get('PostTreatmentForm') as FormArray).push(
      this.fb.control(null)
    );
  }

  removePostForm(index) {
    (this.formGlobal.get('PostTreatmentForm') as FormArray).removeAt(index);
  }
  getPostTreatmentFormControls(): AbstractControl[] {
    return (<FormArray> this.formGlobal.get('PostTreatmentForm')).controls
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


    uploadFile2(fakepath){
      this.splits =fakepath.split('fakepath\\');
      this.splits = this.splits[1]
     // alert(this.splits);
    }


    uploadFile(event: any) {
      if (event.target.files) {
        let fileFormate = '';
        // let fileFormate =   '.' + item.file.name.split('.').pop();


        let fileformat = ['csv', 'xls', 'xlsx', 'pdf', 'jpg', 'jpeg', 'gif', 'png'];
        for (var i = 0; i < event.target.files.length; i++) {
          // fileFormate = event.target.files[i].name.split('.')[1];
          // fileFormate =   '.' +  event.target.files[i].file.name.split('.').pop();

          let lastIndex = event.target.files[i].name.lastIndexOf('.');
          // fileFormate = event.target.files[i].name.substring((lastIndex + 1), event.target.files[i].name.length);
          fileFormate = event.target.files[i].name.substring((lastIndex + 1), event.target.files[i].name.length);

          // fileFormate= event.target.files[i].name.replace("C:\\fakepath\\", "");

          if (fileformat.includes(fileFormate)) {
            this.myFiles.push(<File>(event.target as HTMLInputElement).files[i]);
          }
          JSON.stringify(this.myFiles)
        }

        //  this.test = this.myFiles[0]['name'];
        // console.log(this.test);
      }
    }
  // test(test: any) {
  //   throw new Error('Method not implemented.');
  // }





  dataURItoBlob(dataURI) {
    const byteString = window.atob(dataURI);
    const arrayBuffer = new ArrayBuffer(byteString.length);
    const int8Array = new Uint8Array(arrayBuffer);
    for (let i = 0; i < byteString.length; i++) {
      int8Array[i] = byteString.charCodeAt(i);
    }
    const blob = new Blob([int8Array], { type : 'xlsx'});
    return blob;
 }

//  submitData(event:Event){
//   event.preventDefault();
//   event.stopPropagation();
//   
//   if (this.formGlobal.valid) {
//     // this.fields.forEach(data => {
//     //   if (data.type == "checkbox") {
//     //     let checkBoxValues = this.form.value[data.formControlName];
//     //     let obj = {};
//     //     data.options.forEach((element, index) => {
//     //       if (checkBoxValues[index])
//     //         obj[element.key] = checkBoxValues[index];
//     //     });
//     //     this.form.value[data.formControlName] = obj;
//     //   }
//     // });
//     // this.SubmitData(this.formGlobal.value);
//     // this.submitted = false;
//   }
//  }

  // submitData(event: Event) {
  //   event.preventDefault();
  //   event.stopPropagation();
  //   
  //   this.submitted = true;
  //   if (this.form.valid) {
  //     this.fields.forEach(data => {
  //       if (data.type == "checkbox") {
  //         let checkBoxValues = this.form.value[data.formControlName];
  //         let obj = {};
  //         data.options.forEach((element, index) => {
  //           if (checkBoxValues[index])
  //             obj[element.key] = checkBoxValues[index];
  //         });
  //         this.form.value[data.formControlName] = obj;
  //       }
  //     });
  //     this.onSubmit.emit(this.form.value);
  //     this.submitted = false;
  //   }
  // SubmitData(event: Event){
  //   event.preventDefault();
  //   event.stopPropagation();
  //       if (this.form.valid && this.form2.valid && this.formPost.valid && this.formdata2.valid && this.formdata.valid){

  //   // this.submitData(this.data).emit(this.form.value);
  //       }
  // }

  SubmitData(data){
    
    this.submitted = true;
    // if(this.formGlobal.controls['filectrl'].errors){
    //   alert('Add file')
    // }
    // event.preventDefault();
    // event.stopPropagation();
    // this.submitted = true;




      // this.fields.forEach(data => {
      //   if (data.type == "checkbox") {
      //     let checkBoxValues = this.form.value[data.formControlName];
      //     let obj = {};
      //     data.options.forEach((element, index) => {
      //       if (checkBoxValues[index])
      //         obj[element.key] = checkBoxValues[index];
      //     });
      //     this.form.value[data.formControlName] = obj;
      //   }
      // });
    // const formData = new FormData();

          let input = {
            'serviceId': data.serviceId,
            'fee': data.fee,
            'duration': data.duration,
            'bonus': data.bonus,
            'suitedFor': data.suitedFor,
            'categories': data.categories,
            'serviceOptions': data.serviceOptions,
            'PreTreatmentForm':data.PreTreatmentForm,
            'PostTreatmentForm':data.PostTreatmentForm,
            // 'image':JSON.stringify(data.image),
            'video':data.video,
            'ID':''

          }

        // let PreTreatment = {
        //   PreTreatment:    this.formGlobal.get('PreTreatmentForm').value
        //  };

        //  let PostTreatment = {
        //   PostTreatment:    this.formGlobal.get('PostTreatmentForm').value
        //  };

        //  let image = {
        //   image:    this.formGlobal.get('image').value
        //  };

        //  let videos = {
        //   video:    this.formGlobal.get('video').value
        //  };

    // let input = {
    //   about:about,
    //   preTreatment: PreTreatment,
    //   PostTreatment:PostTreatment,
    //   image:image,
    //   videos:videos,
    //   ID:''
    // }

    if (this.Id)
    input["ID"] =this.Id;

    this.formData.append('data', JSON.stringify(input));
    console.log(this.formData)
    // this.formData.forEach((data,input)=>{
    //   console.log(data, input)});
    //       this.formData.values(input);
    // this.formData.forEach((data,obj)=>{
    //   console.log(data, obj)});    // this.FormData.append('data', JSON.stringify(PreTreatment));
    // this.FormData.append('data', JSON.stringify(PostTreatment));
    // this.FormData.append('data', JSON.stringify(image));
    // this.FormData.append('data', JSON.stringify(videos));

    if(this.myFiles.length > 0){
      for (var i = 0; i < this.myFiles.length; i++) {
        this.formData.append("files[]", this.myFiles[i], this.myFiles[i].name);
      }
    } else {
      this.forms;
      this.formData.append("files[]", '','');
    }
    // this.formData.forEach((data,input)=>{
    //   // console.log(input);
    //   // console.log(data);
    //   this.formData = data;
    //   console.log(this.formData);
    // });
   // this.formData = data;
   console.log(this.formData);
    // this.formData = input;
    // console.log(this.formData);
    this.histservice.submitServicesForm(this.formData).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }      ApiService.closeModal2.next('1');
    //  this.formData.forEach((data,input)=>{
    //   console.log(data, input);
    //   // console.log(this.formData);
    // });
    // alert(value)
    });

}


}

// function SubmitData() {
//   throw new Error('Function not implemented.');
// }

