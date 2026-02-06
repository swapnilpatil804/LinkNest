import "./AppCard.css";

function AppCard({ name, url, logo, onDelete }) {
  return (
    <div className="app-card">
      <div
        className="app-card-content"
        onClick={() =>window.location.href = url}
      >
        <div className="app-card-logo  icon-mask">
          {logo && <img src={logo} alt={name} />}
        </div>
        <span className="app-card-name">{name}</span>
      </div>

      <button
  className="delete-btn"
  onClick={(e) => {
    e.stopPropagation();
    onDelete();
  }}
>
  ✕
</button>
    </div>
  );
}

export default AppCard;
