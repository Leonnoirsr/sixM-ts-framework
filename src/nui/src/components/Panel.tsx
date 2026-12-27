import { ReactNode } from "react";

interface PanelProps {
  title: string;
  children: ReactNode;
  onClose?: () => void;
}

export function Panel({ title, children, onClose }: PanelProps) {
  return (
    <section className="panel">
      <header className="panel__header">
        <h1>{title}</h1>
        {onClose ? (
          <button type="button" className="panel__close" onClick={onClose}>
            Close
          </button>
        ) : null}
      </header>
      <div className="panel__body">{children}</div>
    </section>
  );
}
