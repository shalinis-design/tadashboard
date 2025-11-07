import React, { useState, useEffect } from 'react';
import {
  Users,
  Briefcase,
  UserCheck,
  Clock,
  TrendingUp,
  Activity,
  AlertCircle
} from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import googleSheetsService from './services/googleSheetsService';

// Color palette for charts
const COLORS = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#00f2fe', '#43e97b', '#fa709a'];

function App() {
  const [data, setData] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  // Fetch data from Google Sheets
  const fetchData = async () => {
    try {
      setError(null);
      const taData = await googleSheetsService.fetchTAMetrics();
      const calculatedMetrics = googleSheetsService.calculateMetrics(taData);

      setData(taData);
      setMetrics(calculatedMetrics);
      setLastUpdated(new Date());
      setLoading(false);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError(err.message || 'Failed to fetch data from Google Sheets');
      setLoading(false);
    }
  };

  // Initial data fetch
  useEffect(() => {
    fetchData();
  }, []);

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      fetchData();
    }, 30000); // 30 seconds

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <h2>Loading Dashboard...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error">
        <AlertCircle size={64} className="error-icon" />
        <h2>Configuration Required</h2>
        <p>{error}</p>
        <p>Please check the README.md for setup instructions.</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Talent Acquisition Dashboard</h1>
        <div className="last-updated">
          <div className="live-indicator">
            <div className="live-dot"></div>
            <span>Live</span>
          </div>
          <span>Last updated: {lastUpdated?.toLocaleTimeString()}</span>
        </div>
      </header>

      {metrics && (
        <>
          {/* Key Metrics Cards */}
          <MetricsCards metrics={metrics} />

          {/* Charts Section */}
          <div className="charts-section">
            {/* Candidates by Stage */}
            {Object.keys(metrics.candidatesByStage).length > 0 && (
              <div className="chart-card">
                <h3 className="chart-title">Candidates by Stage</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={Object.entries(metrics.candidatesByStage).map(([name, value]) => ({ name, value }))}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#667eea" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}

            {/* Candidates by Source */}
            {Object.keys(metrics.candidatesBySource).length > 0 && (
              <div className="chart-card">
                <h3 className="chart-title">Candidates by Source</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={Object.entries(metrics.candidatesBySource).map(([name, value]) => ({ name, value }))}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {Object.keys(metrics.candidatesBySource).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* Hiring Trend */}
          {metrics.hiringTrend && metrics.hiringTrend.length > 0 && (
            <div className="chart-card">
              <h3 className="chart-title">Hiring Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={metrics.hiringTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="count" stroke="#667eea" strokeWidth={2} name="Hires" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Requisitions by Department */}
          {Object.keys(metrics.reqsByDepartment).length > 0 && (
            <div className="chart-card">
              <h3 className="chart-title">Open Positions by Department</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={Object.entries(metrics.reqsByDepartment).map(([name, value]) => ({ name, value }))}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#764ba2" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Recent Candidates Table */}
          {data && data.candidates && data.candidates.length > 0 && (
            <div className="table-container">
              <h3 className="chart-title">Recent Candidates</h3>
              <table className="data-table">
                <thead>
                  <tr>
                    {Object.keys(data.candidates[0]).slice(0, 6).map((key) => (
                      <th key={key}>{key}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.candidates.slice(0, 10).map((candidate, index) => (
                    <tr key={index}>
                      {Object.keys(candidate).slice(0, 6).map((key) => (
                        <td key={key}>{candidate[key]}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}

// Metrics Cards Component
function MetricsCards({ metrics }) {
  const metricCards = [
    {
      title: 'Total Candidates',
      value: metrics.totalCandidates,
      icon: Users,
      color: '#667eea'
    },
    {
      title: 'Open Positions',
      value: metrics.openPositions,
      icon: Briefcase,
      color: '#764ba2'
    },
    {
      title: 'Offers Extended',
      value: metrics.offersExtended,
      icon: TrendingUp,
      color: '#f093fb'
    },
    {
      title: 'Hired',
      value: metrics.hiredCandidates,
      icon: UserCheck,
      color: '#43e97b'
    },
    {
      title: 'Avg. Time to Hire',
      value: `${metrics.avgTimeToHire} days`,
      icon: Clock,
      color: '#4facfe'
    }
  ];

  return (
    <div className="metrics-grid">
      {metricCards.map((metric, index) => (
        <div key={index} className="metric-card">
          <div className="metric-header">
            <span className="metric-title">{metric.title}</span>
            <metric.icon size={24} className="metric-icon" style={{ color: metric.color }} />
          </div>
          <div className="metric-value">{metric.value}</div>
        </div>
      ))}
    </div>
  );
}

export default App;
