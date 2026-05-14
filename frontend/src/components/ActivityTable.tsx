import type { ActivityRecord } from "../api/client";

interface ActivityTableProps {
  activities: ActivityRecord[];
}

const dateFormatter = new Intl.DateTimeFormat("en-NG", {
  day: "2-digit",
  month: "short",
  year: "numeric"
});

export function ActivityTable({ activities }: ActivityTableProps) {
  if (activities.length === 0) {
    return <div className="rounded-lg bg-[#f7f9f8] p-[18px] text-muted">No activities available.</div>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-[680px] w-full border-collapse">
        <thead>
          <tr>
            <th className="border-b border-[#e5ebe7] px-2.5 py-[13px] text-left align-middle text-xs uppercase text-muted">
              Date
            </th>
            <th className="border-b border-[#e5ebe7] px-2.5 py-[13px] text-left align-middle text-xs uppercase text-muted">
              Category
            </th>
            <th className="border-b border-[#e5ebe7] px-2.5 py-[13px] text-left align-middle text-xs uppercase text-muted">
              Description
            </th>
            <th className="border-b border-[#e5ebe7] px-2.5 py-[13px] text-left align-middle text-xs uppercase text-muted">
              Amount
            </th>
          </tr>
        </thead>
        <tbody>
          {activities.map((activity) => (
            <tr key={activity.id}>
              <td className="border-b border-[#e5ebe7] px-2.5 py-[13px] text-left align-middle">
                {dateFormatter.format(new Date(activity.occurredAt))}
              </td>
              <td className="border-b border-[#e5ebe7] px-2.5 py-[13px] text-left align-middle">
                {activity.category}
              </td>
              <td className="border-b border-[#e5ebe7] px-2.5 py-[13px] text-left align-middle">
                {activity.description}
              </td>
              <td className="border-b border-[#e5ebe7] px-2.5 py-[13px] text-left align-middle">
                NGN {activity.amount.toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
