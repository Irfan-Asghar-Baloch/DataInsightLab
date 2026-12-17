import type { LucideIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
  iconStyle: string;
}

function KPICard({
  title,
  value,
  description,
  icon: Icon,
  iconStyle,
}: KPICardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">

      <div className="flex items-start gap-4">

        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${iconStyle}`}>
          <Icon size={23} strokeWidth={1.8} />
        </div>

        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-600">
            {title}
          </p>

          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            {value}
          </h2>
        </div>

      </div>

      <p className="mt-4 text-xs text-slate-500">
        {description}
      </p>

    </article>
  );
}

export default KPICard;