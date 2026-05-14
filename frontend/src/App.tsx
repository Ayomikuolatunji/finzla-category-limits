"use client";

import { useCallback, useEffect, useState } from "react";
import {
  createLimit,
  getActivities,
  getLimitSummaries,
  type ActivityRecord,
  type CreateLimitPayload,
  type LimitSummary
} from "./api/client";
import { ActivityTable } from "./components/ActivityTable";
import { LimitForm } from "./components/LimitForm";
import { LimitSummaryTable } from "./components/LimitSummaryTable";

export function App() {
  const [summaries, setSummaries] = useState<LimitSummary[]>([]);
  const [activities, setActivities] = useState<ActivityRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDashboard = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const [summaryData, activityData] = await Promise.all([
        getLimitSummaries(),
        getActivities()
      ]);

      setSummaries(summaryData);
      setActivities(activityData);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to load data");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  async function handleCreateLimit(payload: CreateLimitPayload) {
    setError(null);

    try {
      await createLimit(payload);
      await loadDashboard();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to create limit");
    }
  }

  const totalUsage = summaries.reduce((sum, item) => sum + item.usage, 0);
  const exceededCount = summaries.filter((item) => item.status === "Exceeded").length;

  return (
    <main className="mx-auto max-w-[1180px] px-3 py-5 text-ink md:px-5 md:py-8">
      <section className="mb-[18px] flex flex-col gap-6 rounded-lg border border-[#d8e0d8] bg-[#fdfbf5] p-5 md:flex-row md:items-end md:justify-between md:p-7">
        <div>
          <p className="mb-2 text-xs font-extrabold uppercase text-brand">
            Finzla Technical Assessment
          </p>
          <h1 className="mb-3 text-[2rem] font-extrabold leading-none md:text-[3.5rem]">
            Category Limits
          </h1>
          <p className="text-muted">
            Create limits, review activity records, and compare each category against current usage.
          </p>
        </div>
        <div
          className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-3 md:min-w-[330px]"
          aria-label="Dashboard metrics"
        >
          <div className="rounded-lg border border-[#dde5df] bg-white p-3.5">
            <span className="block text-[1.6rem] font-extrabold">{summaries.length}</span>
            <small className="text-xs uppercase text-muted">limits</small>
          </div>
          <div className="rounded-lg border border-[#dde5df] bg-white p-3.5">
            <span className="block text-[1.6rem] font-extrabold">{totalUsage.toLocaleString()}</span>
            <small className="text-xs uppercase text-muted">usage</small>
          </div>
          <div className="rounded-lg border border-[#dde5df] bg-white p-3.5">
            <span className="block text-[1.6rem] font-extrabold text-[#b42318]">
              {exceededCount}
            </span>
            <small className="text-xs uppercase text-muted">exceeded</small>
          </div>
        </div>
      </section>

      {error ? (
        <div className="mb-[18px] rounded-lg bg-[#fff1f0] px-3.5 py-3 text-[#b42318]">
          {error}
        </div>
      ) : null}

      <section className="mb-[18px] grid items-start gap-[18px] lg:grid-cols-[360px_1fr]">
        <LimitForm onSubmit={handleCreateLimit} />
        <div className="min-w-0 rounded-lg border border-[#d8e0d8] bg-white p-[22px]">
          <div className="mb-[18px] flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <h2 className="mb-1 text-lg font-extrabold">Usage Summary</h2>
              <p className="text-muted">Statuses follow the 80% and 100% thresholds from the brief.</p>
            </div>
            <button
              type="button"
              className="min-h-11 rounded-lg bg-[#edf4f0] px-[18px] font-bold text-brand outline-brand/20 focus:outline focus:outline-4"
              onClick={() => void loadDashboard()}
            >
              Refresh
            </button>
          </div>
          {isLoading ? (
            <div className="rounded-lg bg-[#f7f9f8] p-[18px] text-muted">Loading summary...</div>
          ) : null}
          {!isLoading ? <LimitSummaryTable summaries={summaries} /> : null}
        </div>
      </section>

      <section className="rounded-lg border border-[#d8e0d8] bg-white p-[22px]">
        <div className="mb-[18px] flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <h2 className="mb-1 text-lg font-extrabold">Activity Records</h2>
            <p className="text-muted">Mock records are read-only for this assessment.</p>
          </div>
        </div>
        {isLoading ? (
          <div className="rounded-lg bg-[#f7f9f8] p-[18px] text-muted">Loading activities...</div>
        ) : null}
        {!isLoading ? <ActivityTable activities={activities} /> : null}
      </section>
    </main>
  );
}
