export interface Deputado {
    id: number;
    nome: string;
    siglaPartido: string;
    siglaUf: string;
    idLegislatura: number;
    email?: string;   // pode vir null
    urlFoto: string;
    nomeCivil: string;
    
  }
  
  