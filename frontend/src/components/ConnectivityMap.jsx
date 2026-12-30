import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ArrowUpRight } from './ArrowIcons.jsx';

const SITE_COORDS = [12.6999525, 77.8343962];

function buildCurvedPath(start, end, steps = 28) {
  const [lat1, lng1] = start;
  const [lat2, lng2] = end;
  const midLat = (lat1 + lat2) / 2;
  const midLng = (lng1 + lng2) / 2;
  const dLat = lat2 - lat1;
  const dLng = lng2 - lng1;
  // Gentle perpendicular curve offset so route line looks architectural
  const ctrlLat = midLat - dLng * 0.14;
  const ctrlLng = midLng + dLat * 0.14;

  const points = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const inv = 1 - t;
    const lat = inv * inv * lat1 + 2 * inv * t * ctrlLat + t * t * lat2;
    const lng = inv * inv * lng1 + 2 * inv * t * ctrlLng + t * t * lng2;
    points.push([lat, lng]);
  }
  return points;
}

export default function ConnectivityMap({
  places,
  selectedPlace,
  onSelectPlace,
  getDirectionsUrl,
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const ringsLayerRef = useRef(null);
  const markersLayerRef = useRef(null);
  const routeLayerRef = useRef(null);
  const routeCacheRef = useRef(new Map());

  // Initialize Leaflet map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return undefined;

    const map = L.map(containerRef.current, {
      center: SITE_COORDS,
      zoom: 13,
      zoomControl: false,
      scrollWheelZoom: false,
      attributionControl: false,
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
    }).addTo(map);

    const tilePane = map.getPane('tilePane');
    if (tilePane) {
      tilePane.style.filter = 'saturate(0.82) contrast(0.96) brightness(1.03)';
    }

    const ringsLayer = L.layerGroup().addTo(map);
    const routeLayer = L.layerGroup().addTo(map);
    const markersLayer = L.layerGroup().addTo(map);

    // Distance rings: 2 km, 5 km, 10 km
    [
      { radius: 2000, label: '2 km' },
      { radius: 5000, label: '5 km' },
      { radius: 10000, label: '10 km' },
    ].forEach(({ radius, label }) => {
      L.circle(SITE_COORDS, {
        radius,
        color: '#091B13',
        weight: 1.5,
        opacity: 0.38,
        dashArray: '5 6',
        fillColor: '#C4A464',
        fillOpacity: 0.03,
        interactive: false,
      }).addTo(ringsLayer);

      // Subtle ring label at north edge of circle
      const latOffset = radius / 111320;
      L.marker([SITE_COORDS[0] + latOffset, SITE_COORDS[1]], {
        interactive: false,
        icon: L.divIcon({
          className: '',
          html: `<div style="transform:translate(-50%,-50%);font-family:Parkinsans,sans-serif;font-size:10px;font-weight:600;color:#2A4A3B;background:rgba(252,251,248,0.86);padding:1px 6px;border-radius:2px;border:1px solid rgba(12,35,24,0.12);white-space:nowrap;">${label}</div>`,
        }),
      }).addTo(ringsLayer);
    });

    // Official Green Hills project pin (label below pin so north-bound routes stay unobstructed)
    L.marker(SITE_COORDS, {
      zIndexOffset: 500,
      icon: L.divIcon({
        className: '',
        html: `<div style="transform:translate(-50%,-50%);position:relative;display:flex;flex-direction:column;align-items:center;pointer-events:auto;">
          <div style="width:28px;height:28px;border-radius:50%;background:#091B13;border:2px solid #C4A464;box-shadow:0 4px 12px rgba(9,27,19,0.35);display:flex;align-items:center;justify-content:center;color:#DEC48D;font-family:'Playfair Display',Georgia,serif;font-size:10.5px;font-weight:600;">GH</div>
          <span style="position:absolute;top:100%;margin-top:4px;background:#FCFBF8;color:#091B13;border:1px solid rgba(196,164,100,0.75);padding:1.5px 7px;border-radius:2px;font-family:Parkinsans,sans-serif;font-size:9.5px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,0.14);">Green Hills</span>
        </div>`,
      }),
    }).addTo(map);

    mapRef.current = map;
    ringsLayerRef.current = ringsLayer;
    routeLayerRef.current = routeLayer;
    markersLayerRef.current = markersLayer;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Update destination markers + route line whenever places or selectedPlace changes
  useEffect(() => {
    const map = mapRef.current;
    const markersLayer = markersLayerRef.current;
    const routeLayer = routeLayerRef.current;
    if (!map || !markersLayer || !routeLayer) return;

    markersLayer.clearLayers();
    routeLayer.clearLayers();

    places.forEach((place) => {
      const isSelected = selectedPlace?.name === place.name;
      const isNorthOfSite = place.coords[0] >= SITE_COORDS[0];
      const labelPos = isNorthOfSite
        ? 'bottom:100%;margin-bottom:5px;'
        : 'top:100%;margin-top:5px;';
      const marker = L.marker(place.coords, {
        zIndexOffset: isSelected ? 400 : 100,
        icon: L.divIcon({
          className: '',
          html: isSelected
            ? `<div style="transform:translate(-50%,-50%);position:relative;display:flex;flex-direction:column;align-items:center;cursor:pointer;">
                <div style="width:18px;height:18px;border-radius:50%;background:#091B13;border:3px solid #C4A464;box-shadow:0 0 0 5px rgba(196,164,100,0.28),0 4px 10px rgba(0,0,0,0.3);"></div>
                <div style="position:absolute;${labelPos}background:#091B13;color:#FCFBF8;border:1px solid rgba(196,164,100,0.65);padding:2px 8px;border-radius:2px;font-family:Parkinsans,sans-serif;font-size:10px;font-weight:600;white-space:nowrap;box-shadow:0 4px 10px rgba(0,0,0,0.25);">${place.name}</div>
              </div>`
            : `<div title="${place.name}" style="transform:translate(-50%,-50%);width:12px;height:12px;border-radius:50%;background:#C4A464;border:2px solid #091B13;box-shadow:0 2px 6px rgba(0,0,0,0.28);cursor:pointer;"></div>`,
        }),
      });

      marker.on('click', () => onSelectPlace(place));
      marker.addTo(markersLayer);
    });

    if (!selectedPlace) return undefined;

    const controller = new AbortController();
    const cacheKey = `${selectedPlace.coords[0]},${selectedPlace.coords[1]}`;

    const drawRoute = (routePoints) => {
      routeLayer.clearLayers();
      // High-contrast dark-forest casing + bright gold real road route
      L.polyline(routePoints, {
        color: '#091B13',
        weight: 6.5,
        opacity: 0.9,
        lineCap: 'round',
        lineJoin: 'round',
      }).addTo(routeLayer);

      L.polyline(routePoints, {
        color: '#E2C275',
        weight: 3.5,
        opacity: 1,
        lineCap: 'round',
        lineJoin: 'round',
      }).addTo(routeLayer);

      const bounds = L.latLngBounds(routePoints);
      map.fitBounds(bounds, {
        paddingTopLeft: [58, 62],
        paddingBottomRight: [58, 96],
        maxZoom: 15,
        animate: true,
        duration: 0.65,
      });
    };

    const cached = routeCacheRef.current.get(cacheKey);
    if (cached) {
      drawRoute(cached);
      return undefined;
    }

    const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${SITE_COORDS[1]},${SITE_COORDS[0]};${selectedPlace.coords[1]},${selectedPlace.coords[0]}?overview=full&geometries=geojson`;

    fetch(osrmUrl, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('OSRM failed'))))
      .then((data) => {
        const coords = data?.routes?.[0]?.geometry?.coordinates;
        if (!Array.isArray(coords) || coords.length === 0) {
          throw new Error('No route geometry');
        }
        const latLngs = coords.map(([lng, lat]) => [lat, lng]);
        routeCacheRef.current.set(cacheKey, latLngs);
        drawRoute(latLngs);
      })
      .catch((err) => {
        if (err?.name === 'AbortError') return;
        drawRoute(buildCurvedPath(SITE_COORDS, selectedPlace.coords));
      });

    return () => controller.abort();
  }, [places, selectedPlace, onSelectPlace]);

  return (
    <div className="relative isolate w-full h-[380px] sm:h-[440px] lg:h-[460px] rounded-[3px] overflow-hidden border border-[#0C2318]/20 bg-[#ECE6DA]">
      <div ref={containerRef} className="w-full h-full z-0" />

      {/* Top-Left Zoom Controls */}
      <div className="absolute top-3.5 left-3.5 z-20 flex flex-col bg-[#FCFBF8]/95 border border-[#0C2318]/20 rounded-[2px] shadow-sm overflow-hidden">
        <button
          type="button"
          onClick={() => mapRef.current?.zoomIn()}
          aria-label="Zoom in connectivity map"
          className="w-8 h-8 flex items-center justify-center text-[#0C2318] hover:bg-[#F6F2EA] font-semibold text-base border-b border-[#0C2318]/15 cursor-pointer bg-transparent"
        >
          +
        </button>
        <button
          type="button"
          onClick={() => mapRef.current?.zoomOut()}
          aria-label="Zoom out connectivity map"
          className="w-8 h-8 flex items-center justify-center text-[#0C2318] hover:bg-[#F6F2EA] font-semibold text-base border-b border-[#0C2318]/15 cursor-pointer bg-transparent"
        >
          −
        </button>
        <button
          type="button"
          onClick={() => {
            if (!mapRef.current) return;
            if (selectedPlace) {
              const bounds = L.latLngBounds([SITE_COORDS, selectedPlace.coords]);
              mapRef.current.fitBounds(bounds, { padding: [58, 58], maxZoom: 14, animate: true });
            } else {
              mapRef.current.setView(SITE_COORDS, 13, { animate: true });
            }
          }}
          aria-label="Center route on map"
          title="Fit route in view"
          className="w-8 h-8 flex items-center justify-center text-[#0C2318] hover:bg-[#F6F2EA] text-xs font-semibold cursor-pointer bg-transparent"
        >
          ⌖
        </button>
      </div>

      {/* Bottom Floating Distance & Directions Pill */}
      {selectedPlace && (
        <div className="absolute bottom-3.5 inset-x-3.5 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 z-20 flex items-center justify-between sm:justify-center gap-3 px-4 py-2 rounded-[2px] bg-[#091B13]/95 backdrop-blur-sm border border-[#C4A464]/50 text-[#FCFBF8] shadow-[0_10px_28px_rgba(7,21,15,0.35)]">
          <div className="flex items-center gap-2 text-xs font-medium min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#C4A464] shrink-0" />
            <span className="truncate max-w-[160px] sm:max-w-[200px] text-[#FCFBF8]">
              {selectedPlace.name}
            </span>
            <span className="text-[#DEC48D] font-semibold tabular-nums shrink-0">
              · {selectedPlace.distance} · {selectedPlace.time} drive
            </span>
          </div>
          <a
            href={getDirectionsUrl(selectedPlace.name)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[2px] bg-[#C4A464] hover:bg-[#d1b479] text-[#07150F] text-[10px] font-semibold uppercase tracking-wider no-underline shrink-0 transition-colors"
          >
            <span>Directions</span>
            <ArrowUpRight />
          </a>
        </div>
      )}
    </div>
  );
}
