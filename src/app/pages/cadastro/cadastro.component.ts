import { Component, OnInit } from '@angular/core';
import { catchError, EMPTY, tap } from 'rxjs';
import { FormBuilder, FormControl, NgForm, Validators } from '@angular/forms';
import { User } from '../../models/user';
import { GenericValidator } from '../../comum/validador';
import { UserService } from '../../services/user.service';



@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.component.html',
  styleUrl: './cadastro.component.css'
})
export class CadastroComponent {
  user: User = new User();
  addressForm = this.fb.group({
    name: [null, Validators.compose([
      Validators.required, Validators.minLength(2), Validators.maxLength(70)])
    ],
    email: [null, Validators.compose([
      Validators.required, Validators.minLength(5), Validators.maxLength(50), Validators.email])
    ],
    phone: [null, Validators.required],

    cpf: [null, Validators.compose([
      Validators.required, GenericValidator.isValidCpf()])],

    dataNascimento: [null, Validators.required],

    password:[null, Validators.required],
  });


  email = this.addressForm.controls['email'];

  getErrorMessage() {
      if(this.email.hasError('required')){
        return 'O email é obrigatório!'
      }
        'Você deve preencher um valor para o e-mail!'
      return this.email.hasError('email')? 'Você deve preencher um valor para o e-mail!' : '';
  }

  constructor(private fb: FormBuilder, private service: UserService) { }


  onSubmit(): void {
    this.user.id = '1';

    if(this.addressForm.controls['name'].value)
      this.user.name = this.addressForm.controls['name'].value;
    if(this.addressForm.controls['email'].value)
      this.user.email = this.addressForm.controls['email'].value;
    if(this.addressForm.controls['phone'].value)
      this.user.phone = this.addressForm.controls['phone'].value;
    if(this.addressForm.controls['cpf'].value)
      this.user.cpf = this.addressForm.controls['cpf'].value;
    if(this.addressForm.controls['password'].value)
      this.user.password = this.addressForm.controls['password'].value;
    if(this.addressForm.controls['dataNascimento'].value)
      this.user.dateBirth = this.addressForm.controls['dataNascimento'].value;

    console.log(this.user);
    //localStorage.setItem('user', JSON.stringify(this.user));

    this.service.addUser(this.user).subscribe ({
      next: (response) => {
        console.log(response)
        alert('Dado registrado com sucesso!')
      },
      error: (erro: any) => {
        console.log(erro)
        alert('Ocorreu algum erro! =(')
      }
    })
  }
}
