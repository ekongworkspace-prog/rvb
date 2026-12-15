import { useQuery } from "@tanstack/react-query";
import { fixturesApi } from "@/lib/api/fixtures";

export const fixtureKeys = {
  all: ["fixtures"] as const,

  live: () => [...fixtureKeys.all, "live"] as const,

  byDate: (date: string) =>
    [...fixtureKeys.all, "date", date] as const,

  results: () => [...fixtureKeys.all, "results"] as const,

  todaysResults: () =>
    [...fixtureKeys.results(), "today"] as const,

  yesterdaysResults: () =>
    [...fixtureKeys.results(), "yesterday"] as const,

  resultsByDate: (date: string) =>
    [...fixtureKeys.results(), "date", date] as const,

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
    enabled,
  });
}

export function useFixturesByDate(
  date: string,
  enabled = true
) {
  return useQuery({
    queryKey: fixtureKeys.byDate(date),
    queryFn: () => fixturesApi.getFixturesByDate(date),
    enabled: Boolean(date) && enabled,
    refetchInterval: 30_000,
  });
}

export function useTodaysResults(enabled = true) {
  return useQuery({
    queryKey: fixtureKeys.todaysResults(),
    queryFn: fixturesApi.getTodaysResults,
    enabled,
    refetchInterval: 30_000,
  });
}

export function useYesterdaysResults(enabled = true) {
  return useQuery({
    queryKey: fixtureKeys.yesterdaysResults(),
    queryFn: fixturesApi.getYesterdaysResults,
    enabled,
    refetchInterval: 60_000,
  });
}

export function useResultsByDate(
  date: string,
  enabled = true
) {
  return useQuery({
    queryKey: fixtureKeys.resultsByDate(date),
    queryFn: () => fixturesApi.getResultsByDate(date),
    enabled: Boolean(date) && enabled,
    refetchInterval: 60_000,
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