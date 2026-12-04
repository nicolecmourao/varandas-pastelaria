// Reserva somada a TODA taxa de entrega (R$), para cobrir o aumento da Juma em dia de chuva.
// Hoje está zerada (R$ 0): vale o valor da tabela. Para somar R$ 1 ou R$ 2, altere só este número.
export const RAIN_BUFFER = 0;

export interface Neighborhood {
  name: string;
  /** Valor base (média da Juma), sem a reserva da chuva. */
  fee: number;
  /** true = valor estimado pela proximidade com bairros já tabelados (conferir). */
  estimated?: boolean;
}

// Lista de bairros em ordem alfabética (o cliente escolhe numa lista).
export const neighborhoods: Neighborhood[] = [
  { name: 'Aeroclube', fee: 17 },
  { name: 'Agenor de Carvalho', fee: 8 },
  { name: 'Aponiã', fee: 6 },
  { name: 'Areal', fee: 12 },
  { name: 'Areia Branca', fee: 16, estimated: true },
  { name: 'Arigolândia', fee: 11, estimated: true },
  { name: 'Baixa da União', fee: 12 },
  { name: 'Balsa', fee: 12, estimated: true },
  { name: 'Caiari', fee: 11, estimated: true },
  { name: 'Caladinho', fee: 13 },
  { name: 'Cascalheira', fee: 17, estimated: true },
  { name: 'Castanheira', fee: 17 },
  { name: 'Centro', fee: 11 },
  { name: 'Cidade do Lobo', fee: 15, estimated: true },
  { name: 'Cidade Jardim', fee: 20, estimated: true },
  { name: 'Cidade Nova', fee: 16 },
  { name: 'Cohab', fee: 14 },
  { name: 'Conceição', fee: 16 },
  { name: 'Conquista', fee: 12, estimated: true },
  { name: 'Costa e Silva', fee: 14 },
  { name: 'Cuniã', fee: 11 },
  { name: 'Eletronorte', fee: 16 },
  { name: 'Embratel', fee: 9 },
  { name: 'Escola de Polícia', fee: 14 },
  { name: 'Esperança da Comunidade', fee: 12, estimated: true },
  { name: 'Flodoaldo Pontes Pinto', fee: 8 },
  { name: 'Igarapé', fee: 9, estimated: true },
  { name: 'Industrial', fee: 9 },
  { name: 'Jardim Eldorado', fee: 15, estimated: true },
  { name: 'Jardim Santana', fee: 18, estimated: true },
  { name: 'JK', fee: 17 },
  { name: 'KM 1', fee: 12, estimated: true },
  { name: 'Lagoa', fee: 13 },
  { name: 'Lagoinha', fee: 11, estimated: true },
  { name: 'Liberdade', fee: 9 },
  { name: 'Marcos Freire', fee: 21 },
  { name: 'Mariana', fee: 17 },
  { name: 'Maringá', fee: 15, estimated: true },
  { name: 'Mato Grosso', fee: 11 },
  { name: 'Mocambo', fee: 12, estimated: true },
  { name: 'Nacional', fee: 14 },
  { name: 'Nossa Senhora das Graças', fee: 12, estimated: true },
  { name: 'Nova Floresta', fee: 14, estimated: true },
  { name: 'Nova Porto Velho', fee: 11 },
  { name: 'Novo Horizonte', fee: 17 },
  { name: 'Olaria', fee: 11 },
  { name: 'Orgulho do Madeira', fee: 21 },
  { name: 'Panair', fee: 11, estimated: true },
  { name: 'Pedrinhas', fee: 12 },
  { name: 'Rio Madeira', fee: 9 },
  { name: 'Ronaldo Aragão', fee: 19 },
  { name: 'Roque', fee: 14 },
  { name: 'Santa Bárbara', fee: 11, estimated: true },
  { name: 'São Cristóvão', fee: 13 },
  { name: 'São Francisco', fee: 17, estimated: true },
  { name: 'São João Bosco', fee: 11 },
  { name: 'São Sebastião', fee: 12, estimated: true },
  { name: 'Socialista', fee: 19 },
  { name: 'Tancredo Neves', fee: 13, estimated: true },
  { name: 'Teixeirão', fee: 14 },
  { name: 'Tiradentes', fee: 8 },
  { name: 'Três Marias', fee: 13, estimated: true },
  { name: 'Triângulo', fee: 12, estimated: true },
  { name: 'Tucumanzal', fee: 13 },
  { name: 'Tupi', fee: 12, estimated: true },
  { name: 'Ulisses Guimarães', fee: 19 },
];

/** Taxa final (base + reserva da chuva) ou null se o bairro não está na lista. */
export function getDeliveryFee(name: string): number | null {
  const found = neighborhoods.find((n) => n.name === name);
  return found ? found.fee + RAIN_BUFFER : null;
}
