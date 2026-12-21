import React, {useMemo,useState} from 'react';
import Header from './components/Header.jsx';
import {Capacity, RegistrationButton} from './components/EventCard.jsx';
import Modal from './components/Modal.jsx';
import Icon from './components/Icon.jsx';
import Home from './pages/Home.jsx';
import Events from './pages/Events.jsx';
import Schedule from './pages/Schedule.jsx';
import MyEvents from './pages/MyEvents.jsx';
import Help from './pages/Help.jsx';
import {events,formatDate} from './events.js';

// Samo frontend demo: nema stvarne autentikacije ni servera.
function readJoins(){try {const saved=JSON.parse(localStorage.getItem('susd-demo-joins')||'[]');return Array.isArray(saved)?events.filter(e=>e.registered<e.capacity&&saved.includes(e.id)).map(e=>e.id):[];} catch{return [];}}
export default function App(){
  const [page,setPage]=useState('home');
  const [visit,setVisit]=useState(0); // novi klik na tab poništava filtre
  const [joined,setJoined]=useState(readJoins);
  const [user,setUser]=useState(null);
  const [modal,setModal]=useState(null);
  const [notice,setNotice]=useState('');
  const current=useMemo(()=>events.map(e=>({...e,registered:e.registered+(joined.includes(e.id)?1:0)})),[joined]);
  const selected=modal?.type==='details'?current.find(e=>e.id===modal.id):null;
  function navigate(next){setPage(next);setVisit(v=>v+1);setNotice('');window.scrollTo({top:0,behavior:'smooth'});}
  function saveJoins(next){setJoined(next);try{localStorage.setItem('susd-demo-joins',JSON.stringify(next));}catch{/* demo ostaje aktivan u memoriji */}}
  function join(id){const e=current.find(e=>e.id===id);if(!e||joined.includes(id)||e.registered>=e.capacity)return;saveJoins([...joined,id]);setModal(null);setNotice(`Uspješno si se prijavio/la na: ${e.title}.`);}
  function cancel(id){setModal(null);saveJoins(joined.filter(x=>x!==id));setNotice('Prijava je otkazana.');}
  function authSubmit(e){e.preventDefault();const form=new FormData(e.currentTarget);setUser({name:form.get('name')||String(form.get('email')).split('@')[0]});setModal(null);setNotice('Demonstracijska prijava je uspješna. Nije korišten backend.');}
  const openDetails=id=>setModal({type:'details',id});
  const noticeBar=notice&&<div className="notice" role="status">{notice}<button className="icon-button" onClick={()=>setNotice('')} aria-label="Zatvori obavijest"><Icon name="close"/></button></div>;
  const pageProps={notice:noticeBar,events:current,joined,onJoin:join,onCancel:cancel,onDetails:openDetails,onShowAll:()=>navigate('events')};
  return <><Header page={page} navigate={navigate} user={user} openAuth={type=>setModal({type})} logout={()=>{setUser(null);setNotice('Odjavljen/a si iz demonstracijskog profila.');}}/>
    <main className="container main">
      {page==='home'&&<Home key={visit} {...pageProps}/>}
      {page==='events'&&<Events key={visit} {...pageProps}/>}
      {page==='schedule'&&<Schedule notice={noticeBar} events={current} onEventDetails={openDetails}/>}
      {page==='mine'&&<MyEvents {...pageProps}/>}
      {page==='help'&&<>{noticeBar}<Help/></>}
    </main>
    <footer className="container footer"><span>SUSD • Sustav za upravljanje sportskim događajima</span><button className="text-button" onClick={()=>navigate('help')}>Kontakt / Pomoć</button></footer>
    {selected&&<Modal title={selected.title} onClose={()=>setModal(null)}><div className="modal-art"><img src={`${import.meta.env.BASE_URL}art/${selected.art}.svg`} alt=""/></div><p>{selected.description}</p><div className="event-meta"><Icon name="calendar"/>{formatDate(selected.date)}</div><div className="event-meta"><Icon name="pin"/>{selected.location}</div><Capacity event={selected}/><RegistrationButton event={selected} joined={joined.includes(selected.id)} onJoin={join} onCancel={cancel}/></Modal>}
    {(modal?.type==='login'||modal?.type==='register')&&<Modal title={modal.type==='login'?'Prijava':'Registracija'} onClose={()=>setModal(null)}><p className="demo-note">Ovo je demonstracija sučelja. Unesi izmišljene podatke; lozinka se ne sprema niti šalje.</p><form className="auth-form" onSubmit={authSubmit}>{modal.type==='register'&&<label>Ime i prezime<input name="name" required placeholder="Ivan Horvat"/></label>}<label>E-mail<input type="email" name="email" required placeholder="ime@example.com"/></label><label>Lozinka<input type="password" name="password" minLength={6} required placeholder="Najmanje 6 znakova"/></label><button className="button primary wide" type="submit">{modal.type==='login'?'Prijavi se (demo)':'Registriraj se (demo)'}</button></form><button className="text-button details wide" onClick={()=>setModal({type:modal.type==='login'?'register':'login'})}>{modal.type==='login'?'Nemaš račun? Registriraj se':'Već imaš račun? Prijavi se'}</button></Modal>}
  </>;
}
