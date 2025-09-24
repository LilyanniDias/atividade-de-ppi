import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Deputado } from '../model/deputado';
import { DeputadoService } from '../model/deputado-service';

@Component({
  selector: 'app-busca',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './busca.html',
  styleUrl: './busca.css'
})
export class Busca {
  private fb = inject(FormBuilder);
  private deputadoService = inject(DeputadoService);

  formulario!: FormGroup;
  resultados: Deputado[] = [];
  carregando = false;

  constructor() {
    this.formulario = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(2)]]
    });
  }

  buscar() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    this.carregando = true;
    const nome = this.formulario.value.nome;
    console.log(nome);

    this.deputadoService.buscarDeputadoPorNome(nome).subscribe({
      next: (res) => {
        console.log(res.dados);
        this.resultados = res.dados; // agora tipado como Deputado[]
        this.carregando = false;
      },
      error: (err) => {
        console.error('Erro na consulta:', err);
        this.carregando = false;
      }
    });
  }
}