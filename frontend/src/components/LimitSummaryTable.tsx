import type { LimitSummary, UsageStatus } from "../api/client";

const statusClass: Record<UsageStatus, string> = {
  "On Track": "bg-[#e7f6ee] text-[#176342]",
  Warning: "bg-[#fff2cc] text-[#8a5a00]",
  Exceeded: "bg-[#fde8e6] text-[#b42318]"
};

interface LimitSummaryTableProps {
  summaries: LimitSummary[];
}

export function LimitSummaryTable({ summaries }: LimitSummaryTableProps) {
  if (summaries.length === 0) {
    return <div className="rounded-lg bg-[#f7f9f8] p-[18px] text-muted">No limits created yet.</div>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-[680px] w-full border-collapse">
        <thead>
          <tr>
            <th className="border-b border-[#e5ebe7] px-2.5 py-[13px] text-left align-middle text-xs uppercase text-muted">
              Category
            </th>
            <th className="border-b border-[#e5ebe7] px-2.5 py-[13px] text-left align-middle text-xs uppercase text-muted">
              Limit
            </th>
            <th className="border-b border-[#e5ebe7] px-2.5 py-[13px] text-left align-middle text-xs uppercase text-muted">
              Usage
            </th>
            <th className="border-b border-[#e5ebe7] px-2.5 py-[13px] text-left align-middle text-xs uppercase text-muted">
              Progress
            </th>
            <th className="border-b border-[#e5ebe7] px-2.5 py-[13px] text-left align-middle text-xs uppercase text-muted">
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          {summaries.map((summary) => (
            <tr key={summary.limit.id}>
              <td className="border-b border-[#e5ebe7] px-2.5 py-[13px] text-left align-middle">
                <strong>{summary.limit.category}</strong>
              </td>
              <td className="border-b border-[#e5ebe7] px-2.5 py-[13px] text-left align-middle">
                {summary.limit.currency} {summary.limit.amount.toLocaleString()}
              </td>
              <td className="border-b border-[#e5ebe7] px-2.5 py-[13px] text-left align-middle">
                {summary.limit.currency} {summary.usage.toLocaleString()}
              </td>
              <td className="border-b border-[#e5ebe7] px-2.5 py-[13px] text-left align-middle">
                <div className="grid grid-cols-[minmax(110px,1fr)_56px] items-center gap-2.5">
                  <div className="h-[9px] overflow-hidden rounded-full bg-[#e8eeea]" aria-hidden="true">
                    <span
                      className="block h-full bg-brand"
                      style={{ width: `${Math.min(summary.percentageUsed, 120)}%` }}
                    />
                  </div>
                  <span>{summary.percentageUsed}%</span>
                </div>
              </td>
              <td className="border-b border-[#e5ebe7] px-2.5 py-[13px] text-left align-middle">
                <span
                  className={`inline-flex min-w-[92px] justify-center rounded-full px-2.5 py-1.5 text-sm font-extrabold ${statusClass[summary.status]}`}
                >
                  {summary.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
