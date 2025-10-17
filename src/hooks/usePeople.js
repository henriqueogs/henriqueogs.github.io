import { useCallback } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Person } from '../entities/Person';

export function usePeople() {
  const queryClient = useQueryClient();

  const listQuery = useQuery({
    queryKey: ['people'],
    queryFn: () => Person.list(),
  });

  const createMutation = useMutation({
    mutationFn: (data) => Person.create(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['people'] }),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => Person.update(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['people'] }),
  });

  const findPerson = useCallback((id) => Person.find(id), []);

  return {
    listQuery,
    createMutation,
    updateMutation,
    findPerson,
  };
}
