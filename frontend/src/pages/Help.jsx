import React from 'react';
import Icon from '../components/Icon.jsx';
import './Help.css';

const email = import.meta.env.VITE_CONTACT_EMAIL?.trim() || '';
const questions = [
  ['Kako se prijaviti na turnir?', 'Otvori Događaje, odaberi turnir sa slobodnim mjestima i klikni „Prijavi se”. Prijavu možeš provjeriti u odjeljku „Moje prijave”.'],
  ['Kako otkazati prijavu?', 'U odjeljku „Moje prijave” odaberi „Odjavi se s događaja”. Mjesto se odmah oslobađa.'],
  ['Što ako je turnir popunjen?', 'Provjeri broj slobodnih mjesta kasnije. Kad se netko odjavi, prijave se ponovno otvaraju.'],
  ['Gdje mogu pronaći datum i lokaciju?', 'Na kartici turnira klikni „Detalji događaja” za datum, lokaciju i opis turnira.'],
  ['Zašto ne vidim prijave na drugom uređaju?', 'U ovoj demo verziji prijave se čuvaju u pregledniku u kojem si se prijavio/la na događaj.']
];

export default function Help() {
  function prepareEmail(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(data.get('subject').trim());
    const body = encodeURIComponent(data.get('message').trim());
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return <section className="help" aria-labelledby="help-title">
    <h1 id="help-title">Kontakt / Pomoć</h1>
    <div className="help-grid">
      <section>
        <h2>Česta pitanja</h2>
        {questions.map(([question, answer]) =>
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        )}
      </section>
      <form onSubmit={prepareEmail}>
        <h2>Kontaktiraj organizatora</h2>
        <p>Otvori nacrt u svojoj aplikaciji za e-poštu. {email
          ? <>Poruku zatim pošalji na <strong>{email}</strong>.</>
          : 'Adresa organizatora još nije postavljena. Prije slanja upiši primatelja u nacrtu.'}</p>
        <label>Predmet<input name="subject" required pattern=".*\S.*" maxLength={100} placeholder="Npr. Raspored utakmica"/></label>
        <label>Poruka<textarea name="message" rows={5} required maxLength={1000} placeholder="Napiši pitanje i navedi naziv turnira…"/></label>
        <button className="button primary" type="submit">Otvori nacrt e-pošte <Icon name="arrow"/></button>
      </form>
    </div>
  </section>;
}
