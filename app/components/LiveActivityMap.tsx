'use client';

import { useEffect, useMemo, useState } from 'react';

type Visitor = {
  id: string;
  firstSeen: string;
  lastSeen: string;
  page: string;
  city: string;
  region: string;
  country: string;
  latitude: number | null;
  longitude: number | null;
};
type Recent = { page: string; at: string; city: string; region: string; country: string };
type ActivityResponse = { activeCount: number; active: Visitor[]; recent: Recent[]; updatedAt: string; error?: string };

const ZOOM = 2;
const TILE_COUNT = 2 ** ZOOM;

function project(latitude: number, longitude: number) {
  const lat = Math.max(-85.0511, Math.min(85.0511, latitude)) * Math.PI / 180;
  const x = (longitude + 180) / 360 * TILE_COUNT;
  const y = (1 - Math.asinh(Math.tan(lat)) / Math.PI) / 2 * TILE_COUNT;
  return { left: x / TILE_COUNT * 100, top: y / TILE_COUNT * 100 };
}
function timeAgo(value: string) {
  const seconds = Math.max(0, Math.floor((Date.now() - Date.parse(value)) / 1000));
  if (seconds < 60) return 'Just now';
  if (seconds < 3600) return Math.floor(seconds / 60) + ' min ago';
  return Math.floor(seconds / 3600) + ' hr ago';
}
function locationName(visitor: Pick<Visitor, 'city'|'region'|'country'>) {
  return [visitor.city, visitor.region, visitor.country].filter(Boolean).join(', ') || 'Location unavailable';
}

export function LiveActivityMap() {
  const [data, setData] = useState<ActivityResponse | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let stopped = false;
    let busy = false;
    const load = async () => {
      if (busy) return;
      busy = true;
      try {
        const response = await fetch('/api/admin/live-activity', { cache: 'no-store' });
        const payload = await response.json();
        if (!response.ok) throw new Error(payload.error || 'Unable to load live activity.');
        if (!stopped) { setData(payload); setError(''); }
      } catch (e) {
        if (!stopped) setError(e instanceof Error ? e.message : 'Unable to load live activity.');
      } finally {
        busy = false;
        if (!stopped) setLoading(false);
      }
    };
    void load();
    const interval = window.setInterval(load, 20_000);
    return () => { stopped = true; window.clearInterval(interval); };
  }, []);

  const visitors = data?.active || [];
  const recent = data?.recent || [];
  const tiles = useMemo(() => Array.from({ length: 16 }, (_, index) => ({ x: index % 4, y: Math.floor(index / 4) })), []);
  const pins = visitors.filter(v => typeof v.latitude === 'number' && typeof v.longitude === 'number').map(v => ({ ...v, point: project(v.latitude as number, v.longitude as number) }));

  return <section className="live-activity-section">
    <div className="admin-analytics-section-title">
      <div><p className="eyebrow">LIVE WEBSITE ACTIVITY</p><h2>Visitor activity map</h2></div>
      <span className="live-activity-refresh">{loading ? 'Connecting…' : 'Auto-refreshes every 20 seconds'}</span>
    </div>
    {error && <p className="live-activity-error">{error}</p>}
    <div className="live-activity-summary">
      <article className="admin-analytics-card"><span>Active visitors</span><strong>{data?.activeCount ?? '—'}</strong><small>Seen in the last 90 seconds</small></article>
      <article className="admin-analytics-card"><span>Locations on map</span><strong>{pins.length}</strong><small>Approximate network coordinates</small></article>
      <article className="admin-analytics-card"><span>Recent page activity</span><strong>{recent.length}</strong><small>Page changes in the last hour</small></article>
    </div>
    <div className="live-activity-layout">
      <div className="live-activity-map-panel">
        <div className="live-activity-map">
          <div className="live-activity-tiles">
            {tiles.map(tile => <img key={tile.x + '-' + tile.y} src={`https://tile.openstreetmap.org/${ZOOM}/${tile.x}/${tile.y}.png`} alt="" loading="lazy" />)}
          </div>
          {pins.map((pin, index) => <div key={pin.id} className="live-activity-pin" style={{ left: pin.point.left + '%', top: pin.point.top + '%' }} title={locationName(pin) + ' · ' + pin.page}>
            <span>{index + 1}</span>
          </div>)}
          {!pins.length && <div className="live-activity-empty-map">{loading ? 'Loading visitor locations…' : 'No active visitors with available location data'}</div>}
        </div>
        <div className="live-activity-map-footer"><span>Approximate IP-based locations, not GPS</span><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a></div>
      </div>
      <div className="live-activity-side">
        <div className="live-activity-list-panel">
          <h3>Currently browsing</h3>
          {visitors.length ? visitors.map((visitor, index) => <article className="live-activity-visitor" key={visitor.id}>
            <div className="live-activity-visitor-top"><span className="live-activity-number">{index + 1}</span><strong>{locationName(visitor)}</strong><small>Active</small></div>
            <p title={visitor.page}>{visitor.page}</p>
            <span className="live-activity-coordinates">{visitor.latitude !== null && visitor.longitude !== null ? `${visitor.latitude.toFixed(2)}, ${visitor.longitude.toFixed(2)}` : 'Coordinates unavailable'}</span>
            <time>{timeAgo(visitor.lastSeen)}</time>
          </article>) : <p className="admin-muted">{loading ? 'Waiting for visitor activity…' : 'No active visitors right now.'}</p>}
        </div>
      </div>
    </div>
    <div className="live-activity-recent">
      <div className="live-activity-recent-head"><h3>Recent visitor activity</h3><span>Last hour</span></div>
      {recent.length ? <div className="live-activity-recent-list">{recent.slice(0, 12).map((event, index) => <div key={event.at + event.page + index}>
        <span className="live-activity-dot" />
        <div><strong>{locationName(event)}</strong><p>Viewed <b>{event.page}</b></p></div>
        <time>{timeAgo(event.at)}</time>
      </div>)}</div> : <p className="admin-muted">No recent page changes recorded yet.</p>}
    </div>
    <p className="admin-analytics-footnote">Locations are estimated from the visitor’s public IP address and rounded to two decimal places. VPNs, mobile networks and internet providers can place a marker away from the visitor’s actual location. No browser GPS permission is requested and raw IP addresses are not stored.</p>
  </section>;
}
