import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {animal} from './type';
import {firstValueFrom} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Service {
  private readonly api = "http://localhost:3000";
  http=inject(HttpClient);

  async searchById(id:number):Promise<animal>{
    const url = this.api+'/animais/'+id;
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
      return [];
    }
  }

  async deleteById(id:number){
    const url = this.api+'/animais/delete/'+id;
    try{
      const response = await firstValueFrom(this.http.delete(url));
      console.log(response);
    }catch(err){
      console.log(err);
    }
  }

  async UpdateUser(animal: any){
    const url = this.api+'/animais/put';
    try{
      this.http.put(url, animal).subscribe({
        next: () => console.log('Animal atualizado com sucesso.'),
        error: (err) => console.error('Erro ao atualizar animal:', err)
      });
    }catch(err){
      console.log(err);
    }
  }

  async registerUser(user:any){
    const url = this.api+'/animais';
    try{
      const response = this.http.post(url, user).subscribe({
        next: () => console.log('Animal inserido com sucesso'),
        error: (err) => console.error('Erro ao inserir animal:', err)
    })}catch(err){
      console.log(err);
    }
  }
}
