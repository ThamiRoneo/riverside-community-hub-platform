import logoWhite from "../assets/logo/a-bend-white.svg";

interface BrandMarkProps {
  className: string;
}

/** Decorative white Riverside mark; adjacent brand text supplies the accessible name. */
export function BrandMark({ className }: BrandMarkProps) {
  return (
    <img
      src={logoWhite}
      alt=""
      role="presentation"
      className={className}
      draggable={false}
    />
  );
}
