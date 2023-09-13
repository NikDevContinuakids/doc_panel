import { HttpClient, HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, of, throwError } from "rxjs";
import { catchError, mergeMap } from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})

export class DefaultInterceptor  implements HttpInterceptor {

  constructor(private httpClient: HttpClient) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>>{
    req = req.clone({
      setHeaders: {
        'Authorization': `${localStorage.getItem('AuthToken')}`,
        'branchId': `${localStorage.getItem('branchId')}`,
        'fcmToken': `${localStorage.getItem('fcmToken')}`,
        'UserType': `${localStorage.getItem('usertype')}`,
        'doctorId': `${localStorage.getItem('doctorId')}`
      }
    });

    return next.handle(req).pipe(
      mergeMap((event: any) => {
        return of(event);
      }),
      catchError((err: HttpErrorResponse) => {
        if(err.status === 401)
          {
            // //this.toastr.error(err.url + ', ' + err.error.detail, 'Error', { timeOut: ApiService.error_message_display_time });
            // this.toastr.show('error', err.url + ', ' + err.error.detail, ApiService.error_message_display_time);
            // this.errorService.addErrors(Array.isArray(err.error) ? err.error : [err.error]);
            // this.router.navigate(['/']);
          }
          else if(err.status >= 200 && err.status <= 204)
          {
            // //this.toastr.error(err.url + ', ' + err.message, 'Error', { timeOut: ApiService.error_message_display_time });
            // this.toastr.show('error', err.url + ', ' + err.message, ApiService.error_message_display_time);
            // this.errorService.addErrors(Array.isArray(err.error) ? err.error : [err.error]);
          }
          else
          {
            // //this.toastr.error(err.url + ', ' + err.message, 'Error', { timeOut: ApiService.error_message_display_time });
            // this.toastr.show('error', err.url + ', ' + err.message, ApiService.error_message_display_time);
            // this.errorService.addErrors(Array.isArray(err.error) ? err.error : [err.error]);
            // if(err.url.includes('/server'))
            // {
            //   ApiService.subscription.unsubscribe();
            //   clearInterval(ApiService.interval);
            //   this.router.navigate(['/']);
            // }
          }
        return of(err);
        // return throwError(err);
        // return Observable.throw(err);
      }),
      // timeout(900000)
    );
  }
}
