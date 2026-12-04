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
type RecentActivity = { page: string; at: string; city: string; region: string; country: string };
type Payload = { activeCount: number; active: Visitor[]; recent: RecentActivity[]; updatedAt: string; error?: string };

const ZOOM = 2;
const TILE_COUNT = 2 ** ZOOM;

function mapPosition(latitude: number, longitude: number) {
  const lat = Math.max(-85.0511, Math.min(85.0511, latitude)) * Math.PI / 180;
  const x = (longitude + 180) / 360 * TILE_COUNT;
  const y = (1 - Math.asinh(Math.tan(lat)) / Math.PI) / 2 * TILE_COUNT;
  return { left: x / TILE_COUNT * 100, top: y / TILE_COUNT * 100 };
}
function elapsed(iso: string) {
  const seconds = Math.max(0, Math.floor((Date.now() - Date.parse(iso)) / 1000));
  if (seconds < 60) return 'Just now';
  if (seconds < 3600) return Math.floor(seconds / 60) + ' min ago';
  return Math.floor(seconds / 3600) + ' hr ago';
}
function locationText(item: Pick<Visitor, 'city' | 'region' | 'country'>) {
  return [item.city, item.region, item.country].filter(Boolean).join(', ') || 'Location unavailable';
}

export function LiveActivityMap() {
  const [payload, setPayload] = useState<Payload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let disposed = false;
    let pending = false;
    const refresh = async () => {
      if (pending) return;
      pending = true;
      try {
        const response = await fetch('/api/admin/live-activity', { cache: 'no-store' });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || 'Unable to load live visitor activity.');
        if (!disposed) { setPayload(result); setError(''); }
      } catch (cause) {
        if (!disposed) setError(cause instanceof Error ? cause.message : 'Unable to load live visitor activity.');
      } finally {
        pending = false;
        if (!disposed) setLoading(false);
      }
    };
    void refresh();
    const timer = window.setInterval(refresh, 20_000);
    return () => { disposed = true; window.clearInterval(timer); };
  }, []);

  const tiles = useMemo(() => Array.from({ length: 16 }, (_, index) => ({
    x: index % 4,
    y: Math.floor(index / 4),
  })), []);
  const visitors = payload?.active || [];
  const pins = visitors.filter(visitor =>
    typeof visitor.latitude === 'number' && typeof visitor.longitude === 'number'
  ).map(visitor => ({
    ...visitor,
    position: mapPosition(visitor.latitude as number, visitor.longitude as number),
  }));
  const recent = payload?.recent || [];

  return <section className={"smre-live-map-section"} aria-labelledby="live-activity-heading">
    <div className={"smre-live-map-heading"}>
      <div>
        <p className={"smre-live-map-eyebrow"}>LIVE WEBSITE ACTIVITY</p>
        <h2 id="live-activity-heading">Visitor activity map</h2>
      </div>
      <span className={"smre-live-map-refresh"}>{loading ? 'Connecting…' : 'Refreshes every 20 seconds'}</span>
    </div>

    {error && <p className={"smre-live-map-error"}>{error}</p>}

    <div className={"smre-live-map-metrics"}>
      <article className={"smre-live-map-metric"}>
        <span>Active visitors</span>
        <strong>{payload ? payload.activeCount : '—'}</strong>
        <small>Seen within the last 90 seconds</small>
      </article>
      <article className={"smre-live-map-metric"}>
        <span>Mapped locations</span>
        <strong>{payload ? pins.length : '—'}</strong>
        <small>Approximate network coordinates</small>
      </article>
      <article className={"smre-live-map-metric"}>
        <span>Recent page activity</span>
        <strong>{payload ? recent.length : '—'}</strong>
        <small>Page changes in the last hour</small>
      </article>
    </div>

    <div className={"smre-live-map-columns"}>
      <div className={"smre-live-map-mapPanel"}>
        <div className={"smre-live-map-map"} role="img" aria-label="World map showing approximate locations of active website visitors">
          <div className={"smre-live-map-tiles"}>
            {tiles.map(tile => <img
              key={tile.x + '-' + tile.y}
              src={`https://tile.openstreetmap.org/${ZOOM}/${tile.x}/${tile.y}.png`}
              alt=""
              loading="lazy"
              referrerPolicy="no-referrer"
            />)}
          </div>
          {pins.map((pin, index) => <div
            key={pin.id}
            className={"smre-live-map-pin"}
            style={{ left: pin.position.left + '%', top: pin.position.top + '%' }}
            title={locationText(pin) + ' · ' + pin.page}
          ><span>{index + 1}</span></div>)}
          {!pins.length && <div className={"smre-live-map-emptyMap"}>
            {loading ? 'Loading visitor locations…' : 'No active visitors with available coordinates'}
          </div>}
        </div>
        <div className={"smre-live-map-map"Footer}>
          <span>Approximate IP-based location, not GPS</span>
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a>
        </div>
      </div>

      <div className={"smre-live-map-currentPanel"}>
        <h3>Currently browsing</h3>
        {visitors.length ? visitors.map((visitor, index) => <article className={"smre-live-map-visitor"} key={visitor.id}>
          <div className={"smre-live-map-visitor"Heading}>
            <span className={"smre-live-map-index"}>{index + 1}</span>
            <strong>{locationText(visitor)}</strong>
            <small>Active</small>
          </div>
          <p className={"smre-live-map-page"} title={visitor.page}>{visitor.page}</p>
          <div className={"smre-live-map-visitor"Meta}>
            <span>{visitor.latitude !== null && visitor.longitude !== null
              ? `${visitor.latitude.toFixed(2)}, ${visitor.longitude.toFixed(2)}`
              : 'Coordinates unavailable'}</span>
            <time>{elapsed(visitor.lastSeen)}</time>
          </div>
        </article>) : <p className={"smre-live-map-emptyText"}>{loading ? 'Waiting for visitor activity…' : 'No active visitors right now.'}</p>}
      </div>
    </div>

    <div className={"smre-live-map-recentPanel"}>
      <div className={"smre-live-map-recentHeading"}>
        <h3>Recent visitor activity</h3>
        <span>Last hour</span>
      </div>
      {recent.length ? <div className={"smre-live-map-recentList"}>
        {recent.slice(0, 15).map((event, index) => <div className={"smre-live-map-recentItem"} key={event.at + event.page + index}>
          <i />
          <div>
            <strong>{locationText(event)}</strong>
            <p>Viewed <b>{event.page}</b></p>
          </div>
          <time>{elapsed(event.at)}</time>
        </div>)}
      </div> : <p className={"smre-live-map-emptyText"}>No recent page changes recorded yet.</p>}
    </div>

    <p className={"smre-live-map-note"}>
      Locations are estimated from public IP network information and rounded to two decimal places.
      VPNs, mobile networks and internet providers can place a marker away from a visitor’s actual
      location. The site does not request browser GPS permission or store raw IP addresses.
      Active status expires after 90 seconds without a heartbeat.
    </p>
  
    <style jsx global>{".smre-live-map-section{margin:34px 0 44px;color:#151b3f}\n.smre-live-map-heading{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:18px}\n.smre-live-map-eyebrow{margin:0 0 8px;font-size:11px;letter-spacing:.16em;font-weight:700;color:#151b3f}\n.smre-live-map-heading h2{margin:0;font-family:var(--serif,Georgia,serif);font-size:clamp(25px,3vw,34px);font-weight:400;line-height:1.15}\n.smre-live-map-refresh{font-size:11px;color:#687083}\n.smre-live-map-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-bottom:16px}\n.smre-live-map-metric{min-width:0;border:1px solid #dedfe4;background:#fff;padding:17px 19px;display:flex;flex-direction:column;gap:5px}\n.smre-live-map-metric>span{font-size:12px;color:#4b5263}\n.smre-live-map-metric>strong{font-family:var(--serif,Georgia,serif);font-size:34px;line-height:1.1;font-weight:400;color:#11183f}\n.smre-live-map-metric>small{font-size:10px;color:#747b89}\n.smre-live-map-columns{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(270px,.85fr);gap:15px;align-items:stretch}\n.smre-live-map-mapPanel,.smre-live-map-currentPanel,.smre-live-map-recentPanel{min-width:0;border:1px solid #dedfe4;background:#fff}\n.smre-live-map-map{position:relative;aspect-ratio:1.5/1;overflow:hidden;background:#e8edf0}\n.smre-live-map-tiles{position:absolute;inset:0;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,1fr)}\n.smre-live-map-tiles img{display:block;width:100%;height:100%;object-fit:cover}\n.smre-live-map-pin{position:absolute;z-index:2;width:25px;height:25px;margin:-12px 0 0 -12px;border:2px solid #fff;border-radius:50%;background:#11183f;color:#fff;display:grid;place-items:center;box-shadow:0 2px 8px #0005;font-size:10px;font-weight:700}\n.smre-live-map-emptyMap{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:10px 14px;border:1px solid #dedfe4;background:#ffffffed;color:#51586a;font-size:12px;text-align:center;max-width:85%}\n.smre-live-map-mapFooter{display:flex;justify-content:space-between;gap:10px;padding:9px 12px;color:#747b89;font-size:10px}\n.smre-live-map-mapFooter a{color:inherit}\n.smre-live-map-currentPanel{padding:18px 19px;max-height:510px;overflow:auto}\n.smre-live-map-currentPanel h3,.smre-live-map-recentHeading h3{margin:0;font-family:var(--serif,Georgia,serif);font-size:24px;font-weight:400;color:#11183f}\n.smre-live-map-visitor{padding:14px 0;border-bottom:1px solid #e7e8eb}\n.smre-live-map-visitor:last-child{border-bottom:0}\n.smre-live-map-visitorHeading{display:flex;align-items:center;gap:8px;min-width:0}\n.smre-live-map-visitorHeading strong{font-size:12px;line-height:1.35;overflow-wrap:anywhere}\n.smre-live-map-visitorHeading small{margin-left:auto;color:#26734b;font-size:10px;white-space:nowrap}\n.smre-live-map-index{flex:0 0 21px;width:21px;height:21px;display:grid;place-items:center;background:#11183f;color:white;font-size:10px}\n.smre-live-map-page{margin:8px 0 4px;font-size:11px;color:#5e6574;overflow-wrap:anywhere}\n.smre-live-map-visitorMeta{display:flex;justify-content:space-between;gap:8px;font-size:10px;color:#777e8c}\n.smre-live-map-recentPanel{margin-top:15px;padding:18px 19px}\n.smre-live-map-recentHeading{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px}\n.smre-live-map-recentHeading>span{font-size:11px;color:#747b89}\n.smre-live-map-recentItem{display:flex;align-items:flex-start;gap:11px;padding:12px 0;border-top:1px solid #e7e8eb}\n.smre-live-map-recentItem>i{flex:0 0 8px;width:8px;height:8px;margin-top:6px;border-radius:50%;background:#287a51}\n.smre-live-map-recentItem>div{flex:1;min-width:0}\n.smre-live-map-recentItem strong{font-size:12px}\n.smre-live-map-recentItem p{margin:3px 0 0;font-size:11px;color:#626a79;overflow-wrap:anywhere}\n.smre-live-map-recentItem time{font-size:10px;color:#747b89;white-space:nowrap}\n.smre-live-map-emptyText{font-size:12px;color:#747b89}\n.smre-live-map-note{margin:12px 0 0;font-size:10px;line-height:1.55;color:#727989}\n.smre-live-map-error{padding:10px 12px;margin:0 0 14px;background:#fff5f5;border:1px solid #e4b9b9;color:#8b2929;font-size:12px}\n@media(max-width:850px){.smre-live-map-columns{grid-template-columns:1fr}.smre-live-map-map{aspect-ratio:4/3}.smre-live-map-currentPanel{max-height:none}}\n@media(max-width:560px){.smre-live-map-heading{align-items:flex-start;flex-direction:column}.smre-live-map-metrics{grid-template-columns:1fr}.smre-live-map-mapFooter{flex-direction:column;gap:4px}.smre-live-map-recentItem{gap:8px}}\n"}</style>
  </section>;
}
