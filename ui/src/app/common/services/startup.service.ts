import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { catchError } from 'rxjs/operators';
import { MenuService } from "./menu.service";

@Injectable({
  providedIn: 'root'
})

export class StartupService {

  constructor(
    private http: HttpClient,
    private menuService: MenuService
  ){}

  load(): Promise<any> {
    return new Promise<void> ((resolve, reject) => {
      this.http.get('assets/data/menu.json').pipe(
        catchError(res => {
          resolve();
          return res;
        })
      ).subscribe(
        (res: any) => {
          this.menuService.set(res.menu);
        },
        () => {},
        () => {
          resolve();
        }
      );
    });
  }
}
