import React, { useEffect, useRef } from "react";

export default function MapView({ layers }) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const trafficLayer = useRef(null);
  const heatmap = useRef(null);

  const accidentData = [
    new window.google.maps.LatLng(19.991, 73.776),
    new window.google.maps.LatLng(20.002, 73.799),
  ];

  const roadblocks = [
    { lat: 19.995, lng: 73.785, title: "Construction" },
  ];

  const potholes = [
    { lat: 20.005, lng: 73.780, title: "Pothole" },
  ];

  useEffect(() => {
    if (!window.google) return;

    const cityCenter = { lat: 19.9975, lng: 73.7898 };
    mapInstance.current = new window.google.maps.Map(mapRef.current, {
      zoom: 13,
      center: cityCenter,
    });

    trafficLayer.current = new window.google.maps.TrafficLayer();
    trafficLayer.current.setMap(layers.traffic ? mapInstance.current : null);

    heatmap.current = new window.google.maps.visualization.HeatmapLayer({
      data: accidentData,
      map: layers.accidents ? mapInstance.current : null,
    });

    if (layers.roadblocks) {
      roadblocks.forEach((rb) => {
        new window.google.maps.Marker({
          position: { lat: rb.lat, lng: rb.lng },
          map: mapInstance.current,
          icon: "http://maps.google.com/mapfiles/ms/icons/blue-dot.png",
          title: rb.title,
        });
      });
    }

    if (layers.potholes) {
      potholes.forEach((pt) => {
        new window.google.maps.Marker({
          position: { lat: pt.lat, lng: pt.lng },
          map: mapInstance.current,
          icon: "http://maps.google.com/mapfiles/ms/icons/orange-dot.png",
          title: pt.title,
        });
      });
    }
  }, [layers]);

  return <div ref={mapRef} className="flex-1 h-full"></div>;
}
