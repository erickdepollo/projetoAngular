import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, NgForm, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AutorizacaoService } from '../../services/autorizacao.service';
import { UserService } from '../../services/user.service';




@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  addressForm = this.fb.group({

    email: [null, Validators.compose([
      Validators.required, Validators.minLength(5), Validators.maxLength(50), Validators.email])
    ],
    password: ['', Validators.required]
  });

email = this.addressForm.controls['email'];


constructor(

  private service: UserService,
  private router: Router,
   private autorizacaoService:AutorizacaoService,
) { }

obterDescricaoLogin = () =>
  this.autorizacaoService.obterLoginStatus() ? "Estou Autorizado" : "Nao Estou Autorizado";

getErrorMessage() {
    if(this.email.hasError('required')){
      return 'O email é obrigatório!'
    }
      'Você deve preencher um valor para o e-mail!'
    return this.email.hasError('email')? 'Você deve preencher um valor para o e-mail!' : '';
}





  onSubmit(): void {
    if (this.autorizacaoService.obterLoginStatus())
      this.autorizacaoService.deslogar();
    else {
      //this.autorizacaoService.autorizar();
      this.service.login(this.addressForm.value).subscribe({
        next: (response) => {
          console.log(response.idToken)
          if(response.idToken){
          this.autorizacaoService.autorizar(response.idToken);
          this.router.navigate(['/usuario']);
        }
        },
        error: (erro: any) => {
          console.log(erro)
          alert('Ocorreu algum erro! =(')
        }
      })
    }

  }
}
