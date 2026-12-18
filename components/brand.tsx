import Link from "next/link";

export default function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Atlanta Infotech home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 48 48" role="img">
          <path d="M8 36 20.5 9h7L40 36h-8l-3-7H19l-3 7H8Z" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round"/>
          <path d="M21.5 23h9" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round"/>
          <circle cx="36.5" cy="11.5" r="4.5" fill="#8bd2ff" stroke="#fff" strokeWidth="1.5"/>
          <path d="M33 15 29 20" stroke="#8bd2ff" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      </span>
      <span className="brand-copy">
        <span className="brand-name">ATLANTA<span className="brand-blue"> INFOTECH</span></span>
        <small>TECHNOLOGY. INNOVATION. GROWTH.</small>
      </span>
    </Link>
  );
}
