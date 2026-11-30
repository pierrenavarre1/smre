"use client";

import { CalendarDays, GraduationCap, Hammer, Home, MapPinned, Store, Trees, Zap } from "lucide-react";

type Area = { name: string; id: string; desc: string };
type ResourceLink = [string, string, string, string];
type ResourceGroup = { id: string; title: string; intro: string; links: ResourceLink[] };

export function ResourceDirectory({ areas, groups }: { areas: Area[]; groups: ResourceGroup[] }) {
  return (
    <>
      <nav className="area-shortcuts" aria-label="Jump to resource categories">
        {areas.map(area => <a className="area-shortcut" href={`#desktop-${area.id}`} key={area.id}>{area.name}<small>{area.desc}</small></a>)}
      </nav>
      <nav className="mobile-resource-categories" aria-label="Jump to resource lists">
        {areas.map((area, index) => {
          const icons = [Home, Zap, Hammer, CalendarDays, GraduationCap, Trees, Store, MapPinned];
          const labels = ["Property", "Utilities", "Contractors", "Events", "Schools", "Community", "Services", "Kansas"];
          const Icon = icons[index];
          return <a className="mobile-resource-category" href={`#${area.id}`} key={area.id} onClick={(event) => {
            event.preventDefault();
            const target = document.getElementById(area.id);
            if (target instanceof HTMLDetailsElement) target.open = true;
            target?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}><Icon className="mobile-resource-category-icon" size={24} strokeWidth={1.8} aria-hidden="true" /><strong>{labels[index]}</strong></a>;
        })}
      </nav>
      <div className="desktop-resource-sections">
        {groups.map(group => (
          <section className="resource-section" id={`desktop-${group.id}`} key={group.id}>
            <div className="resource-section-heading"><h2>{group.title}</h2><p>{group.intro}</p></div>
            <div className="resource-list">
              {group.links.map(([label,url,description,area]) => <a className="resource-row" href={url} target="_blank" rel="noopener noreferrer" key={label}><span className="resource-row-main"><strong>{label}<span aria-hidden="true"> ↗</span></strong><small>{description}</small></span><span className="resource-row-area">{area}</span></a>)}
            </div>
          </section>
        ))}
      </div>
      <div className="mobile-resource-sections">
        {groups.map(group => (
          <details className="mobile-resource-section" id={group.id} key={group.id} onToggle={(event) => {
            if (!event.currentTarget.open) return;
            const parent = event.currentTarget.parentElement;
            parent?.querySelectorAll<HTMLDetailsElement>(".mobile-resource-section").forEach(section => {
              if (section !== event.currentTarget) section.open = false;
            });
          }}>
            <summary><span>{group.title}</span><small>{group.links.length} resources</small></summary>
            <p className="mobile-resource-intro">{group.intro}</p>
            <div className="mobile-resource-list">
              {group.links.map(([label,url,description,area]) => <a className="mobile-resource-item" href={url} target="_blank" rel="noopener noreferrer" key={label}><span className="mobile-resource-item-name">{label}<span aria-hidden="true"> ↗</span></span><span className="mobile-resource-item-description">{description}</span><span className="mobile-resource-item-area">{area}</span></a>)}
            </div>
          </details>
        ))}
      </div>
    </>
  );
}
