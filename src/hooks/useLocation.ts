import { useCallback, useEffect, useState } from "react";
import { locations, findLocation } from "@/data/locations";

const KEY = "velora.location.v1";

function read(): string {
  if (typeof window === "undefined") return locations[0].id;
  try {
    return window.localStorage.getItem(KEY) ?? locations[0].id;
  } catch {
    return locations[0].id;
  }
}

export function useLocation() {
  const [locationId, setLocationId] = useState<string>(locations[0].id);
  useEffect(() => {
    setLocationId(read());
    const h = () => setLocationId(read());
    window.addEventListener("velora:location", h);
    window.addEventListener("storage", h);
    return () => {
      window.removeEventListener("velora:location", h);
      window.removeEventListener("storage", h);
    };
  }, []);

  const setLocation = useCallback((id: string) => {
    window.localStorage.setItem(KEY, id);
    window.dispatchEvent(new Event("velora:location"));
    setLocationId(id);
  }, []);

  return { locationId, location: findLocation(locationId), setLocation, locations };
}