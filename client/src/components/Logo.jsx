import React from 'react';

const Logo = ({ className = "h-12" }) => {
  return (
    <div className={`relative flex items-center ${className}`}>
      {/* Mobile Version: Oval Logo with White Background */}
      <div className="md:hidden h-full flex items-center justify-center">
        <svg
          viewBox="0 0 300 150"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-auto"
        >
          {/* White Background Frame */}
          <rect width="300" height="150" fill="#FFFFFF" />
          <ellipse
            cx="150"
            cy="75"
            rx="140"
            ry="65"
            stroke="#E31E24"
            strokeWidth="6"
            fill="#FFFFFF"
          />
          <text
            x="150"
            y="95"
            textAnchor="middle"
            fill="#1A237E"
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: "64px",
              fontWeight: "bold",
              fontStyle: "italic",
              letterSpacing: "-2px"
            }}
          >
            Filtereno
          </text>
        </svg>
      </div>

      {/* Desktop Version: Widened Frame for Full Text */}
      <div className="hidden md:flex h-full items-center justify-start">
        <svg
          viewBox="0 0 700 150"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-auto bg-white rounded-md shadow-sm"
        >
          {/* White Background Frame - Widened to 700 to prevent clipping */}
          <rect width="700" height="150" fill="#FFFFFF" />

          {/* Main Text: Filtereno */}
          <text
            x="20"
            y="80"
            fill="#102A5A"
            stroke="#1F6AE1"
            strokeWidth="0.5"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "90px",
              fontWeight: "900",
              letterSpacing: "-4px"
            }}
          >
            Filtereno
          </text>

          {/* Decorative Horizontal Lines */}
          <g transform="translate(25, 100)">
            <line x1="0" y1="0" x2="200" y2="0" stroke="#E31E24" strokeWidth="2" />
            <line x1="0" y1="6" x2="200" y2="6" stroke="#102A5A" strokeWidth="2" />
            <line x1="0" y1="12" x2="200" y2="12" stroke="#E31E24" strokeWidth="2" />
            <line x1="0" y1="18" x2="200" y2="18" stroke="#102A5A" strokeWidth="2" />
            <line x1="0" y1="24" x2="200" y2="24" stroke="#E31E24" strokeWidth="2" />
          </g>

          {/* Subtitle: ENGINEERING CO. - Now has plenty of room */}
          <text
            x="235"
            y="130"
            fill="#E31E24"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "40px",
              fontWeight: "700",
              letterSpacing: "2px"
            }}
          >
            ENGINEERING CO.
          </text>
        </svg>
      </div>
    </div>
  );
};

export default Logo;
