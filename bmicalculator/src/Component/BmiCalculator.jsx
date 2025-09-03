import React, { useState } from 'react';
import "../App.css"; 

function BmiCalculator() {
    const [heightvalue, setheightvalue] = useState("");
    const [weightvalue, setweightvalue] = useState("");
    const [bmivalue, setbmivalue] = useState("");
    const [bmimessage, setbmimessage] = useState("");

    const calculateBmi = () => {
        if (heightvalue && weightvalue) {
            const h = parseFloat(heightvalue);
            const w = parseFloat(weightvalue);
            const y = h / 100;
            var bmi = w / (y * y);

            setbmivalue(bmi.toFixed(2));

            let message;
            if (bmi < 18.5) {
                message = "You are Underweight";
            } else if (bmi >= 18.5 && bmi < 25) {
                message = "You are normal weight";
            } else if (bmi >= 25 && bmi < 30) {
                message = "You are Over weight";
            } else {
                message = "You are Obese";
            }
            setbmimessage(message);
        } else {
            setbmivalue("");
            setbmimessage("");
        }
    };


    const resetForm = () => {
        setheightvalue("");
        setweightvalue("");
        setbmivalue("");
        setbmimessage("");
    };

    return (
        <div className="container">
            <h1 className="head">BMI Calculator</h1>

            <div className="input">
                <label>Enter Your Height (Cm): </label> 
                <input
                    type="number"
                    value={heightvalue}
                    onChange={(e) => setheightvalue(e.target.value)}
                />
            </div>

            <div className="input">
                <label>Enter Your Weight (Kg): </label> 
                <input
                    type="number"
                    value={weightvalue}
                    onChange={(e) => setweightvalue(e.target.value)}
                />
            </div>

            <button className="btn" onClick={calculateBmi}>
                Submit
            </button>

            <button className="btn reset" onClick={resetForm}>
                Reset
            </button>

            {bmivalue && bmimessage && (
                <div className="result">
                    <p>
                        Your BMI : <span className="bmivalue">{bmivalue}</span>
                    </p>
                    <p>
                        Result : <span className="bmireault">{bmimessage}</span>
                    </p>
                </div>
            )}
        </div>
    );
}

export default BmiCalculator;
