'use client';

import Link from 'next/link';
import { Sparkle } from '@phosphor-icons/react';
import { Badge } from '@/components/ui/badge';
import { ChartContainer } from '@/components/ui/chart';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { queryResults, wireTrendData } from '@/lib/mock-data';
import type { ChartConfig } from '@/components/ui/chart';

const chartConfig: ChartConfig = {
  volume: {
    label: 'Wire Volume',
    color: 'var(--color-chart-1)',
  },
};

export function ZoneQueryPreview() {
  return (
    <div className="bg-card border border-border rounded-md">
      {/* Zone header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-border/60">
        <div className="flex items-center gap-[10px]">
          <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
            <Sparkle size={15} weight="fill" className="text-muted-foreground" />
          </div>
          <span className="text-[15px] font-semibold text-foreground">Ask Anything</span>
          <Badge
            variant="secondary"
            className="text-[12px] font-semibold tracking-[0.06em] uppercase px-[9px] py-[3px] bg-green-100 dark:bg-green-950/50 text-green-700 dark:text-green-400 border-0"
          >
            Last query · Dec 15
          </Badge>
        </div>
        <Link
          href="/query"
          className="text-[14px] text-primary font-medium cursor-pointer hover:text-primary/80 whitespace-nowrap transition-colors"
        >
          Start new query →
        </Link>
      </div>

      {/* Zone body */}
      <div className="p-5">
        <div className="bg-muted rounded-md px-5 py-[18px]">

          {/* Query question — hero position */}
          <div className="text-[14px] font-medium text-foreground italic mb-5 pb-5 border-b border-border">
            &ldquo;Show me business customers who sent more than 5 wires last month but have no ACH origination in the past 6 months&rdquo;
          </div>

          {/* Two-column: chart left, table right */}
          <div className="grid grid-cols-[1fr_1.6fr] gap-6 items-start">

            {/* Left — area chart */}
            <div>
              <div className="text-[12px] font-bold tracking-[0.07em] uppercase text-muted-foreground mb-3">
                Wire volume trend
              </div>
              <ChartContainer config={chartConfig} className="h-[160px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={wireTrendData} margin={{ top: 4, right: 4, left: 4, bottom: 0 }}>
                    <defs>
                      <linearGradient id="volumeGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-chart-1)" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="var(--color-chart-1)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="month"
                      tick={{ fontSize: 10, fill: 'var(--color-muted-foreground)' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis hide />
                    <Tooltip
                      contentStyle={{
                        fontSize: 12,
                        border: '1px solid var(--color-border)',
                        background: 'var(--color-card)',
                        color: 'var(--color-card-foreground)',
                      }}
                      formatter={(value) => [`$${(Number(value) / 1000000).toFixed(1)}M`, 'Volume']}
                    />
                    <Area
                      type="monotone"
                      dataKey="volume"
                      stroke="var(--color-chart-1)"
                      strokeWidth={2}
                      fill="url(#volumeGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartContainer>
            </div>

            {/* Right — results table */}
            <div>
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    {['Customer', 'Wires', 'Volume', 'ACH (6mo)', 'Action'].map((h) => (
                      <th
                        key={h}
                        className="text-[12px] font-bold tracking-[0.07em] uppercase text-muted-foreground text-left pr-[14px] pb-[10px] border-b border-border"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {queryResults.map((row, i) => (
                    <tr key={i}>
                      <td className="text-[14px] font-medium text-foreground pr-[14px] py-[10px] border-b border-border/40">
                        {row.customer}
                      </td>
                      <td className="text-[14px] text-muted-foreground pr-[14px] py-[10px] border-b border-border/40">
                        {row.wireCount}
                      </td>
                      <td className="text-[14px] text-muted-foreground pr-[14px] py-[10px] border-b border-border/40">
                        {row.wireVolume}
                      </td>
                      <td className="text-[14px] text-muted-foreground pr-[14px] py-[10px] border-b border-border/40">
                        {row.ach6mo}
                      </td>
                      <td className="pr-[14px] py-[10px] border-b border-border/40">
                        <span className={`inline-block text-[12px] font-semibold px-2 py-[3px] rounded ${
                          row.actionVariant === 'treasury'
                            ? 'bg-green-100 dark:bg-green-950/50 text-green-700 dark:text-green-400'
                            : 'bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400'
                        }`}>
                          {row.action}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-5 pt-[14px] border-t border-border flex items-center justify-between">
            <span className="text-[14px] text-muted-foreground">
              5 results · Query ran in 1.2s · Dec 15, 9:14 AM
            </span>
            <Link
              href="/query"
              className="text-[14px] text-primary cursor-pointer hover:underline hover:text-primary/80"
            >
              Continue this query →
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
