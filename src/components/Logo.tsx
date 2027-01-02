export interface LogoData {
  name: string;
  path: string;
  color: string;
}

export default function Logo({ path, color }: LogoData) {
  return (
    <svg className="logo" viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d={path} />
    </svg>
  );
}
