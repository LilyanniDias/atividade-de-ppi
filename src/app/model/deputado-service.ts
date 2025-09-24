import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Deputado } from './deputado';

@Injectable({
  providedIn: 'root'
})
export class DeputadoService {
  private http = inject(HttpClient);
  private APIURL = 'https://dadosabertos.camara.leg.br/api/v2';

  obterDeputados(): Observable<{ dados: Deputado[] }> {
    return this.http.get<{ dados: Deputado[] }>(
      `${this.APIURL}/deputado?ordem=ASC&ordenarPor=nome`
    );
  }

  
  buscarDeputadoPorNome(nome: string): Observable<{ dados: Deputado[] }> {
    console.log(`${this.APIURL}/deputados?nome=${nome}&ordem=ASC&ordenarPor=nome`)
    
    return this.http.get<{ dados: Deputado[] }>(
      `${this.APIURL}/deputados?nome=${nome}&ordem=ASC&ordenarPor=nome`
        
    );
  }
}