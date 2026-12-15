import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProdutoService } from '../../services/produto';
import { Produto } from '../../models/produto';

@Component({
  selector: 'app-lista-produtos',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './lista-produtos.html',
  styleUrl: './lista-produtos.css',
})
export class ListaProdutos implements OnInit {
  private produtoService = inject(ProdutoService);

  produtos = signal<Produto[]>([]);
  erro = signal('');

  ngOnInit(): void {
    this.produtoService.obterTodos().subscribe({
      next: (dados) => this.produtos.set(dados),
      error: () => this.erro.set('Não foi possível carregar os produtos. O back-end está rodando?'),
    });
  }
}
