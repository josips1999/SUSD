import React, { useEffect, useRef } from 'react';
import Icon from './Icon.jsx';
export default function Modal({title, onClose, children}) {
  const ref = useRef(null);
  useEffect(()=>{const dialog=ref.current; dialog.showModal(); return ()=>{if(dialog.open)dialog.close();};},[]);
  return <dialog ref={ref} className="modal" aria-labelledby="modal-title" onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===e.currentTarget)onClose();}}><div className="modal-content"><div className="modal-header"><h2 id="modal-title">{title}</h2><button className="icon-button" onClick={onClose} aria-label="Zatvori"><Icon name="close" size={22}/></button></div>{children}</div></dialog>;
}
