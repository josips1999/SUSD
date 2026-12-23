import React from 'react';

export default function RefereeCard({onEnterResult}) {
  return <section className="rr-referee"><h3>Sudiš danas?</h3><p>Upis je otvoren samo sucu dodijeljenom utakmici.</p><button className="button rr-lime" onClick={onEnterResult}>Unesi rezultat</button></section>;
}
