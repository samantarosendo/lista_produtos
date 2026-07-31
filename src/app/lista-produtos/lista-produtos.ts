import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {Item} from './item'

@Component({
  selector: 'app-lista-produtos',
  imports: [FormsModule],
  templateUrl: './lista-produtos.html',
  styleUrl: './lista-produtos.css',
})
export class ListaProdutos {
  descricao_produto?:string = 'valor'
  valor_unitario?:number = 0.0
  listaItens: Item[] = []

  addItem(){
    console.log(this.descricao_produto, '<->', this.valor_unitario)
    //INSTANCIA DA CLASSE ITEM PASSANDO OS PARÂMETROS DO CONSTRUTOR
    //let item = new Item(this.descricao_produto, this.valor_unitario)
    
    //INSTÂNCIA (CRIANDO O OBJETO item) DA CLASSE ITEM
    let item = new Item()
    item.idProduto = this.listaItens.length + 1
    item.descricaoProduto = this.descricao_produto
    item.valorUnitario = this.valor_unitario

    


    //ADICIONANDO OBJETO item AO ARRAY listaItens
    this.listaItens.push(item)

    //LIMPANDO AS PROPRIEDADES DA CLASSE
    this.descricao_produto = ''
    this.valor_unitario = 0.0
  }
}
