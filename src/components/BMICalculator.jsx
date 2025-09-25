// src/components/BMICalculator.jsx
import React, { useState } from "react";
import InputField from "./InputField";
import Result from "./Result";

function BMICalculator() {
  // ✅ State variables for weight, height, BMI value, and category/error
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");

  // ✅ BMI Calculation logic with validation
  const calculateBMI = () => {
    // Check if any field is empty
    if (!weight || !height) {
      setBmi(null);
      setCategory("⚠️ Please enter both weight and height");
      return;
    }

    // Convert strings to numbers
    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height);

    // Validate numbers (must be positive)
    if (weightNum <= 0 || heightNum <= 0 || isNaN(weightNum) || isNaN(heightNum)) {
      setBmi(null);
      setCategory("⚠️ Please enter valid positive numbers for weight and height");
      return;
    }

    // Convert height to meters
    const heightInMeters = heightNum / 100;

    // Calculate BMI
    const bmiValue = (weightNum / (heightInMeters * heightInMeters)).toFixed(2);
    setBmi(bmiValue);

    // Determine BMI category
    if (bmiValue < 18.5) {
      setCategory("Underweight");
    } else if (bmiValue >= 18.5 && bmiValue < 24.9) {
      setCategory("Normal weight");
    } else if (bmiValue >= 25 && bmiValue < 29.9) {
      setCategory("Overweight");
    } else {
      setCategory("Obese");
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">
      {/* Input fields */}
      <InputField
        label="Weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
        placeholder="Enter your weight"
      />
      <InputField
        label="Height (cm)"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
        placeholder="Enter your height"
      />

      {/* Button */}
      <button
        onClick={calculateBMI}
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Calculate BMI
      </button>

      {/* Result/Error Display */}
      <div className="mt-4">
        <Result bmi={bmi} category={category} />
      </div>
    </div>
  );
}

export default BMICalculator;
