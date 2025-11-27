// pages/InputPage.js
import React from "react";
import InputForm from "../components/InputForm";
import { Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function InputPage({ formData, handleInputChange, makePrediction, loading }) {
  const navigate = useNavigate();

  // ✅ Pass navigate function to makePrediction
  const handlePrediction = async () => {
    await makePrediction(navigate);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        
        <div className="flex items-center gap-3 mb-8">
          <Heart className="w-8 h-8 text-red-500" />
          <h1 className="text-3xl font-bold text-gray-800">Heart Disease Risk Predictor</h1>
        </div>

        <InputForm
          formData={formData}
          handleInputChange={handleInputChange}
          makePrediction={handlePrediction}
          loading={loading}
        />
      </div>
    </div>
  );
}