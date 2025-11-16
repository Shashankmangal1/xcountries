import { useEffect, useState } from "react";
import "./index.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);

  useEffect(() => {
    fetch("https://xcountries-backend.labs.crio.do/all")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        setCountries(data || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data: ", error);
        setFetchError(error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="centered">Loading countries…</div>;
  }

  if (fetchError) {
    return <div className="centered">Failed to load countries. Check console for details.</div>;
  }

  return (
    <div className="app-container">
      <h1 className="app-title">XCountries</h1>

      <div className="countries-grid" role="list">
        {countries.map((country) => (
          <div className="country-card" key={country.name} role="listitem">
            <img
              className="flag-img"
              src={country.flag}
              alt={`${country.name} flag`}
              loading="lazy"
            />
            <div className="country-name">{country.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
