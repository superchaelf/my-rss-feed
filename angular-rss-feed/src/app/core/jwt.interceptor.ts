import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpHeaders
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { UserService } from '../services/user/user.service';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {

  constructor(private userService : UserService) { }

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const user = this.userService.userValue;
    const isLoggedIn = user && user.accessToken;
    const isApiUrl = request.url.startsWith(environment.apiUrl);
    if (isApiUrl && isLoggedIn) {
      request = request.clone({
        headers : this.setOptions(),
        setHeaders: {
         Authorization: `Bearer ${user.accessToken}`
        } 
      });
    }

    return next.handle(request);
  }

  setOptions() : HttpHeaders {
    let httpHeader = new HttpHeaders();
    httpHeader = httpHeader.append("Access-Control-Allow-Origin" , "*");
    httpHeader = httpHeader.append("Access-Control-Allow-Credentials" , "true");
    httpHeader = httpHeader.append('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
    return httpHeader;
  }

}
