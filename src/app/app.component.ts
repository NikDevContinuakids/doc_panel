import { HttpClient } from '@angular/common/http';
import { Component, Renderer2 } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  constructor(private http: HttpClient,private router: Router,private renderer: Renderer2){}
  ngAfterViewInit() {
  // ngOnInit() {
    
    let loader = this.renderer.selectRootElement('#loader');
    this.renderer.setStyle(loader, 'display', 'none');
  }
  // ngOnInit() {
  //   this.getData();
  //   this.router.navigate([''])
  // }
  getData()
  {
    // this.http.get('http://127.0.0.1:5001/insert', {}).subscribe(data => {
    this.http.get('https://portal-api.continuakids.com/route').subscribe(data => {
    });
  }
}

// latest ip
// http://3.111.190.80:8081/


// latest
// http://ec2-3-111-190-80.ap-south-1.compute.amazonaws.com:8081/







// http://ec2-3-108-55-158.ap-south-1.compute.amazonaws.com:8081/
