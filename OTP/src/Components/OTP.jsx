// import React from 'react'

// const OTP = () => {
//   return (
//     <div className='flex justify-center items-center bg-yellow-100'>
//         <div className='border h-[50vh] w-[50vw]'>

//         </div>
//     </div>
//   )
// }

// export default OTP
import React, { useState, useRef } from "react";
import toast from "react-hot-toast";

const OTP = () => {
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const inputRefs = useRef([]);

  // handle input change
  const handleChange = (element, index) => {
    const value = element.value.replace(/[^0-9]/g, ""); // only digits
    if (!value) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // move to next input
    if (index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  // handle backspace
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      e.preventDefault(); // prevent default browser behavior

      const newOtp = [...otp];

      if (newOtp[index]) {
        // if current box has value, delete it
        newOtp[index] = "";
        setOtp(newOtp);
      } else if (index > 0) {
        // move to previous input and delete it
        inputRefs.current[index - 1].focus();
        newOtp[index - 1] = "";
        setOtp(newOtp);
      }
    }
  };

  // handle submit
  const handleSubmit = () => {
  toast.success("OTP Submitted: " + otp.join(""));
};
  return (
    <div className="flex justify-center items-center h-screen bg-yellow-100">
      <div className="border rounded-lg p-8 bg-white shadow-lg flex flex-col items-center">
        <h2 className="text-2xl font-bold mb-6">Enter OTP</h2>

        <div className="flex gap-3">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(e.target, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="w-12 h-12 border-2 border-gray-400 rounded-lg text-center text-xl focus:outline-none focus:border-blue-500"
            />
          ))}
        </div>

        <button
          onClick={handleSubmit}
          className="mt-6 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
        >
          Verify OTP
        </button>
      </div>
    </div>
  );
};

export default OTP;