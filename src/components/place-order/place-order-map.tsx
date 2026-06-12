"use client";

import { divIcon, latLngBounds } from "leaflet";
import { useEffect, useMemo } from "react";
import {
  Circle,
  MapContainer,
  Marker,
  TileLayer,
  Tooltip,
  useMap,
} from "react-leaflet";

type OrderMode = "delivery" | "collect";

type StoreLocation = {
  id: string;
  name: string;
  shortName: string;
  address: string;
  city: string;
  province: string;
  eta: string;
  position: [number, number];
};

const SOUTH_AFRICA_VIEW = {
  center: [-29.0, 24.0] as [number, number],
  zoom: 5,
};

function createStoreIcon(isActive: boolean) {
  return divIcon({
    className: "place-order-marker-root",
    html: `
      <div class="place-order-marker ${isActive ? "place-order-marker--active" : ""}">
        <span class="place-order-marker__pulse"></span>
        <span class="place-order-marker__dot"></span>
      </div>
    `,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });
}

function FitMapView({
  mode,
  locations,
  selectedStoreId,
}: {
  mode: OrderMode;
  locations: StoreLocation[];
  selectedStoreId: string | null;
}) {
  const map = useMap();

  useEffect(() => {
    const selectedStore = locations.find(
      (store) => store.id === selectedStoreId,
    );

    if (selectedStore) {
      map.flyTo(selectedStore.position, mode === "collect" ? 13 : 11, {
        animate: true,
        duration: 1.1,
      });
    } else {
      const bounds = latLngBounds(locations.map((store) => store.position));

      map.fitBounds(bounds, {
        padding: [70, 70],
        maxZoom: 6,
        animate: true,
      });
    }

    const frame = window.requestAnimationFrame(() => {
      map.invalidateSize();
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [locations, map, mode, selectedStoreId]);

  return null;
}

export function PlaceOrderMap({
  mode,
  locations,
  selectedStoreId,
}: {
  mode: OrderMode;
  locations: StoreLocation[];
  selectedStoreId: string | null;
}) {
  const icons = useMemo(() => {
    const map = new Map<string, ReturnType<typeof createStoreIcon>>();

    for (const store of locations) {
      map.set(store.id, createStoreIcon(store.id === selectedStoreId));
    }

    return map;
  }, [locations, selectedStoreId]);

  return (
    <MapContainer
      center={SOUTH_AFRICA_VIEW.center}
      zoom={SOUTH_AFRICA_VIEW.zoom}
      scrollWheelZoom={false}
      zoomControl={false}
      attributionControl={false}
      className="place-order-map h-full w-full"
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      <FitMapView
        mode={mode}
        locations={locations}
        selectedStoreId={selectedStoreId}
      />

      {locations.map((store) => {
        const isActive = store.id === selectedStoreId;

        return (
          <div key={store.id}>
            {mode === "delivery" ? (
              <Circle
                center={store.position}
                radius={isActive ? 16000 : 11000}
                pathOptions={{
                  color: "#0b4f3c",
                  weight: isActive ? 2.4 : 1.8,
                  fillColor: "#f2c11f",
                  fillOpacity: isActive ? 0.16 : 0.1,
                }}
              />
            ) : (
              <Circle
                center={store.position}
                radius={isActive ? 1500 : 900}
                pathOptions={{
                  color: "#0b4f3c",
                  weight: isActive ? 3 : 2,
                  fillColor: "#f2c11f",
                  fillOpacity: isActive ? 0.2 : 0.12,
                }}
              />
            )}

            <Marker position={store.position} icon={icons.get(store.id)}>
              <Tooltip
                permanent={isActive}
                direction="top"
                offset={[0, -12]}
                className="place-order-map__tooltip"
                opacity={1}
              >
                {store.name}
              </Tooltip>
            </Marker>
          </div>
        );
      })}
    </MapContainer>
  );
}
