"use client";

import { MapPin, Menu } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { business, content } from "@/lib/content";

export function MobileMenu() {
  const menu = useRef<HTMLDetailsElement>(null);
  return (
    <details className="mobile-menu" ref={menu}>
      <summary><Menu aria-hidden="true" size={21} /><span>{content.common.menu}</span></summary>
      <nav aria-label={content.common.menu}>
        {content.nav.map(({ id, label }) => <a key={id} href={`#${id}`} onClick={() => { if (menu.current) menu.current.open = false; }}>{label}</a>)}
        <a href="#calculator" onClick={() => { if (menu.current) menu.current.open = false; }}>{content.common.calculate}</a>
      </nav>
    </details>
  );
}

export function ServiceMap() {
  const [show, setShow] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => { if (show) frame.current?.focus(); }, [show]);
  return show
    ? <iframe ref={frame} src={business.mapEmbed} title={content.footer.mapTitle} loading="lazy" referrerPolicy="no-referrer" />
    : <a className="map-placeholder" href={business.mapLink} onClick={(event) => {
        if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        setShow(true);
      }}><MapPin size={24} aria-hidden="true" /><span>{content.footer.map}</span></a>;
}
