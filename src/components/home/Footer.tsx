import { LINKEDIN } from "@/data/contact";

const NEMWEL_LINKEDIN = "https://www.linkedin.com/in/nemwel-nyandoro/";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <p>© {new Date().getFullYear()} · All rights reserved</p>
        <p>
          Designed by{" "}
          <a href={LINKEDIN} target="_blank" rel="noopener">
            Rachael
          </a>{" "}
          · Developed by{" "}
          <a href={NEMWEL_LINKEDIN} target="_blank" rel="noopener">
            Nemwel
          </a>
        </p>
      </div>
    </footer>
  );
}
