import GoldSkin from "../assets/GoldSkin.png"

const navLinks = [
  { label: "Home", active: true, dropdown: false },
  { label: "About Us", active: false, dropdown: true },
  { label: "Services", active: false, dropdown: true },
  { label: "Contact Us", active: false, dropdown: false },
];

export default function Navbar() {
  return (
    <nav className="w-full top-0 z-50 bg-[#FFE3E3]">
      <div
        className="max-w-[1440px] mx-auto h-[96px] flex items-center justify-between px-[98px] py-5 bg-[#FFE3E3]">

        {/* Logo */}

        <img
          src={GoldSkin}
          alt="GoldSkin"
          className="w-[164.76px] h-8 object-contain"
        />


        {/* Nav Links */}
        <div className="flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href="#"
              className={`flex items-center text-[16px] font-medium leading-6 whitespace-nowrap transition-colors duration-200 no-underline font-[Noto_Sans]
                ${link.active ? "text-[#806CCB]" : "text-[#525252] hover:text-[#806CCB]"}
              `}
              style={{
                borderBottom: link.active ? "2px solid #806CCB" : "none",
                paddingBottom: link.active ? "2px" : "0",
              }}
            >
              {link.label}

            </a>
          ))}
        </div>

        {/* Contact Button */}
        <button
          className="flex items-center justify-center bg-[#FC9B9B] text-white font-medium text-[16px] leading-6 rounded-2xl transition-all duration-200 hover:opacity-90 hover:-translate-y-px cursor-pointer border-none whitespace-nowrap w-[147px] h-[56px] px-8 py-4 font-[Noto_Sans] shadow-[13px_9px_38px_-9px_rgba(0,0,0,0.10)]"

        >
          Contact Us
        </button>
      </div>
    </nav>
  );
}