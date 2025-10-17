import { useMemo, useState } from 'react';
import { usePeople } from '../hooks/usePeople';
import { FilterBar } from '../components/list/FilterBar';
import { PersonCard } from '../components/list/PersonCard';
import { EmptyState } from '../components/list/EmptyState';
import { Card, CardContent } from '../components/ui/card';

function sortPeople(people, sort) {
  const sorted = [...people];
  switch (sort) {
    case 'name-asc':
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'name-desc':
      sorted.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case 'age-asc':
      sorted.sort((a, b) => a.age - b.age);
      break;
    case 'age-desc':
      sorted.sort((a, b) => b.age - a.age);
      break;
    case 'meetings-asc':
      sorted.sort((a, b) => calculateRemainingMeetings(b) - calculateRemainingMeetings(a));
      break;
    case 'meetings-desc':
      sorted.sort((a, b) => calculateRemainingMeetings(a) - calculateRemainingMeetings(b));
      break;
    default:
      break;
  }
  return sorted;
}

function calculateRemainingMeetings(person) {
  const yearsRemaining = Math.max(0, person.life_expectancy - person.age);
  const perYear = person.meetings.reduce((sum, meeting) => {
    const frequencies = { daily: 365, weekly: 52, monthly: 12, yearly: 1 };
    return sum + meeting.times_per_frequency * (frequencies[meeting.frequency] || 0);
  }, 0);
  return yearsRemaining * perYear;
}

export default function ListPage() {
  const { listQuery } = usePeople();
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('name-asc');

  const filteredPeople = useMemo(() => {
    if (!listQuery.data) return [];
    const normalized = search.trim().toLowerCase();
    const result = normalized
      ? listQuery.data.filter((person) => person.name.toLowerCase().includes(normalized))
      : listQuery.data;
    return sortPeople(result, sort);
  }, [listQuery.data, search, sort]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary">Pessoas importantes</h1>
          <p className="text-sm text-text-muted">Visualize os momentos que ainda pode compartilhar com quem você ama.</p>
        </div>
      </div>
      <FilterBar search={search} onSearchChange={setSearch} sort={sort} onSortChange={setSort} />
      {listQuery.isLoading && (
        <div className="grid gap-6 md:grid-cols-2">
          {[...Array(2)].map((_, index) => (
            <Card key={index} className="animate-pulse">
              <CardContent className="h-72" />
            </Card>
          ))}
        </div>
      )}
      {listQuery.isSuccess && filteredPeople.length === 0 && <EmptyState />}
      {listQuery.isSuccess && filteredPeople.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2">
          {filteredPeople.map((person) => (
            <PersonCard key={person.id} person={person} />
          ))}
        </div>
      )}
    </div>
  );
}
