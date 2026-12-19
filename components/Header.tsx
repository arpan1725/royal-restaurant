'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Crown, Phone } from 'lucide-react';
const links = [['Home','/'],['About','/about'],['Menu','/menu'],['Gallery','/gallery'],['Reservation','/reservation'],['Contact','/contact']];
export default function Header(){
 const [open,setOpen]=useState(false);
 return <header className="site-header"><div className="nav-wrap"><Link href="/" className="brand" onClick={()=>setOpen(false)}><span className="brand-mark"><Crown size={19}/></span><span>ROYAL<span className="gold">.</span><small>RESTAURANT</small></span></Link><button className="menu-toggle" aria-label="Toggle navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><nav className={open?'nav-links show':'nav-links'}>{links.map(([label,url])=><Link key={url} href={url} onClick={()=>setOpen(false)}>{label}</Link>)}<Link className="nav-book" href="/reservation" onClick={()=>setOpen(false)}>Book a Table <span>↗</span></Link></nav></div></header>
}
