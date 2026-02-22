import React from 'react';

export default function Agua({ agua, setAgua }) {
  return (
    <div className="view" style={{ textAlign: 'center' }}>
      <h2>Água</h2>
      <div className="water-circle">{agua}ml</div>
      <button className="btn-add" onClick={() => setAgua(agua + 250)}>+250ml</button>
      <button onClick={() => setAgua(0)} style={{marginTop:'10px', color:'red', background:'none', border:'none'}}>Zerar</button>
    </div>
  );
}