import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';
import { EMPTY } from 'rxjs';
import { User } from '../../models/user';

@Component({
  selector: 'app-lista-simples',
  templateUrl: './lista-simples.component.html',
  styleUrl: './lista-simples.component.css'
})
export class ListaSimplesComponent implements OnInit {

  users: User[] = [];
  router: any;
  constructor(public service: UserService) { }

  ngOnInit(): void {
    this.getUsers();
  }

    getUsers(): void {
      this.service.getUsers().subscribe(
        {
        next: (response) => {
          this.users = response;
        },
        error: (erro:any) => {
          console.log(erro)

        }
      })
    }

    goToDetail(user: User){
      this.router.navigate(['/detalhe', user.id]);
    }

}
