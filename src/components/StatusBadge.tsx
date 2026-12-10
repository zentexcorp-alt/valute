import { QuoteStatus } from "@/lib/types";

const styles: Record<QuoteStatus, string> = {
  draft: "bg-gray-100 text-gray-700",
  sent: "bg-blue-100 text-blue-800",
  viewed: "bg-amber-100 text-amber-800",
  accepted: "bg-green-100 text-green-800",
  paid: "bg-teal-100 text-teal-800",
};

export default function StatusBadge({ status }: { status: QuoteStatus }) {
  return <span className={`badge ${styles[status]}`}>{status.toUpperCase()}</span>;
}
