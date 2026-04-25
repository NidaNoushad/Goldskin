import React from 'react'
import stripstar from "../assets/stripstar.png"
const items = [
  "Skincare Product",
  "Cream",
  "Moisturizer",
  "Toner",
  "Secret",
  "Skincare Product",
  "Cream",
  "Moisturizer",
  "Toner",
  "Secret",
];
const Strip = () => {
  return (
    <div
      className="w-full max-w-[1440px] h-[136px] bg-[#F6F2EB] border-t border-b border-[#525252] overflow-hidden box-border"
      style={{

        paddingTop: "40px",
        paddingBottom: "40px",


      }}
    >
      {/* Marquee track */}
      <div
        className="flex items-center whitespace-nowrap w-max"
        style={{

          gap: "0px",
          animation: "marquee 18s linear infinite",

        }}
      >
        {items.map((text, i) => (
          <div
            key={i}
            className="flex items-center "
            style={{

              gap: "16px",
              paddingRight: "32px",
            }}
          >
            <img
              src={stripstar}
              alt="sparkle"
              className='w-[49px] h-[49px] shrink-0'

            />
            <span
              className="text-[#1A2232] text-[50px] leading-[56px] tracking-[-0.02em]  whitespace-nowrap"
              style={{
                fontFamily: "'Vidaloka', serif",
                fontWeight: "400",

              }}
            >
              {text}
            </span>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}

export default Strip
