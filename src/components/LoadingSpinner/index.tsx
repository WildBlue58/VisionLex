import { memo } from "react";
import "./style.css";

/**
 * A single calm progress mark that keeps its meaning with reduced motion.
 */
interface LoadingSpinnerProps {
  text?: string;
  light?: boolean;
}

const LoadingSpinner = memo(({ text = "处理中…", light = true }: LoadingSpinnerProps) => (
  <div
    className={`loading-status ${light ? "loading-status--light" : ""}`.trim()}
    role="status"
    aria-live="polite"
  >
    <svg
      className="loading-status__mark"
      viewBox="0 0 48 48"
      width="44"
      height="44"
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="19" fill="none" stroke="currentColor" strokeOpacity=".22" strokeWidth="4" />
      <path d="M24 5a19 19 0 0 1 19 19" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <circle cx="24" cy="24" r="4" fill="currentColor" />
    </svg>
    <span className="loading-status__text">{text}</span>
  </div>
));

LoadingSpinner.displayName = "LoadingSpinner";

export default LoadingSpinner;
