import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {animal} from './type';
import {firstValueFrom} from 'rxjs';
import { HttpStatusCode } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Service {
  private readonly api = "http://localhost:3000/";
  http=inject(HttpClient);

  async searchById(id:number):Promise<animal>{
    const url = this.api+'animais/'+id;
    try{
      const response = await firstValueFrom(this.http.get<any>(url));
      const animal={
        id: Number(response[0].id),
        nome: response[0].nome,
        idade: Number(response[0].idade),
        sexo: response[0].sexo,
        especie:response[0].especie
      }
      return animal;
    }catch(err){
      console.log(err);
      return {} as animal;
    }
  }

  async search():Promise<animal[]>{
    const url = this.api;
    try{
      const response = await firstValueFrom(this.http.get<any>(url));
      const animals: animal[] = response.map((item:animal) => ({
        id: item.id,
        nome: item.nome,
        idade: item.idade,
        sexo: item.sexo,
        especie: item.especie
      }));
      return animals;
    }catch(err){
      if (err instanceof HttpErrorResponse) {
        console.error('Erro HTTP:', err.status, err.statusText, err.error);
      } else {
        console.error('Erro desconhecido:', err);
      }
      return [];
    }
  }

  async deleteById(id:number){
    const url = this.api+'/animais/delete/'+id;
    try{
      const response = await this.http.get(url);
      console.log(response);
    }catch(err){
      console.log(err);
    }
  }

  async UpdateUser(id:number){
    const url = this.api+'/animais/put';
    try{
      const response = await this.http.get(url);
    }catch(err){
      console.log(err);
    }
  }
}
