import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { UserService } from '../services/user/user.service';
import { ToastrService } from 'ngx-toastr';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {

  constructor(private userService : UserService, private toastr: ToastrService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(catchError((err : HttpErrorResponse) => {
      if (err && err.status === 401) {
          // auto logout if 401 response returned from api
          this.userService.logout();
      }
      const error = err.error.message || err.statusText;
      return throwError(error);
  })) as Observable<HttpEvent<any>>;
  }

  handleErrorMessage<T>(result = {} as T) {
    return (err: HttpErrorResponse): Observable<T> => {
      const customError = err.status + err.message;

      // Create error toastr with each server error
      const message = (err.error instanceof ErrorEvent) ?
        err.error.message : this.toastr.error("Server returned error : ", customError)
      console.log("error", message);
      // Let the app keep running by returning a safe result.
      return of(result);
    };
  }

}
