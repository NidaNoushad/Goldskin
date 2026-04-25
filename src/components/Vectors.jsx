import React from 'react'
import productImg from "../assets/productImg.jpg";


const Vectors = () => {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 758 669"
      className="block"

    >
      <defs>
        <clipPath id="unionClip">
          <path d="M638.824 527.182C517.877 677.173 347.163 683.988 277.662 655.905C146.077 602.737 115.28 527.182 22.8893 297.717C-69.5009 68.2529 140.477 -38.0843 249.665 12.2859C358.854 62.6562 526.836 23.4793 661.222 87.8413C795.608 152.203 790.008 339.692 638.824 527.182Z" />
        </clipPath>
      </defs>

      <rect
        x="0"
        y="0"
        width="758"
        height="669"
        fill="#FFC6C6"
        clipPath="url(#unionClip)"
      />

      <image
        href={productImg}
        x="0"
        y="0"
        width="758"
        height="669"
        preserveAspectRatio="xMidYMid slice"
        clipPath="url(#unionClip)"
      />
    </svg>
  )
}

export default Vectors


