import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { catchError } from 'rxjs/operators';
import { MenuService } from "./menu.service";

@Injectable({
  providedIn: 'root'
})

export class StartupService {
  private options;
  constructor(
    private http: HttpClient,
    private menuService: MenuService,
  ){}

  load(): Promise<any> {
    this.options = { headers: this.configHeaders() };

    return new Promise<void> ((resolve, reject) => {
      this.http.get('http://127.0.0.1:5000/getMenuItems', this.options).pipe(
      // this.http.get('assets/data/menu.json', this.options).pipe(
        catchError(res => {
          resolve();
          return res;
        })
      ).subscribe(
        (res: any) => {
          // this.menuService.set(res.menu);
          this.menuService.set(res['result']);
        },
        () => {},
        () => {
          resolve();
        }
      );
    });
  }

  public configHeaders(): HttpHeaders {
    const headers = new HttpHeaders({
      "Access-Control-Allow-Methods": "*, OPTIONS",
      "Access-Control-Allow-Origin": "*",
      "Content-Type": "application/json;text/plain",
      "Cache-Control": "no-cache, no-store, must-revalidate, post-check=0, pre-check=0",
      "Pragma": "no-cache",
      "Expires": "0"
    });
    return headers;
  }
}
