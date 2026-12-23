import React from 'react';
export default function Header({page, navigate, user, openAuth, logout}) {
  return <header className="header"><div className="container header-inner">
    <button className="brand" onClick={()=>navigate('home')} aria-label="SUSD – početna">
      <span className="logo"><svg viewBox="0 0 44 44" aria-hidden="true"><path d="M10 28 20 12 27 24 34 15" fill="none" stroke="#C7F36B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
      <strong>SUSD</strong><small>SPORTSKI DOGAĐAJI</small>
    </button>
    <nav aria-label="Glavna navigacija">{[['home','Početna'],['events','Događaji'],['schedule','Raspored i rezultati'],['mine','Moje prijave'],['help','Pomoć']].map(([key,label])=><button key={key} className={page===key?'nav-link active':'nav-link'} aria-current={page===key?'page':undefined} onClick={()=>navigate(key)}>{label}</button>)}</nav>
    <div className="auth-actions">{user?<><span className="user-name">{user.name}</span><button className="button primary" onClick={logout}>Odjava</button></>:<><button className="text-button login" onClick={()=>openAuth('login')}>Prijava</button><button className="button primary register" onClick={()=>openAuth('register')}>Registracija</button></>}</div>
  </div></header>;
}
