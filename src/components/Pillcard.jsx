import React from 'react'
import star from "../assets/star.png"
import productImg from "../assets/productImg.jpg";

const Pillcard = ({ image }) => {
  return (
    <div
      className="relative w-[317px] h-[303.78px]"
    >

      {/*  Star beside pill card */}
      <div
        className="absolute top-[45px] left-[265px] w-[49px] h-[49px] flex items-center justify-center"

      >
        <img
          src={star}
          alt="sparkle"

          style={{
            width: "40px",
            height: "40px",
            objectFit: "contain",
          }}
        />
      </div>

      {/* Image fill */}
      <div
        className="relative top-2 left-[-6px] w-[309px] h-[291px] bg-white overflow-hidden"
        style={{

          borderTopLeftRadius: "200px",
          borderTopRightRadius: "200px",
          borderBottomRightRadius: "16px",
          borderBottomLeftRadius: "16px",

        }}>
        <img src={image} alt=""
          className="w-full h-full object-cover"
        />
      </div>

      {/* Outer border */}
      <div
        className="absolute top-0 left-0 w-[309px] h-[303.78px] border border-[#1A2232]"
        style={{

          borderTopLeftRadius: "200px",
          borderTopRightRadius: "200px",
          borderBottomLeftRadius: "8px",
          borderBottomRightRadius: "8px",

        }} />

    </div>
  )
}



export default Pillcard
