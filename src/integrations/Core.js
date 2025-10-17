export function UploadFile({ file }) {
  return new Promise((resolve, reject) => {
    if (!file) {
      resolve({ file_url: '' });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      resolve({ file_url: reader.result });
    };
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
}

export async function InvokeLLM({ prompt }) {
  console.info('LLM prompt sent', prompt);
  const ageMatch = prompt.match(/Idade: (\d+)/i);
  const exerciseMatch = prompt.match(/Frequência de exercícios: ([^\n]+)/i);
  const smokingMatch = prompt.match(/Fumante: ([^\n]+)/i);
  const familyMatch = prompt.match(/Histórico familiar: ([^\n]+)/i);

  const age = ageMatch ? Number(ageMatch[1]) : 30;
  const exercise = exerciseMatch ? exerciseMatch[1].trim().toLowerCase() : 'moderado';
  const smoking = smokingMatch ? smokingMatch[1].trim().toLowerCase() : 'não';
  const family = familyMatch ? familyMatch[1].trim().toLowerCase() : 'média';

  let expectancy = 90;
  expectancy -= Math.max(0, age - 30) * 0.1;

  const exerciseScores = {
    sedentário: -5,
    'leve (1-2x/semana)': -2,
    'moderado (3-4x/semana)': 0,
    'muito ativo (5+ x/semana)': 3,
    leve: -2,
    moderado: 0,
    'muito ativo': 3,
  };
  expectancy += exerciseScores[exercise] ?? 0;

  if (smoking.includes('sim')) expectancy -= 6;
  if (smoking.includes('ocasional')) expectancy -= 3;
  if (smoking.includes('ex-fumante')) expectancy -= 2;

  const familyScores = {
    'baixa longevidade': -4,
    baixa: -4,
    média: 0,
    media: 0,
    'alta longevidade': 3,
    alta: 3,
  };
  expectancy += familyScores[family] ?? 0;

  expectancy = Math.max(age + 5, Math.min(100, Math.round(expectancy)));

  return { life_expectancy: expectancy };
}
