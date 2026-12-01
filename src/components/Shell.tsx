import type { ReactNode } from "react";
import { Link } from "../router";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="shell">
      <div className="frame">
        <header className="topbar">
          <Link to="/" className="wordmark">
            ARTE
          </Link>
          <Link to="/creditos" className="quiet">
            Créditos y fuentes
          </Link>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
