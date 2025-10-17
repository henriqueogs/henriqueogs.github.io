import { useState } from 'react';
import { InvokeLLM } from '../../integrations/Core';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

export function LifeExpectancyCalculator({ onResult }) {
  const [form, setForm] = useState({
    age: '',
    gender: 'Masculino',
    exerciseFrequency: 'Moderado (3-4x/semana)',
    smoking: 'Não',
    familyHistory: 'Média',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field) => (event) => {
    const value = event?.target ? event.target.value : event;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      const result = await InvokeLLM({
        prompt: `Calcule a expectativa de vida para uma pessoa com as seguintes características:
    - Idade: ${form.age} anos
    - Gênero: ${form.gender}
    - Frequência de exercícios: ${form.exerciseFrequency}
    - Fumante: ${form.smoking}
    - Histórico familiar: ${form.familyHistory}
    
    Considere dados estatísticos do IBGE e da OMS. 
    Retorne apenas o número de anos de expectativa.`,
        response_json_schema: {
          type: 'object',
          properties: {
            life_expectancy: { type: 'number' },
          },
        },
        add_context_from_internet: true,
      });
      if (result?.life_expectancy) {
        onResult?.(Math.round(result.life_expectancy));
      }
    } catch (err) {
      console.error(err);
      setError('Não foi possível calcular a expectativa de vida no momento. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-border bg-card p-6">
      <div>
        <h3 className="text-lg font-semibold text-primary">Calculadora de expectativa de vida</h3>
        <p className="text-sm text-text-muted">Use a IA para estimar a expectativa de vida com base nos seus hábitos.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="calc-age">Idade</Label>
          <Input
            id="calc-age"
            type="number"
            min="0"
            max="120"
            value={form.age}
            onChange={handleChange('age')}
            required
          />
        </div>
        <div className="space-y-2">
          <Label>Gênero</Label>
          <Select value={form.gender} onValueChange={handleChange('gender')}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Masculino">Masculino</SelectItem>
              <SelectItem value="Feminino">Feminino</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Frequência de exercícios</Label>
          <Select value={form.exerciseFrequency} onValueChange={handleChange('exerciseFrequency')}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Sedentário">Sedentário</SelectItem>
              <SelectItem value="Leve (1-2x/semana)">Leve (1-2x/semana)</SelectItem>
              <SelectItem value="Moderado (3-4x/semana)">Moderado (3-4x/semana)</SelectItem>
              <SelectItem value="Muito ativo (5+ x/semana)">Muito ativo (5+ x/semana)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Fumante</Label>
          <Select value={form.smoking} onValueChange={handleChange('smoking')}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Não">Não</SelectItem>
              <SelectItem value="Ocasionalmente">Ocasionalmente</SelectItem>
              <SelectItem value="Sim">Sim</SelectItem>
              <SelectItem value="Ex-fumante">Ex-fumante</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Histórico familiar de longevidade</Label>
          <Select value={form.familyHistory} onValueChange={handleChange('familyHistory')}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Baixa longevidade">Baixa longevidade</SelectItem>
              <SelectItem value="Média">Média</SelectItem>
              <SelectItem value="Alta longevidade">Alta longevidade</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      {error && <p className="text-sm text-red-500">{error}</p>}
      <Button type="submit" disabled={loading}>
        {loading ? 'Calculando...' : 'Calcular expectativa de vida'}
      </Button>
    </form>
  );
}
