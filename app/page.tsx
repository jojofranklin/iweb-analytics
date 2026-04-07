import { StatStrip } from '@/components/stat-strip';
import { ZoneDashboards } from '@/components/zone-dashboards';
import { ZoneExplore } from '@/components/zone-explore';
import { ZoneQueryPreview } from '@/components/zone-query-preview';

export default function HomePage() {
  return (
    <>
      {/* Page header */}
      <div className="px-[30px] py-[22px] flex-shrink-0 border-b border-border bg-card">
        <h1
          className="font-display text-[26px] font-medium text-foreground tracking-tight mb-1"
        >
          Good morning, Jana.
        </h1>
        <p className="text-[14px] text-muted-foreground">
          Monday, December 15 · First Regional Bank
        </p>
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto px-[30px] py-6 flex flex-col gap-[18px]">
        <StatStrip />
        <ZoneDashboards />
        <ZoneExplore />
        <ZoneQueryPreview />
      </div>
    </>
  );
}
