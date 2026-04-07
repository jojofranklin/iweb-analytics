'use client';

import Link from 'next/link';
import { ChartBar } from '@phosphor-icons/react';
import { Badge } from '@/components/ui/badge';
import { attritionPreview } from '@/lib/mock-data';

export function ZoneDashboards() {
  return (
    <div className="bg-card border border-border rounded-md">
      {/* Zone header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-border/60">
        <div className="flex items-center gap-[10px]">
          <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
            <ChartBar size={15} weight="fill" className="text-muted-foreground" />
          </div>
          <span className="text-[15px] font-semibold text-foreground">Pre-Built Dashboards</span>
          <Badge variant="destructive" className="text-[12px] font-semibold tracking-[0.06em] uppercase px-[9px] py-[3px]">
            5 signals
          </Badge>
        </div>
        <Link
          href="/dashboards/attrition"
          className="text-[14px] text-primary font-medium cursor-pointer hover:text-primary/80 whitespace-nowrap transition-colors"
        >
          Open full report →
        </Link>
      </div>

      {/* Zone body */}
      <div className="p-5">
        {/* Callout */}
        <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 border-l-[3px] border-l-amber-400 rounded-md px-[18px] py-[14px] mb-[18px] text-[15px] text-foreground leading-relaxed">
          <strong className="font-semibold text-amber-700 dark:text-amber-400">Action needed —</strong>{' '}
          5 customers show strong attrition signals this month. Three rated High Risk with declining inbound
          deposits exceeding 40%. Consider proactive outreach before they shift their primary banking relationship.
        </div>

        {/* Mini stats */}
        <div className="grid grid-cols-3 gap-[10px] mb-[18px]">
          <div className="bg-muted rounded-md px-4 py-[14px]">
            <div className="text-[12px] font-bold tracking-[0.09em] uppercase text-muted-foreground mb-[6px]">Flagged</div>
            <div className="text-[22px] font-medium text-foreground leading-none" style={{ fontFamily: 'Noto Sans, system-ui, sans-serif' }}>5</div>
            <div className="text-[13px] text-destructive mt-[5px]">+2 vs. prior period</div>
          </div>
          <div className="bg-muted rounded-md px-4 py-[14px]">
            <div className="text-[12px] font-bold tracking-[0.09em] uppercase text-muted-foreground mb-[6px]">Avg. decline</div>
            <div className="text-[22px] font-medium text-foreground leading-none" style={{ fontFamily: 'Noto Sans, system-ui, sans-serif' }}>−34%</div>
            <div className="text-[13px] text-amber-600 dark:text-amber-400 mt-[5px]">Worsening</div>
          </div>
          <div className="bg-muted rounded-md px-4 py-[14px]">
            <div className="text-[12px] font-bold tracking-[0.09em] uppercase text-muted-foreground mb-[6px]">Volume at risk</div>
            <div className="text-[22px] font-medium text-foreground leading-none" style={{ fontFamily: 'Noto Sans, system-ui, sans-serif' }}>$6.8M</div>
            <div className="text-[13px] text-destructive mt-[5px]">Down from $10.3M</div>
          </div>
        </div>

        {/* Table */}
        <table className="w-full border-collapse">
          <thead>
            <tr>
              {['Customer', 'Signal', '30-day vol.', 'Change', 'Risk'].map((h) => (
                <th
                  key={h}
                  className="text-[12px] font-bold tracking-[0.07em] uppercase text-muted-foreground text-left pr-[14px] pb-[10px] border-b border-border/60"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {attritionPreview.map((row, i) => (
              <tr key={i}>
                <td className="text-[14px] font-medium text-foreground pr-[14px] py-[11px] border-b border-border/40 last:border-b-0">
                  {row.customer}
                </td>
                <td className="text-[14px] text-muted-foreground pr-[14px] py-[11px] border-b border-border/40">
                  {row.signal}
                </td>
                <td className="text-[14px] text-muted-foreground pr-[14px] py-[11px] border-b border-border/40">
                  {row.volume}
                </td>
                <td className={`text-[14px] pr-[14px] py-[11px] border-b border-border/40 ${
                  row.changeDir === 'down' ? 'text-destructive' : 'text-amber-600 dark:text-amber-400'
                }`}>
                  {row.change}
                </td>
                <td className="pr-[14px] py-[11px] border-b border-border/40">
                  <span className={`inline-block text-[12px] font-semibold px-2 py-[3px] rounded ${
                    row.risk === 'High'
                      ? 'bg-red-100 dark:bg-red-950/50 text-red-700 dark:text-red-400'
                      : 'bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400'
                  }`}>
                    {row.risk}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
