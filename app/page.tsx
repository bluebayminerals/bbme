'use client'

import { useEffect, useRef, useState } from 'react'
import { Camera, LocateFixed, Plane, ShieldCheck } from 'lucide-react'

const categories = [
  { name: 'All places', color: '#f4f4f5' },
  { name: 'Retail & commerce', color: '#ff375f' },
  { name: 'Food & hospitality', color: '#ffb800' },
  { name: 'Health & care', color: '#34c759' },
  { name: 'Industry & logistics', color: '#5ac8fa' },
]
const places = [
  { name: 'Kochi Water Metro', type: 'Industry & logistics', city: 'Kochi', lat: 9.967, lng: 76.268, note: 'Connected mobility corridor' },
  { name: 'Lulu Mall', type: 'Retail & commerce', city: 'Edappally', lat: 10.026, lng: 76.308, note: 'Regional commerce landmark' },
  { name: 'Fort Kochi', type: 'Food & hospitality', city: 'Fort Kochi', lat: 9.965, lng: 76.242, note: 'Cultural and visitor district' },
  { name: 'Aster Medcity', type: 'Health & care', city: 'Cheranalloor', lat: 10.039, lng: 76.277, note: 'Advanced healthcare campus' },
]
const colorFor = (type: string) => categories.find((item) => item.name === type)?.color ?? '#f4f4f5'
declare global { interface Window { google?: any } }

