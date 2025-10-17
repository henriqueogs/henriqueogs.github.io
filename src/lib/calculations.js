import { frequencyToYear } from './utils';

export function calculateMeetingsPerYear(meeting) {
  return meeting.times_per_frequency * (frequencyToYear[meeting.frequency] || 0);
}

export function calculateTotals(person) {
  const yearsKnown = new Date().getFullYear() - person.start_meeting_year;
  const yearsRemaining = Math.max(0, person.life_expectancy - person.age);

  const perYearPerMeeting = person.meetings.map(calculateMeetingsPerYear);
  const totalMeetingsPerYear = perYearPerMeeting.reduce((sum, value) => sum + value, 0);
  const totalMeetingsDone = person.meetings.reduce((sum, meeting) => sum + (meeting.total_meetings || 0), 0);

  const totalPossibleMeetings = Math.max(0, (person.life_expectancy - Math.max(0, person.age - yearsKnown)) * totalMeetingsPerYear);
  const remainingMeetings = Math.max(0, yearsRemaining * totalMeetingsPerYear);
  const percentComplete = totalPossibleMeetings
    ? Math.min(100, (totalMeetingsDone / totalPossibleMeetings) * 100)
    : 0;

  return {
    yearsKnown,
    yearsRemaining,
    totalMeetingsPerYear,
    totalMeetingsDone,
    totalPossibleMeetings,
    remainingMeetings,
    percentComplete,
    remainingWeekends: Math.max(0, yearsRemaining * 52),
    remainingChristmas: Math.max(0, yearsRemaining),
    remainingNewYears: Math.max(0, yearsRemaining),
    remainingCarnivals: Math.max(0, yearsRemaining),
  };
}

export function calculateMeetingEstimates(person) {
  const { yearsRemaining } = calculateTotals(person);

  return person.meetings.map((meeting) => {
    const perYear = calculateMeetingsPerYear(meeting);
    const estimatedTotal = perYear * Math.max(0, yearsRemaining);
    return {
      ...meeting,
      perYear,
      remaining: Math.max(0, estimatedTotal - (meeting.total_meetings || 0)),
    };
  });
}
