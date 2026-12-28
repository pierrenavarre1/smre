'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { track } from '../lib/analytics-tracking';
import { sendFubPropertySearch } from '../lib/fub-activity-client';
import { ListingCard } from './ListingCard';
import { ListingMap } from './ListingMap';
import type { ListingIndexProperty } from '../lib/mock-properties';
import { listingHref } from '../lib/listing-url';

const normalizeSearch = (value: string) =>
  value.toLowerCase()
    .replace(/\b(northwest|northeast|southwest|southeast|north|south|east|west|nw|ne|sw|se)\b/g, '')
    .replace(/[^a-z0-9]/g, '');

const normalizeCity = (value: string) =>
  value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');

const cityMatches = (listingCity: string, requestedCity: string) => {
  const listing = normalizeCity(listingCity);
  const requested = normalizeCity(requestedCity);
  if (requested === 'stmarys' || requested === 'saintmarys') {
    return listing === 'stmarys' || listing === 'saintmarys';
  }
  return listing.includes(requested);
};

type Filters = {
  type: string[];
  status: string;
  beds: string;
  baths: string;
  min: string;
  max: string;
  acreage: string;
  city: string;
  county: string;
  address: string;
};

function filtersFromUrl(): Partial<Filters> {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  return {
    ...(params.get('city') ? { city: params.get('city')! } : {}),
    ...(params.get('county') ? { county: params.get('county')! } : {}),
    ...(params.get('address') ? { address: params.get('address')! } : {}),
    ...(params.get('beds') ? { beds: params.get('beds')! } : {}),
    ...(params.get('baths') ? { baths: params.get('baths')! } : {}),
    ...(params.get('min') ? { min: params.get('min')! } : {}),
    ...(params.get('max') ? { max: params.get('max')! } : {}),
    ...(params.get('status') ? { status: params.get('status')! } : {}),
    ...(params.getAll('type').length ? { type: params.getAll('type') } : {}),
  };
}

