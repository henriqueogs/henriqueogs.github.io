import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, ChevronDown, ChevronUp, Edit, MapPin, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Progress } from '../ui/progress';
import { proximityLabels, frequencyLabels } from '../../lib/utils';
import { calculateMeetingEstimates, calculateTotals } from '../../lib/calculations';
import { createPageUrl } from '../../lib/navigation';

function formatNumber(value) {
  return new Intl.NumberFormat('pt-BR').format(Math.round(value));
}

export function PersonCard({ person }) {
  const [expanded, setExpanded] = useState(false);
  const totals = useMemo(() => calculateTotals(person), [person]);
  const meetingEstimates = useMemo(() => calculateMeetingEstimates(person), [person]);

  const initials = person.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <CardHeader className="relative gap-4">
        <Button
          variant="secondary"
          size="icon"
          className="absolute right-6 top-6 h-10 w-10 rounded-full"
          asChild
        >
          <Link to={createPageUrl('/register', { id: person.id })}>
            <Edit className="h-4 w-4" />
          </Link>
        </Button>
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16">
            {person.photo ? <AvatarImage src={person.photo} alt={person.name} /> : <AvatarFallback>{initials}</AvatarFallback>}
          </Avatar>
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <CardTitle className="text-2xl font-bold">{person.name}</CardTitle>
              <Badge>{proximityLabels[person.proximity_level] || 'Proximidade não informada'}</Badge>
            </div>
            <div className="flex flex-wrap gap-3 text-sm text-text-muted">
              <span>{person.age} anos</span>
              <span>•</span>
              <span>{formatNumber(totals.totalMeetingsPerYear)} encontros/ano</span>
              <span>•</span>
              <span>Desde {person.start_meeting_year}</span>
            </div>
          </div>
        </div>
        <div className="space-y-3 pt-4">
          <div className="flex items-center justify-between text-sm font-medium">
            <span>Jornada compartilhada</span>
            <span>{Math.round(totals.percentComplete)}%</span>
          </div>
          <Progress value={totals.percentComplete} />
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-6">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatBox title="Encontros restantes" value={totals.remainingMeetings} highlight />
          <StatBox title="Fins de semana restantes" value={totals.remainingWeekends} />
          <StatBox title="Natais restantes" value={totals.remainingChristmas} />
          <StatBox title="Anos novos restantes" value={totals.remainingNewYears} />
        </div>
        <Button variant="ghost" className="self-start" onClick={() => setExpanded((prev) => !prev)}>
          <span className="flex items-center gap-2 text-sm font-medium text-primary">
            {expanded ? 'Menos detalhes' : 'Mais detalhes'}
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </span>
        </Button>
        {expanded && (
          <div className="space-y-8">
            <section className="space-y-3">
              <h3 className="text-lg font-semibold text-primary">Tipos de encontros</h3>
              <div className="grid gap-3 md:grid-cols-2">
                {meetingEstimates.map((meeting) => (
                  <div key={meeting.place} className="rounded-lg border border-border bg-card p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-text">{meeting.place}</p>
                        <p className="text-xs text-text-muted">{frequencyLabels[meeting.frequency]}</p>
                      </div>
                      <Badge variant="outline">{meeting.times_per_frequency}×</Badge>
                    </div>
                    <div className="mt-4 space-y-2 text-sm text-text-muted">
                      <p>
                        <strong className="text-text">Total realizados:</strong> {formatNumber(meeting.total_meetings || 0)}
                      </p>
                      <p>
                        <strong className="text-text">Por ano:</strong> {formatNumber(meeting.perYear)}
                      </p>
                      <p>
                        <strong className="text-text">Restantes:</strong> {formatNumber(meeting.remaining)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
            <section className="grid gap-4 md:grid-cols-3">
              <InfoCard
                icon={<CalendarDays className="h-5 w-5 text-primary" />}
                title="Idade & Expectativa"
                items={[
                  { label: 'Idade atual', value: `${person.age} anos` },
                  { label: 'Expectativa de vida', value: `${person.life_expectancy} anos` },
                  { label: 'Anos restantes', value: `${formatNumber(totals.yearsRemaining)} anos` },
                ]}
              />
              <InfoCard
                icon={<MapPin className="h-5 w-5 text-primary" />}
                title="Frequência de encontros"
                items={[
                  { label: 'Encontros por ano', value: formatNumber(totals.totalMeetingsPerYear) },
                  { label: 'Total realizados', value: formatNumber(totals.totalMeetingsDone) },
                  { label: 'Total estimado', value: formatNumber(totals.totalPossibleMeetings) },
                ]}
              />
              <InfoCard
                icon={<Sparkles className="h-5 w-5 text-primary" />}
                title="Eventos especiais"
                items={[
                  { label: 'Carnavais restantes', value: formatNumber(totals.remainingCarnivals) },
                  { label: 'Aniversários restantes', value: formatNumber(totals.yearsRemaining) },
                  { label: 'Feriados estimados', value: formatNumber(totals.yearsRemaining * 3) },
                ]}
              />
            </section>
            <section className="rounded-2xl border border-primary-light bg-primary-light/70 p-6">
              <h3 className="text-lg font-semibold text-primary">Reflexão</h3>
              <p className="mt-3 text-sm text-text">
                Com {person.name}, você provavelmente já compartilhou cerca de {formatNumber(totals.totalMeetingsDone)}
                encontros. Considerando a expectativa de vida, vocês ainda podem se encontrar aproximadamente
                {` ${formatNumber(totals.remainingMeetings)} `}vezes. Cada momento é único e precioso. Valorize o tempo
                juntos e crie memórias significativas.
              </p>
            </section>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function StatBox({ title, value, highlight }) {
  return (
    <div
      className={`rounded-xl border border-border bg-card p-4 shadow-sm ${
        highlight ? 'border-primary bg-primary-light/70' : ''
      }`}
    >
      <p className="text-xs uppercase tracking-wide text-text-muted">{title}</p>
      <p className="mt-2 text-2xl font-semibold text-primary">{formatNumber(value)}</p>
    </div>
  );
}

function InfoCard({ icon, title, items }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-center gap-2">
        {icon}
        <h4 className="text-sm font-semibold text-text">{title}</h4>
      </div>
      <ul className="mt-4 space-y-2 text-sm text-text-muted">
        {items.map((item) => (
          <li key={item.label} className="flex justify-between gap-2">
            <span>{item.label}</span>
            <span className="font-medium text-text">{item.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
