import Link from 'next/link';
import Layout from '../../components/Layout';

// Access overview only. There is no client-side role gate: partner/VIP
// material must never ship in the public bundle behind a localStorage flag,
// because anyone can set that flag. Real protected content needs server auth.
export default function Lounge() {
  return <Layout title="Partner & VIP Access | Africa Unveiled"><section className="section"><p className="eyebrow">Access Layer</p><h1>Partner & VIP Lounge</h1><p>Partner briefings, VIP convenings, and accredited programming are shared directly with approved delegates.</p><p><Link href="/access/login">Request partner or VIP access</Link></p></section></Layout>;
}
