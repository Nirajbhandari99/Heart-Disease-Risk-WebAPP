// components/DashboardDescription.js
// This component provides text descriptions of the dashboard sections
// Helps users who prefer reading text over interpreting charts

import React from 'react';
import { FileText, BarChart3, GitCompare, AlertCircle } from 'lucide-react';

export default function DashboardDescription({ prediction, formData }) {
  // Get risk-specific messaging based on the prediction level
  const getRiskDescription = () => {
    switch(prediction?.riskLevel) {
      case 'High':
        return {
          summary: "Your assessment indicates a higher risk level that requires attention.",
          action: "We strongly recommend scheduling an appointment with a healthcare provider as soon as possible for a thorough evaluation.",
          color: '#ef4444',
          bgColor: '#fee2e2'
        };
      case 'Moderate':
        return {
          summary: "Your assessment shows moderate risk factors that should be monitored.",
          action: "Consider consulting with your doctor to discuss lifestyle modifications and potential preventive measures.",
          color: '#f59e0b',
          bgColor: '#fef3c7'
        };
      case 'Low':
        return {
          summary: "Your assessment indicates a lower risk profile, which is encouraging.",
          action: "Continue maintaining your healthy lifestyle habits and schedule regular check-ups with your healthcare provider.",
          color: '#10b981',
          bgColor: '#d1fae5'
        };
      default:
        return {
          summary: "Your risk assessment is being evaluated.",
          action: "Please wait while we analyze your health data.",
          color: '#6b7280',
          bgColor: '#f3f4f6'
        };
    }
  };

  const riskInfo = getRiskDescription();

  // Styling object for all components
  const styles = {
    container: {
      backgroundColor: 'white',
      borderRadius: '0.75rem',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
      padding: '1.5rem',
      height: '95%',
      display: 'flex',
      flexDirection: 'column',
      gap: '1.25rem',
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      paddingBottom: '0.75rem',
      borderBottom: '2px solid #e5e7eb',
    },
    headerTitle: {
      fontSize: '1.25rem',
      fontWeight: 'bold',
      color: '#1f2937',
      margin: 0,
    },
    section: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem',
    },
    sectionTitle: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      fontSize: '1rem',
      fontWeight: '600',
      color: '#374151',
      marginBottom: '0.25rem',
    },
    sectionText: {
      fontSize: '0.875rem',
      color: '#6b7280',
      lineHeight: '1.6',
      margin: 0,
    },
    highlightBox: {
      backgroundColor: riskInfo.bgColor,
      border: `2px solid ${riskInfo.color}`,
      borderRadius: '0.5rem',
      padding: '1rem',
      marginTop: '0.5rem',
    },
    highlightText: {
      fontSize: '0.875rem',
      color: '#1f2937',
      fontWeight: '500',
      lineHeight: '1.5',
      margin: 0,
    },
    bulletList: {
      fontSize: '0.875rem',
      color: '#6b7280',
      lineHeight: '1.6',
      paddingLeft: '1.25rem',
      margin: '0.5rem 0 0 0',
    },
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <FileText style={{ width: '1.5rem', height: '1.5rem', color: '#2563eb' }} />
        <h3 style={styles.headerTitle}>Understanding Your Results</h3>
      </div>

      {/* Risk Assessment Explanation */}
      <div style={styles.section}>
        <div style={styles.sectionTitle}>
          <AlertCircle style={{ width: '1.125rem', height: '1.125rem', color: riskInfo.color }} />
          <span>Your Risk Assessment</span>
        </div>
        <p style={styles.sectionText}>
          {riskInfo.summary} Your risk score of <strong>{prediction?.riskScore}%</strong> was calculated 
          by analyzing your health metrics against patterns in cardiovascular health data.
        </p>
        <div style={styles.highlightBox}>
          <p style={styles.highlightText}>
            <strong>Recommended Action: </strong>{riskInfo.action}
          </p>
        </div>
      </div>

      {/* Feature Importance Explanation */}
      <div style={styles.section}>
        <div style={styles.sectionTitle}>
          <BarChart3 style={{ width: '1.125rem', height: '1.125rem', color: '#f59e0b' }} />
          <span>Most Affecting Factors</span>
        </div>
        <p style={styles.sectionText}>
          The bar chart shows which of your health factors had the greatest impact on your risk assessment. 
          Factors at the top of the chart influenced your result more significantly.
        </p>
        <ul style={styles.bulletList}>
          <li>Taller bars indicate stronger influence on your risk level</li>
          <li>Focus on these factors when discussing prevention with your doctor</li>
          <li>Lifestyle changes targeting top factors may be most beneficial</li>
        </ul>
      </div>

      {/* Comparison Chart Explanation */}
      <div style={styles.section}>
        <div style={styles.sectionTitle}>
          <GitCompare style={{ width: '1.125rem', height: '1.125rem', color: '#14b8a6' }} />
          <span>Your Data vs Healthy Baseline</span>
        </div>
        <p style={styles.sectionText}>
          This comparison shows how your health metrics measure against typical healthy values. 
          The sky blue bars represent your data, while teal bars show the healthy baseline.
        </p>
        <ul style={styles.bulletList}>
          <li>Values closer to the healthy baseline are generally more favorable</li>
          <li>Significant differences may indicate areas for improvement</li>
          <li>Discuss any concerning gaps with your healthcare provider</li>
        </ul>
      </div>

      {/* Next Steps */}
      <div style={{
        ...styles.section,
        padding: '1rem',
        borderRadius: '0.5rem',
        border: '1px solid #bae6fd',
        marginTop: 'auto',
      }}>
        <p style={{ ...styles.sectionText, color: '#1e3a8a', fontWeight: '600', marginBottom: '0.5rem' }}>
          💡 Next Steps
        </p>
        <p style={{ ...styles.sectionText, color: '#1e40af', margin: 0 }}>
          Download this report using the button above to share with your healthcare provider. 
          Use the chat assistant below if you have questions about your results or need clarification 
          on any medical terms.
        </p>
      </div>
    </div>
  );
}