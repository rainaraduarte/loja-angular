import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProdutoService } from '../../services/produto';
import { Produto } from '../../models/produto';

@Component({
  selector: 'app-detalhe-produto',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './detalhe-produto.html',
  styleUrl: './detalhe-produto.css',
})
export class DetalheProduto implements OnInit {
  private route = inject(ActivatedRoute);
  private produtoService = inject(ProdutoService);

  produto = signal<Produto | null>(null);
  erro = signal('');

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.produtoService.obterPorId(id).subscribe({
      next: (dados) => {
        if (dados) {
          this.produto.set(dados);
        } else {
          this.erro.set('Produto não encontrado.');
        }
      },
      error: () => this.erro.set('Não foi possível carregar o produto.'),
    });
  }
}
