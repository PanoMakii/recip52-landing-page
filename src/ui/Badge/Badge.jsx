import "./Badge.css";

function Badge({ children }) {
  return (
    <div className="badge">
      {children}
    </div>
  );
}

export default Badge;