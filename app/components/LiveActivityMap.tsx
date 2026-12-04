'use client';

import { useEffect, useMemo, useState } from 'react';
import styles from './LiveActivityMap.module.css';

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

  return <section className={styles.section} aria-labelledby="live-activity-heading">
    <div className={styles.heading}>
      <div>
        <p className={styles.eyebrow}>LIVE WEBSITE ACTIVITY</p>
        <h2 id="live-activity-heading">Visitor activity map</h2>
      </div>
      <span className={styles.refresh}>{loading ? 'Connecting…' : 'Refreshes every 20 seconds'}</span>
    </div>

    {error && <p className={styles.error}>{error}</p>}

    <div className={styles.metrics}>
      <article className={styles.metric}>
        <span>Active visitors</span>
        <strong>{payload ? payload.activeCount : '—'}</strong>
        <small>Seen within the last 90 seconds</small>
      </article>
      <article className={styles.metric}>
        <span>Mapped locations</span>
        <strong>{payload ? pins.length : '—'}</strong>
        <small>Approximate network coordinates</small>
      </article>
      <article className={styles.metric}>
        <span>Recent page activity</span>
        <strong>{payload ? recent.length : '—'}</strong>
        <small>Page changes in the last hour</small>
      </article>
    </div>

    <div className={styles.columns}>
      <div className={styles.mapPanel}>
        <div className={styles.map} role="img" aria-label="World map showing approximate locations of active website visitors">
          <div className={styles.tiles}>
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
            className={styles.pin}
            style={{ left: pin.position.left + '%', top: pin.position.top + '%' }}
            title={locationText(pin) + ' · ' + pin.page}
          ><span>{index + 1}</span></div>)}
          {!pins.length && <div className={styles.emptyMap}>
            {loading ? 'Loading visitor locations…' : 'No active visitors with available coordinates'}
          </div>}
        </div>
        <div className={styles.mapFooter}>
          <span>Approximate IP-based location, not GPS</span>
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a>
        </div>
      </div>

      <div className={styles.currentPanel}>
        <h3>Currently browsing</h3>
        {visitors.length ? visitors.map((visitor, index) => <article className={styles.visitor} key={visitor.id}>
          <div className={styles.visitorHeading}>
            <span className={styles.index}>{index + 1}</span>
            <strong>{locationText(visitor)}</strong>
            <small>Active</small>
          </div>
          <p className={styles.page} title={visitor.page}>{visitor.page}</p>
          <div className={styles.visitorMeta}>
            <span>{visitor.latitude !== null && visitor.longitude !== null
              ? `${visitor.latitude.toFixed(2)}, ${visitor.longitude.toFixed(2)}`
              : 'Coordinates unavailable'}</span>
            <time>{elapsed(visitor.lastSeen)}</time>
          </div>
        </article>) : <p className={styles.emptyText}>{loading ? 'Waiting for visitor activity…' : 'No active visitors right now.'}</p>}
      </div>
    </div>

    <div className={styles.recentPanel}>
      <div className={styles.recentHeading}>
        <h3>Recent visitor activity</h3>
        <span>Last hour</span>
      </div>
      {recent.length ? <div className={styles.recentList}>
        {recent.slice(0, 15).map((event, index) => <div className={styles.recentItem} key={event.at + event.page + index}>
          <i />
          <div>
            <strong>{locationText(event)}</strong>
            <p>Viewed <b>{event.page}</b></p>
          </div>
          <time>{elapsed(event.at)}</time>
        </div>)}
      </div> : <p className={styles.emptyText}>No recent page changes recorded yet.</p>}
    </div>

    <p className={styles.note}>
      Locations are estimated from public IP network information and rounded to two decimal places.
      VPNs, mobile networks and internet providers can place a marker away from a visitor’s actual
      location. The site does not request browser GPS permission or store raw IP addresses.
      Active status expires after 90 seconds without a heartbeat.
    </p>
  </section>;
}
