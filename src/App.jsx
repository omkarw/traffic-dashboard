import React, { useState } from "react";
import MapView from "./components/MapView";
import Sidebar from "./components/Sidebar";

export default function App() {
  const [layers, setLayers] = useState({
    traffic: true,
    accidents: true,
    roadblocks: true,
    potholes: true,
  });

  return (
    <div className="flex h-screen">
      <Sidebar layers={layers} setLayers={setLayers} />
      <MapView layers={layers} />
      <button className="fixed bottom-4 right-4 bg-red-500 text-white px-4 py-2 rounded-full shadow-lg">
        Report Hazard
      </button>
    </div>
  );
}
