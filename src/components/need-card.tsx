import type { NeedWithProgress } from "@/features/needs/service";
import { Badge, ButtonLink, Card, Progress } from "./ui";

export const priorityLabels = { LOW: "Faible", MEDIUM: "Moyenne", HIGH: "Haute", URGENT: "Urgente" } as const;

export function NeedCard({ need }: { need: NeedWithProgress }) {
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold">{need.title}</h3>
        <Badge>{priorityLabels[need.priority]}</Badge>
      </div>
      <p className="grow text-slate-600">{need.description}</p>
      <Progress
        value={need.receivedQuantity}
        max={need.targetQuantity}
        label={`${need.receivedQuantity} / ${need.targetQuantity} ${need.unit}`}
      />
      <ButtonLink secondary href={`/don?besoin=${need.id}`}>
        Aider pour ce besoin
      </ButtonLink>
    </Card>
  );
}
