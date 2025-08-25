import React, { useState, useEffect } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, CartesianGrid, LineChart, Line, Area, AreaChart } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Users, Zap, Globe, Calendar, Filter, Download, RefreshCw } from 'lucide-react';

// Mock data
const mockData = {
  keyMetrics: {
    conversionRate: '3.5%',
    avgBookingValue: 41250,
    dailyActiveUsers: '1.2k',
    apiLatency: '85ms'
  },
  revenueProfit: [
    { name: 'May', revenue: 56000, profit: 24000 },
    { name: 'June', revenue: 95000, profit: 45000 },
    { name: 'July', revenue: 110000, profit: 60000 },
    { name: 'August', revenue: 98000, profit: 52000 },
  ],
  revenueBreakdown: [
    { name: 'Flights', value: 450000 },
    { name: 'Hotels', value: 300000 },
    { name: 'Tour Packages', value: 180000 },
  ],
  topDestinations: [
    { city: 'Paris', country: 'France', bookings: 240, trend: 15 },
    { city: 'Tokyo', country: 'Japan', bookings: 198, trend: 8 },
    { city: 'New York', country: 'USA', bookings: 175, trend: -5 },
    { city: 'London', country: 'UK', bookings: 150, trend: 12 },
  ],
  userActivity: [
    { time: '00:00', users: 120 },
    { time: '04:00', users: 80 },
    { time: '08:00', users: 320 },
    { time: '12:00', users: 480 },
    { time: '16:00', users: 420 },
    { time: '20:00', users: 350 },
    { time: '23:59', users: 180 },
  ]
};

