import React from 'react'
import sparkle from "../assets/sparkle.png";
import thinsmooth from "../assets/thinsmooth.png"
import thinsmooth2 from "../assets/thinsmooth2.png"
import star from "../assets/star.png"
import productImg from "../assets/productImg.jpg";
import Mask from "../assets/Mask.png"
import Vectors from '../components/Vectors';
import Blob from '../components/Blob';
import Pillcard from '../components/Pillcard';
import Shopnow from '../components/Ellipsebutton';

function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden  max-w-[1440px] h-[1024px] bg-[#FFE3E3] mx-auto"
    >

      {/* heading */}
      <div
        className="absolute top-[40px] left-[98px] w-[672px] z-10"
      >
        <h1 className="text-[#1A2232] font-normal text-[98px] leading-[120px]">
          <span style={{
            fontFamily: "'Vidaloka', serif",
          }}>
            Happy Future <br />
            Skincare Shop
          </span>
        </h1>
      </div>

      {/*blob*/}
      <Blob />


      {/* sparkle image 1 */}
      <img
        src={star}
        alt="sparkle"
        className="absolute w-[49px] h-[49px] z-[3]"
        style={{
          top: "624px",
          left: "640px",

        }}
      />

      {/* sparkle image 2 */}
      <img
        src={thinsmooth}
        alt="bg sparkle"
        className="absolute w-[251px] h-[251px] opacity-30 pointer-events-none z-0"
        style={{

          top: "683px",
          left: "0px",

        }}
      />

      {/* sparkle image3 */}
      <img
        src={thinsmooth2}
        alt="background"
        className="absolute w-[331px] h-[331px] opacity-30 z-[1]"
        style={{

          top: "632px",
          left: "772px",

        }}
      />


      {/* LEFT PILL CARD */}
      <div className="absolute" style={{ top: "384px", left: "98px" }}>

        <Pillcard image={productImg} />

        {/* info */}
        <div
          className="flex justify-between mt-4 w-[309px]"

        >
          {/* Left: title + stars */}
          <div className="flex flex-col gap-2" >
            <span
              className="text-[#1A2232] text-[28px] leading-[40px] tracking-[-0.02em]"
              style={{
                fontFamily: "'Vidaloka', serif",
                fontWeight: "400",
                letterSpacing: "-0.02em",

              }}
            >
              Cream Light
            </span>
            <div className="flex gap-[2px]">
              {[...Array(5)].map((_, i) => (
                <span key={i} style={{ fontSize: "24px" }}>★</span>
              ))}
            </div>
          </div>

          {/* Right: price */}
          <span
            className="text-[#806CCB] text-[38px] leading-[48px] tracking-[-0.02em] self-center"
            style={{
              fontFamily: "'Vidaloka', serif",
              fontWeight: "400",

            }}
          >
            $20.00
          </span>
        </div>

      </div>


      {/* "Our Product" rotated text */}
      <div
        className="absolute flex items-center justify-center"
        style={{
          top: "408px",
          left: "425px",
          width: "56px",
          height: "268px",
          transform: "rotate(-90deg)",
          transformOrigin: "center center",
        }}
      >
        <span

          className="text-[#1A2232] whitespace-nowrap text-[50px] leading-[56px] tracking-[-0.02em] font-normal"
          style={{
            fontFamily: "'Vidaloka', serif",
            fontWeight: "400",

          }}
        >
          Our Product
        </span>
      </div>


      {/* Description text */}
      <div

        className="absolute top-[860px] left-[98px] w-[346px]"

      >
        <p
          className="text-[#525252] font-medium text-[16px] leading-6"
          style={{ fontFamily: "'Noto Sans', sans-serif" }}
        >
          Li Europan lingues es membres del sam familie. Lor separat existentie es un myth. Por scientie, musica, sport etc,.
        </p>
      </div>

      {/* Shop Now Button  group47*/}
      <div className="absolute" style={{ top: "841px", left: "500px" }}>
        <Shopnow label="Shop Now" />
      </div>




    </section>
  )
}

export default Hero



