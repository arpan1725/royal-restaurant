import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsApp from '@/components/WhatsApp';
export const metadata: Metadata={title:'Royal Restaurant | Experience the Taste of Royalty',description:'Discover exceptional Indian cuisine, signature biryani and warm hospitality at Royal Restaurant.',keywords:['Royal Restaurant','Indian restaurant','Kolkata dining','fine dining','biryani']};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Header/><main>{children}</main><Footer/><WhatsApp/></body></html>}
