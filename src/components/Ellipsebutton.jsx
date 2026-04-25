


import React from 'react'

const Ellipsebutton = ({ label = "Shop Now" }) => {
  return (
    <div className="relative flex items-center justify-center" >

      {/* Ellipse outline  */}
      <div
        className="absolute w-[251px] h-[83px] border border-[#1A2232] rounded-[50%] rotate-[6deg]"

      />

      {/* Button */}
      <button
        className="relative flex items-center justify-center w-[258px] h-[109px] rounded-[50%] bg-transparent border-none cursor-pointer transition-opacity duration-200 hover:opacity-90"

      >
        <span
          className="text-[#1A2232] text-[28px] leading-[40px] tracking-[-0.02em] "
          style={{
            fontFamily: "'Vidaloka', serif",
            fontWeight: "400",
          }}
        >
          {label}
        </span>
      </button>

    </div>
  )
}

export default Ellipsebutton
