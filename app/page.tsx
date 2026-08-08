'use client'

import { useMemo, useState } from 'react'
import { ArrowRight, ChevronDown, Menu, Search, ShoppingBag, SlidersHorizontal, X } from 'lucide-react'

const products = [
  { id: 1, name: 'Blue Bahia Quartzite', category: 'Slabs', price: '$285 / sq ft', tag: 'Limited', tone: 'blue', image: '/mineral-hero.png' },
  { id: 2, name: 'Charcoal Basalt Set', category: 'Stone sets', price: '$640', tag: 'New arrival', tone: 'charcoal', image: '/mineral-hero.png' },
  { id: 3, name: 'Verde Coast Fragment', category: 'Specimens', price: '$180', tag: 'Field selected', tone: 'green', image: '/mineral-hero.png' },
]

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartCount, setCartCount] = useState(0)
  const [filter, setFilter] = useState('All pieces')
  const visibleProducts = useMemo(() => filter === 'All pieces' ? products : products.filter((product) => product.category === filter), [filter])

  return (
    <main className="storefront">
      <div className="announcement">Worldwide freight coordination available for trade partners <ArrowRight size={14} /></div>
      <header className="store-header">
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X /> : <Menu />}</button>
        <a className="logo" href="#top" aria-label="Blue Bay Minerals home"><span>BB</span><strong>BLUE BAY<br />MINERALS</strong></a>
        <nav className={menuOpen ? 'store-nav open' : 'store-nav'}><a href="#collection" onClick={() => setMenuOpen(false)}>Collection</a><a href="#approach" onClick={() => setMenuOpen(false)}>Our approach</a><a href="#trade" onClick={() => setMenuOpen(false)}>Trade desk</a></nav>
        <div className="header-actions"><button aria-label="Search"><Search /></button><a href="#account" aria-label="Account">Account</a><button className="cart-button" onClick={() => setCartCount(cartCount + 1)} aria-label="Shopping bag"><ShoppingBag /><span>{cartCount}</span></button></div>
      </header>

      <section id="top" className="store-hero">
        <div className="hero-copy-store"><p className="kicker">EARTH / ELEMENT / ORIGIN</p><h1>Stone with<br /><em>a point of view.</em></h1><p className="hero-lede">Rare mineral surfaces and considered objects, sourced directly from the landscapes that made them.</p><a className="text-link" href="#collection">Explore the collection <ArrowRight size={16} /></a></div>
        <div className="hero-image"><img src="/mineral-hero.png" alt="Blue-green mineral slabs and geological specimens" /><div className="image-caption"><span>01 / 03</span><span>Kerala coast, India</span></div></div>
      </section>

      <section id="collection" className="collection-section"><div className="section-heading"><div><p className="kicker">THE CURRENT EDIT</p><h2>Selected <em>matter.</em></h2></div><p>Every piece is inspected for tone, structure and provenance. The irregularities are the signature.</p></div><div className="collection-toolbar"><div className="filter-list">{['All pieces', 'Slabs', 'Stone sets', 'Specimens'].map((item) => <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div><button className="filter-button"><SlidersHorizontal size={15} /> Filter <ChevronDown size={15} /></button></div><div className="product-grid">{visibleProducts.map((product) => <article className={`product-card ${product.tone}`} key={product.id}><div className="product-image"><img src={product.image} alt={`${product.name} mineral product`} /><span>{product.tag}</span><button onClick={() => setCartCount(cartCount + 1)} aria-label={`Add ${product.name} to bag`}><ShoppingBag /></button></div><div className="product-meta"><div><p>{product.category}</p><h3>{product.name}</h3></div><strong>{product.price}</strong></div></article>)}</div></section>

      <section id="approach" className="approach-section"><div className="approach-image"><img src="/mineral-hero.png" alt="Close detail of mineral texture" /></div><div className="approach-copy"><p className="kicker">A CLOSER LOOK</p><h2>From a place<br />worth <em>knowing.</em></h2><p>Blue Bay Minerals works at the intersection of geology, architecture and collecting. We travel close to the source, build relationships with quarry teams and bring forward material with a clear sense of origin.</p><a className="text-link" href="#trade">Read our approach <ArrowRight size={16} /></a></div></section>

      <section id="trade" className="trade-section"><div><p className="kicker">FOR ARCHITECTS / DESIGNERS / COLLECTORS</p><h2>Make room<br />for <em>the rare.</em></h2></div><div className="trade-card"><p>Need a larger quantity, custom cut or a material not listed here?</p><a className="button-dark" href="mailto:trade@bluebayminerals.com">Open the trade desk <ArrowRight size={16} /></a></div></section>
      <footer><a className="logo" href="#top"><span>BB</span><strong>BLUE BAY<br />MINERALS</strong></a><p>Materials with a sense of place.</p><div><a href="#collection">Collection</a><a href="mailto:hello@bluebayminerals.com">Contact</a><a href="#account">Account</a></div></footer>
    </main>
  )
}
