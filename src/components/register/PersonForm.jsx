import { useEffect, useMemo, useState } from 'react';
import { Upload } from 'lucide-react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';
import { UploadFile } from '../../integrations/Core';
import { frequencyLabels } from '../../lib/utils';

const proximityOptions = [
  { value: 'very_close', label: 'Muito próximo' },
  { value: 'close', label: 'Próximo' },
  { value: 'distant', label: 'Distante' },
];

const frequencyOptions = ['daily', 'weekly', 'monthly', 'yearly'];

export function PersonForm({ initialValues, onSubmit, onCancel, submitting, onRequestCalculator }) {
  const [form, setForm] = useState(() => ({
    name: '',
    age: '',
    life_expectancy: '',
    proximity_level: 'very_close',
    start_meeting_year: new Date().getFullYear(),
    photo: '',
    meetings: [],
    ...initialValues,
  }));

  const [meetingDraft, setMeetingDraft] = useState({
    place: '',
    frequency: 'weekly',
    times_per_frequency: 1,
    total_meetings: 0,
  });

  const years = useMemo(() => {
    const currentYear = new Date().getFullYear();
    const startYear = 1960;
    const list = [];
    for (let year = currentYear; year >= startYear; year -= 1) {
      list.push(year);
    }
    return list;
  }, []);

  const handleChange = (field) => (event) => {
    const value = event?.target ? event.target.value : event;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  useEffect(() => {
    if (!initialValues) return;
    setForm((prev) => ({
      ...prev,
      ...initialValues,
    }));
  }, [initialValues]);

  const handleMeetingDraftChange = (field) => (event) => {
    const value = event?.target ? event.target.value : event;
    setMeetingDraft((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddMeeting = () => {
    if (!meetingDraft.place.trim()) return;
    setForm((prev) => ({ ...prev, meetings: [...prev.meetings, meetingDraft] }));
    setMeetingDraft({ place: '', frequency: 'weekly', times_per_frequency: 1, total_meetings: 0 });
  };

  const handleRemoveMeeting = (index) => {
    setForm((prev) => ({
      ...prev,
      meetings: prev.meetings.filter((_, i) => i !== index),
    }));
  };

  const handlePhotoUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const { file_url } = await UploadFile({ file });
    setForm((prev) => ({ ...prev, photo: file_url }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (form.meetings.length === 0) {
      alert('Adicione ao menos um encontro.');
      return;
    }
    onSubmit({
      ...form,
      age: Number(form.age),
      life_expectancy: Number(form.life_expectancy),
      start_meeting_year: Number(form.start_meeting_year),
      meetings: form.meetings.map((meeting) => ({
        ...meeting,
        times_per_frequency: Number(meeting.times_per_frequency),
        total_meetings: Number(meeting.total_meetings),
      })),
    });
  };

  const handleLifeExpectancyFilled = (value) => {
    setForm((prev) => ({ ...prev, life_expectancy: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2">
        <section className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nome</Label>
            <Input id="name" value={form.name} onChange={handleChange('name')} required />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="age">Idade atual</Label>
              <Input id="age" type="number" min="0" max="120" value={form.age} onChange={handleChange('age')} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="life_expectancy">Expectativa de vida</Label>
              <div className="flex gap-2">
                <Input
                  id="life_expectancy"
                  type="number"
                  min="1"
                  max="120"
                  value={form.life_expectancy}
                  onChange={handleChange('life_expectancy')}
                  required
                />
                <Button type="button" variant="outline" onClick={() => onRequestCalculator?.(handleLifeExpectancyFilled)}>
                  Calcular
                </Button>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <Label>Proximidade</Label>
            <Select value={form.proximity_level} onValueChange={handleChange('proximity_level')}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {proximityOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Ano em que começaram a se encontrar</Label>
            <Select value={String(form.start_meeting_year)} onValueChange={handleChange('start_meeting_year')}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="max-h-60">
                {years.map((year) => (
                  <SelectItem key={year} value={String(year)}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </section>
        <section className="space-y-4">
          <div className="space-y-2">
            <Label>Foto</Label>
            <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border bg-primary-light/40 p-6 text-center">
              {form.photo ? (
                <img src={form.photo} alt={form.name} className="h-32 w-32 rounded-full object-cover" />
              ) : (
                <div className="flex h-32 w-32 items-center justify-center rounded-full border border-primary text-primary">
                  <Upload className="h-6 w-6" />
                </div>
              )}
              <div className="flex gap-2">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-border bg-card px-4 py-2 text-sm font-medium text-text shadow-sm">
                  <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
                  <Upload className="h-4 w-4" />
                  Fazer upload
                </label>
                {form.photo && (
                  <Button type="button" variant="ghost" onClick={() => setForm((prev) => ({ ...prev, photo: '' }))}>
                    Remover
                  </Button>
                )}
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <h4 className="text-sm font-semibold text-primary">Encontros adicionados</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {form.meetings.map((meeting, index) => (
                <Badge key={`${meeting.place}-${index}`} className="flex items-center gap-2">
                  <span>
                    {meeting.place} • {frequencyLabels[meeting.frequency]} • {meeting.times_per_frequency}x
                  </span>
                  <button type="button" onClick={() => handleRemoveMeeting(index)} className="text-xs text-primary">
                    Remover
                  </button>
                </Badge>
              ))}
              {form.meetings.length === 0 && <p className="text-xs text-text-muted">Nenhum encontro adicionado ainda.</p>}
            </div>
          </div>
        </section>
      </div>
      <section className="space-y-4 rounded-xl border border-border bg-card p-6">
        <div>
          <h3 className="text-lg font-semibold text-primary">Encontros</h3>
          <p className="text-sm text-text-muted">
            Adicione todos os locais e frequências em que vocês se encontram para calcular os momentos compartilhados.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          <div className="space-y-2 md:col-span-2">
            <Label>Local</Label>
            <Input value={meetingDraft.place} onChange={handleMeetingDraftChange('place')} placeholder="Ex: Casa da Maria" />
          </div>
          <div className="space-y-2">
            <Label>Frequência</Label>
            <Select value={meetingDraft.frequency} onValueChange={handleMeetingDraftChange('frequency')}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {frequencyOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {frequencyLabels[option]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Quantidade na frequência</Label>
            <Input
              type="number"
              min="1"
              value={meetingDraft.times_per_frequency}
              onChange={handleMeetingDraftChange('times_per_frequency')}
            />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label>Total de encontros já realizados</Label>
            <Input
              type="number"
              min="0"
              value={meetingDraft.total_meetings}
              onChange={handleMeetingDraftChange('total_meetings')}
            />
          </div>
          <div className="flex items-end">
            <Button type="button" onClick={handleAddMeeting} className="w-full md:w-auto">
              Adicionar encontro
            </Button>
          </div>
        </div>
      </section>
      <div className="flex flex-wrap justify-end gap-3">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" disabled={submitting}>
          {initialValues?.id ? 'Salvar alterações' : 'Cadastrar pessoa'}
        </Button>
      </div>
    </form>
  );
}
