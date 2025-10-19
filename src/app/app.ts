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
import {animal} from './type';
import {Service} from './service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatTableModule, MatInputModule, MatFormFieldModule,MatButtonModule, MatDividerModule, MatIconModule, MatDialogModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: true
})


export class App implements OnInit {
  public ELEMENTS: animal[] = [];
  displayedColumns: string[] = ['id', 'nome', 'idade', 'sexo', 'especie', 'editAction','deleteAction'];
  dataSource = new MatTableDataSource<animal>(this.ELEMENTS);

  service=inject(Service);
  async ngOnInit(){
    console.log("Iniciando...")
    this.searchAll()
}
  id: string = '';
  nome: string = '';
  idade: string = '';
  sexo: string = '';

  pegarValores() {
    const idInput = (document.getElementById('idInput') as HTMLInputElement).value;
    const nomeInput = (document.getElementById('nomeInput') as HTMLInputElement).value;
    const idadeInput = (document.getElementById('idadeInput') as HTMLInputElement).value;
    const sexoInput = (document.getElementById('sexoInput') as HTMLInputElement).value;

    this.id = idInput;
    this.nome = nomeInput;
    this.idade = idadeInput;
    this.sexo = sexoInput;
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

  public delete(){
    this.pegarValores()
    if (this.id==''){
      return;}
    else{
      this.searchById(Number(this.id))
      this.searchAll()
    }
  }

  edit(){
    this.pegarValores();

  }





}
