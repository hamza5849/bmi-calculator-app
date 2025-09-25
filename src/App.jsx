
import React from "react";
import Header from "./components/Header";   
import BMICalculator from "./components/BMICalculator";

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      <Header />
      <BMICalculator />
    </div>
  );
}

export default App;   
