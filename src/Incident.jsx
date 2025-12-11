import React, { useState } from "react";

const severityLevels = ["Low", "Medium", "High", "Critical"];

const nextLevel = {
  Low: "Medium",
  Medium: "High",
  High: "Critical",
  Critical: "Low",
};

export default function Incident() {
  const [systems, setSystems] = useState([
    "Database",
    "API Gateway",
    "Auth Service",
    "Payment Service"
  ]);

  const [matrix, setMatrix] = useState(
    systems.map(() => severityLevels.map(() => "Low"))
  );

  const [newSystem, setNewSystem] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState("");

  // Create
  const addSystem = () => {
    if (!newSystem.trim()) return;

    setSystems([...systems, newSystem]);
    setMatrix([...matrix, severityLevels.map(() => "Low")]);
    setNewSystem("");
  };

  // Update
  const updateSystem = () => {
    const updated = [...systems];
    updated[editIndex] = editValue;
    setSystems(updated);
    setEditIndex(null);
    setEditValue("");
  };

  // Delete
  const deleteSystem = (index) => {
    setSystems(systems.filter((_, i) => i !== index));
    setMatrix(matrix.filter((_, i) => i !== index));
  };

  //  Read
  const cycleSeverity = (row, col) => {
    const updated = matrix.map((r) => [...r]);
    updated[row][col] = nextLevel[updated[row][col]];
    setMatrix(updated);
  };

  return (
    <>
      <div style={{ marginBottom: "15px" }}>
        <input
          value={newSystem}
          placeholder="Add new system"
          onChange={(e) => setNewSystem(e.target.value)}
        />
        <button onClick={addSystem}>Add</button>
      </div>

      <div
        className="grid"
        style={{
          gridTemplateColumns: `220px repeat(${severityLevels.length}, 1fr)`,
        }}
      >
        <div></div>
        {severityLevels.map((level) => (
          <div key={level} className="header">
            {level}
          </div>
        ))}

        {systems.map((system, rIdx) => (
          <React.Fragment key={rIdx}>
            <div className="system">
              {editIndex === rIdx ? (
                <>
                  <input
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                  />
                  <button onClick={updateSystem}>✔</button>
                </>
              ) : (
                <>
                  {system}
                  <button onClick={() => {
                    setEditIndex(rIdx);
                    setEditValue(system);
                  }}>✎</button>
                  <button onClick={() => deleteSystem(rIdx)}>✕</button>
                </>
              )}
            </div>

            {severityLevels.map((_, cIdx) => (
              <div
                key={cIdx}
                className={`cell ${matrix[rIdx][cIdx].toLowerCase()}`}
                onClick={() => cycleSeverity(rIdx, cIdx)}
              >
                {matrix[rIdx][cIdx]}
              </div>
            ))}
          </React.Fragment>
        ))}
      </div>
    </>
  );
}
