import React from 'react'
import icon1 from "../assets/Icon1.png"
import icon2 from "../assets/Icon2.png"
import icon3 from "../assets/Icon3.png"
import servicestar1 from "../assets/servicestar1.png"
import servicestar2 from "../assets/servicestar2.png"


const services = [
  {
    icon: icon1,
    title: "Facial Wash",
    description:
      "Li Europan lingues es membres del sam familie. Lor separat existentie es un myth. Por scientie, musica, sport etc, litot Europa usa li sam vocabular.",
  },
  {
    icon: icon2,
    title: "Microneedling",
    description:
      "Li Europan lingues es membres del sam familie. Lor separat existentie es un myth. Por scientie, musica, sport etc, litot Europa usa li sam vocabular.",
  },
  {
    icon: icon3,
    title: "HydraFacial",
    description:
      "Li Europan lingues es membres del sam familie. Lor separat existentie es un myth. Por scientie, musica, sport etc, litot Europa usa li sam vocabular.",
  },
];

const Services = () => {
  return (
    <section
      className="relative w-full max-w-[1440px] h-[648px] bg-[#FC9B9B] mx-auto flex flex-col items-center justify-center"
      style={{
        width: "100%",
       gap: "48px",
      }}
    >
      {/* Title */}
      <h2
        className="relative z-[2] text-[#1A2232] text-center text-[75px] leading-[80px] tracking-[-0.02em]  w-[658px] h-[80px] m-0"
        style={{
          fontFamily: "'Vidaloka', serif",
          fontWeight: "400",
        }}
      >
        Our Service Skincare
      </h2>

     
      {/* Star 1 — top left */}
      <img
        src={servicestar1}
        alt=""
        className="absolute w-[223px] h-[223px] top-[119px] left-[359px] opacity-40 pointer-events-none"
      />

      {/* Star 2 — bottom right */}
      <img
        src={servicestar2}
        alt=""
        className="absolute w-[209px] h-[223px] top-[411px] left-[1140px] opacity-40 pointer-events-none"
      />

      {/* Cards row */}
      <div
        className="relative z-[2] flex items-center justify-center"
        style={{
          gap: "32px",
    
        }}
      >
        {services.map((service, i) => (
          <div
            
            key={i}
            className="w-[388px] h-[328px] bg-[#F6F2EB] flex flex-col items-center  px-6 py-8  shadow-[13px_9px_38px_-9px_rgba(0,0,0,0.1)]"
            style={{
              borderRadius: "16px",
              gap: "24px",
              boxSizing: "border-box",
            }}
          >
            {/* Icon */}
            <div
              className="overflow-hidden shrink-0"
              style={{
                width: "96px",
                height: "96px",
                borderRadius: "80px",
              }}
            >
              <img
                src={service.icon}
                alt={service.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Text group */}
            <div
              className="w-[340px] flex flex-col items-center"
              style={{    
                gap: "8px",
              }}
            >
              {/* Title */}
              <span
                className="text-[#1A2232] text-center text-[28px] leading-[40px] tracking-[-0.02em]  w-[340px]"
                style={{
                  fontFamily: "'Vidaloka', serif",
                  fontWeight: "400",
                }}
              >
                {service.title}
              </span>

              {/* Description */}
              <p
                className="text-[#525252] text-center text-[16px] leading-6 w-[340px] m-0"
                style={{
                  fontFamily: "'Noto Sans', sans-serif",
                  fontWeight: "500",
                  lineHeight: "24px",
                  letterSpacing: "0%",
                }}
              >
                {service.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Services
