import React, { useEffect, useState } from 'react';
import { ShieldCheck, MapPin, Phone, Users, Plus, Trash2, Navigation, Heart, AlertTriangle, X } from 'lucide-react';

const KEY = 'safeher.contacts.v1';

export default function Dashboard() {
  const [contacts, setContacts] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; }
  });
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [showSos, setShowSos] = useState(false);
  const [location, setLocation] = useState('Location not shared yet');
  const [notice, setNotice] = useState('');

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(contacts)); }, [contacts]);

  function addContact(e) {
    e.preventDefault();
    if (!name.trim() || !/^[+0-9() -]{7,20}$/.test(phone.trim())) {
      setNotice('Enter a name and a valid phone number.'); return;
    }
    setContacts([...contacts, { id: crypto.randomUUID(), name: name.trim(), phone: phone.trim() }]);
    setName(''); setPhone(''); setNotice('Trusted contact saved on this device.');
  }
  function shareLocation() {
    if (!navigator.geolocation) { setNotice('Location is not supported by this browser.'); return; }
    setLocation('Requesting permissionâ€¦');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => setLocation(`${coords.latitude.toFixed(5)}, ${coords.longitude.toFixed(5)}`),
      () => { setLocation('Location permission unavailable'); setNotice('Allow location access in your browser settings.'); },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  return <main className="shell">
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-icon"><ShieldCheck size={21}/></span><span>safeher</span></a>
      <span className="status"><span className="dot"/> Personal safety companion</span>
    </header>

    <section className="welcome">
      <p className="eyebrow">YOUR SAFETY MATTERS</p>
      <h1>A little more safety.<br/><span>Every step of the way.</span></h1>
      <p className="sub">Your trusted contacts and essential safety tools, together in one place.</p>
    </section>

    <section className="sos-panel">
      <div className="sos-copy">
        <span className="sos-label"><AlertTriangle size={15}/> EMERGENCY ASSISTANCE</span>
        <h2>Need help right now?</h2>
        <p>Use the emergency shortcut or contact local emergency services directly.</p>
      </div>
      <button className="sos-button" onClick={() => setShowSos(true)}><span className="sos-pulse"/>SOS</button>
    </section>

    <div className="grid">
      <section className="card">
        <div className="card-heading"><div className="heading-icon"><Users size={19}/></div><div><h3>Trusted contacts</h3><p>People you choose to reach out to</p></div></div>
        <form className="contact-form" onSubmit={addContact}>
          <label>Name<input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Mom" maxLength={50}/></label>
          <label>Phone number<input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91 98765 43210" inputMode="tel" maxLength={20}/></label>
          <button className="primary-button" type="submit"><Plus size={17}/> Add contact</button>
        </form>
        <div className="contact-list">
          {contacts.length === 0 ? <div className="empty"><Users size={23}/><span>No contacts added yet.</span><small>Add someone you trust above.</small></div> :
            contacts.map(c=><div className="contact" key={c.id}><div className="avatar">{c.name.slice(0,1).toUpperCase()}</div><div className="contact-info"><b>{c.name}</b><span>{c.phone}</span></div><button className="icon-button" aria-label={`Remove ${c.name}`} onClick={()=>setContacts(contacts.filter(x=>x.id!==c.id))}><Trash2 size={17}/></button></div>)}
        </div>
      </section>

      <div className="side-stack">
        <section className="card location-card">
          <div className="card-heading"><div className="heading-icon"><MapPin size={19}/></div><div><h3>My location</h3><p>Only retrieved when you request it</p></div></div>
          <div className="location-value"><Navigation size={17}/><span>{location}</span></div>
          <button className="secondary-button" onClick={shareLocation}>Share my location</button>
          <small className="muted">Your browser will ask for permission. This prototype does not transmit or save your coordinates.</small>
        </section>
        <section className="helpline-card">
          <div className="helpline-top"><div><p>INDIA EMERGENCY NUMBER</p><h3>112</h3></div><div className="phone-icon"><Phone size={21}/></div></div>
          <p>For immediate emergency assistance in India.</p>
          <a className="call-button" href="tel:112"><Phone size={17}/> Call 112</a>
        </section>
        <div className="privacy-note"><Heart size={16}/><span>Your privacy matters. Your contacts stay in this browser on this device.</span></div>
      </div>
    </div>

    {notice && <div className="toast" role="status">{notice}<button onClick={()=>setNotice('')} aria-label="Dismiss"><X size={16}/></button></div>}
    {showSos && <div className="modal-backdrop" role="presentation" onClick={()=>setShowSos(false)}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={e=>e.stopPropagation()}>
      <button className="modal-close" onClick={()=>setShowSos(false)} aria-label="Close"><X/></button>
      <div className="modal-symbol"><AlertTriangle size={26}/></div><h2 id="modal-title">SOS demo</h2>
      <p>This is a prototype. It will <b>not</b> send an alert, call anyone, or share your location.</p>
      <p className="modal-tip">If you are in immediate danger in India, call <b>112</b> now.</p>
      <div className="modal-actions"><button className="secondary-button" onClick={()=>setShowSos(false)}>Go back</button><a className="primary-button" href="tel:112"><Phone size={17}/> Call 112</a></div>
    </section></div>}
    <footer>SafeHer Â· Built with care Â· Prototype v1.0</footer>
  </main>;
}

