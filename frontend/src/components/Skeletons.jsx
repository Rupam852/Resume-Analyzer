import React from 'react';

export const HistoryListSkeleton = () => (
  <div className="space-y-2.5" aria-busy="true" aria-label="Loading recent scans">
    {[1, 2, 3, 4].map((item) => (
      <div
        key={item}
        className="p-3.5 rounded-xl border border-divider bg-content2/30 flex items-center justify-between gap-3"
      >
        <div className="space-y-2 flex-grow">
          <div className="heroui-skeleton h-4 w-36 rounded-md" />
          <div className="heroui-skeleton h-3 w-20 rounded-md" />
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <div className="heroui-skeleton h-6 w-12 rounded-full" />
          <div className="heroui-skeleton h-7 w-7 rounded-lg" />
        </div>
      </div>
    ))}
  </div>
);

export const DashboardSkeleton = () => (
  <div
    className="flex-grow bg-background px-4 sm:px-6 lg:px-8 py-8 relative overflow-hidden"
    aria-busy="true"
    aria-label="Loading dashboard"
  >
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="heroui-skeleton h-8 w-52 rounded-lg" />
          <div className="heroui-skeleton h-4 w-80 max-w-full rounded-md" />
        </div>
        <div className="heroui-skeleton h-9 w-40 rounded-full" />
      </div>

      {/* 2-Column Grid Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 heroui-card p-6 sm:p-7 space-y-6">
          <div className="heroui-skeleton h-11 w-full rounded-xl" />
          <div className="heroui-skeleton h-44 w-full rounded-xl" />
          <div className="heroui-skeleton h-32 w-full rounded-xl" />
          <div className="heroui-skeleton h-11 w-full rounded-xl" />
        </div>

        <div className="heroui-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="heroui-skeleton h-5 w-32 rounded-md" />
            <div className="heroui-skeleton h-5 w-8 rounded-full" />
          </div>
          <HistoryListSkeleton />
        </div>
      </div>
    </div>
  </div>
);

export const ResultsSkeleton = () => (
  <div
    className="flex-grow bg-background px-4 sm:px-6 lg:px-8 py-8 relative overflow-hidden"
    aria-busy="true"
    aria-label="Loading evaluation report"
  >
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-divider pb-5">
        <div className="flex items-center gap-3.5">
          <div className="heroui-skeleton h-10 w-10 rounded-xl" />
          <div className="space-y-2">
            <div className="heroui-skeleton h-3 w-40 rounded-md" />
            <div className="heroui-skeleton h-6 w-56 rounded-lg" />
          </div>
        </div>
        <div className="heroui-skeleton h-9 w-32 rounded-xl" />
      </div>

      {/* Top Score Card Skeleton */}
      <div className="heroui-card p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        <div className="flex justify-center">
          <div className="heroui-skeleton h-36 w-36 rounded-full" />
        </div>
        <div className="md:col-span-2 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="heroui-skeleton h-20 w-full rounded-xl" />
            <div className="heroui-skeleton h-20 w-full rounded-xl" />
          </div>
          <div className="space-y-2">
            <div className="heroui-skeleton h-3 w-36 rounded-md" />
            <div className="heroui-skeleton h-4 w-full rounded-md" />
            <div className="heroui-skeleton h-4 w-4/5 rounded-md" />
          </div>
        </div>
      </div>

      {/* Strengths & Weaknesses Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="heroui-card p-6 space-y-3">
          <div className="heroui-skeleton h-5 w-36 rounded-md" />
          <div className="heroui-skeleton h-4 w-full rounded-md" />
          <div className="heroui-skeleton h-4 w-5/6 rounded-md" />
          <div className="heroui-skeleton h-4 w-4/5 rounded-md" />
        </div>
        <div className="heroui-card p-6 space-y-3">
          <div className="heroui-skeleton h-5 w-44 rounded-md" />
          <div className="heroui-skeleton h-4 w-full rounded-md" />
          <div className="heroui-skeleton h-4 w-5/6 rounded-md" />
          <div className="heroui-skeleton h-4 w-4/5 rounded-md" />
        </div>
      </div>
    </div>
  </div>
);
