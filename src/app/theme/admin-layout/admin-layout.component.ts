import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-layout',
  templateUrl: './admin-layout.component.html',
  styleUrls: ['./admin-layout.component.scss']
})
export class AdminLayoutComponent implements OnInit {
  tokenAvailable=true
  constructor(private location:Location,private router:Router) { }

  ngOnInit() {
    let tokn = localStorage.getItem('AuthToken');
    if(tokn==null){
      this.tokenAvailable=false
      this.router.navigate(['/']);
    }
  }
  // goBack(){
  //   this.location.back();
  // }
}
