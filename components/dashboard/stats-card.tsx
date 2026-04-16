import { Card } from "@/components/ui/card";

export function StatsCard({
  title,
  value,
  meta,
}: {
  title: string;
  value: string;
  meta: string;
}) {
  return (
    <Card className="bg-background-secondary">
      <p className="text-sm font-medium text-text-tertiary">{title}</p>
      <p className="mt-4 font-mono text-3xl text-text-primary">{value}</p>
      <p className="mt-3 text-sm text-text-secondary">{meta}</p>
    </Card>
  );
}
