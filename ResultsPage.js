// pages/ResultsPage.js - FIXED TO GET DATA FROM LOCATION STATE
import React, { useRef, useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, Download, HeartPulse, User, Activity, Moon, Sun } from "lucide-react";
import PredictionResult from "../components/PredictionResult";
import ComparisonChart from "../components/ComparisonChart";
import FeatureImportance from "../components/FeatureImportance";
import DashboardDescription from "../components/DashboardDescription";
import MedicalChatbot from "../components/MedicalChatbot";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function ResultsPage({ prediction: propPrediction, formData: propFormData, healthyBaseline: propHealthyBaseline, featureImportance: propFeatureImportance }) {
  const navigate = useNavigate();
  const location = useLocation();
  const dashboardRef = useRef();
  
  // ✅ GET DATA FROM LOCATION STATE OR PROPS
  const [prediction, setPrediction] = useState(null);
  const [formData, setFormData] = useState(null);
  const [healthyBaseline, setHealthyBaseline] = useState(null);
  const [featureImportance, setFeatureImportance] = useState(null);

  // ✅ DEBUG LOGS
  useEffect(() => {
    console.log('====== ResultsPage Component Loaded ======');
    console.log('Location State:', location.state);
    console.log('Props - Prediction:', propPrediction);
    console.log('Props - FormData:', propFormData);
    console.log('Props - HealthyBaseline:', propHealthyBaseline);
    console.log('Props - FeatureImportance:', propFeatureImportance);
    
    // Use location state if available, otherwise use props
    if (location.state) {
      console.log('✅ Using data from location.state');
      setPrediction(location.state.prediction);
      setFormData(location.state.formData);
      setHealthyBaseline(location.state.healthyBaseline);
      setFeatureImportance(location.state.featureImportance);
    } else {
      console.log('✅ Using data from props');
      setPrediction(propPrediction);
      setFormData(propFormData);
      setHealthyBaseline(propHealthyBaseline);
      setFeatureImportance(propFeatureImportance);
    }
    console.log('=========================================');
  }, [location.state, propPrediction, propFormData, propHealthyBaseline, propFeatureImportance]);
  
  // Track window width for responsive layout
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  
  // Dark/Light Mode State
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Update window width on resize
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Save theme preference to localStorage
  useEffect(() => {
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const getChestPainType = (value) => {
    const types = {
      '0': 'Typical Angina',
      '1': 'Typical Angina',
      '2': 'Atypical Angina',
      '3': 'Non-anginal Pain',
      '4': 'Asymptomatic'
    };
    return types[value] || `Type ${value}`;
  };

  const getSTSlope = (value) => {
    const slopes = {
      '0': 'Upsloping',
      '1': 'Flat',
      '2': 'Downsloping'
    };
    return slopes[value] || `Type ${value}`;
  };

  const downloadReport = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 100));
      const element = dashboardRef.current;
      
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: isDarkMode ? '#1f2937' : '#f0f4f8'
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 0;

      pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
      pdf.save(`Heart_Risk_Report_${new Date().toISOString().split('T')[0]}.pdf`);
    } 
    catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    }
  };

  const isMobile = windowWidth < 768;
  const isTablet = windowWidth >= 768 && windowWidth < 1024;
  const isDesktop = windowWidth >= 1024;

  const colors = {
    light: {
      bg: '#f8fafc',
      bgSecondary: '#e0e7ff',
      bgTertiary: '#dbeafe',
      text: '#1f2937',
      textSecondary: '#6b7280',
      card: '#ffffff',
      cardBorder: '#e5e7eb',
      navbar: 'linear-gradient(to right, #2563eb, #7c3aed)',
      accent: '#2563eb',
      warning: '#fef3c7',
      warningBorder: '#f59e0b',
      warningText: '#92400e',
    },
    dark: {
      bg: '#111827',
      bgSecondary: '#1f2937',
      bgTertiary: '#2d3748',
      text: '#f3f4f6',
      textSecondary: '#d1d5db',
      card: '#1f2937',
      cardBorder: '#374151',
      navbar: 'linear-gradient(to right, #1e40af, #6d28d9)',
      accent: '#60a5fa',
      warning: '#78350f',
      warningBorder: '#b45309',
      warningText: '#fef3c7',
    }
  };

  const theme = isDarkMode ? colors.dark : colors.light;

  const styles = {
    pageContainer: {
      minHeight: '100vh',
      background: isDarkMode 
        ? `linear-gradient(to bottom right, ${theme.bgSecondary}, ${theme.bgTertiary})`
        : `linear-gradient(to bottom right, ${colors.light.bgSecondary}, ${colors.light.bgTertiary})`,
      backgroundColor: theme.bg,
      transition: 'background-color 0.3s ease',
    },
    navbar: {
      background: theme.navbar,
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 50,
    },
    navbarContent: {
      maxWidth: '90rem',
      margin: '0 auto',
      padding: '1rem 1.5rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: '2rem',
      flexWrap: 'nowrap',
      position: 'relative',
    },
    navTitle: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      justifyContent: 'center',
      flex: 1,
    },
    titleText: {
      fontSize: '1.25rem',
      fontWeight: 'bold',
      color: 'white',
      margin: 0,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
    },
    navButton: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      color: 'white',
      padding: '0.625rem 1.25rem',
      borderRadius: '9999px',
      border: '2px solid white',
      fontWeight: '600',
      fontSize: '1rem',
      cursor: 'pointer',
      transition: 'all 0.3s',
      whiteSpace: 'nowrap',
    },
    themeToggle: {
      display: 'flex',
      alignItems: 'center',
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      color: 'white',
      padding: '0.625rem 1.25rem',
      borderRadius: '9999px',
      border: '2px solid white',
      fontWeight: '600',
      fontSize: '1rem',
      cursor: 'pointer',
      transition: 'all 0.3s',
      gap: '0.5rem',
    },
    buttonText: {
      display: 'block',
    },
    dashboardContent: {
      maxWidth: '90rem',
      margin: '0 auto',
      padding: isMobile ? '1rem' : isTablet ? '1.25rem' : '1.5rem 2rem',
    },
    patientInfoCard: {
      backgroundColor: theme.card,
      boxShadow: isDarkMode 
        ? '0 4px 12px -2px rgba(0, 0, 0, 0.3)' 
        : '0 4px 12px -2px rgba(0, 0, 0, 0.08)',
      borderRadius: '0.75rem',
      padding: isMobile ? '1rem' : '1.25rem',
      marginBottom: isMobile ? '1rem' : '1.5rem',
      borderLeft: `4px solid ${theme.accent}`,
      transition: 'background-color 0.3s ease',
    },
    patientInfoHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      marginBottom: '0.75rem',
      paddingBottom: '0.75rem',
      borderBottom: `2px solid ${theme.cardBorder}`,
    },
    patientInfoTitle: {
      fontSize: isMobile ? '1rem' : '1.25rem',
      fontWeight: 'bold',
      color: theme.text,
      margin: 0,
      transition: 'color 0.3s ease',
    },
    infoGrid: {
      display: 'grid',
      gridTemplateColumns: isMobile 
        ? 'repeat(2, 1fr)' 
        : isTablet 
        ? 'repeat(3, 1fr)' 
        : 'repeat(auto-fit, minmax(140px, 1fr))',
      gap: isMobile ? '0.625rem' : '1rem',
    },
    infoItem: {
      display: 'flex',
      flexDirection: 'column',
      padding: isMobile ? '0.625rem' : '0.875rem',
      borderRadius: '0.5rem',
      border: `1px solid ${theme.cardBorder}`,
      transition: 'transform 0.2s, background-color 0.3s ease',
    },
    infoLabel: {
      fontSize: isMobile ? '0.65rem' : '0.7rem',
      color: theme.textSecondary,
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '0.03em',
      marginBottom: '0.25rem',
    },
    infoValue: {
      fontSize: isMobile ? '0.95rem' : '1.125rem',
      fontWeight: 'bold',
      color: theme.text,
      transition: 'color 0.3s ease',
    },
    sectionTitle: {
      fontSize: isMobile ? '1rem' : '1.25rem',
      fontWeight: 'bold',
      color: theme.text,
      marginBottom: isMobile ? '0.75rem' : '1rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      transition: 'color 0.3s ease',
    },
    professionalGrid: {
      display: 'grid',
      gridTemplateColumns: isMobile 
        ? '1fr' 
        : isTablet 
        ? '1fr 1fr' 
        : '1fr 1fr',
      gap: isMobile ? '1rem' : isTablet ? '1.25rem' : '1.5rem',
      marginBottom: isMobile ? '1rem' : '1.5rem',
    },
    disclaimer: {
      marginTop: isMobile ? '1rem' : '1.5rem',
      backgroundColor: theme.warning,
      borderLeft: `4px solid ${theme.warningBorder}`,
      padding: isMobile ? '0.75rem' : '1rem',
      borderRadius: '0.5rem',
      boxShadow: isDarkMode 
        ? '0 2px 4px -1px rgba(0, 0, 0, 0.3)' 
        : '0 2px 4px -1px rgba(0, 0, 0, 0.08)',
      transition: 'background-color 0.3s ease',
    },
    disclaimerText: {
      fontSize: isMobile ? '0.75rem' : '0.85rem',
      color: theme.warningText,
      lineHeight: '1.5',
      margin: 0,
      transition: 'color 0.3s ease',
    },
  };

  const getGradientColor = () => {
    if (isDarkMode) {
      return {
        age: 'linear-gradient(135deg, #5b21b6 0%, #6d28d9 100%)',
        gender: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 100%)',
        chest: 'linear-gradient(135deg, #15803d 0%, #16a34a 100%)',
        exercise: 'linear-gradient(135deg, #78350f 0%, #b45309 100%)',
        oldpeak: 'linear-gradient(135deg, #5b21b6 0%, #7e22ce 100%)',
        slope: 'linear-gradient(135deg, #7c2d12 0%, #9a3412 100%)',
      };
    }
    return {
      age: 'linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%)',
      gender: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
      chest: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)',
      exercise: 'linear-gradient(135deg, #fefce8 0%, #fef9c3 100%)',
      oldpeak: 'linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)',
      slope: 'linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%)',
    };
  };

  const gradients = getGradientColor();
  const borderColors = {
    age: isDarkMode ? '#9333ea' : '#f9a8d4',
    gender: isDarkMode ? '#0ea5e9' : '#93c5fd',
    chest: isDarkMode ? '#22c55e' : '#86efac',
    exercise: isDarkMode ? '#f59e0b' : '#fde047',
    oldpeak: isDarkMode ? '#a855f7' : '#e9d5ff',
    slope: isDarkMode ? '#ea580c' : '#fed7aa',
  };

  return (
    <div style={styles.pageContainer}>
      <nav style={styles.navbar}>
        <div style={styles.navbarContent}>
          <button
            onClick={() => navigate("/")}
            style={styles.navButton}
            onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.3)'}
            onMouseLeave={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'}
          >
            <ArrowLeft style={{ width: '1.25rem', height: '1.25rem', flexShrink: 0 }} />
            <span style={styles.buttonText}>Back to Input</span>
          </button>

          <div style={styles.navTitle}>
            <HeartPulse 
              style={{ 
                color: 'white', 
                width: '1.5rem', 
                height: '1.5rem',
                flexShrink: 0,
              }} 
            />
            <h1 style={styles.titleText}>
              Heart Disease Risk Dashboard
            </h1>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              style={styles.themeToggle}
              onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.3)'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'}
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDarkMode ? (
                <Sun style={{ width: '1.25rem', height: '1.25rem', flexShrink: 0 }} />
              ) : (
                <Moon style={{ width: '1.25rem', height: '1.25rem', flexShrink: 0 }} />
              )}
            </button>

            <button
              onClick={downloadReport}
              style={styles.navButton}
              onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.3)'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'}
            >
              <Download style={{ width: '1.25rem', height: '1.25rem', flexShrink: 0 }} />
              <span style={styles.buttonText}>Download Report</span>
            </button>
          </div>
        </div>
      </nav>

      <div ref={dashboardRef} style={styles.dashboardContent}>
        {formData && (
          <div style={styles.patientInfoCard}>
            <div style={styles.patientInfoHeader}>
              <User style={{ 
                width: isMobile ? '1.125rem' : '1.5rem', 
                height: isMobile ? '1.125rem' : '1.5rem', 
                color: theme.accent 
              }} />
              <h2 style={styles.patientInfoTitle}>Patient Information</h2>
            </div>

            <div style={styles.infoGrid}>
              <div 
                style={{ 
                  ...styles.infoItem, 
                  background: gradients.age, 
                  borderColor: borderColors.age 
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <p style={styles.infoLabel}>Age</p>
                <p style={styles.infoValue}>{formData.age} yrs</p>
              </div>

              <div 
                style={{ 
                  ...styles.infoItem, 
                  background: gradients.gender, 
                  borderColor: borderColors.gender 
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <p style={styles.infoLabel}>gender</p>
                <p style={styles.infoValue}>
                  {formData.sex === 1 || formData.sex === "1" ? 'Male' : 'Female'}
                </p>
              </div>

              <div 
                style={{ 
                  ...styles.infoItem, 
                  background: gradients.chest, 
                  borderColor: borderColors.chest 
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <p style={styles.infoLabel}>Chest Pain</p>
                <p style={styles.infoValue}>{getChestPainType(formData.chestPainType)}</p>
              </div>

              <div 
                style={{ 
                  ...styles.infoItem, 
                  background: gradients.exercise, 
                  borderColor: borderColors.exercise 
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <p style={styles.infoLabel}>Exercise Angina</p>
                <p style={styles.infoValue}>
                  {formData.exerciseAngina === 1 || formData.exerciseAngina === "1" ? 'Yes' : 'No'}
                </p>
              </div>

              <div 
                style={{ 
                  ...styles.infoItem, 
                  background: gradients.oldpeak, 
                  borderColor: borderColors.oldpeak 
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <p style={styles.infoLabel}>Oldpeak</p>
                <p style={styles.infoValue}>{formData.oldpeak}</p>
              </div>

              <div 
                style={{ 
                  ...styles.infoItem, 
                  background: gradients.slope, 
                  borderColor: borderColors.slope 
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <p style={styles.infoLabel}>ST Slope</p>
                <p style={styles.infoValue}>{getSTSlope(formData.stSlope)}</p>
              </div>
            </div>
          </div>
        )}

        <h2 style={styles.sectionTitle}>
          <Activity style={{ 
            width: isMobile ? '1.125rem' : '1.5rem', 
            height: isMobile ? '1.125rem' : '1.5rem', 
            color: theme.accent 
          }} />
          {isMobile ? 'Assessment' : 'Risk Assessment & Analysis'}
        </h2>

        <div style={styles.professionalGrid}>
          {prediction && (
            <div style={{ height: '100%', minHeight: isMobile ? '400px' : '450px' }}>
              <PredictionResult prediction={prediction} isDarkMode={isDarkMode} />
            </div>
          )}

          {featureImportance && (
            <div style={{ height: '100%', minHeight: isMobile ? '400px' : '450px' }}>
              <FeatureImportance featureImportance={featureImportance} isDarkMode={isDarkMode} />
            </div>
          )}

          {healthyBaseline && (
            <div style={{ height: '100%', minHeight: isMobile ? '400px' : '450px' }}>
              <ComparisonChart formData={formData} healthyBaseline={healthyBaseline} isDarkMode={isDarkMode} />
            </div>
          )}

          {prediction && formData && (
            <div style={{ height: '100%', minHeight: isMobile ? '400px' : '450px' }}>
              <DashboardDescription 
                prediction={prediction} 
                formData={formData}
                isDarkMode={isDarkMode}
              />
            </div>
          )}
        </div>

        <div style={styles.disclaimer}>
          <p style={styles.disclaimerText}>
            <strong>⚕️ Medical Disclaimer:</strong> This risk analysis is for informational purposes only.
            It is not intended as a substitute for professional medical advice, diagnosis, or treatment.
            Always consult a licensed healthcare provider for medical concerns.
          </p>
        </div>

        <MedicalChatbot
          prediction={prediction} 
          formData={formData} 
          isDarkMode={isDarkMode} 
        />
      </div>
    </div>
  );
}