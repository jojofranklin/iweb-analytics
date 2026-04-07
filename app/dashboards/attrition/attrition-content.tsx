'use client';

import Link from 'next/link';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Button } from '@/components/ui/button';
import { ChartContainer } from '@/components/ui/chart';
import type { ChartConfig } from '@/components/ui/chart';
import { attritionFull, attritionTrendData } from '@/lib/mock-data';

const trendChartConfig: ChartConfig = {
  allAvg: {
    label: 'All avg.',
    color: 'var(--color-muted-foreground)',
  },
  flagged: {
    label: 'Flagged',
    color: 'var(--color-chart-2)',
  },
};

export function AttritionContent() {
  return (
    <>
      {/* Page header */}
      <div className="px-[30px] py-[22px] flex-shrink-0 border-b border-border bg-card">
        {/* Breadcrumb */}
        <div className="flex items-center gap-[5px] text-[13px] text-muted-foreground mb-3">
          <Link href="/" className="text-primary hover:underline cursor-pointer">
            Home
          </Link>
          <span>›</span>
          <span>Pre-Built Dashboards</span>
          <span>›</span>
          <span>Attrition Early Warning</span>
        </div>
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-[26px] font-medium text-foreground tracking-tight mb-1">
              Customers Who May Be Leaving
            </h1>
            <p className="text-[14px] text-muted-foreground">
              Pre-Built Report · Updated daily
            </p>
          </div>
          <div className="flex gap-2 items-center">
            <select className="text-[13px] font-medium px-3 py-[6px] rounded-md border border-border bg-card text-muted-foreground cursor-pointer hover:border-muted-foreground/50 transition-colors appearance-none pr-7">
              <option>Mar 4 – Apr 2, 2026</option>
              <option>Last 90 days</option>
            </select>
            <Button variant="outline" size="sm">
              ↓ Download
            </Button>
            <Button variant="outline" size="sm">
              Share
            </Button>
            <Button size="sm">
              Save &amp; Schedule
            </Button>
          </div>
        </div>
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto px-[30px] py-6 flex flex-col gap-[18px]">
        {/* So what callout */}
        <div className="bg-card border border-border border-l-[3px] border-l-amber-400 rounded-md px-5 py-[18px] flex gap-4">
          <span className="text-[10px] font-bold tracking-[0.12em] uppercase text-amber-600 dark:text-amber-400 flex-shrink-0 pt-[2px]">
            So what
          </span>
          <span className="text-[15px] text-foreground leading-[1.7]">
            <strong className="font-semibold">5 customers show strong attrition signals this month.</strong>{' '}
            Three are rated High Risk with declining inbound deposits exceeding 40%. Consider proactive outreach
            from your relationship managers before these customers shift their primary banking relationship.
          </span>
        </div>

        {/* Detail stats */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: 'Flagged', value: '5', sub: '+2 vs. prior', subColor: 'text-destructive' },
            { label: 'Avg. decline', value: '−34%', sub: 'Worsening', subColor: 'text-amber-600 dark:text-amber-400' },
            { label: 'Combined volume', value: '$6.8M', sub: 'From $10.3M', subColor: 'text-destructive' },
            { label: 'Revenue at risk', value: '$41K', sub: 'Monthly fees', subColor: 'text-muted-foreground' },
          ].map((s) => (
            <div key={s.label} className="bg-card border border-border rounded-md px-[18px] py-4">
              <div className="text-[12px] font-bold tracking-[0.09em] uppercase text-muted-foreground mb-2">
                {s.label}
              </div>
              <div
                className="font-display text-[26px] font-medium text-foreground leading-none mb-[5px]"
                style={{ fontFamily: 'Noto Sans, system-ui, sans-serif' }}
              >
                {s.value}
              </div>
              <div className={`text-[13px] ${s.subColor}`}>{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Two-column layout */}
        <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 300px' }}>
          {/* Flagged Customers card */}
          <div className="bg-card border border-border rounded-md overflow-hidden">
            <div className="px-[18px] py-[14px] border-b border-border/60 flex items-center justify-between">
              <span className="text-[12px] font-bold uppercase tracking-[0.07em] text-muted-foreground">
                Flagged Customers
              </span>
              <Button variant="outline" size="sm">
                Export CSV
              </Button>
            </div>
            <div className="px-[18px]">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    {['Customer', 'Primary signal', '30-day vol.', 'Change', 'Risk', ''].map((h) => (
                      <th
                        key={h}
                        className="text-[12px] font-bold tracking-[0.07em] uppercase text-muted-foreground text-left pr-[14px] py-[10px] border-b border-border/60"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {attritionFull.map((row, i) => (
                    <tr key={i} className="hover:bg-muted/50 cursor-pointer transition-colors">
                      <td className="text-[14px] font-medium text-foreground pr-[14px] py-3 border-b border-border/40">
                        {row.customer}
                      </td>
                      <td className="text-[14px] text-muted-foreground pr-[14px] py-3 border-b border-border/40">
                        {row.signal}
                      </td>
                      <td className="text-[14px] text-muted-foreground pr-[14px] py-3 border-b border-border/40">
                        {row.volume}
                      </td>
                      <td className={`text-[14px] pr-[14px] py-3 border-b border-border/40 ${
                        row.changeDir === 'down' ? 'text-destructive' : 'text-amber-600 dark:text-amber-400'
                      }`}>
                        {row.change}
                      </td>
                      <td className="pr-[14px] py-3 border-b border-border/40">
                        <span className={`inline-block text-[12px] font-semibold px-2 py-[3px] rounded ${
                          row.risk === 'High'
                            ? 'bg-red-100 dark:bg-red-950/50 text-red-700 dark:text-red-400'
                            : 'bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400'
                        }`}>
                          {row.risk}
                        </span>
                      </td>
                      <td className="py-3 border-b border-border/40">
                        <button className="text-[13px] bg-transparent border border-border rounded px-[10px] py-1 text-muted-foreground cursor-pointer hover:border-primary/60 hover:text-primary transition-all">
                          Reach out
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Transaction Activity Trend card */}
          <div className="bg-card border border-border rounded-md overflow-hidden">
            <div className="px-[18px] py-[14px] border-b border-border/60">
              <span className="text-[12px] font-bold uppercase tracking-[0.07em] text-muted-foreground">
                Transaction Activity Trend
              </span>
            </div>
            <div className="p-[18px]">
              <ChartContainer config={trendChartConfig} className="h-[180px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={attritionTrendData}
                    margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
                    barCategoryGap="25%"
                    barGap={2}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                    <XAxis
                      dataKey="month"
                      tick={{ fontSize: 11, fill: 'var(--color-muted-foreground)' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 10, fill: 'var(--color-muted-foreground)' }}
                      axisLine={false}
                      tickLine={false}
                      unit="%"
                    />
                    <Tooltip
                      contentStyle={{
                        fontSize: 12,
                        border: '1px solid var(--color-border)',
                        background: 'var(--color-card)',
                        color: 'var(--color-card-foreground)',
                      }}
                      formatter={(value, name) => [
                        `${value}%`,
                        name === 'allAvg' ? 'All avg.' : 'Flagged',
                      ]}
                    />
                    <Bar dataKey="allAvg" fill="var(--color-muted-foreground)" opacity={0.4} radius={[2, 2, 0, 0]} />
                    <Bar dataKey="flagged" fill="var(--color-chart-2)" radius={[2, 2, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
              <div className="flex gap-[14px] mt-2">
                <div className="flex items-center gap-[5px] text-[14px] text-muted-foreground">
                  <div className="w-[9px] h-[9px] rounded-[2px] bg-muted-foreground opacity-40" />
                  All avg.
                </div>
                <div className="flex items-center gap-[5px] text-[14px] text-muted-foreground">
                  <div className="w-[9px] h-[9px] rounded-[2px] bg-chart-2" style={{ backgroundColor: 'var(--color-chart-2)' }} />
                  Flagged
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recommended next step */}
        <div className="bg-muted border border-border rounded-md px-5 py-[18px] flex items-center justify-between gap-5">
          <div className="text-[15px] text-foreground leading-[1.65]">
            <strong className="font-semibold">Recommended next step:</strong>{' '}
            Generate a relationship manager outreach list for the 3 High Risk customers. Try:{' '}
            <em>&ldquo;List relationship managers for customers with High attrition risk this month.&rdquo;</em>
          </div>
          <Link href="/query">
            <Button>Open Query Tool →</Button>
          </Link>
        </div>
      </div>
    </>
  );
}
