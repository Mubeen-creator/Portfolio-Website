import { useQuery } from "@tanstack/react-query";
import { inquiryEndpoint } from "../contact";
export type Entry = {
  id: string;
  name: string;
  email: string;
  status: string;
  company: string | null;
  project_type: string | null;
  submitted_at: string;
  starred: boolean;
};
export type Detail = Entry & {
  internal_notes: string;
  updated_at: string;
  project_details: string;
  budget: string | null;
  mail: {
    channel: string;
    state: string;
    reason: string | null;
    attempts: number;
    started: string | null;
  }[];
};
type Summary = {
  total: number;
  unread: number;
  month: number;
  today: number;
  replied: number;
  fresh: Entry[];
  recent: Entry[];
};
export async function inbox<T>(input: Record<string, unknown>): Promise<T> {
  const response = await fetch(inquiryEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || result?.value == null)
    throw Error(result?.error || "Inbox unavailable. Please retry.");
  return result.value;
}
export function useInbox<T>(input: Record<string, unknown>) {
  return useQuery({
    queryKey: ["inquiries", input],
    queryFn: () => inbox<T>(input),
    enabled: typeof window !== "undefined",
    retry: false,
    gcTime: 0,
    staleTime: 10000,
    refetchInterval: input["op"] === "summary" ? 90000 : false,
  });
}
export function useSummary() {
  return useInbox<Summary>({ op: "summary" });
}
