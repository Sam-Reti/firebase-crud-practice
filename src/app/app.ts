import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatListModule } from '@angular/material/list';
import { toSignal } from '@angular/core/rxjs-interop';

import { UserService } from './duck-service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatListModule,
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  private userService = inject(UserService);
  private snackbar = inject(MatSnackBar);

  formGroup = new FormGroup({
    name: new FormControl(''),
  });

  users = toSignal(this.userService.getUsers$(), { initialValue: [] });

  onAddUser() {
    const name = (this.formGroup.value.name ?? '').trim();
    if (!name) return;

    this.userService.addUser({ name }).subscribe(() => {
      this.snackbar.open('That was successful', '', { duration: 1000 });
      this.formGroup.reset();
    });
  }

  onDeleteUser(id: string) {
    this.userService.deleteUser(id).subscribe(() => {
      this.snackbar.open('User deleted', '', { duration: 1000 });
    });
  }
}
