import { FormEvent, useState } from "react";
import type { CreateLimitPayload } from "../api/client";

interface LimitFormProps {
  onSubmit: (payload: CreateLimitPayload) => Promise<void>;
}

export function LimitForm({ onSubmit }: LimitFormProps) {
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("NGN");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const parsedAmount = Number(amount);
    if (!category.trim() || Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      setFormError("Enter a category and an amount greater than zero.");
      return;
    }

    setIsSubmitting(true);

    try {
      await onSubmit({
        category,
        amount: parsedAmount,
        currency
      });
      setCategory("");
      setAmount("");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      className="grid gap-4 rounded-lg border border-[#d8e0d8] bg-white p-[22px]"
      onSubmit={handleSubmit}
    >
      <div className="mb-0 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <h2 className="mb-1 text-lg font-extrabold">Create Limit</h2>
          <p className="text-muted">Add a category cap for the current activity data.</p>
        </div>
      </div>

      <label className="grid gap-2 text-sm font-bold text-[#384650]">
        Category
        <input
          className="min-h-11 rounded-lg border border-[#cdd8d1] bg-[#fbfcfb] px-3 text-ink outline-brand/20 focus:outline focus:outline-4"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          placeholder="e.g. Food"
          maxLength={80}
        />
      </label>

      <div className="grid gap-3 md:grid-cols-[1fr_120px]">
        <label className="grid gap-2 text-sm font-bold text-[#384650]">
          Amount
          <input
            className="min-h-11 rounded-lg border border-[#cdd8d1] bg-[#fbfcfb] px-3 text-ink outline-brand/20 focus:outline focus:outline-4"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="500"
            inputMode="decimal"
          />
        </label>
        <label className="grid gap-2 text-sm font-bold text-[#384650]">
          Currency
          <select
            className="min-h-11 rounded-lg border border-[#cdd8d1] bg-[#fbfcfb] px-3 text-ink outline-brand/20 focus:outline focus:outline-4"
            value={currency}
            onChange={(event) => setCurrency(event.target.value)}
          >
            <option value="NGN">NGN</option>
            <option value="USD">USD</option>
            <option value="GBP">GBP</option>
          </select>
        </label>
      </div>

      {formError ? (
        <p className="rounded-lg bg-[#fff1f0] px-3 py-2.5 text-[#b42318]">{formError}</p>
      ) : null}

      <button
        type="submit"
        className="min-h-11 rounded-lg bg-brand px-[18px] font-bold text-white outline-brand/20 focus:outline focus:outline-4 disabled:cursor-not-allowed disabled:opacity-65"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Creating..." : "Create limit"}
      </button>
    </form>
  );
}
