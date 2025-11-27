// components/ComparisonChart.js - UPDATED FOR PROFESSIONAL LAYOUT
// Removed max-width constraint to fit better in grid layout

import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { TrendingUp } from 'lucide-react';

export default function ComparisonChart({ formData, healthyBaseline }) {
  // Structure the data for chart visualization
  const comparisonData = [
    { name: 'Chest Pain', 'Your Data': parseFloat(formData.chestPainType) || 0, 'Healthy Baseline': healthyBaseline.chestPainType },
    { name: 'Exercise Angina', 'Your Data': parseFloat(formData.exerciseAngina) || 0, 'Healthy Baseline': healthyBaseline.exerciseAngina },
    { name: 'Oldpeak', 'Your Data': parseFloat(formData.oldpeak) || 0, 'Healthy Baseline': healthyBaseline.oldpeak },
    { name: 'ST Slope', 'Your Data': parseFloat(formData.stSlope) || 0, 'Healthy Baseline': healthyBaseline.stSlope },
  ];

  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '0.75rem',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
      padding: '1.5rem',
      height: '95%',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Header section with icon */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        marginBottom: '1rem',
        paddingBottom: '0.75rem',
        borderBottom: '2px solid #e5e7eb',
      }}>
        <TrendingUp style={{ width: '1.5rem', height: '1.5rem', color: '#14b8a6' }} />
        <h3 style={{
          fontSize: '1.25rem',
          fontWeight: 'bold',
          color: '#1f2937',
          margin: 0,
        }}>
          Your Data vs Healthy Baseline
        </h3>
      </div>

      {/* Responsive container for the bar chart */}
      <div style={{ flex: 1, minHeight: '300px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={comparisonData}
            barCategoryGap="20%"
            barGap={4}
            margin={{ top: 10, right: 20, left: 10, bottom: 50 }}
          >
            {/* Grid background for better readability */}
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            
            {/* X-axis showing metric names */}
            <XAxis 
              dataKey="name" 
              height={60}
              angle={0}
              textAnchor="middle"
              style={{ 
                fontWeight: '600', 
                fontSize: 13, 
                fill: '#374151' 
              }} 
            />
            
            {/* Y-axis showing values */}
            <YAxis 
              style={{ 
                fontWeight: '600', 
                fontSize: 13, 
                fill: '#374151' 
              }} 
            />
            
            {/* Tooltip showing values on hover */}
            <Tooltip 
              cursor={{ fill: 'rgba(148, 163, 184, 0.1)' }}
              contentStyle={{
                backgroundColor: 'white',
                border: '2px solid #e5e7eb',
                borderRadius: '0.5rem',
                padding: '0.75rem',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              }}
            />
            
            {/* Legend at bottom */}
            <Legend 
              verticalAlign="bottom"
              height={40}
              iconType="circle"
              wrapperStyle={{
                paddingTop: '10px',
              }}
            />
            
            {/* User data bar - sky blue */}
            <Bar 
              dataKey="Your Data" 
              fill="#38bdf8" 
              radius={[8, 8, 0, 0]} 
              barSize={50}
            />
            
            {/* Baseline data bar - teal */}
            <Bar 
              dataKey="Healthy Baseline" 
              fill="#14b8a6" 
              radius={[8, 8, 0, 0]} 
              barSize={50}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}