export default function Home() {
  const mapRef = useRef<HTMLDivElement>(null)
  const [activeCategory, setActiveCategory] = useState('All places')
  const [selected, setSelected] = useState(places[0])
  const [mapReady, setMapReady] = useState(false)
  const [locationReady, setLocationReady] = useState(false)
  const [cameraReady, setCameraReady] = useState(false)
  const visiblePlaces = activeCategory === 'All places' ? places : places.filter((place) => place.type === activeCategory)
  const requestLocation = () => navigator.geolocation?.getCurrentPosition(() => setLocationReady(true))
  const requestCamera = async () => { try { await navigator.mediaDevices.getUserMedia({ video: true }); setCameraReady(true) } catch { setCameraReady(false) } }

  useEffect(() => {
    const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
    if (!key || !mapRef.current) return
    const script = document.createElement('script')
    script.src = `https://maps.googleapis.com/maps/api/js?key=${key}`
    script.async = true
    script.onload = () => {
      if (!window.google || !mapRef.current) return
      const map = new window.google.maps.Map(mapRef.current, { center: { lat: 9.98, lng: 76.27 }, zoom: 11, disableDefaultUI: true, styles: [{ featureType: 'all', elementType: 'labels.text.fill', stylers: [{ color: '#6e7785' }] }, { featureType: 'water', stylers: [{ color: '#dcecf2' }] }, { featureType: 'landscape', stylers: [{ color: '#f5f7f8' }] }] })
      visiblePlaces.forEach((place) => new window.google.maps.Marker({ map, position: { lat: place.lat, lng: place.lng }, title: place.name, icon: { path: window.google.maps.SymbolPath.CIRCLE, scale: 8, fillColor: colorFor(place.type), fillOpacity: 1, strokeColor: '#ffffff', strokeWeight: 3 } }))
      setMapReady(true)
    }
    document.head.appendChild(script)
    return () => script.remove()
  }, [visiblePlaces])

  return (
    <main className="min-h-screen bg-background text-foreground">
      <nav className="topbar"><div className="brand-mark">N</div><span className="brand-name">NORTHSTAR</span><div className="nav-links"><a href="#explore">Explore</a><a href="#method">Method</a><a href="#access">Access</a></div><div className="nav-actions"><button onClick={requestLocation} className="icon-pill" aria-label="Use location"><LocateFixed size={14} />{locationReady ? 'Located' : 'Location'}</button><button onClick={requestCamera} className="icon-pill" aria-label="Enable camera"><Camera size={14} />{cameraReady ? 'Ready' : 'Camera'}</button><a href="#access" className="nav-pill">Sign in <span>↗</span></a></div></nav>
      <section className="hero"><p className="eyebrow">K E R A L A · I N D I A</p><h1>See what&apos;s<br /><em>moving.</em></h1><p className="hero-copy">A living map of the places, people and possibilities shaping Kerala — captured from the ground and above.</p><a href="#explore" className="scroll-cue">Scroll to explore <span>↓</span></a></section>
      <section id="explore" className="explore-section"><div className="section-intro"><div><p className="eyebrow">01 / THE LIVING MAP</p><h2>Explore<br /><em>the signal.</em></h2></div><p className="section-copy">Every business tells a story. We bring those stories into focus with field intelligence, aerial surveys and a shared geographic language.</p></div>
        <div className="map-shell"><div className="map-toolbar"><span className="status-dot" />{mapReady ? 'Live Google Maps' : 'Kerala field view'}<span className="toolbar-divider" /><span>9.98° N&nbsp;&nbsp;76.27° E</span><button aria-label="Map layers">⌘ Layers</button></div><div ref={mapRef} className="map-canvas" />{!mapReady && <div className="fallback-map"><div className="route-line route-one" /><div className="route-line route-two" /><div className="water-shape" /><div className="map-label label-kochi">KOCHI</div><div className="map-label label-alappuzha">ALAPPUZHA</div>{visiblePlaces.map((place, index) => <button key={place.name} className={`map-pin pin-${index}`} style={{ '--pin': colorFor(place.type) } as React.CSSProperties} onClick={() => setSelected(place)} aria-label={`Select ${place.name}`}><span /></button>)}</div>}<div className="map-overlay"><div className="map-overlay-label">{mapReady ? 'LIVE VIEW' : 'FIELD PREVIEW'}<strong>Greater Kochi</strong></div><div className="map-zoom"><button>+</button><button>−</button></div></div></div>
        <div className="map-controls"><div className="category-list">{categories.map((category) => <button key={category.name} className={activeCategory === category.name ? 'category active' : 'category'} onClick={() => setActiveCategory(category.name)}><span className="category-dot" style={{ backgroundColor: category.color }} />{category.name}<small>{category.name === 'All places' ? places.length : places.filter((p) => p.type === category.name).length}</small></button>)}</div><div className="selected-place"><p className="eyebrow">SELECTED PLACE</p><h3>{selected.name}</h3><p>{selected.note} · {selected.city}</p><button>View intelligence <span>↗</span></button></div></div></section>
      <section className="drone-strip"><div><p className="eyebrow">FIELD CAPTURE / ACTIVE</p><h2>Ground truth,<br /><em>from above.</em></h2></div><div className="drone-status"><Plane size={22} /><div><strong>Drone survey ready</strong><p>Route, parcel and infrastructure capture</p></div><span className="status-dot" /></div></section><section id="method" className="method-section"><p className="eyebrow">02 / ABOVE & BELOW</p><div className="method-grid"><div><h2>One map.<br /><em>More perspective.</em></h2></div><div className="method-card"><span className="method-number">01</span><h3>People in the field</h3><p>Ground truth, local context and human detail. Our teams build the layer that satellites cannot.</p></div><div className="method-card"><span className="method-number">02</span><h3>Eyes in the sky</h3><p>Drone-led capture turns routes, parcels and places into a precise, current picture.</p></div></div></section>
      <section id="access" className="access-section"><div><p className="eyebrow">03 / PRIVATE ACCESS</p><h2>Keep your<br /><em>view close.</em></h2></div><div className="login-grid"><button>Continue with Google</button><button>Continue with Apple</button><button>Continue with GitHub</button><button>Continue with mobile number</button><small><ShieldCheck size={13} /> Secure access for field teams</small></div></section><footer id="contact"><div className="brand-mark">N</div><p>Northstar field intelligence<br />for a changing Kerala.</p><span>© 2026 Northstar</span></footer>
    </main>
  )
}
