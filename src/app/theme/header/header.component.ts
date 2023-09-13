import { Component, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from 'src/app/common/services/api.service';
import { historyService } from 'src/app/common/services/history.service';
import { LoginService } from 'src/app/common/services/login.service';
import { MenuService } from 'src/app/common/services/menu.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  notifications: any [] = [];
  public forms2:any;
  SelectedValue;
  selectBranch;
  selectBranchLogIn;
  selectBranchName;
  username;
  submitted3=false
  showSpinner=false;
  @ViewChild('closebutton') closebutton;

  constructor(private menuService: MenuService,
    private loginService:LoginService,
    private toast: NgToastService,private router: Router,

   private histservice:historyService) { }
   form3 = new FormGroup({
    OldPassword: new FormControl('',Validators.required),
    NewPassword: new FormControl('',Validators.required),
    ConfirmPassword: new FormControl('',Validators.required),
  });

  ngOnInit() {
    this.username = localStorage.getItem('headerUsername');
    // this.selectBranchName=
    this.getBranch();

    ApiService.broadcastSubject.subscribe(data => {
      this.getAllBroadcasts();
    });

    this.getAllBroadcasts();
    // this.getBranch();
  }
  closePopUp() {
    if (this.closebutton) {
      this.closebutton.nativeElement.click();
    }
  }

  signOut(){
    // localStorage.removeItem('AuthToken');
    localStorage.clear();
    this.router.navigate(['/']);
  }
  changePassword(data){
    
    this.submitted3=true
if(this.form3.valid){
  if(data.NewPassword==data.ConfirmPassword){
    this.showSpinner=true
  this.loginService.changePassword(data).subscribe(response=>{
    if(response.hasOwnProperty('msg')){

      this.closePopUp()
      this.form3.reset()
      this.submitted3=false
      this.toast.success({
        detail: 'Success',
        summary: response['msg'],
        duration: ApiService.PopupTimeout,
      });
    }else if(response.hasOwnProperty('err')){
      this.toast.error({
        detail: 'Error Message',
        summary: response['err'],
        duration: ApiService.PopupTimeout,
      });
    }
    this.showSpinner=false

  })}
  else{
    this.toast.error({
      detail: 'Error Message',
      summary:"Password & confirm password does not match",
      duration: ApiService.PopupTimeout,
    });
  }
}
  }


  getBranch(){
    this.histservice.getAllBranchDtl().subscribe(data=>{
      
      this.forms2=(data['result']);
      this.selectBranch = JSON.parse(localStorage.getItem('branchDetails'));
      this.selectBranchLogIn = JSON.parse(localStorage.getItem('branchId'));
      if(this.selectBranchLogIn != undefined ||this.selectBranchLogIn !='' || this.selectBranchLogIn !=null){
        this.selectBranchName = this.forms2.filter(a =>
          this.selectBranchLogIn === a.key
        );  
        this.selectBranchName=this.selectBranchName[0]['label'];
          }else{
        this.selectBranchName = this.forms2.filter(a =>
          this.selectBranch.key === a.key && this.selectBranch.label === a.label
        );
        this.selectBranchName=this.selectBranchName[0]['label'];
      }
     
      // this.selectBranchName = this.forms2.filter(a =>
      //     this.selectBranchLogIn === a.key
      //   );
        
    });

  }

  getAllBroadcasts(){
    this.menuService.getBroadcastNotify().subscribe(response => {
      this.notifications = response['result'].reverse();
    });
    // this.notifications = [
    //   {
    //     title: 'List group item heading',
    //     message: 'Some placeholder content in a paragraph.',
    //     time: 'now'
    //   },
    //   {
    //     title: 'Another title here',
    //     message: 'Some placeholder content in a paragraph that goes a little longer so it wraps to a new line.',
    //     time: '3d'
    //   },
    //   {
    //     title: 'Third heading',
    //     message: 'Some placeholder content in a paragraph.',
    //     time: '1w'
    //   },
    // ];
  }


  onOptionsSelected(){

    let branchId = this.SelectedValue.key;
    let branchName = this.SelectedValue.label;
    localStorage.removeItem('branchId');
    localStorage.setItem('branchId',JSON.stringify(branchId));
    localStorage.setItem('branchName',JSON.stringify(branchName));
    let userId= JSON.parse(localStorage.getItem('userId'));
    let obj={}
    obj['userId']=userId
    obj['branchId']=branchId
    this.histservice.chooseBranch(obj).subscribe(data=>{
      window.location.reload()
      // this.ItemsArray = data['result'];
    });
  }



}
