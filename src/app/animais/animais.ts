import {Component, inject, OnInit} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {MatTableModule} from '@angular/material/table';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatTableDataSource} from '@angular/material/table';
import {MatButtonModule} from '@angular/material/button';
import {MatDividerModule} from '@angular/material/divider';
import {MatIconModule} from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';
import {animal} from '../type';
import {Service} from '../service';

@Component({
  selector: 'app-animals',
  imports: [ MatTableModule, MatInputModule, MatFormFieldModule, MatButtonModule, MatDividerModule, MatIconModule, MatDialogModule],
  templateUrl: './animais.html',
  styleUrl: './animais.css',
  standalone: true
})
export class Animais implements OnInit {
  public ELEMENTS: animal[] = [];
  displayedColumns: string[] = ['id', 'nome', 'idade', 'sexo', 'especie', 'editAction','deleteAction'];
  dataSource = new MatTableDataSource<animal>(this.ELEMENTS);

  service=inject(Service);
  async ngOnInit(){
    this.searchAll()
  }
  id: string = '';
  nome: string = '';
  idade: string = '';
  sexo: string = '';
  especie: string = '';

  pegarValores() {
    const idInput = (document.getElementById('idInput') as HTMLInputElement).value;
    const nomeInput = (document.getElementById('nomeInput') as HTMLInputElement).value;
    const idadeInput = (document.getElementById('idadeInput') as HTMLInputElement).value;
    const sexoInput = (document.getElementById('sexoInput') as HTMLInputElement).value;
    const especieInput = (document.getElementById('especieInput') as HTMLInputElement).value;

    this.id = idInput;
    this.nome = nomeInput;
    this.idade = idadeInput;
    this.sexo = sexoInput;
    this.especie = especieInput;
  }
  public search(){
    this.pegarValores()
    if (this.id==''){
      this.searchAll()}
    else{
      this.searchById(Number(this.id))
    }
  }

  public async searchAll():Promise<animal[]>{
    this.ELEMENTS=await this.service.search();
    this.dataSource.data = this.ELEMENTS;
    return this.ELEMENTS;
  }

  public async searchById(id:number){
    this.ELEMENTS=[];
    this.ELEMENTS.push(await this.service.searchById(id))
    this.dataSource.data = this.ELEMENTS;
  }

  public delete( id: number){
    this.service.deleteById(id)
    this.searchAll()
  }

  edit(idSelec: number){
    this.pegarValores()
    const animalBody={
      id : idSelec,
      nome : this.nome,
      idade : this.idade,
      sexo : this.sexo,
      especie : this.especie}

    this.service.UpdateUser(animalBody)
    this.searchAll()

  }

  create(){
    this.pegarValores()
    const animalBody={
      id : this.id,
      nome : this.nome,
      idade : this.idade,
      sexo : this.sexo,
      especie : this.especie}
    this.service.registerUser(animalBody)
    this.searchAll()
  }

}
