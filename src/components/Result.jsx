// src/components/Result.jsx
import React from "react";

function Result({ bmi, category }) {
  return (
    <div className="min-h-[5rem] flex items-center justify-center border rounded-lg bg-gray-50 text-center">

      {(!bmi && category) && (
        <p className="text-red-600">{category}</p>
      )}

      {bmi && (
        <div>
          <p className="text-lg font-semibold">Your BMI: {bmi}</p>
          <p className="text-sm text-gray-700">Category: {category}</p>
        </div>
      )}
    </div>
  );
}

export default Result;
