import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

@Injectable({
    providedIn: 'root',
})
export class NotificationService {
    constructor(private toastService: ToastrService) {}

    showError(message?: string, title?: string): void {
        message = message || 'There was an error2';
        title = title || 'Error';
        this.toastService.error(message, title);
    }

    showSuccess(message?: string, title?: string): void {
        message = message || '';
        title = title || 'Success';
        this.toastService.success(message, title);
    }
}