export function cn(...inputs) {
  return inputs.filter(Boolean).join(' ');
}

export const proximityLabels = {
  very_close: 'Muito próximo',
  close: 'Próximo',
  distant: 'Distante',
};

export const frequencyLabels = {
  daily: 'Diariamente',
  weekly: 'Semanalmente',
  monthly: 'Mensalmente',
  yearly: 'Anualmente',
};

export const frequencyToYear = {
  daily: 365,
  weekly: 52,
  monthly: 12,
  yearly: 1,
};
