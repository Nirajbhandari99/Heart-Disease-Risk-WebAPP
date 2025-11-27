// components/InputForm.js
// This is the health input page form where users enter their medical information like age, sex, chest pain type and so on.
// It has color coded sections and helpful tooltips to make it user-friendly, like explaination of each medical term

// Import React and useState hook for managing component state
import React, { useState } from "react";
// Import icons from lucide-react library for visual appeal
import { Loader, User, Heart, Activity, TrendingUp, Info } from "lucide-react";

// Export the main InputForm component
// Props: formData (user's input), handleInputChange (function to update form), 
// makePrediction (function to send data to backend), loading (shows loading state)
export default function InputForm({
  formData,
  handleInputChange,
  makePrediction,
  loading,
}) {
  // Track which option the user is hovering over with their mouse
  // Used to show tooltips when user hovers on dropdown options
  const [hoveredOption, setHoveredOption] = useState(null);

  // Array of pastel colors for each input card section
  // Different colors make the form less clinical and more approachable
  // Makes it easier for users to distinguish different sections
  const cardColors = [
    "#FFEBEE",    // Soft pink for Age
    "#E3F2FD",    // Soft blue for Sex
    "#E8F5E9",    // Soft green for Chest Pain
    "#FFFDE7",    // Soft yellow for Exercise Angina
    "#F3E5F5",    // Soft purple for Oldpeak
    "#FFF3E0",    // Soft orange for ST Slope
  ];

  // Tooltip text that explains what each medical option means
  // This helps users who don't understand medical terminology
  const tooltips = {
    // Explanations for different chest pain types
    chestPainTypes: {
      // 0 = Typical Angina
      0: "Typical chest pain that occurs during physical activity or stress, often relieved by rest or medication.",
      // 1 = Atypical Angina
      1: "Chest discomfort that doesn't fit the typical pattern but is still related to the heart.",
      // 2 = Non-anginal Pain
      2: "Chest pain that is not related to heart problems, often caused by other conditions.",
      // 3 = Asymptomatic
      3: "No chest pain or discomfort experienced.",
    },
    // Explanations for exercise-induced chest pain
    exerciseAngina: {
      // 0 = No exercise angina
      0: "You do not experience chest pain or shortness of breath during or after exercise.",
      // 1 = Yes, exercise angina present
      1: "You experience chest pain or shortness of breath during or after physical activity or exertion.",
    },
    // Explanations for ST slope on ECG
    stSlope: {
      // 0 = Upsloping (good sign)
      0: "ST segment rises as heart rate increases - generally a good sign.",
      // 1 = Flat (intermediate)
      1: "ST segment remains relatively flat as heart rate increases.",
      // 2 = Downsloping (concerning)
      2: "ST segment drops as heart rate increases - may indicate heart stress.",
    },
    // Simple labels for sex
    sex: {
      // 0 = Female
      0: "Female",
      // 1 = Male
      1: "Male",
    },
  };

  // Tooltip component that shows helpful information when user hovers
  // Has a dark background with white text and an arrow pointing down
  const Tooltip = ({ text }) => (
    // Positioning container for the tooltip
    <div style={{
      // Position absolutely so it appears above the option
      position: "absolute",
      // Dark gray/black background
      background: "#333",
      // White text
      color: "#fff",
      // Padding inside the tooltip
      padding: "0.75rem 1rem",
      // Rounded corners
      borderRadius: "0.5rem",
      // Small text size for tooltip
      fontSize: "0.85rem",
      // Layer order - tooltip should be on top
      zIndex: 1000,
      // Maximum width so text wraps properly
      maxWidth: "280px",
      // Shadow effect for depth
      boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
      // Allow text to wrap to multiple lines
      whiteSpace: "normal",
      // Space between lines of text
      lineHeight: "1.5",
      // Position above the element
      bottom: "calc(100% + 12px)",
      // Center horizontally
      left: "50%",
      // Center using transform
      transform: "translateX(-50%)",
      // Allow mouse to pass through tooltip
      pointerEvents: "none",
      // Fade in animation when appearing
      animation: "fadeIn 0.2s ease-in",
    }}>
      {/* The actual tooltip text */}
      {text}
      
      {/* Small arrow pointing down from tooltip to the option */}
      <div style={{
        // Position at the bottom of the tooltip
        position: "absolute",
        // Align with the bottom edge
        top: "100%",
        // Center horizontally
        left: "50%",
        // Center using transform
        transform: "translateX(-50%)",
        // Create a small triangle using borders
        width: "0",
        height: "0",
        // Left border transparent
        borderLeft: "6px solid transparent",
        // Right border transparent
        borderRight: "6px solid transparent",
        // Top border (makes the triangle) - same color as background
        borderTop: "6px solid #333",
      }} />
      
      {/* CSS animation for fade-in effect */}
      <style>{`
        @keyframes fadeIn {
          from { 
            opacity: 0; 
            transform: translateX(-50%) translateY(-5px); 
          }
          to { 
            opacity: 1; 
            transform: translateX(-50%) translateY(0); 
          }
        }
      `}</style>
    </div>
  );

  // Component for a dropdown option with tooltip
  // Shows tooltip when user hovers over the option
  const SelectOption = ({ value, label, tooltipText }) => (
    // Container for the option
    <div
      style={{
        // Relative positioning for tooltip positioning
        position: "relative",
        // Padding around the option
        padding: "0.5rem 0",
      }}
      // Show tooltip when mouse enters
      onMouseEnter={() => setHoveredOption(`${value}-${tooltipText}`)}
      // Hide tooltip when mouse leaves
      onMouseLeave={() => setHoveredOption(null)}
    >
      {/* The actual option element */}
      <option value={value} style={{ padding: "0.5rem" }}>
        {label}
      </option>
      
      {/* Show tooltip only when this option is hovered */}
      {hoveredOption === `${value}-${tooltipText}` && (
        <Tooltip text={tooltipText} />
      )}
    </div>
  );

  // Component for a select dropdown with tooltip support
  // Shows tooltip when hovering over the selected value
  const SelectWithTooltip = ({ label, icon: Icon, name, value, options, tooltipData }) => (
    // Container card with background color
    <div style={{ 
      // Random pastel background color from cardColors array
      background: cardColors[Math.floor(Math.random() * cardColors.length)], 
      // Padding inside the card
      padding: "1rem", 
      // Rounded corners
      borderRadius: "1rem", 
      // Subtle shadow
      boxShadow: "0 5px 15px rgba(0,0,0,0.05)" 
    }}>
      {/* Label with icon */}
      <label style={{ 
        // Arrange icon and text horizontally
        display: "flex", 
        // Vertically center
        alignItems: "center", 
        // Space below label
        marginBottom: "0.5rem", 
        // Gray text color
        color: "#555" 
      }}>
        {/* Icon for this field */}
        <Icon style={{ 
          // Icon size
          width: "20px", 
          height: "20px", 
          // Space between icon and label
          marginRight: "0.5rem" 
        }} /> 
        {/* Label text */}
        {label}
      </label>
      
      {/* Container for dropdown with custom arrow */}
      <div style={{ 
        // Relative positioning for arrow positioning
        position: "relative", 
        // Make it inline-block so width works
        display: "inline-block", 
        // Full width
        width: "100%" 
      }}>
        {/* The actual dropdown select element */}
        <select
          // Name attribute for form handling
          name={name}
          // Current selected value
          value={value}
          // Handle changes
          onChange={handleInputChange}
          style={{ 
            // Full width
            width: "100%", 
            // Padding inside
            padding: "0.75rem", 
            // Rounded corners
            borderRadius: "0.75rem", 
            // Border around dropdown
            border: "1px solid #ccc", 
            // Remove default appearance to customize
            appearance: "none", 
            // Extra padding on right for custom arrow
            paddingRight: "2rem" 
          }}
        >
          {/* Default placeholder option */}
          <option value="">Select...</option>
          
          {/* Map through all options and create option elements */}
          {options.map((opt) => (
            // Create an option for each choice
            <option 
              // Unique key for React
              key={opt.value} 
              // Value when selected
              value={opt.value} 
              // Tooltip text on hover (title attribute)
              title={tooltipData[opt.value]}
            >
              {/* Display text for the option */}
              {opt.label}
            </option>
          ))}
        </select>
        
        {/* Custom dropdown arrow on the right side */}
        <div style={{ 
          // Position on the right
          position: "absolute", 
          // Align to right
          right: "0.75rem", 
          // Vertically center
          top: "50%", 
          // Center using transform
          transform: "translateY(-50%)", 
          // Don't interfere with clicks
          pointerEvents: "none" 
        }}>
          {/* Arrow character */}
          ▼
        </div>
      </div>
      
      {/* Show tooltip if hovering over this field */}
      {hoveredOption && hoveredOption.startsWith(name + "-") && (
        <Tooltip text={hoveredOption.split("-").slice(1).join("-")} />
      )}
    </div>
  );

  // Component for radio button options with tooltips
  // Shows all options visible instead of dropdown, easier to see and compare
  const SelectWithOptionTooltips = ({ label, icon: Icon, name, value, options, tooltipData, bgColor }) => {
    // Track which option is being hovered
    const [showTooltip, setShowTooltip] = useState(null);

    return (
      // Container card with background color
      <div style={{ 
        // Use the provided background color
        background: bgColor, 
        // Padding inside
        padding: "1rem", 
        // Rounded corners
        borderRadius: "1rem", 
        // Subtle shadow
        boxShadow: "0 5px 15px rgba(0,0,0,0.05)", 
        // Relative positioning for tooltip
        position: "relative" 
      }}>
        {/* Label with icon */}
        <label style={{ 
          // Arrange icon and text horizontally
          display: "flex", 
          // Vertically center
          alignItems: "center", 
          // Space below label
          marginBottom: "0.75rem", 
          // Gray text color
          color: "#555" 
        }}>
          {/* Icon for this field */}
          <Icon style={{ 
            // Icon size
            width: "20px", 
            height: "20px", 
            // Space between icon and label
            marginRight: "0.5rem" 
          }} /> 
          {/* Label text */}
          {label}
        </label>
        
        {/* Container for all radio button options */}
        <div style={{ 
          // Arrange options vertically
          display: "flex", 
          // Stack vertically
          flexDirection: "column", 
          // Space between options
          gap: "0.5rem" 
        }}>
          {/* Map through all options and create radio buttons */}
          {options.map((opt) => (
            // Container for each option
            <div
              // Unique key for React
              key={opt.value}
              // Relative positioning for tooltip
              style={{ position: "relative" }}
              // Show tooltip when mouse enters
              onMouseEnter={() => setShowTooltip(opt.value)}
              // Hide tooltip when mouse leaves
              onMouseLeave={() => setShowTooltip(null)}
            >
              {/* Radio button label */}
              <label style={{ 
                // Arrange radio and text horizontally
                display: "flex", 
                // Vertically center
                alignItems: "center", 
                // Padding inside label
                padding: "0.5rem 0.75rem", 
                // Show pointer cursor
                cursor: "pointer", 
                // Rounded corners
                borderRadius: "0.5rem", 
                // Smooth transition when background changes
                transition: "background 0.2s", 
                // Light blue background if selected, transparent if not
                background: value === opt.value ? "rgba(33, 150, 243, 0.1)" : "transparent" 
              }}>
                {/* Radio button input */}
                <input
                  // Radio button type
                  type="radio"
                  // Name for grouping
                  name={name}
                  // Value when selected
                  value={opt.value}
                  // Is this option selected?
                  checked={value === opt.value}
                  // Handle changes
                  onChange={handleInputChange}
                  style={{ 
                    // Space between radio and label text
                    marginRight: "0.5rem", 
                    // Show pointer cursor
                    cursor: "pointer" 
                  }}
                />
                {/* Label text next to radio button */}
                <span style={{ 
                  // Text size
                  fontSize: "0.95rem", 
                  // Gray text color
                  color: "#555" 
                }}>
                  {/* Option label */}
                  {opt.label}
                </span>
              </label>
              
              {/* Show tooltip only when this option is hovered */}
              {showTooltip === opt.value && (
                <Tooltip text={tooltipData[opt.value]} />
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Main return - render the entire form
  return (
    // Main container with gradient background
    <div style={{ 
      // Fill full screen height
      minHeight: "100vh", 
      // Gradient background (light blue to light purple)
      background: "linear-gradient(to right, #B3E5FC, #D1C4E9)", 
      // Padding around the page
      padding: "2rem" 
    }}>
      {/* Form card container */}
      <div style={{ 
        // Maximum width for readability
        maxWidth: "600px", 
        // Center horizontally
        margin: "0 auto", 
        // White background
        background: "#fff", 
        // Rounded corners
        borderRadius: "2rem", 
        // Shadow effect
        boxShadow: "0 10px 25px rgba(0,0,0,0.1)", 
        // Padding inside card
        padding: "2rem" 
      }}>
        {/* FORM HEADER */}
        {/* Title with heart icon */}
        <h2 style={{ 
          // Large text size
          fontSize: "2rem", 
          // Make text bold
          fontWeight: "bold", 
          // Dark text color
          color: "#333", 
          // Space below title
          marginBottom: "2rem", 
          // Arrange icon and text horizontally
          display: "flex", 
          // Vertically center
          alignItems: "center", 
          // Horizontally center
          justifyContent: "center" 
        }}>
          {/* Heart icon in red */}
          <Heart style={{ 
            // Icon size
            width: "32px", 
            height: "32px", 
            // Red color for medical theme
            color: "#F44336", 
            // Space between icon and title
            marginRight: "0.5rem" 
          }} /> 
          {/* Title text */}
          Health Risk Dashboard
        </h2>

        {/* FORM FIELDS CONTAINER */}
        <div style={{ 
          // Stack fields vertically
          display: "flex", 
          // Arrange vertically
          flexDirection: "column", 
          // Space between fields
          gap: "1.5rem" 
        }}>

          {/* AGE INPUT FIELD */}
          <div style={{ 
            // Pastel pink background
            background: cardColors[0], 
            // Padding inside card
            padding: "1rem", 
            // Rounded corners
            borderRadius: "1rem", 
            // Subtle shadow
            boxShadow: "0 5px 15px rgba(0,0,0,0.05)" 
          }}>
            {/* Label with user icon */}
            <label style={{ 
              // Arrange icon and text horizontally
              display: "flex", 
              // Vertically center
              alignItems: "center", 
              // Space below label
              marginBottom: "0.5rem", 
              // Gray text
              color: "#555" 
            }}>
              {/* User icon in blue */}
              <User style={{ 
                // Icon size
                width: "20px", 
                height: "20px", 
                // Blue color
                color: "#2196F3", 
                // Space between icon and label
                marginRight: "0.5rem" 
              }} /> 
              {/* Label text */}
              Age (years)
            </label>
            
            {/* Number input for age */}
            <input
              // Input type is number (only numbers allowed)
              type="number"
              // Field name for form
              name="age"
              // Current value from state
              value={formData.age}
              // Update state when user types
              onChange={handleInputChange}
              // Placeholder text when empty
              placeholder="e.g., 45"
              style={{ 
                // 95% width (accounting for padding)
                width: "95%", 
                // Padding inside input
                padding: "0.75rem", 
                // Rounded corners
                borderRadius: "0.75rem", 
                // Border around input
                border: "1px solid #ccc" 
              }}
            />
          </div>

          {/* SEX SELECTION */}
          {/* Radio buttons for sex with tooltips */}
          <SelectWithOptionTooltips
            // Label for this section
            label="Gender"
            // Use User icon
            icon={User}
            // Field name
            name="sex"
            // Current selected value
            value={formData.sex}
            // Available options
            options={[
              { value: "0", label: "Female" },
              { value: "1", label: "Male" },
            ]}
            // Tooltip explanations
            tooltipData={tooltips.sex}
            // Background color for card
            bgColor={cardColors[1]}
          />

          {/* CHEST PAIN TYPE */}
          {/* Most important factor for heart disease prediction */}
          <SelectWithOptionTooltips
            // Label for this section
            label="Chest Pain Type"
            // Use Activity icon
            icon={Activity}
            // Field name
            name="chestPainType"
            // Current selected value
            value={formData.chestPainType}
            // Available options
            options={[
              { value: "0", label: "Typical Angina (0)" },
              { value: "1", label: "Atypical Angina (1)" },
              { value: "2", label: "Non-anginal Pain(2)" },
              { value: "3", label: "Asymptomatic(3)" },
            ]}
            // Tooltip explanations
            tooltipData={tooltips.chestPainTypes}
            // Background color for card
            bgColor={cardColors[2]}
          />

          {/* EXERCISE INDUCED ANGINA */}
          {/* Another key indicator of heart disease */}
          <SelectWithOptionTooltips
            // Label for this section
            label="Exercise Induced Angina"
            // Use Activity icon
            icon={Activity}
            // Field name
            name="exerciseAngina"
            // Current selected value
            value={formData.exerciseAngina}
            // Available options
            options={[
              { value: "0", label: "No (0)" },
              { value: "1", label: "Yes (1)" },
            ]}
            // Tooltip explanations
            tooltipData={tooltips.exerciseAngina}
            // Background color for card
            bgColor={cardColors[3]}
          />

          {/* OLDPEAK (ST DEPRESSION) */}
          {/* ECG measurement - many users won't understand this, so added extra info */}
          <div style={{ 
            // Pastel purple background
            background: cardColors[4], 
            // Padding inside card
            padding: "1rem", 
            // Rounded corners
            borderRadius: "1rem", 
            // Subtle shadow
            boxShadow: "0 5px 15px rgba(0,0,0,0.05)" 
          }}>
            {/* Label with trending up icon */}
            <label style={{ 
              // Arrange icon and text horizontally
              display: "flex", 
              // Vertically center
              alignItems: "center", 
              // Space below label
              marginBottom: "0.5rem", 
              // Gray text
              color: "#555" 
            }}>
              {/* Trending up icon in yellow */}
              <TrendingUp style={{ 
                // Icon size
                width: "20px", 
                height: "20px", 
                // Yellow color
                color: "#FFC107", 
                // Space between icon and label
                marginRight: "0.5rem" 
              }} /> 
              {/* Label text */}
              Oldpeak (ST depression)
            </label>
            
            {/* Number input for oldpeak */}
            <input
              // Input type is number
              type="number"
              // Field name
              name="oldpeak"
              // Current value
              value={formData.oldpeak}
              // Update state when user types
              onChange={handleInputChange}
              // Placeholder text
              placeholder="e.g., 1.5"
              // Allow decimal numbers (0.1 increments)
              step="0.1"
              // Minimum value allowed
              min="0"
              style={{ 
                // 95% width
                width: "95%", 
                // Padding inside input
                padding: "0.75rem", 
                // Rounded corners
                borderRadius: "0.75rem", 
                // Border around input
                border: "1px solid #ccc" 
              }}
            />
            
            {/* INFO BOX explaining what oldpeak means */}
            {/* This helps users understand this complex medical term */}
            <div style={{
              // Space above the box
              marginTop: "0.75rem",
              // Arrange icon and text horizontally
              display: "flex",
              // Align at the start (top)
              alignItems: "flex-start",
              // Space between icon and text
              gap: "0.5rem",
              // Semi-transparent yellow background
              background: "rgba(255, 193, 7, 0.1)",
              // Padding inside box
              padding: "0.75rem",
              // Rounded corners
              borderRadius: "0.5rem",
              // Yellow accent line on left
              borderLeft: "3px solid #FFC107",
            }}>
              {/* Info icon in yellow */}
              <Info style={{ 
                // Icon size
                width: "16px", 
                height: "16px", 
                // Yellow color
                color: "#FFC107", 
                // Space above icon to align with text
                marginTop: "2px", 
                // Don't shrink icon
                flexShrink: 0 
              }} />
              
              {/* Explanatory text */}
              <p style={{ 
                // Small text size
                fontSize: "0.85rem", 
                // Gray text
                color: "#555", 
                // Remove default margin
                margin: 0, 
                // Space between lines
                lineHeight: "1.4" 
              }}>
                {/* Explanation of what oldpeak means */}
                ST depression induced by exercise relative to rest. Higher values may indicate greater heart stress.
              </p>
            </div>
          </div>

          {/* ST SLOPE SELECTION */}
          {/* Another ECG metric important for prediction */}
          <SelectWithOptionTooltips
            // Label for this section
            label="ST Slope"
            // Use Activity icon
            icon={Activity}
            // Field name
            name="stSlope"
            // Current selected value
            value={formData.stSlope}
            // Available options
            options={[
              { value: "0", label: "Upsloping (0)" },
              { value: "1", label: "Flat (1)" },
              { value: "2", label: "Downsloping(2)" },
            ]}
            // Tooltip explanations
            tooltipData={tooltips.stSlope}
            // Background color for card
            bgColor={cardColors[5]}
          />

          {/* SUBMIT BUTTON */}
          {/* Sends the form data to backend for prediction */}
          <button
            // Call makePrediction function when clicked
            onClick={makePrediction}
            // Disable button while prediction is running
            disabled={loading}
            style={{
              // Full width
              width: "100%",
              // Gradient background (blue to purple)
              background: "linear-gradient(to right, #2196F3, #9C27B0)",
              // White text and icon
              color: "#fff",
              // Make text bold
              fontWeight: "bold",
              // Padding inside button
              padding: "0.75rem",
              // Rounded corners
              borderRadius: "1rem",
              // Arrange icon and text horizontally
              display: "flex",
              // Horizontally center content
              justifyContent: "center",
              // Vertically center content
              alignItems: "center",
              // Space between icon and text
              gap: "0.5rem",
              // Show pointer cursor when enabled, default when disabled
              cursor: loading ? "not-allowed" : "pointer",
              // Fade out when disabled
              opacity: loading ? 0.6 : 1,
              // Remove default button border
              border: "none",
            }}
          >
            {/* Show different content based on loading state */}
            {loading ? (
              // Show while loading
              <>
                {/* Spinning loader icon */}
                <Loader style={{ width: "20px", height: "20px" }} className="animate-spin" />
                {/* Loading text */}
                Predicting...
              </>
            ) : (
              // Show when not loading
              <>
                {/* Activity icon */}
                <Activity style={{ width: "20px", height: "20px" }} /> 
                {/* Button text */}
                Predict Risk
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}