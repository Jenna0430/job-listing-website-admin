import { useState, useEffect } from "react";
import { getDashboardStats, getTopJobs } from "../provider/dataProvider";

export const useDashboardData = (date?: string) => {
  const [stats, setStats]     = useState<any>(null);
  const [topJobs, setTopJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);

  useEffect(() => {
    Promise.all([getDashboardStats(), getTopJobs()])
      .then(([s, j]) => { setStats(s); setTopJobs(j); })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, [date]); // refetches if date changes

  // Converts dashboard data to CSV and triggers a download
  const exportCSV = () => {
    if (!stats) return;

    const rows = [
      // Summary stats
      ["Metric", "Value"],
      ["Total Users",             stats.totalUsers],
      ["Total Companies",         stats.totalCompanies],
      ["Total Jobs",              stats.totalJobs],
      ["Total Applications",      stats.totalApplications],
      [],
      // Top jobs section
      ["Top Jobs by Applications", ""],
      ["Job Title", "Applications"],
      ...topJobs.map(j => [j.title, j.post_count]),
    ];

    // Convert rows array to CSV string
    const csv = rows
      .map(row => row.map(cell => `"${cell}"`).join(","))
      .join("\n");

    // Create a blob and trigger browser download
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url  = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href     = url;
    link.download = `findjobs-dashboard-${date ?? new Date().toISOString().split("T")[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return { stats, topJobs, loading, error, exportCSV };
};