import { useQuery } from "@tanstack/react-query";
import { fixturesApi } from "@/lib/api/fixtures";

export const fixtureKeys = {
  all: ["fixtures"] as const,

  live: () => [...fixtureKeys.all, "live"] as const,

  byDate: (date: string) =>
    [...fixtureKeys.all, "date", date] as const,

  detail: (id: string) =>
    [...fixtureKeys.all, "detail", id] as const,

  events: (id: string) =>
    [...fixtureKeys.all, "events", id] as const,
};

export function useLiveFixtures(enabled: boolean = true) {
  return useQuery({
    queryKey: fixtureKeys.live(),
    queryFn: fixturesApi.getLiveFixtures,
    refetchInterval: 15_000,
    enabled
  });
}

export function useFixturesByDate(date: string,  enabled = true) {
  return useQuery({
    queryKey: fixtureKeys.byDate(date),
    queryFn: () => fixturesApi.getFixturesByDate(date),
    enabled: Boolean(date) && enabled,
  });
}

export function useFixture(id: string, enabled = true) {
  return useQuery({
    queryKey: fixtureKeys.detail(id),
    queryFn: () => fixturesApi.getFixtureById(id),
    enabled: Boolean(id) && enabled,
  });
}

export function useFixtureEvents(id: string, enabled = true) {
  return useQuery({
    queryKey: fixtureKeys.events(id),
    queryFn: () => fixturesApi.getFixtureEvents(id),
    enabled: Boolean(id) && enabled,
  });
}