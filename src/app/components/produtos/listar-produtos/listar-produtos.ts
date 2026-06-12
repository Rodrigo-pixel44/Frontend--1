import { ChangeDetectorRef, Component } from '@angular/core';
import { Produtos } from '../../../services/produtos';
import { IProduto } from '../../../Model/IProduto.model';

@Component({
  selector: 'app-listar-produtos',
  standalone: false,
  templateUrl: './listar-produtos.html',
  styleUrl: './listar-produtos.css',
})
export class ListarProdutos {

  listaProdutos: IProduto[] = []

  constructor(private produtosService: Produtos, private cd: ChangeDetectorRef ) {
    this.carregarProdutos();
}

carregarProdutos(): void {
  this.produtosService.buscarTodos().subscribe(retorno => {
    this.listaProdutos = retorno;
    // 2. Força a detecção de mudanças após atualizar a lista
    this.cd.detectChanges();

  });
}
}
