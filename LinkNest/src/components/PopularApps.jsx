import "./PopularApps.css";
import appsData from "../data/apps";

function PopularApps({ onSelect, onClose, existingApps = [] }) {
  return (
   <div className="popular-overlay" onClick={onClose}>
  <div
    className="popular-container"
    onClick={(e) => e.stopPropagation()}
  >
    <h2>Select an App</h2>

    <div className="apps-grid">
      {appsData.map((app) => {
        const alreadyAdded = existingApps.some(
          (a) => a.name.toLowerCase() === app.name.toLowerCase()
        );

        return (
          <div
            key={app.id}
            className={`popular-app-card ${alreadyAdded ? "disabled" : ""}`}
            onClick={() => !alreadyAdded && onSelect(app)}
          >
            <div className="icon-mask">
              <img src={app.logo} alt={app.name} />
            </div>
            <span>{app.name}</span>
          </div>
        );
      })}
    </div>

    <button className="custom-btn" onClick={onClose}>
      + Add Custom App
    </button>
  </div>
</div>

    
  );
}

export default PopularApps;
