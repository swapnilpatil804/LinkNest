import { useEffect, useState } from "react";
import appsData from "./data/apps";
import AppCard from "./components/AppCard";
import PopularApps from "./components/PopularApps";
import "./App.css";
import { v4 as uuidv4 } from "uuid";
const knownApps = {
  instagram: { url: "https://www.instagram.com/" },
  facebook: { url: "https://www.facebook.com/login" },
  linkedin: { url: "https://www.linkedin.com/" },
  x: { url: "https://x.com/login" },
  twitter: { url: "https://x.com/login" },
  youtube: { url: "https://www.youtube.com/" },
};

function App() {
  const [apps, setApps] = useState(() => {
    const saved = localStorage.getItem("linknest-apps");
    return saved ? JSON.parse(saved) : appsData;
  });

  const [showPopularApps, setShowPopularApps] = useState(false);
  const [showManualForm, setShowManualForm] = useState(false);

  const [name, setName] = useState("");
  const [url, setUrl] = useState("");

  useEffect(() => {
    localStorage.setItem("linknest-apps", JSON.stringify(apps));
  }, [apps]);

const addApp = () => {
  if (!name) return;

  const key = name.toLowerCase().trim();

  const appUrl = url || knownApps[key]?.url;
  if (!appUrl) return;

  if (apps.some((a) => a.name.toLowerCase() === key)) return;

  setApps([
    ...apps,
    {
      id: uuidv4(),
      name,
      url: appUrl,
      logo: null,
    },
  ]);

  setName("");
  setUrl("");
  setShowManualForm(false);
};

const deleteApp = (id) => {
    setApps((prev) => prev.filter((app) => app.id !== id));
  };

  const addPopularApp = (app) => {
    if (apps.some((a) => a.name.toLowerCase() === app.name.toLowerCase()))
      return;

    setApps((prev) => [
      ...prev,
      { id: uuidv4(), name: app.name, url: app.url, logo: app.logo },
    ]);

    setShowPopularApps(false);
  };

  return (
    <div className="app-container">
      <h1 className="app-header">LinkNest</h1>
      <p className="app-subtitle">Open apps without installing</p>

      {apps.map((app) => (
        <AppCard
          key={app.id}
          name={app.name}
          url={app.url}
          logo={app.logo}
          onDelete={() => deleteApp(app.id)}
        />
      ))}

      <button
        className="add-btn"
        onClick={() => {
          setShowPopularApps(true);
          setShowManualForm(false);
        }}
      >
        + Add New App
      </button>
        

     {showPopularApps && (
         <PopularApps
         onSelect={addPopularApp}
         onClose={() => {
         setShowPopularApps(false);
         setShowManualForm(true);
          }}
         existingApps={apps}
        />
         )}

      {showManualForm && (
        <div className="form-container">
          <input
            className="app-input"
            placeholder="App Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="app-input"
            placeholder="App URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />

          <button className="save-btn" onClick={addApp}>
            Save
          </button>
        </div>
        
      )}
       
      
       
       
         
    </div>
  );
}

export default App;