const StatCard = ({ title, value, icon: Icon, color, trend, bgGradient }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      className="stat-card"
      style={{
        background: bgGradient,
        transform: isHovered ? 'scale(1.05)' : 'scale(1)'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="stat-card-overlay"></div>
      <div className="stat-card-content">
        <div className="stat-info">
          <p className="stat-title">{title}</p>
          <p className="stat-value">{value}</p>
          {trend && (
            <div className="stat-trend">
              {trend > 0 ? (
                <TrendingUp className="trend-icon" />
              ) : (
                <TrendingDown className="trend-icon" />
              )}
              <span className={`trend-text ${trend > 0 ? 'trend-positive' : 'trend-negative'}`}>
                {trend > 0 ? '+' : ''}{trend}%
              </span>
            </div>
          )}
        </div>
        <div className={`stat-icon ${isHovered ? 'stat-icon-hover' : ''}`}>
          <Icon size={24} color="white" />
        </div>
      </div>
      <div className="stat-card-bottom-line"></div>
    </div>
  );
};

const ChartCard = ({ title, children, className = "", actions }) => (
  <div className={`chart-card ${className}`}>
    <div className="chart-card-header">
      <div className="chart-card-title-section">
        <h3 className="chart-card-title">{title}</h3>
        {actions && <div className="chart-card-actions">{actions}</div>}
      </div>
    </div>
    <div className="chart-card-content">
      {children}
    </div>
  </div>
);

const TimeFilter = ({ activeFilter, setActiveFilter }) => {
  const filters = ['24H', '7D', '30D', '90D'];
  
  return (
    <div className="time-filter">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => setActiveFilter(filter)}
          className={`time-filter-button ${activeFilter === filter ? 'active' : ''}`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

export default function AnalyticsDashboard() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [activeFilter, setActiveFilter] = useState('30D');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setData(mockData);
      setLoading(false);
    }, 1500);
  }, []);

  const formatCurrency = (amount) => 
    new Intl.NumberFormat('en-IN', { 
      style: 'currency', 
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);

  const handleRefresh = async () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const renderCustomPieLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }) => {
    if (percent * 100 < 8) return null;
    
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor="middle" 
        dominantBaseline="central"
        style={{ fontWeight: '600', fontSize: '14px' }}
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-content">
          <div className="loading-spinner"></div>
          <div className="loading-title">Loading Analytics</div>
          <div className="loading-subtitle">Gathering insights from your data...</div>
        </div>
      </div>
    );
  }

  const PIE_COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'];

  return (
    <div className="dashboard-container">
      <style jsx>{`
        * {
          box-sizing: border-box;
        }

        .dashboard-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #f8fafc 0%, #e0f2fe 50%, #e8eaf6 100%);
          padding: 24px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
        }

        .dashboard-content {
          max-width: 1400px;
          margin: 0 auto;
        }

        .dashboard-header {
          display: flex;
          flex-direction: column;
          margin-bottom: 32px;
        }

        .header-content {
          margin-bottom: 16px;
        }

        .dashboard-title {
          font-size: 2.5rem;
          font-weight: 700;
          background: linear-gradient(135deg, #2563eb, #7c3aed);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin: 0 0 8px 0;
        }

        .dashboard-subtitle {
          color: #64748b;
          font-size: 1.125rem;
          margin: 0;
        }

        .header-controls {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .time-filter {
          display: flex;
          background: #f1f5f9;
          border-radius: 12px;
          padding: 4px;
        }

        .time-filter-button {
          padding: 8px 16px;
          border-radius: 8px;
          border: none;
          background: transparent;
          color: #64748b;
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .time-filter-button:hover {
          color: #1e293b;
        }

        .time-filter-button.active {
          background: white;
          color: #2563eb;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }

        .action-buttons {
          display: flex;
          gap: 8px;
        }

        .action-button {
          padding: 12px;
          background: white;
          border: none;
          border-radius: 12px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .action-button:hover {
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }

        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 24px;
          margin-bottom: 32px;
        }

        .stat-card {
          position: relative;
          overflow: hidden;
          border-radius: 16px;
          padding: 24px;
          transition: all 0.3s ease;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }

        .stat-card:hover {
          box-shadow: 0 8px 25px rgba(0,0,0,0.15);
        }

        .stat-card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 100%);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .stat-card:hover .stat-card-overlay {
          opacity: 1;
        }

        .stat-card-content {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
        }

        .stat-title {
          color: rgba(255,255,255,0.8);
          font-size: 0.875rem;
          font-weight: 500;
          margin: 0 0 8px 0;
        }

        .stat-value {
          color: white;
          font-size: 1.75rem;
          font-weight: 700;
          margin: 0 0 4px 0;
        }

        .stat-trend {
          display: flex;
          align-items: center;
        }

        .trend-icon {
          width: 16px;
          height: 16px;
          margin-right: 4px;
        }

        .trend-text {
          font-size: 0.875rem;
          font-weight: 500;
        }

        .trend-positive {
          color: #86efac;
        }

        .trend-negative {
          color: #fca5a5;
        }

        .stat-icon {
          padding: 12px;
          border-radius: 12px;
          background: rgba(255,255,255,0.2);
          transition: all 0.3s ease;
        }

        .stat-icon-hover {
          transform: scale(1.1) rotate(12deg);
        }

        .stat-card-bottom-line {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.1) 100%);
        }

        .charts-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 24px;
          margin-bottom: 32px;
        }

        .bottom-charts-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 24px;
        }

        .chart-card {
          background: white;
          border-radius: 20px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
          border: 1px solid #f1f5f9;
          transition: all 0.3s ease;
        }

        .chart-card:hover {
          box-shadow: 0 8px 25px rgba(0,0,0,0.12);
        }

        .chart-card-header {
          padding: 24px;
          border-bottom: 1px solid #f1f5f9;
        }

        .chart-card-title-section {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .chart-card-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: #1e293b;
          margin: 0;
        }

        .chart-card-actions {
          display: flex;
          gap: 8px;
        }

        .chart-card-content {
          padding: 24px;
        }

        .destinations-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .destination-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px;
          background: #f8fafc;
          border-radius: 12px;
          transition: all 0.2s ease;
        }

        .destination-item:hover {
          background: #f1f5f9;
        }

        .destination-left {
          display: flex;
          align-items: center;
        }

        .destination-rank {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #60a5fa, #a855f7);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 700;
          margin-right: 16px;
        }

        .destination-info {
          display: flex;
          flex-direction: column;
        }

        .destination-name {
          font-weight: 600;
          color: #1e293b;
          margin: 0 0 4px 0;
        }

        .destination-country {
          font-size: 0.875rem;
          color: #64748b;
          display: flex;
          align-items: center;
          margin: 0;
        }

        .destination-right {
          text-align: right;
        }

        .destination-bookings {
          font-weight: 600;
          color: #1e293b;
          margin: 0 0 4px 0;
        }

        .destination-trend {
          display: flex;
          align-items: center;
          font-size: 0.875rem;
          justify-content: flex-end;
        }

        .destination-trend.positive {
          color: #059669;
        }

        .destination-trend.negative {
          color: #dc2626;
        }

        .loading-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #f8fafc 0%, #e0f2fe 50%, #e8eaf6 100%);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .loading-content {
          text-align: center;
        }

        .loading-spinner {
          width: 64px;
          height: 64px;
          border: 4px solid #2563eb;
          border-top: 4px solid transparent;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto 16px auto;
        }

        .loading-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: #374151;
          margin: 0 0 8px 0;
        }

        .loading-subtitle {
          color: #6b7280;
          margin: 0;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes refresh-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .refresh-spinning {
          animation: refresh-spin 1s linear infinite;
        }

        @media (max-width: 768px) {
          .dashboard-header {
            align-items: stretch;
          }

          .header-controls {
            flex-direction: column;
            align-items: stretch;
          }

          .charts-grid {
            grid-template-columns: 1fr;
          }

          .bottom-charts-grid {
            grid-template-columns: 1fr;
          }

          .dashboard-title {
            font-size: 2rem;
          }
        }
      `}</style>

      <div className="dashboard-content">
        {/* Header */}
        <div className="dashboard-header">
          <div className="header-content">
            <h1 className="dashboard-title">Analytics Dashboard</h1>
            <p className="dashboard-subtitle">Real-time insights into your travel business performance</p>
          </div>
          <div className="header-controls">
            <TimeFilter activeFilter={activeFilter} setActiveFilter={setActiveFilter} />
            <div className="action-buttons">
              <button 
                onClick={handleRefresh}
                className="action-button"
                disabled={refreshing}
              >
                <RefreshCw size={20} color="#64748b" className={refreshing ? 'refresh-spinning' : ''} />
              </button>
              <button className="action-button">
                <Download size={20} color="#64748b" />
              </button>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="metrics-grid">
          <StatCard
            title="Conversion Rate"
            value={data.keyMetrics.conversionRate}
            icon={TrendingUp}
            trend={12}
            bgGradient="linear-gradient(135deg, #3b82f6, #2563eb)"
          />
          <StatCard
            title="Avg Booking Value"
            value={formatCurrency(data.keyMetrics.avgBookingValue)}
            icon={DollarSign}
            trend={8}
            bgGradient="linear-gradient(135deg, #10b981, #059669)"
          />
          <StatCard
            title="Active Users"
            value={data.keyMetrics.dailyActiveUsers}
            icon={Users}
            trend={-2}
            bgGradient="linear-gradient(135deg, #8b5cf6, #7c3aed)"
          />
          <StatCard
            title="API Latency"
            value={data.keyMetrics.apiLatency}
            icon={Zap}
            trend={-15}
            bgGradient="linear-gradient(135deg, #f59e0b, #d97706)"
          />
        </div>

        {/* Charts Row */}
        <div className="charts-grid">
          {/* Revenue Chart */}
          <ChartCard title="Revenue & Profit Trends">
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={data.revenueProfit} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="name" stroke="#6B7280" fontSize={12} />
                <YAxis tickFormatter={(value) => `₹${value/1000}k`} stroke="#6B7280" fontSize={12} />
                <Tooltip 
                  formatter={(value) => [formatCurrency(value), value === data.revenueProfit[0]?.revenue ? 'Revenue' : 'Profit']}
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: 'none', 
                    borderRadius: '12px', 
                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' 
                  }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#3B82F6" fillOpacity={1} fill="url(#revenueGradient)" strokeWidth={3} />
                <Area type="monotone" dataKey="profit" stroke="#10B981" fillOpacity={1} fill="url(#profitGradient)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Pie Chart */}
          <ChartCard title="Revenue Breakdown">
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie
                  data={data.revenueBreakdown}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={2}
                  label={renderCustomPieLabel}
                  labelLine={false}
                >
                  {data.revenueBreakdown.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={PIE_COLORS[index % PIE_COLORS.length]}
                      style={{ cursor: 'pointer', transition: 'opacity 0.2s' }}
                    />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value) => formatCurrency(value)}
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: 'none', 
                    borderRadius: '12px', 
                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' 
                  }}
                />
                <Legend 
                  verticalAlign="bottom" 
                  height={36}
                  iconType="circle"
                  wrapperStyle={{ paddingTop: '20px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Bottom Row */}
        <div className="bottom-charts-grid">
          {/* Top Destinations */}
          <ChartCard title="Popular Destinations">
            <div className="destinations-list">
              {data.topDestinations.map((destination, index) => (
                <div key={destination.city} className="destination-item">
                  <div className="destination-left">
                    <div className="destination-rank">{index + 1}</div>
                    <div className="destination-info">
                      <div className="destination-name">{destination.city}</div>
                      <div className="destination-country">
                        <Globe size={12} style={{ marginRight: '4px' }} />
                        {destination.country}
                      </div>
                    </div>
                  </div>
                  <div className="destination-right">
                    <div className="destination-bookings">{destination.bookings}</div>
                    <div className={`destination-trend ${destination.trend >= 0 ? 'positive' : 'negative'}`}>
                      {destination.trend >= 0 ? (
                        <TrendingUp size={12} style={{ marginRight: '4px' }} />
                      ) : (
                        <TrendingDown size={12} style={{ marginRight: '4px' }} />
                      )}
                      {destination.trend > 0 ? '+' : ''}{destination.trend}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ChartCard>

          {/* User Activity */}
          <ChartCard title="User Activity (24h)">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={data.userActivity} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                <defs>
                  <linearGradient id="activityGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="time" stroke="#6B7280" fontSize={12} />
                <YAxis stroke="#6B7280" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: 'none', 
                    borderRadius: '12px', 
                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' 
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="users" 
                  stroke="#8B5CF6" 
                  fillOpacity={1} 
                  fill="url(#activityGradient)" 
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>
    </div>
  );
}