export type AnimalStatus = 'Perdido' | 'Encontrado' | 'Adoção' | 'Ajuda';
export type Animal = {
  id: number; name: string; species: 'Cão' | 'Gato'; status: AnimalStatus;
  neighborhood: string; description: string; emoji: string;
};

export const animals: Animal[] = [
  { id: 1, name: 'Caramelo', species: 'Cão', status: 'Perdido', neighborhood: 'Ininga', description: 'Cão de porte médio. Visto pela última vez nas proximidades do bairro.', emoji: '🐕' },
  { id: 2, name: 'Luna', species: 'Gato', status: 'Adoção', neighborhood: 'Centro', description: 'Gata jovem, dócil e à procura de um lar responsável.', emoji: '🐈' },
  { id: 3, name: 'Sem nome', species: 'Cão', status: 'Encontrado', neighborhood: 'Zona Leste', description: 'Animal encontrado e acolhido temporariamente por um morador.', emoji: '🐶' },
  { id: 4, name: 'Ajuda para resgate', species: 'Gato', status: 'Ajuda', neighborhood: 'Zona Sul', description: 'Registro demonstrativo de solicitação de apoio comunitário.', emoji: '🐱' }
];
