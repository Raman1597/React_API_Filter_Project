import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [statesData, setStatesData] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.rootnet.in/covid19-in/stats/latest")
      .then((response) => response.json())
      .then((data) => {
        setStatesData(data.data.regional);
        setLoading(false);
      })
      .catch((error) => {
        console.log("Error fetching data:", error);
        setLoading(false);
      });
  }, []);

  const filteredData = statesData.filter((state) =>
    state.loc.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>India State Wise Data</h1>
      <p className="subtitle">
        React API Call with Loader and Filter Functionality
      </p>

      <input
        type="text"
        placeholder="Search state name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-box"
      />

      {loading ? (
        <div className="loader"></div>
      ) : (
        <div className="card-container">
          {filteredData.length > 0 ? (
            filteredData.map((state, index) => (
              <div className="card" key={index}>
                <h2>{state.loc}</h2>

                <p>
                  <strong>Indian Cases:</strong> {state.confirmedCasesIndian}
                </p>

                <p>
                  <strong>Foreign Cases:</strong> {state.confirmedCasesForeign}
                </p>

                <p>
                  <strong>Discharged:</strong> {state.discharged}
                </p>

                <p>
                  <strong>Deaths:</strong> {state.deaths}
                </p>

                <p>
                  <strong>Total Confirmed:</strong> {state.totalConfirmed}
                </p>
              </div>
            ))
          ) : (
            <h2 className="no-data">No data found</h2>
          )}
        </div>
      )}
    </div>
  );
}

export default App;