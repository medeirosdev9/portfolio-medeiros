import {
  BadgeCheck,
  CircleCheck,
  Hammer,
  Layers,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import {
  type Project,
  type ProjectCategory,
  type ProjectStatus,
  projectStatusLabels,
} from "@/content/projects";
import { cn } from "@/lib/cn";

const categoryIcons: Record<ProjectCategory, LucideIcon> = {
  "Projeto para cliente": BadgeCheck,
  "Plataforma web": Layers,
};

const statusIcons: Record<ProjectStatus, LucideIcon> = {
  published: CircleCheck,
  "in-development": Hammer,
};

type BadgeProps = {
  icon: LucideIcon;
  children: ReactNode;
  className?: string;
};

function Badge({ icon: Icon, children, className }: BadgeProps) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 border border-accent/35 py-1.5 pr-3 pl-2.5 text-[13px] leading-label font-medium text-accent",
        className,
      )}
    >
      <Icon aria-hidden className="size-[15px]" />
      {children}
    </p>
  );
}

type StatusBadgeProps = {
  status: ProjectStatus;
  className?: string;
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <Badge icon={statusIcons[status]} className={className}>
      {projectStatusLabels[status]}
    </Badge>
  );
}

type ProjectBadgesProps = {
  project: Project;
  className?: string;
};

// Categoria e status, lado a lado quando há espaço.
export function ProjectBadges({ project, className }: ProjectBadgesProps) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      <Badge icon={categoryIcons[project.category]}>{project.category}</Badge>
      <StatusBadge status={project.status} />
    </div>
  );
}
