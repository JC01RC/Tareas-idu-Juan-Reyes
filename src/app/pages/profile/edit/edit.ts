import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit.html',
  styleUrl: './edit.css'
})
export class EditComponent {
  profileForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.profileForm = this.fb.group({
      nombres: ['', Validators.required],
      apellidos: ['', Validators.required],
      telefono: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      identidad: ['', Validators.required],
      fechaNacimiento: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.profileForm.valid) {
      console.log(this.profileForm.value);
    }
  }

  get nombres() { return this.profileForm.get('nombres'); }
  get apellidos() { return this.profileForm.get('apellidos'); }
  get telefono() { return this.profileForm.get('telefono'); }
  get email() { return this.profileForm.get('email'); }
  get identidad() { return this.profileForm.get('identidad'); }
  get fechaNacimiento() { return this.profileForm.get('fechaNacimiento'); }
}
