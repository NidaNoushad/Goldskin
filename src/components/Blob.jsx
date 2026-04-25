import React from 'react'
import Vectors from './Vectors';

function Blob() {
  return (
 <>
      {/* Group 44 */}
      <div
        className="absolute w-[851px] h-[709px] top-[89px] right-0"
        
      >
        {/* Vector 2 — outermost outline */}
        <svg
          width="795" height="701"
          viewBox="0 0 796 702"
          style={{ position: "absolute", top: "20px", left: "40px" }}
        >
          <path
            d="M671.065 552.972C544.108 710.159 364.913 717.301 291.958 687.872C153.835 632.153 121.507 552.972 24.5266 312.5C-72.4541 72.0272 147.957 -39.4113 262.57 13.3753C377.184 66.162 553.513 25.1057 694.576 92.5554C835.638 160.005 829.761 356.489 671.065 552.972Z"
            stroke="#1A2232" fill="none"
          />
        </svg>

        {/* Vector 3 */}
        <svg
          width="795" height="695"
          viewBox="0 0 796 696"
          className="absolute top-[30px] left-[50px] opacity-50"
          
        >
          <path
            d="M671.065 548.244C544.108 704.085 364.913 711.166 291.958 681.988C153.835 626.746 121.507 548.244 24.5266 309.829C-72.4541 71.415 147.957 -39.0697 262.57 13.2651C377.184 65.6 553.513 24.8951 694.576 91.7674C835.638 158.64 829.761 353.442 671.065 548.244Z"
            stroke="#1A2232" fill="none"
          />
        </svg>

        {/* Vector 1 — pink filled blob */}
        <svg
          width="757" height="669"
          viewBox="0 0 758 669"
          className="absolute top-[45px] left-[73px]"
          
        >
          <path
            d="M638.824 527.182C517.877 677.173 347.163 683.988 277.662 655.905C146.077 602.737 115.28 527.182 22.8893 297.717C-69.5009 68.2529 140.477 -38.0843 249.665 12.2859C358.854 62.6562 526.836 23.4793 661.222 87.8413C795.608 152.203 790.008 339.692 638.824 527.182Z"
            fill="#FFC6C6"
          />
        </svg>

        {/* Mask group*/}
        <div
          className="absolute top-[45px] left-[73px] w-[757px] h-[669px] z-[2]"
        >
          <Vectors />
        </div>
      </div>
    </>
 
  )
}

export default Blob
