'use client';

import { useEffect, useRef, useState } from 'react';

type Visitor = {
  id: string; firstSeen: string; lastSeen: string; page: string;
  city: string; region: string; country: string;
  latitude: number | null; longitude: number | null;
};
type Recent = { page: string; at: string; city: string; region: string; country: string };
type Payload = { activeCount: number; active: Visitor[]; recent: Recent[]; activeWindowMinutes: number; error?: string };

const navy = '#11183f';
const muted = '#687083';
const line = '#dedfe4';
const tileSize = 256;
const minZoom = 1;
const maxZoom = 7;
type MapView = { zoom: number; x: number; y: number };
function worldPoint(lat: number, lon: number, zoom: number) {
  const scale = tileSize * 2 ** zoom;
  const clamped = Math.max(-85.0511, Math.min(85.0511, lat));
  const sin = Math.sin(clamped * Math.PI / 180);
  return { x: ((lon + 180) / 360) * scale, y: (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * scale };
}
function normalizeMapView(view: MapView, width: number, height: number): MapView {
  const world = tileSize * 2 ** view.zoom;
  const minY = Math.min(height / 2, world / 2);
  const maxY = Math.max(world - height / 2, world / 2);
  return { ...view, x: ((view.x % world) + world) % world, y: Math.max(minY, Math.min(maxY, view.y)) };
}

function where(v: Pick<Visitor, 'city' | 'region' | 'country'>) {
  return [v.city, v.region, v.country].filter(Boolean).join(', ') || 'Location unavailable';
}
function ago(value: string) {
  const mins = Math.max(0, Math.floor((Date.now() - Date.parse(value)) / 60000));
  return mins < 1 ? 'Just now' : mins === 1 ? '1 minute ago' : mins + ' minutes ago';
}

export function LiveVisitorMap() {
  const [data, setData] = useState<Payload | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [mapView, setMapView] = useState<MapView>({ zoom: 1, x: 256, y: 256 });
  const [selectedVisitorId, setSelectedVisitorId] = useState<string | null>(null);
  const [containerWidth, setContainerWidth] = useState(1000);
  const [mapDimensions, setMapDimensions] = useState({ width: 512, height: 256 });
  const sectionRef = useRef<HTMLElement | null>(null);
  const mapRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{ pointerId: number; x: number; y: number; centerX: number; centerY: number } | null>(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(entries => setContainerWidth(entries[0]?.contentRect.width || 1000));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = mapRef.current;
    if (!node || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(entries => {
      const rect = entries[0]?.contentRect;
      if (rect && rect.width > 0 && rect.height > 0) setMapDimensions({ width: rect.width, height: rect.height });
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let stopped = false;
    let busy = false;
    const load = async () => {
      if (busy) return;
      busy = true;
      try {
        const response = await fetch('/api/admin/live-activity', { cache: 'no-store' });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || 'Unable to load live visitor activity.');
        if (!stopped) { setData(result); setError(''); }
      } catch (e) {
        if (!stopped) setError(e instanceof Error ? e.message : 'Unable to load visitor activity.');
      } finally {
        busy = false;
        if (!stopped) setLoading(false);
      }
    };
    void load();
    const timer = window.setInterval(load, 20_000);
    return () => { stopped = true; window.clearInterval(timer); };
  }, []);

  const visitors = data?.active || [];
  const mapped = visitors.filter(v => typeof v.latitude === 'number' && typeof v.longitude === 'number');
  const mapLeft = mapView.x - mapDimensions.width / 2;
  const mapTop = mapView.y - mapDimensions.height / 2;
  const firstTileX = Math.floor(mapLeft / tileSize);
  const firstTileY = Math.floor(mapTop / tileSize);
  const tileColumns = Math.ceil(mapDimensions.width / tileSize) + 2;
  const tileRows = Math.ceil(mapDimensions.height / tileSize) + 2;
  const tiles = Array.from({ length: tileColumns * tileRows }, (_, i) => {
    const x = firstTileX + (i % tileColumns);
    const y = firstTileY + Math.floor(i / tileColumns);
    const count = 2 ** mapView.zoom;
    const wrappedX = ((x % count) + count) % count;
    return { key: mapView.zoom + '-' + x + '-' + y, x: x * tileSize - mapLeft, y: y * tileSize - mapTop, url: 'https://tile.openstreetmap.org/' + mapView.zoom + '/' + wrappedX + '/' + y + '.png', valid: y >= 0 && y < count };
  });
  const section: React.CSSProperties = { margin: '24px 0 30px', color: '#151b3f' };
  const panel: React.CSSProperties = { border: '1px solid ' + line, background: '#fff', minWidth: 0, borderRadius: 3, overflow: 'hidden' };
  const heading: React.CSSProperties = { display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 14, marginBottom: 14 };
  const h2: React.CSSProperties = { margin: 0, fontFamily: 'Georgia,serif', fontSize: 27, fontWeight: 400 };
  const metric: React.CSSProperties = { ...panel, padding: '14px 17px', display: 'flex', flexDirection: 'column', gap: 4 };
  const label: React.CSSProperties = { color: muted, fontSize: 11 };
  const value: React.CSSProperties = { color: navy, fontFamily: 'Georgia,serif', fontSize: 30, lineHeight: 1.1 };
  const small: React.CSSProperties = { color: muted, fontSize: 10 };
  const grid: React.CSSProperties = { display: 'grid', gridTemplateColumns: containerWidth < 520 ? '1fr' : 'repeat(3,minmax(0,1fr))', gap: 12, marginBottom: 14 };
  const compact = containerWidth < 760;
  const columns: React.CSSProperties = { display: 'grid', gridTemplateColumns: compact ? 'minmax(0,1fr)' : 'minmax(0,1.45fr) minmax(260px,.85fr)', gap: 14, alignItems: 'stretch' };
  const selectedVisitor = visitors.find(v => v.id === selectedVisitorId) || null;

  return <section ref={sectionRef} aria-label="Live visitor tracking" style={section}>
    <div style={heading}>
      <div><p style={{ margin: '0 0 6px', color: navy, fontSize: 10, fontWeight: 700, letterSpacing: '.16em' }}>LIVE WEBSITE ACTIVITY</p><h2 style={h2}>Visitor tracking map</h2><p style={{ margin: '6px 0 0', color: muted, fontSize: 11 }}>Approximate visitor locations and current browsing activity</p></div>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '7px 10px', border: '1px solid ' + line, borderRadius: 20, background: '#fff', color: muted, fontSize: 10, whiteSpace: 'nowrap' }}><i style={{ width: 7, height: 7, borderRadius: '50%', background: loading ? '#b9a36a' : '#27845a', display: 'inline-block' }} />{loading ? 'Connecting' : 'Live · 20 sec refresh'}</span>
    </div>
    {error && <p role="alert" style={{ padding: 10, border: '1px solid #d9aaaa', color: '#842525', fontSize: 12 }}>{error}</p>}
    <div style={grid}>
      <div style={{ ...metric, borderRadius: 3 }}><span style={label}>Active visitors</span><strong style={value}>{data ? data.activeCount : '—'}</strong><span style={small}>Active in the last 5 minutes</span></div>
      <div style={{ ...metric, borderRadius: 3 }}><span style={label}>Mapped visitors</span><strong style={value}>{data ? mapped.length : '—'}</strong><span style={small}>Approximate network locations</span></div>
      <div style={{ ...metric, borderRadius: 3 }}><span style={label}>Recent page views</span><strong style={value}>{data ? data.recent.length : '—'}</strong><span style={small}>Recorded in the last hour</span></div>
    </div>
    <div style={columns}>
      <div style={panel}>
        <div style={{ position: 'relative', width: '100%', aspectRatio: '2 / 1', overflow: 'hidden', background: '#e8edf0' }}>
          <div ref={mapRef} role="application" aria-label="Interactive visitor map. Use plus and minus to zoom, drag to move."
            onWheel={e => { e.preventDefault(); const z = Math.max(minZoom, Math.min(maxZoom, mapView.zoom + (e.deltaY < 0 ? 1 : -1))); if (z !== mapView.zoom) { const factor = 2 ** (z - mapView.zoom); setMapView(normalizeMapView({ zoom: z, x: mapView.x * factor, y: mapView.y * factor }, mapDimensions.width, mapDimensions.height)); } }}
            onPointerDown={e => { if (e.button !== 0) return; dragRef.current = { pointerId: e.pointerId, x: e.clientX, y: e.clientY, centerX: mapView.x, centerY: mapView.y }; e.currentTarget.setPointerCapture(e.pointerId); }}
            onPointerMove={e => { const d = dragRef.current; if (!d || d.pointerId !== e.pointerId) return; setMapView(v => normalizeMapView({ ...v, x: d.centerX - (e.clientX - d.x), y: d.centerY - (e.clientY - d.y) }, mapDimensions.width, mapDimensions.height)); }}
            onPointerUp={e => { if (dragRef.current?.pointerId === e.pointerId) dragRef.current = null; }} onPointerCancel={() => { dragRef.current = null; }}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'hidden', cursor: 'grab', touchAction: 'none', userSelect: 'none' }}>
            {tiles.filter(t => t.valid).map(t => <img key={t.key} src={t.url} alt="" draggable={false} style={{ position: 'absolute', left: t.x, top: t.y, width: tileSize, height: tileSize, maxWidth: 'none', display: 'block' }} loading="lazy" />)}
            {mapped.map((v, i) => { const p = worldPoint(v.latitude as number, v.longitude as number, mapView.zoom); const left = p.x - mapLeft; const top = p.y - mapTop; if (left < -24 || left > mapDimensions.width + 24 || top < -24 || top > mapDimensions.height + 24) return null; return <button type="button" key={v.id} title={where(v) + ' · ' + v.page} aria-label={'Select visitor ' + (i + 1) + ', ' + where(v)} onPointerDown={e => e.stopPropagation()} onClick={e => { e.stopPropagation(); setSelectedVisitorId(v.id); }} style={{ position: 'absolute', left, top, transform: 'translate(-50%,-50%)', width: selectedVisitorId === v.id ? 34 : 28, height: selectedVisitorId === v.id ? 34 : 28, borderRadius: '50%', border: selectedVisitorId === v.id ? '3px solid #fff' : '2px solid white', background: selectedVisitorId === v.id ? '#287a51' : navy, color: 'white', boxShadow: selectedVisitorId === v.id ? '0 0 0 5px #287a5140, 0 3px 10px #0004' : '0 2px 8px #0005', display: 'grid', placeItems: 'center', fontSize: 10, fontWeight: 700, cursor: 'pointer', zIndex: selectedVisitorId === v.id ? 3 : 2 }}>{i + 1}</button>; })}
            {!mapped.length && <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', background: '#fffffff0', border: '1px solid ' + line, padding: '9px 12px', color: muted, fontSize: 11, textAlign: 'center' }}>{loading ? 'Loading visitor locations…' : 'No active visitors with coordinates'}</div>}
            <div style={{ position: 'absolute', right: 10, top: 10, display: 'grid', gap: 5, zIndex: 2 }}>
              <button type="button" aria-label="Zoom in" title="Zoom in" onPointerDown={e => e.stopPropagation()} onClick={() => setMapView(v => normalizeMapView({ zoom: Math.min(maxZoom, v.zoom + 1), x: v.x * 2, y: v.y * 2 }, mapDimensions.width, mapDimensions.height))} style={{ width: 32, height: 32, border: '1px solid #c9cbd2', borderRadius: 3, background: '#fff', color: navy, fontSize: 21, cursor: 'pointer' }}>+</button>
              <button type="button" aria-label="Zoom out" title="Zoom out" onPointerDown={e => e.stopPropagation()} onClick={() => setMapView(v => normalizeMapView({ zoom: Math.max(minZoom, v.zoom - 1), x: v.x / 2, y: v.y / 2 }, mapDimensions.width, mapDimensions.height))} style={{ width: 32, height: 32, border: '1px solid #c9cbd2', borderRadius: 3, background: '#fff', color: navy, fontSize: 21, cursor: 'pointer' }}>−</button>
              <button type="button" aria-label="Reset map view" title="Reset map view" onPointerDown={e => e.stopPropagation()} onClick={() => setMapView({ zoom: 1, x: 256, y: 256 })} style={{ width: 32, height: 32, border: '1px solid #c9cbd2', borderRadius: 3, background: '#fff', color: navy, fontSize: 15, cursor: 'pointer' }}>↺</button>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, padding: '8px 11px', color: muted, fontSize: 9, flexWrap: 'wrap' }}>
          <span>Zoom with +/− or scroll, drag to move. Approximate IP location, not GPS</span><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer" style={{ color: 'inherit' }}>© OpenStreetMap contributors</a>
        </div>
      </div>
      <div style={{ ...panel, padding: 16, maxHeight: compact ? 360 : 470, overflow: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, paddingBottom: 12, borderBottom: '1px solid ' + line }}>
          <div><h3 style={{ margin: 0, fontFamily: 'Georgia,serif', fontSize: 22, fontWeight: 400 }}>Currently viewing</h3><p style={{ margin: '4px 0 0', color: muted, fontSize: 10 }}>{visitors.length} active {visitors.length === 1 ? 'session' : 'sessions'}</p></div>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#27845a' }} />
        </div>
        {visitors.length ? visitors.map((v, i) => <button type="button" key={v.id} onClick={() => { setSelectedVisitorId(v.id); if (typeof v.latitude === 'number' && typeof v.longitude === 'number') { const p = worldPoint(v.latitude, v.longitude, mapView.zoom); setMapView(view => normalizeMapView({ ...view, x: p.x, y: p.y }, mapDimensions.width, mapDimensions.height)); } }} style={{ display: 'block', width: '100%', textAlign: 'left', padding: '13px 10px', margin: '5px 0 0', border: selectedVisitorId === v.id ? '1px solid #c7d2cc' : '1px solid transparent', borderRadius: 3, background: selectedVisitorId === v.id ? '#f2f6f3' : '#fff', cursor: 'pointer', color: navy }}>
          <div style={{ display: 'flex', gap: 9, alignItems: 'center' }}><span style={{ width: 25, height: 25, flex: '0 0 25px', display: 'grid', placeItems: 'center', borderRadius: '50%', background: selectedVisitorId === v.id ? '#287a51' : navy, color: '#fff', fontSize: 10, fontWeight: 700 }}>{i + 1}</span><span style={{ minWidth: 0, flex: 1 }}><strong style={{ display: 'block', fontSize: 12 }}>{where(v)}</strong><span style={{ display: 'block', marginTop: 3, color: muted, fontSize: 10 }}>{ago(v.lastSeen)}</span></span><span style={{ color: muted, fontSize: 17 }}>›</span></div>
          <p style={{ margin: '10px 0 0 34px', color: muted, fontSize: 11, overflowWrap: 'anywhere' }}>{v.page}</p>
          <p style={{ margin: '5px 0 0 34px', color: muted, fontSize: 9 }}>{v.latitude !== null && v.longitude !== null ? v.latitude.toFixed(2) + ', ' + v.longitude.toFixed(2) : 'Coordinates unavailable'}</p>
        </button>) : <p style={{ ...small, padding: '12px 0' }}>{loading ? 'Waiting for activity…' : 'No visitors active in the last 5 minutes.'}</p>}
        {selectedVisitor && <div style={{ marginTop: 12, padding: 11, borderRadius: 3, background: '#f7f8fa', border: '1px solid ' + line }}>
          <p style={{ margin: '0 0 5px', color: muted, fontSize: 9, fontWeight: 700, letterSpacing: '.1em' }}>SELECTED VISITOR</p>
          <strong style={{ fontSize: 11 }}>{where(selectedVisitor)}</strong>
          <p style={{ margin: '5px 0 0', color: muted, fontSize: 10 }}>Viewing {selectedVisitor.page}</p>
        </div>}
      </div>
    </div>
    <div style={{ ...panel, padding: 16, marginTop: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'center', marginBottom: 8 }}><h3 style={{ margin: 0, fontFamily: 'Georgia,serif', fontSize: 22, fontWeight: 400 }}>Recent visitor activity</h3><span style={small}>Last hour</span></div>
      {data?.recent?.length ? data.recent.slice(0, 15).map((r, i) => <div key={r.at + r.page + i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '10px 0', borderTop: '1px solid #e8e9ed' }}>
        <span style={{ width: 7, height: 7, flex: '0 0 7px', borderRadius: '50%', background: '#287a51', marginTop: 5 }} />
        <div style={{ flex: 1, minWidth: 0 }}><strong style={{ fontSize: 11 }}>{where(r)}</strong><p style={{ margin: '3px 0 0', color: muted, fontSize: 10, overflowWrap: 'anywhere' }}>Viewed {r.page}</p></div><time style={{ color: muted, fontSize: 9, whiteSpace: 'nowrap' }}>{ago(r.at)}</time>
      </div>) : <p style={small}>No recent page activity recorded.</p>}
    </div>
    <p style={{ margin: '10px 0 0', color: muted, fontSize: 9, lineHeight: 1.5 }}>Locations are estimated from public IP network data and rounded to two decimal places. VPNs, mobile networks and internet providers may produce inaccurate locations. Visitors are considered active for five minutes after their most recent page request. No browser GPS permission is requested and raw IP addresses are not stored.</p>
  </section>;
}
