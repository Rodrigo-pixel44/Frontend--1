import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IProduto } from '../Model/IProduto.model';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root',
})
export class Produtos {
  private URL: string = "http://localhost:3000/produtos";
  
 private http = inject(HttpClient);
 toastr = inject(ToastrService);

 //constructor(private http: HttpClient) ()

 buscarTodos(): Observable<IProduto[]> {
    return this.http.get<IProduto[]>(this.URL);

 }

exibirErro(): void {


}

 exibirMensagem (titulo: string, mensagem: string, tipo: string) : void {
  this.toastr.show(mensagem, titulo, {closeButton: true, progressBar: true}, tipo);
  }
}
