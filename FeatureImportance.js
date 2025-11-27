// components/FeatureImportance.js - MATCHING PIE CHART SIZE
// Same height, padding, and structure as PredictionResult component

import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp } from 'lucide-react';

export default function FeatureImportance({ featureImportance }) {
  // Track window width for responsive styling
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;

  return (
    

    <div style={{
      backgroundColor: 'white',
      borderRadius: '0.75rem',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
      padding: isMobile ? '1rem' : '1.5rem',
      height: '86%',
      display: 'flex',
      flexDirection: 'column',
      marginBottom: isMobile ? '1rem' : '1.5rem'
    }}>
      {/* Header section - matches PredictionResult exactly */}
      <div style={{ marginBottom: isMobile ? '0.75rem' : '1rem' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          marginBottom: isMobile ? '0.75rem' : '1rem',
          paddingBottom: isMobile ? '0.5rem' : '0.75rem',
          borderBottom: '2px solid #e5e7eb',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            flex: 1,
          }}>
            <TrendingUp style={{ 
              width: isMobile ? '1.25rem' : '1.5rem', 
              height: isMobile ? '1.25rem' : '1.5rem', 
              color: '#f59e0b' 
            }} />
            <h3 style={{
              fontSize: isMobile ? '1.125rem' : '1.25rem',
              fontWeight: 'bold',
              color: '#1f2937',
              margin: 0,
              flex: 1,
            }}>
              {isMobile ? 'Key Factors' : 'Most Affecting Factors'}
            </h3>
          </div>
        </div>

        {/* Subtitle explaining the chart */}
        <p style={{
          fontSize: isMobile ? '0.8rem' : '0.875rem',
          color: '#6b7280',
          marginBottom: 0,
          
        }}>
          These factors had the strongest influence on your risk assessment
        </p>
      </div>

      {/* Chart container - matches PieChart height exactly */}
      <div style={{ 
        flex: 1, 
        minHeight: isMobile ? '250px' : '300px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <ResponsiveContainer width="100%" height="105%">
          <BarChart 
            data={featureImportance}
            margin={{ 
              top: 10, 
              right: isMobile ? 10 : 20, 
              left: isMobile ? -10 : 0, 
              bottom: isMobile ? 0 : -30 
            }}
          >
            {/* Background grid lines */}
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            
            {/* X-axis showing feature names */}
            <XAxis 
              dataKey="name"
              height={isMobile ? 50 : 60}
              angle={isMobile ? 0:0}
              textAnchor="middle"
              style={{ 
                fontWeight: '600', 
                fontSize: isMobile ? 11 : 13, 
                fill: '#374151' 
              }}
              interval={0}
            />
            
            {/* Y-axis showing importance values */}
            <YAxis 
              style={{ 
                fontWeight: '600', 
                fontSize: isMobile ? 11 : 13, 
                fill: '#374151' 
              }}
              width={isMobile ? 45 : 55}
            />
            
            {/* Hover tooltip for detailed values */}
            <Tooltip 
              cursor={{ fill: 'rgba(251, 146, 60, 0.1)' }}
              contentStyle={{
                backgroundColor: 'white',
                border: '2px solid #e5e7eb',
                borderRadius: '0.5rem',
                padding: '0.75rem',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              }}
              labelStyle={{
                fontWeight: '600',
                color: '#1f2937',
                marginBottom: '0.25rem',
              }}
              formatter={(value) => [`${value.toFixed(4)}`, 'Importance']}
            />
            
            {/* Orange gradient bars representing importance levels */}
            <Bar 
              dataKey="importance" 
              fill="url(#barGradient)"
              radius={[8, 8, 0, 0]}
              barSize={isMobile ? 35 : 45}
            />
            
            {/* Define gradient for bars */}
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fb923c" stopOpacity={1} />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity={1} />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Info text at bottom - matches PredictionResult structure */}
      <div style={{
        marginTop: isMobile ? '0.75rem' : '1rem',
        padding: isMobile ? '0.625rem' : '0.75rem',
        backgroundColor: '#fef3c7',
        borderRadius: '0.5rem',
        border: '1px solid #fde68a',
      }}>
        <p style={{
          fontSize: isMobile ? '0.75rem' : '0.8rem',
          color: '#92400e',
          margin: 0,
          lineHeight: '1.4',
        }}>
          💡 Higher values indicate greater impact on your risk level
        </p>
      </div>
    </div>
  );
}