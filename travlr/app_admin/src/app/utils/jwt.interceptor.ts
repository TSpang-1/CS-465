import { Injectable, Provider } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { HttpInterceptor, HTTP_INTERCEPTORS } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthenticationService } from '../services/authentication.service';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {

    constructor(
        private authenticationService: AuthenticationService
    ) {}

    intercept(
        request: HttpRequest<any>,
        next: HttpHandler
    ): Observable<HttpEvent<any>> {

        const isTravlrAPI =
            request.url.startsWith('http://localhost:3000/api/');

        const isAuthAPI =
            request.url.startsWith('http://localhost:3000/api/login') ||
            request.url.startsWith('http://localhost:3000/api/register');

        if (isTravlrAPI && !isAuthAPI &&
            this.authenticationService.isLoggedIn()) {

            let token = this.authenticationService.getToken();

            const authReq = request.clone({
                setHeaders: {
                    Authorization: `Bearer ${token}`
                }
            });

            return next.handle(authReq);
        }

        return next.handle(request);
    }
}

export const authInterceptProvider: Provider = {
    provide: HTTP_INTERCEPTORS,
    useClass: JwtInterceptor,
    multi: true
};