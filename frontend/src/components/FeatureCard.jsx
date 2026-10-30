export default function FeatureCard({ title, description, icon, actionText, onAction, accent }) {
  return (
    <article className="feature-card" style={{ '--accent': accent }} aria-label={title}>
      <div className="feature-icon" aria-hidden="true">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <button className="btn btn-primary" onClick={onAction}>{actionText}</button>
    </article>
  );
}
