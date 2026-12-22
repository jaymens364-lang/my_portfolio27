import { profile } from "../data";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>{profile.name}, KNUST</span>
        <span>{profile.year}</span>
      </div>
    </footer>
  );
}