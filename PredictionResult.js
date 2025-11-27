import React from 'react';
import { AlertTriangle, CheckCircle, AlertCircle, TrendingUp, Activity } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function PredictionResult({ prediction }) {
  // Theme based on risk level
  const getRiskConfig = (level) => {
    switch(level) {
      case 'High':
        return {
          bgColor: '#dbeafe',
          borderColor: '#2563eb',
          textColor: '#1e3a8a',
          icon: AlertTriangle,
          iconColor: '#2563eb',
          message: 'Immediate medical consultation recommended',
          gradient: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)'
        };
      case 'Moderate':
        return {
          bgColor: '#fef3c7',
          borderColor: '#f59e0b',
          textColor: '#92400e',
          icon: AlertCircle,
          iconColor: '#f59e0b',
          message: 'Regular monitoring and lifestyle changes advised',
          gradient: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)'
        };
      case 'Low':
        return {
          bgColor: '#cffafe',
          borderColor: '#0891b2',
          textColor: '#164e63',
          icon: CheckCircle,
          iconColor: '#0891b2',
          message: 'Continue maintaining healthy lifestyle habits',
          gradient: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)'
        };
      default:
        return {
          bgColor: '#f3f4f6',
          borderColor: '#9ca3af',
          textColor: '#1f2937',
          icon: Activity,
          iconColor: '#6b7280',
          message: 'Assessment in progress',
          gradient: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)'
        };
    }
  };

  const config = getRiskConfig(prediction.riskLevel);
  const RiskIcon = config.icon;

  // Pie chart values
  const pieData = [
    { name: 'Risk', value: prediction.riskScore },
    { name: 'Healthy', value: 100 - prediction.riskScore }
  ];

  // Colors: Blue (risk) & teal (healthy)
  const COLORS = ['#2563eb', '#0891b2'];

  // 🔥 Updated label function (labels OUTSIDE pie)
  const renderCustomLabel = ({
    cx,
    cy,
    midAngle,
    outerRadius,
    percent
  }) => {
    const RADIAN = Math.PI / 180;
    const labelRadius = outerRadius + 20; // Push labels outside

    const x = cx + labelRadius * Math.cos(-midAngle * RADIAN);
    const y = cy + labelRadius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="#1f2937"
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        style={{ fontWeight: "bold", fontSize: "14px" }}
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  // Styling
  const styles = {
    container: {
      backgroundColor: 'white',
      borderRadius: '0.75rem',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
      borderLeft: `6px solid ${config.borderColor}`,
      overflow: 'hidden',
      height: '95%',
    },
    header: {
      background: config.gradient,
      padding: '1rem',
      borderBottom: `2px solid ${config.borderColor}`,
    },
    headerContent: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      marginBottom: '0.5rem',
    },
    title: {
      fontSize: '1.25rem',
      fontWeight: 'bold',
      color: config.textColor,
      margin: 0,
    },
    subtitle: {
      fontSize: '0.875rem',
      color: config.textColor,
      opacity: 0.8,
      margin: 0,
    },
    content: {
      padding: '1rem',
    },
    chartContainer: {
      backgroundColor: '#f9fafb',
      borderRadius: '0.5rem',
      padding: '1rem',
      marginBottom: '1rem',
      border: '1px solid #e5e7eb',
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '0.75rem',
      marginBottom: '1rem',
    },
    statCard: {
      backgroundColor: '#f9fafb',
      padding: '0.875rem',
      borderRadius: '0.5rem',
      border: '2px solid #e5e7eb',
      transition: 'all 0.2s',
    },
    statLabel: {
      fontSize: '0.75rem',
      color: '#6b7280',
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      marginBottom: '0.25rem',
    },
    statValue: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#1f2937',
      display: 'flex',
      alignItems: 'center',
      gap: '0.25rem',
    },
    riskBadge: {
      display: 'inline-block',
      padding: '0.25rem 0.75rem',
      borderRadius: '9999px',
      fontSize: '0.875rem',
      fontWeight: '600',
      backgroundColor: config.borderColor,
      color: 'white',
    },
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerContent}>
          <RiskIcon style={{ width: '1.75rem', height: '1.75rem', color: config.iconColor }} />
          <div style={{ flex: 1 }}>
            <h3 style={styles.title}>Risk Assessment</h3>
          </div>
          <span style={styles.riskBadge}>{prediction.riskLevel} Risk</span>
        </div>
        <p style={styles.subtitle}>Based on your health data analysis</p>
      </div>

      {/* Main content */}
      <div style={styles.content}>
        
        {/* Pie Chart with outside labels */}
        <div style={styles.chartContainer}>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label={renderCustomLabel}
                labelLine={true}   // Add connector line
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>

              <Tooltip 
                formatter={(value) => `${value}%`}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '2px solid #e5e7eb',
                  borderRadius: '0.5rem',
                  padding: '0.5rem'
                }}
              />

              <Legend verticalAlign="bottom" height={36} iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Stats cards */}
        <div style={styles.statsGrid}>
          <div 
            style={styles.statCard}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            <p style={styles.statLabel}>Risk Level</p>
            <div style={styles.statValue}>
              <RiskIcon style={{ width: '1.25rem', height: '1.25rem', color: config.iconColor }} />
              {prediction.riskLevel}
            </div>
          </div>

          <div 
            style={styles.statCard}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            <p style={styles.statLabel}>Risk Score</p>
            <div style={styles.statValue}>
              <TrendingUp style={{ width: '1.25rem', height: '1.25rem', color: config.iconColor }} />
              {prediction.riskScore}%
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
