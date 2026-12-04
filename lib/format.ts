// Valor em reais no padrão brasileiro: 6 -> "6,00".
export const formatCurrency = (value: number): string => value.toFixed(2).replace('.', ',');
