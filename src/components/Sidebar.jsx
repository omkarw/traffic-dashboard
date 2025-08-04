import React from "react";

export default function Sidebar({ layers, setLayers }) {
  const toggleLayer = (key) => {
    setLayers({ ...layers, [key]: !layers[key] });
  };

  return (
    <div className="w-64 bg-gray-100 p-4 shadow-md">
      <h2 className="text-lg font-bold mb-4">Layers</h2>
      {Object.keys(layers).map((layer) => (
        <div key={layer} className="flex items-center mb-2">
          <input
            type="checkbox"
            checked={layers[layer]}
            onChange={() => toggleLayer(layer)}
            className="mr-2"
          />
          <label className="capitalize">{layer}</label>
        </div>
      ))}
    </div>
  );
}
