import { useState, useEffect } from "react";
import { Box, Grid, CircularProgress, Typography } from "@mui/material";
import { Line, Bar } from "react-chartjs-2";
import { Chart, registerables } from "chart.js";
import PeopleIcon from "@mui/icons-material/People";
import WorkIcon from "@mui/icons-material/Work";
import BusinessIcon from "@mui/icons-material/Business";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";

import { useDashboardData } from "../../hooks/useDashboardData";
import { lineData, barData, lineChartOptions, barChartOptions  } from "../../config/chartConfig";
import { DashboardToolBar } from "./DashboardToolBar";
import { DashboardCard } from "../../components/DashboardCard";
import { ChartCard } from "../../components/ChartCard";
import { TopJobsCard } from "../../components/TopJobsCard";
import { getDashboardStats, getTopJobs } from "../../provider/dataProvider";

Chart.register(...registerables);
interface Stats {
  totalJobs:           number;
  totalCompanies:      number;
  totalUsers:          number;
  totalApplications:   number;
  topJobs: { id: string; title: string; post_count: number }[];
}

const Dashboard = () => {
  const [date, setDate]                    = useState("");
  const { exportCSV } = useDashboardData(date);
  const [stats, setStats]     = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);

   useEffect(() => {
      Promise.all([
        getDashboardStats(),
        getTopJobs(),
      ])
        .then(([stats, topJobs]) => setStats({ ...stats, topJobs }))
        .catch(e => setError(e.message))
        .finally(() => setLoading(false));
    }, []);

  if (loading) return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
      <CircularProgress />
    </Box>
  );

  if (error) return (
    <Typography color="error" sx={{ p: 3 }}>{error}</Typography>
  );

  if (!stats) return null;

  return (
    <Box sx={{ marginTop: "40px", padding: "20px" }}>
      <DashboardToolBar onDateChange={setDate} onExport={exportCSV} />

      <Grid container spacing={1.5} columns={4}>

        <Grid size={1}><DashboardCard icon={PeopleIcon}      label="Total users"    value={stats?.totalUsers}     delta="+8.2% this month"  /></Grid>
        <Grid size={1}><DashboardCard icon={AttachMoneyIcon} label="Total companies"  value={stats?.totalCompanies}        delta="+12.4% this month" /></Grid>
        <Grid size={1}><DashboardCard icon={WorkIcon}        label="Active jobs"      value={stats?.totalJobs}      delta="+3 today"          /></Grid>
        <Grid size={1}><DashboardCard icon={BusinessIcon}    label="Total Applications"  value={stats?.totalApplications} delta="+2 this week"      /></Grid>

        <Grid size={3}>
          <ChartCard title="Monthly revenue">
            <Line data={lineData} options={lineChartOptions} />
          </ChartCard>
        </Grid>

        <Grid size={1} sx={{ gridRow: "span 2" }}>
          <TopJobsCard jobs={stats.topJobs} />
        </Grid>

        <Grid size={3}>
          <ChartCard title="Applications per month">
            <Bar data={barData} options={barChartOptions} />
          </ChartCard>
        </Grid>

      </Grid>
    </Box>
  );
};

export default Dashboard;