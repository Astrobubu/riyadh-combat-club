import type { IconType } from "react-icons";
import {
  GiBlackBelt,
  GiBodyBalance,
  GiBoxingGlove,
  GiFist,
  GiHighKick,
  GiPunch,
} from "react-icons/gi";

const ICONS: Record<string, IconType> = {
  "muay-thai": GiHighKick,
  boxing: GiBoxingGlove,
  wrestling: GiBodyBalance,
  kickboxing: GiPunch,
  "jiu-jitsu": GiBlackBelt,
  mma: GiFist,
};

export function DisciplineIcon({ id, className }: { id: string; className?: string }) {
  const Icon = ICONS[id] ?? GiPunch;

  return <Icon className={className} aria-hidden="true" focusable="false" size={28} />;
}
