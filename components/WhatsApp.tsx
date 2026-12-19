'use client';
import { MessageCircle } from 'lucide-react';
export default function WhatsApp(){const number=process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||'919876543210';return <a className="whatsapp" href={`https://wa.me/${number}?text=${encodeURIComponent('Hello Royal Restaurant, I would like to know more.')}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle/></a>}
