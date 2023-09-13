import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { DoctorService } from '../common/services/doctor.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-doctor-about',
  templateUrl: './doctor-about.component.html',
  styleUrls: ['./doctor-about.component.scss']
})
export class DoctorAboutComponent implements OnInit {
public forms:FormGroup
public imageSrc: any;
ProfilePic;
API_URL
public myFiles: any[]=[];
public form: any[]=[];
formData = new FormData();
  Id: any;

  constructor(private fb:FormBuilder,private histservice: historyService,private toast:NgToastService,
    private doctorservice:DoctorService) {
    this.forms=this.fb.group({
      image: new  FormControl(''),
      memberID:  new FormControl(''),
      fullName:  new FormControl(''),
      countryCode:  new FormControl(91),
      mobile:  new FormControl(''),
      email:  new FormControl(''),
      speciality:  new FormControl(''),
      medicalDegree:  new FormControl(''),
      councilRegistration:  new FormControl(''),
      practicingSince:  new FormControl(''),
      medicalExpertise:  new FormControl(''),
      awardsRecognition:  new FormControl(''),
      language:  new FormControl(''),
      hospitalAffiliation:  new FormControl(''),
    })
   }

  ngOnInit(): void {
    this.API_URL=ApiService.API_URL
    this.getData();
  }
  // onFileChange2(event: any) {
  //   // 
  //   const reader = new FileReader();

  //   if(event.target.files && event.target.files.length) {
  //     const [file] = event.target.files;
  //     reader.readAsDataURL(file);

  //     reader.onload = () => {

  //       this.imageSrc=(reader.result as string) ;

  //       this.form.patchValue({
  //         image: reader.result
  //       });

  //     };

  //   }
  // }
  onFileChange(event: any) {
    const reader = new FileReader();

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
        const [file] = event.target.files;
        reader.readAsDataURL(file);

        reader.onload = () => {

          this.imageSrc=(reader.result as string) ;

        };

      }
    }
  }
  getData(){
    this.doctorservice.getDoctorProfile().subscribe(data=>{
      this.form.push(data['result'])
      let  memberID=data['result'][0].MemberId;
      this.Id=data['result'][0].ID
      let  fullName = data['result'][0].Name
      let  mobile = data['result'][0].Phone
      let  email = data['result'][0].Email
      let  speciality = data['result'][0].speciality
      let  medicalDegree = data['result'][0].Degree
      let  councilRegistration = data['result'][0].Registration
      let  practicingSince = data['result'][0].PracticingSince
      let  medicalExpertise = data['result'][0].MedicalExpertise
      let  awardsRecognition = data['result'][0].AwardRecognitions
      let  language = data['result'][0].Languages
      let  hospitalAffiliation = data['result'][0].HospitalAffiliation
      this.ProfilePic = data['result'][0].ProfilePic
      this.forms.patchValue({
        fullName:fullName,
        mobile:mobile,
        email:email,
        speciality:speciality,
        medicalDegree:medicalDegree,
        councilRegistration:councilRegistration,
        practicingSince:practicingSince,
        medicalExpertise:medicalExpertise,
        awardsRecognition:awardsRecognition,
        language:language,
        hospitalAffiliation:hospitalAffiliation,
        memberID:memberID
      })
    })
  }

  submit(data){
   let input={
      memberID:data.memberID,
      fullName:data.fullName,
      countryCode:data.countryCode,
      mobile: data.mobile,
      email:data.email,
      speciality:data.speciality,
      medicalDegree:data.medicalDegree,
      councilRegistration:data.councilRegistration,
      practicingSince:data.practicingSince,
      medicalExpertise:data.medicalExpertise,
      awardsRecognition:data.awardsRecognition,
      language:data.language,
      hospitalAffiliation:data.hospitalAffiliation,
      Id:''
    }
    input['Id']=this.Id;
    this.formData.append('data', JSON.stringify(input));
        if(this.myFiles.length > 0){
          for (var i = 0; i < this.myFiles.length; i++) {
            this.formData.append("file", this.myFiles[i], this.myFiles[i].name);
          }
        }
        //  else {
        //   this.forms;
        //   this.formData.append("file", '','');
        // }
        this.doctorservice.addDoctorProfile(this.formData).subscribe(response => {
          if(response.hasOwnProperty('msg')){
            this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
          } else if(response.hasOwnProperty('err')){
            this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
          }
        //  this.formData.forEach((data,input)=>{
        //   console.log(data, input);
        //   // console.log(this.formData);
        // });
        // alert(value)
        });
  }

}