export function ListingsExplorer({ items }: { items: ListingIndexProperty[] }) {
  const router = useRouter();
  const [filters, setFilters] = useState<Filters>(() => ({
    type: [],
    status: '',
    beds: '',
    baths: '',
    min: '',
    max: '',
    acreage: '',
    city: '',
    county: '',
    address: '',
    ...filtersFromUrl(),
  }));
  const [sort, setSort] = useState('priority');
  const [page, setPage] = useState(1);

  // Read query filters after hydration. A lazy state initializer cannot read
  // window during server rendering, so URL filters must be applied client-side.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const city = params.get('city') || '';
    const county = params.get('county') || '';
    const address = params.get('address') || '';
    const beds = params.get('beds') || '';
    const baths = params.get('baths') || '';
    const min = params.get('min') || '';
    const max = params.get('max') || '';
    const status = params.get('status') || '';
    const type = params.getAll('type');
    if (city || county || address || beds || baths || min || max || status || type.length) {
      setFilters((current) => ({ ...current, city, county, address, beds, baths, min, max, status, type: type.length ? type : current.type }));
      setPage(1);
    }
  }, []);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setShowBackToTop(window.scrollY > 600);
    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);
  const [addressOpen, setAddressOpen] = useState(false);
  const [typeOpen, setTypeOpen] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [mapBounds, setMapBounds] = useState<{ minLat:number; maxLat:number; minLon:number; maxLon:number } | null>(() => { if(typeof window==='undefined')return null; const q=new URLSearchParams(window.location.search); const keys=['minLat','maxLat','minLon','maxLon'] as const; const values=keys.map(k=>Number(q.get(k))); return values.every(Number.isFinite)&&keys.every(k=>q.has(k))?{minLat:values[0],maxLat:values[1],minLon:values[2],maxLon:values[3]}:null; });

  const [pageItems, setPageItems] = useState<ListingIndexProperty[]>(items);
  const [mapItems, setMapItems] = useState<ListingIndexProperty[]>([]);
  const [addressSuggestions, setAddressSuggestions] = useState<Array<{ListingId:string;StreetNumber:string;StreetName:string;City:string;StateOrProvince:string;PostalCode:string}>>([]);
  const [totalCount, setTotalCount] = useState(items.length);
  const [pageCount, setPageCount] = useState(1);
  const [loadingResults, setLoadingResults] = useState(false);

  const queryString = (mode: string, pageNumber = page) => {
    const params = new URLSearchParams();
    params.set('mode', mode);
    if (mode === 'page') {
      params.set('page', String(pageNumber));
      params.set('sort', sort);
      if (filters.status) params.set('status', filters.status);
      if (filters.beds) params.set('beds', filters.beds);
      if (filters.baths) params.set('baths', filters.baths);
      if (filters.min) params.set('min', filters.min);
      if (filters.max) params.set('max', filters.max);
      if (filters.acreage) params.set('acreage', filters.acreage);
      if (filters.city) params.set('city', filters.city);
      if (filters.county) params.set('county', filters.county);
      if (filters.address) params.set('address', filters.address);
      filters.type.forEach(type => params.append('type', type));
      if (mapBounds) Object.entries(mapBounds).forEach(([key, value]) => params.set(key, String(value)));
    } else {
      if (filters.status) params.set('status', filters.status);
      if (filters.min) params.set('min', filters.min);
      if (filters.beds) params.set('beds', filters.beds);
      if (filters.baths) params.set('baths', filters.baths);
      if (filters.max) params.set('max', filters.max);
      if (filters.acreage) params.set('acreage', filters.acreage);
      if (filters.city) params.set('city', filters.city);
      if (filters.county) params.set('county', filters.county);
      if (filters.address) params.set('address', filters.address);
      filters.type.forEach(type => params.append('type', type));
    }
    return params.toString();
  };

  useEffect(() => {
    let cancelled = false;
    setLoadingResults(true);
    fetch(`/api/listings?${queryString('page')}`, { cache: 'no-store' })
      .then(response => { if (!response.ok) throw new Error('Unable to load listings'); return response.json(); })
      .then(data => {
        if (cancelled) return;
        setPageItems(data.items || []);
        setTotalCount(data.total || 0);
        setPageCount(data.pageCount || 1);
      })
      .catch(() => { if (!cancelled) { setPageItems([]); setTotalCount(0); setPageCount(1); } })
      .finally(() => { if (!cancelled) setLoadingResults(false); });
    return () => { cancelled = true; };
  }, [filters, sort, page, mapBounds]);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/listings?${queryString('map')}`, { cache: 'no-store' })
      .then(response => response.ok ? response.json() : Promise.reject())
      .then(data => { if (!cancelled) setMapItems(data.items || []); })
      .catch(() => { if (!cancelled) setMapItems([]); });
    return () => { cancelled = true; };
  }, [filters]);

  useEffect(() => {
    const query = normalizeSearch(filters.address);
    if (!query) { setAddressSuggestions([]); return; }
    let cancelled = false;
    const timer = window.setTimeout(() => {
      fetch(`/api/listings?mode=suggest&q=${encodeURIComponent(filters.address)}`)
        .then(response => response.ok ? response.json() : Promise.reject())
        .then(data => { if (!cancelled) setAddressSuggestions(data.items || []); })
        .catch(() => { if (!cancelled) setAddressSuggestions([]); });
    }, 160);
    return () => { cancelled = true; window.clearTimeout(timer); };
  }, [filters.address]);

  const mapShown = mapItems;
  const currentPage = Math.min(page, pageCount);
  const changePage = (nextPage: number) => {
    setPage(nextPage);
    // Keep pagination from leaving the visitor at the bottom of the results.
    document.querySelector('.listings-results-toolbar')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };
  const update = (key: keyof Filters, value: string) => {
    setFilters((current) => ({ ...current, [key]: value }));
    setPage(1);
  };

  const clearFilters = () => {
    setFilters({ type: [], status: '', beds: '', baths: '', min: '', max: '', acreage: '', city: '', county: '', address: '' });
    setAddressOpen(false);
    setTypeOpen(false);
    setMobileFiltersOpen(false);
    setMapBounds(null);
    setPage(1);
  };

  return (
    <>
      <div className="listings-searchbar">
        <div className="listings-location-search">
          <span aria-hidden="true">⌕</span>
          <input
            aria-label="Address, city, or ZIP code"
            value={filters.address || filters.city || (filters.county ? (filters.county === 'pottawatomie' ? 'Pottawatomie County, KS' : 'Shawnee County, KS') : '')}
            onFocus={() => setAddressOpen(true)}
            onChange={(e) => {
              setAddressOpen(true);
              update('address', e.target.value);
              if (filters.city || filters.county) setFilters((current) => ({ ...current, city: '', county: '' }));
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape' || e.key === 'Enter') {
                setAddressOpen(false);
                setPage(1);
              }
            }}
            placeholder="Address, city, or ZIP code"
          />
          {(filters.address || filters.city || filters.county) && (
            <button type="button" onClick={() => { update('address', ''); update('city', ''); update('county', ''); setAddressOpen(false); }} aria-label="Clear location search">
              ×
            </button>
          )}
          {addressOpen && addressSuggestions.length > 0 && (
            <div className="listings-address-suggestions" role="listbox" aria-label="Matching properties">
              {addressSuggestions.map((p) => (
                <button
                  type="button"
                  key={p.ListingId}
                  role="option"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    track('Property Search', {
                      propertyType: 'Address lookup',
                      searchMethod: 'Listings page suggestion',
                      searchCriteria: filters.address,
                      selectedListingId: p.ListingId,
                      city: p.City,
                    });
                    sendFubPropertySearch({ city: p.City, propertyType: 'Address lookup', criteria: filters.address, url: window.location.href });
                    setAddressOpen(false);
                    router.push(listingHref(p));
                  }}
                >
                  <strong>{p.StreetNumber} {p.StreetName}</strong>
                  <span>{p.City}, {p.StateOrProvince} {p.PostalCode}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          className="button button-dark listings-search-button"
          onClick={() => {
            const criteria=[filters.city,filters.address,filters.max?'max '+filters.max:'',filters.beds?'beds '+filters.beds:'',filters.baths?'baths '+filters.baths:'',filters.acreage?'acreage '+filters.acreage:''].filter(Boolean).join(' | ')||'All listings';
            track('Property Search',{propertyType:filters.type.join(',')||'Any',searchMethod:'Listings page filters',searchCriteria:criteria});
            sendFubPropertySearch({city:filters.city||filters.address||undefined,propertyType:filters.type.join(',')||'Any',maxPrice:Number(filters.max)||undefined,beds:Number(filters.beds)||undefined,baths:Number(filters.baths)||undefined,criteria,url:window.location.href});
            setAddressOpen(false);
            setPage(1);
          }}
        >
          Search
        </button>

        <button
          type="button"
          className="listings-mobile-filter-button"
          aria-label="Open filters"
          aria-expanded={mobileFiltersOpen}
          onClick={() => setMobileFiltersOpen(true)}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
            <path d="M4 6h16M7 12h10M10 18h4" />
          </svg>
          <span>Filters</span>
          {(() => {
            const count = [filters.beds, filters.baths, filters.max, filters.acreage, filters.status !== 'Active' ? filters.status : '', filters.type.length ? 'type' : ''].filter(Boolean).length;
            return count > 0 ? <em>{count}</em> : null;
          })()}
        </button>

        <div className="listings-filter-selects">
          <div className="listings-type-filter">
            <button
              type="button"
              className="listings-type-filter-button"
              aria-haspopup="listbox"
              aria-expanded={typeOpen}
              onClick={() => setTypeOpen((open) => !open)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === 'Escape') {
                  e.preventDefault();
                  setTypeOpen((open) => !open);
                }
              }}
            >
              <span>
                {filters.type.length === 0
                  ? 'Property type'
                  : filters.type.length === 1
                    ? filters.type[0]
                    : `${filters.type.length} types`}
              </span>
              <span aria-hidden="true">⌄</span>
            </button>
            {typeOpen && (
              <div className="listings-type-options" role="listbox" aria-label="Property types" aria-multiselectable="true">
                {['Residential', 'Farm', 'Land', 'Commercial'].map((type) => (
                  <label key={type}>
                    <input
                      type="checkbox"
                      checked={filters.type.includes(type)}
                      onChange={() => {
                        setFilters((current) => ({
                          ...current,
                          type: current.type.includes(type)
                            ? current.type.filter((value) => value !== type)
                            : [...current.type, type],
                        }));
                        setPage(1);
                        setTypeOpen(false);
                      }}
                    />
                    <span>{type}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          <select aria-label="Bedrooms" value={filters.beds} onChange={(e) => update('beds', e.target.value)}>
            <option value="">Beds</option>
            <option value="1">1+ beds</option>
            <option value="2">2+ beds</option>
            <option value="3">3+ beds</option>
            <option value="4">4+ beds</option>
            <option value="5">5+ beds</option>
          </select>

          <select aria-label="Bathrooms" value={filters.baths} onChange={(e) => update('baths', e.target.value)}>
            <option value="">Baths</option>
            <option value="1">1+ baths</option>
            <option value="1.5">1.5+ baths</option>
            <option value="2">2+ baths</option>
            <option value="2.5">2.5+ baths</option>
            <option value="3">3+ baths</option>
            <option value="4">4+ baths</option>
          </select>

          <select aria-label="Maximum price" value={filters.max} onChange={(e) => update('max', e.target.value)}>
            <option value="">Price</option>
            <option value="200000">Under $200k</option>
            <option value="300000">Under $300k</option>
            <option value="400000">Under $400k</option>
            <option value="500000">Under $500k</option>
            <option value="750000">Under $750k</option>
            <option value="1000000">Under $1M</option>
          </select>

          <select aria-label="Acreage" value={filters.acreage} onChange={(e) => update('acreage', e.target.value)}>
            <option value="">Acreage</option>
            <option value="0.25">¼+ acre</option>
            <option value="0.5">½+ acre</option>
            <option value="1">1+ acre</option>
            <option value="2">2+ acres</option>
            <option value="5">5+ acres</option>
            <option value="10">10+ acres</option>
            <option value="20">20+ acres</option>
            <option value="40">40+ acres</option>
          </select>

          <select aria-label="Status" value={filters.status} onChange={(e) => update('status', e.target.value)}>
            <option value="">Active &amp; Pending</option>
            <option value="Active">Active only</option>
            <option value="Pending">Pending</option>
          </select>
        </div>

        <button type="button" className="listings-clear-filter" onClick={clearFilters}>
          Clear
        </button>
      </div>

      {mobileFiltersOpen && (
        <div className="listings-mobile-filter-overlay" role="dialog" aria-modal="true" aria-label="Listing filters">
          <button type="button" className="listings-mobile-filter-backdrop" aria-label="Close filters" onClick={() => setMobileFiltersOpen(false)} />
          <div className="listings-mobile-filter-panel">
            <div className="listings-mobile-filter-header"><strong>Filters</strong><button type="button" onClick={() => setMobileFiltersOpen(false)} aria-label="Close filters">×</button></div>
            <div className="listings-mobile-filter-fields">
              <div className="listings-type-filter">
                <button type="button" className="listings-type-filter-button" aria-haspopup="listbox" aria-expanded={typeOpen} onClick={() => setTypeOpen((open) => !open)}>
                  <span>{filters.type.length === 0 ? 'Property type' : filters.type.length === 1 ? filters.type[0] : filters.type.length + ' types'}</span><span aria-hidden="true">⌄</span>
                </button>
                {typeOpen && (<div className="listings-type-options" role="listbox" aria-label="Property types" aria-multiselectable="true">
                  {['Residential', 'Farm', 'Land', 'Commercial'].map((type) => (<label key={type}><input type="checkbox" checked={filters.type.includes(type)} onChange={() => { setFilters((current) => ({ ...current, type: current.type.includes(type) ? current.type.filter((value) => value !== type) : [...current.type, type] })); setPage(1); setTypeOpen(false); }} /><span>{type}</span></label>))}
                </div>)}
              </div>
              <select aria-label="Bedrooms" value={filters.beds} onChange={(e) => update('beds', e.target.value)}><option value="">Beds</option><option value="1">1+ beds</option><option value="2">2+ beds</option><option value="3">3+ beds</option><option value="4">4+ beds</option><option value="5">5+ beds</option></select>
              <select aria-label="Bathrooms" value={filters.baths} onChange={(e) => update('baths', e.target.value)}><option value="">Baths</option><option value="1">1+ baths</option><option value="1.5">1.5+ baths</option><option value="2">2+ baths</option><option value="2.5">2+ baths</option><option value="3">3+ baths</option><option value="4">4+ baths</option></select>
              <select aria-label="Maximum price" value={filters.max} onChange={(e) => update('max', e.target.value)}><option value="">Price</option><option value="200000">Under $200k</option><option value="300000">Under $300k</option><option value="400000">Under $400k</option><option value="500000">Under $500k</option><option value="750000">Under $750k</option><option value="1000000">Under $1M</option></select>
              <select aria-label="Acreage" value={filters.acreage} onChange={(e) => update('acreage', e.target.value)}><option value="">Acreage</option><option value="0.25">¼+ acre</option><option value="0.5">½+ acre</option><option value="1">1+ acre</option><option value="2">2+ acres</option><option value="5">5+ acres</option><option value="10">10+ acres</option><option value="20">20+ acres</option><option value="40">40+ acres</option></select>
              <select aria-label="Status" value={filters.status} onChange={(e) => update('status', e.target.value)}><option value="">Active &amp; Pending</option><option value="Active">Active only</option><option value="Pending">Pending</option></select>
            </div>
            <div className="listings-mobile-filter-actions"><button type="button" className="button button-light" onClick={clearFilters}>Clear filters</button><button type="button" className="button button-dark" onClick={() => setMobileFiltersOpen(false)}>View {totalCount} {totalCount === 1 ? 'home' : 'homes'}</button></div>
          </div>
        </div>
      )}

      {totalCount > 0 ? (
        <div className="listings-search-layout">
          <div className="listings-map-column">
            <ListingMap listings={mapShown} onSearchArea={setMapBounds} fitToListings={Boolean(filters.city)} />
          </div>

          <div className="listings-results-column">
            <div className="listings-results-toolbar listings-results-toolbar-no-count">
              <label>
                <span>Sort</span>
                <select
                  aria-label="Sort listings"
                  value={sort}
                  onChange={(e) => {
                    setSort(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="newest">Newest</option>
                  <option value="price-desc">Price: high to low</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="priority">Recommended</option>
                </select>
              </label>
            </div>

            <div className="listing-grid">
              {pageItems.map((p, index) => (
                <ListingCard key={p.ListingId} p={p} priority={index < 2 && page === 1} />
              ))}
            </div>

            {pageCount > 1 && (
              <nav className="pagination" aria-label="Listings pagination">
                <button className="button button-light" disabled={currentPage === 1} onClick={() => changePage(Math.max(1, currentPage - 1))}>
                  Previous
                </button>
                <span>Page {currentPage} of {pageCount}</span>
                <button className="button button-light" disabled={currentPage === pageCount} onClick={() => changePage(Math.min(pageCount, currentPage + 1))}>
                  Next
                </button>
              </nav>
            )}
          </div>
        </div>
      ) : (
        <div className="listing-search-empty">
          <h3>No properties match those filters.</h3>
          <p>Try widening the city, price, bedroom, or property type search.</p>
          <button type="button" className="button button-light" onClick={clearFilters}>Clear filters</button>
        </div>
      )}

      {showBackToTop && (
        <button
          type="button"
          className="listings-back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          style={{
            position: 'fixed', right: '22px', bottom: '100px', zIndex: 60,
            display: 'inline-flex', alignItems: 'center', gap: '9px',
            padding: '12px 16px', border: '1px solid rgba(255,255,255,.18)',
            borderRadius: '3px', background: 'var(--navy)', color: '#fff',
            boxShadow: '0 5px 18px rgba(15,20,71,.22)', fontSize: '12px',
            fontWeight: 700, letterSpacing: '.02em', cursor: 'pointer'
          }}
        >
          <span aria-hidden="true" style={{ fontSize: '18px', lineHeight: '12px' }}>↑</span>
          Back to Top
        </button>
      )}
    </>
  );
}
