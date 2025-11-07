"use client";

import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect } from "react";

// Fix leaflet default marker icon issue in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

const events = [
  {
    id: "EONET_15859",
    title: "Tropical Storm Fung-Wong",
    category: "Severe Storms",
    coords: [
      [9.6, 140.8],
      [9.7, 140.6],
      [10.2, 139.6],
      [10.7, 138.6],
      [11.4, 137.9],
    ],
  },
  {
    id: "EONET_15857",
    title: "MATAGORDA SOUTH Wildfire, Texas",
    category: "Wildfires",
    coords: [[28.1233333, -96.7877778]],
  },
  {
    id: "EONET_15855",
    title: "Typhoon Kalmaegi",
    category: "Severe Storms",
    coords: [
      [10.1, 137.4],
      [10.7, 136.2],
      [10.9, 134.8],
      [11.3, 133.2],
      [11.3, 131.8],
      [10.9, 129.9],
      [10.4, 128.7],
      [10.4, 127.7],
      [10.6, 126.3],
      [11.1, 124.4],
      [10.6, 123.2],
      [10.4, 121.8],
      [10.6, 120.8],
      [10.9, 119.9],
      [11.4, 119.1],
      [12.1, 117.1],
      [12.5, 115.9],
      [13.2, 114.3],
      [13.2, 112.1],
      [13.3, 110.6],
      [13.6, 109.1],
    ],
  },
  {
    id: "EONET_15851",
    title: "Iceberg A23J",
    category: "Sea and Lake Ice",
    coords: [[-52.21, -38.96]],
  },
  {
    id: "EONET_15852",
    title: "Iceberg C18C",
    category: "Sea and Lake Ice",
    coords: [[-66.89, 65.58]],
  },
  {
    id: "EONET_15843",
    title: "LITTLE TACOMA STEWARDSHIP Fire, Washington",
    category: "Wildfires",
    coords: [[48.505671, -117.512109]],
  },
  {
    id: "EONET_15831",
    title: "Herring Wildfire, Mississippi",
    category: "Wildfires",
    coords: [[31.093, -88.981]],
  },
  {
    id: "EONET_15842",
    title: "Pulp Knoll RX Fire, Arizona",
    category: "Wildfires",
    coords: [[34.168583, -109.752467]],
  },
  {
    id: "EONET_15846",
    title: "Brown Creek RX Fire, Arizona",
    category: "Wildfires",
    coords: [[34.188, -109.785583]],
  },
];

function FitBounds() {
  const map = useMap();

  useEffect(() => {
    const allPoints = events.flatMap((e) =>
      e.coords.map((c) => L.latLng(c[0], c[1]))
    );
    const bounds = L.latLngBounds(allPoints);
    map.fitBounds(bounds, { padding: [50, 50] });
  }, [map]);

  return null;
}

const getColor = (category: string) => {
  switch (category) {
    case "Wildfires":
      return "red";
    case "Severe Storms":
      return "orange";
    case "Sea and Lake Ice":
      return "blue";
    default:
      return "gray";
  }
};

export default function DisasterMap() {
  return (
    <MapContainer
      center={[20, 0]}
      zoom={2}
      style={{ height: "100%", width: "100%" }}
      scrollWheelZoom
    >
      <TileLayer
        url="https://{s}.google.com/vt/lyrs=s,h&x={x}&y={y}&z={z}"
        subdomains={["mt0", "mt1", "mt2", "mt3"]}
        attribution='&copy; <a href="https://www.google.com/maps">Google Maps</a>'
      />

      {events.map((event) =>
        event.coords.map((c, i) => (
          <Marker
            key={`${event.id}-${i}`}
            position={[c[0], c[1]]}
            icon={L.divIcon({
              className: "custom-marker",
              html: `<div style="width:10px;height:10px;border-radius:50%;background:${getColor(
                event.category
              )};box-shadow:0 0 6px ${getColor(event.category)};"></div>`,
            })}
          >
            <Popup>
              <strong>{event.title}</strong>
              <br />
              Category: {event.category}
            </Popup>
          </Marker>
        ))
      )}

      <FitBounds />
    </MapContainer>
  );
}
