import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useGreeting(name: string) {
  const { actor, isFetching } = useActor();

  return useQuery<string>({
    queryKey: ['greeting', name],
    queryFn: async () => {
      if (!actor) return '';
      return actor.greet(name);
    },
    enabled: !!actor && !isFetching && !!name,
  });
}
