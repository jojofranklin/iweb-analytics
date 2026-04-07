'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUp } from '@phosphor-icons/react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Button } from '@/components/ui/button';
import { ChartContainer } from '@/components/ui/chart';
import type { ChartConfig } from '@/components/ui/chart';
import { queryMessages, queryResultsFiltered, queryWireVolumeData } from '@/lib/mock-data';

const barChartConfig: ChartConfig = {
  volume: {
    label: 'Wire Volume',
    color: 'var(--color-chart-1)',
  },
};

export function QueryContent() {
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState(queryMessages);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    setMessages((prev) => [
      ...prev,
      { role: 'user' as const, text: inputValue.trim(), time: 'Now' },
    ]);
    setInputValue('');
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Top bar */}
      <div className="px-[26px] py-4 border-b border-border bg-card flex-shrink-0 flex items-center justify-between">
        <div className="flex items-center gap-[5px] text-[14px] text-muted-foreground">
          <Link href="/" className="text-primary hover:underline cursor-pointer">
            Home
          </Link>
          <span>›</span>
          <span>Ask Anything</span>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            Save This Query
          </Button>
          <Button size="sm">
            Promote to Dashboard
          </Button>
        </div>
      </div>

      {/* Two-panel layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left panel — conversation rail */}
        <div className="w-[300px] min-w-[300px] bg-card border-r border-border flex flex-col overflow-hidden">
          {/* Rail header */}
          <div className="px-5 pt-5 pb-4 border-b border-border/60 flex-shrink-0">
            <div className="text-[15px] font-semibold text-foreground mb-[3px]">Query session</div>
            <div className="text-[14px] text-muted-foreground">Dec 15, 2025 · First Regional Bank</div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-[18px] flex flex-col gap-[14px]">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col gap-1 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`text-[14px] leading-[1.55] max-w-[240px] px-[14px] py-[10px] ${
                    msg.role === 'user'
                      ? 'bg-foreground text-background rounded-[12px_12px_3px_12px]'
                      : 'bg-muted text-muted-foreground border border-border rounded-[12px_12px_12px_3px]'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[12px] text-muted-foreground/60 px-[2px]">{msg.time}</span>
              </div>
            ))}
          </div>

          {/* Input area */}
          <div className="px-4 py-[14px] border-t border-border/60 flex-shrink-0 flex gap-2 items-center">
            <input
              className="flex-1 text-[14px] border border-border rounded-md px-[13px] py-[9px] bg-muted text-foreground placeholder:text-muted-foreground/60 outline-none focus:border-muted-foreground/50 transition-colors"
              placeholder="Ask a follow-up..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSend();
              }}
            />
            <button
              onClick={handleSend}
              className="w-[34px] h-[34px] bg-primary border-none rounded-md cursor-pointer text-primary-foreground flex items-center justify-center flex-shrink-0 hover:bg-primary/80 transition-colors"
            >
              <ArrowUp size={15} weight="bold" />
            </button>
          </div>
        </div>

        {/* Right panel — results */}
        <div className="flex-1 flex flex-col overflow-hidden min-w-0 bg-background">
          {/* Result header */}
          <div className="px-[26px] pt-5 pb-4 border-b border-border bg-card flex-shrink-0">
            {/* Interpreted query box */}
            <div className="bg-muted border border-border rounded-md px-[18px] py-4 mb-[14px]">
              <div className="text-[12px] font-bold tracking-[0.1em] uppercase text-primary mb-[10px]">
                ✓ Interpreted query — Confidence: High
              </div>
              <div className="flex flex-wrap gap-[7px]">
                {[
                  { label: 'Customers', value: 'Business accounts only' },
                  { label: 'Wires', value: '≥ 6 in last 30 days' },
                  { label: 'ACH origination', value: '$0 in last 180 days' },
                  { label: 'Wire volume', value: '> $1M' },
                  { label: 'Sorted by', value: 'Wire volume desc.' },
                ].map((chip) => (
                  <span
                    key={chip.label}
                    className="text-[14px] px-3 py-[5px] rounded-[5px] bg-card border border-border text-muted-foreground"
                  >
                    <strong className="font-semibold text-foreground">{chip.label}:</strong>{' '}
                    {chip.value}
                  </span>
                ))}
              </div>
            </div>
            {/* Action buttons */}
            <div className="flex gap-2">
              <Button variant="outline" size="sm">Edit filters manually</Button>
              <Button variant="outline" size="sm">Rephrase question</Button>
              <Button variant="outline" size="sm">Show SQL preview</Button>
            </div>
          </div>

          {/* Scrollable result body */}
          <div className="flex-1 overflow-y-auto px-[26px] py-[22px] flex flex-col gap-[18px]">
            {/* Bar chart */}
            <div className="bg-card border border-border rounded-md p-[22px]">
              <div className="text-[12px] font-bold uppercase tracking-[0.07em] text-muted-foreground mb-[18px]">
                Wire volume — matching customers (last 30 days)
              </div>
              <ChartContainer config={barChartConfig} className="h-[150px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={queryWireVolumeData}
                    margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
                    barCategoryGap="40%"
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                    <XAxis
                      dataKey="name"
                      tick={{ fontSize: 11, fill: 'var(--color-muted-foreground)' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 10, fill: 'var(--color-muted-foreground)' }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v: number) => `$${(v / 1000000).toFixed(1)}M`}
                    />
                    <Tooltip
                      contentStyle={{
                        fontSize: 12,
                        border: '1px solid var(--color-border)',
                        background: 'var(--color-card)',
                        color: 'var(--color-card-foreground)',
                      }}
                      formatter={(value) => [`$${(Number(value) / 1000000).toFixed(2)}M`, 'Wire Volume']}
                    />
                    <Bar
                      dataKey="volume"
                      fill="var(--color-chart-1)"
                      radius={[3, 3, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </div>

            {/* Results table */}
            <div className="bg-card border border-border rounded-md overflow-hidden">
              <div className="px-[18px] py-[14px] border-b border-border/60 flex items-center justify-between">
                <span className="text-[12px] font-bold uppercase tracking-[0.07em] text-muted-foreground">
                  Results · 3 customers · 1.1s
                </span>
                <Button variant="outline" size="sm">↓ Export</Button>
              </div>
              <div className="px-[18px]">
                <table className="w-full border-collapse">
                  <thead>
                    <tr>
                      {['Customer name', 'Wire count (30d)', 'Wire volume', 'ACH origination (6mo)', 'Recommended action'].map(
                        (h) => (
                          <th
                            key={h}
                            className="text-[12px] font-bold tracking-[0.07em] uppercase text-muted-foreground text-left pr-[14px] py-[10px] border-b border-border/60"
                          >
                            {h}
                          </th>
                        )
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {queryResultsFiltered.map((row, i) => (
                      <tr key={i} className="hover:bg-muted/50 cursor-pointer transition-colors">
                        <td className="text-[14px] font-medium text-foreground pr-[14px] py-3 border-b border-border/40">
                          {row.customer}
                        </td>
                        <td className="text-[14px] text-muted-foreground pr-[14px] py-3 border-b border-border/40">
                          {row.wireCount}
                        </td>
                        <td className="text-[14px] text-muted-foreground pr-[14px] py-3 border-b border-border/40">
                          {row.wireVolume}
                        </td>
                        <td className="text-[14px] text-muted-foreground pr-[14px] py-3 border-b border-border/40">
                          {row.achOrigination}
                        </td>
                        <td className="py-3 border-b border-border/40">
                          <span className={`inline-block text-[12px] font-semibold px-2 py-[3px] rounded ${
                            row.actionVariant === 'treasury'
                              ? 'bg-green-100 dark:bg-green-950/50 text-green-700 dark:text-green-400'
                              : 'bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400'
                          }`}>
                            {row.recommendedAction}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
