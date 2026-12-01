import type { ReactNode } from "react";
import { Link } from "react-router";

export function Shell({
  children,
  backTo,
  backLabel = "Recorrido",
}: {
  children: ReactNode;
  backTo?: string;
  backLabel?: string;
}) {
  return (
    <div className="app">
      <header className="topbar">
        {backTo ? (
          <Link className="back" to={backTo}>
            {backLabel}
          </Link>
        ) : (
          <Link className="wordmark" to="/">
            Arte
          </Link>
        )}
        {backTo ? (
          <Link className="wordmark wordmark-small" to="/">
            Arte
          </Link>
        ) : (
          <Link className="text-link" to="/creditos">
            Créditos
          </Link>
        )}
      </header>
      <main>{children}</main>
    </div>
  );
}
