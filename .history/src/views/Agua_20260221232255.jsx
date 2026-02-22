import React from 'react';
import { Droplets, RotateCcw, Plus } from 'lucide-react';

export default function Agua({ agua, setAgua }) {
  return (
    <div className="view" style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '60vh', // Força a tela a ser mais alta
      gap: '20px' 
    }}>
      <div style={{ textAlign: 'center' }}>
        <h2 style={{ margin: 0, color: '#007bff', display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'center' }}>
          <Droplets size={28} /> Hidratação
        </h2>
        <p style={{ color: '#888', marginTop: '5px' }}>Meta diária sugerida: 3000ml</p>
      </div>

      <div className="water-circle">
        <span style={{ fontSize: '14px', color: '#888', fontWeight: 'normal' }}>Total</span>
        {agua}
        <span style={{ fontSize: '16px' }}>ml</span>
      </div>

      <div style={{ width: '100%', maxWidth: '300px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <button className="btn-add" onClick={() => setAgua(agua + 250)}>
          <Plus size={20} style={{ marginRight: '8px' }} /> Adicionar 250ml
        </button>

        <button 
          onClick={() => setAgua(0)} 
          style={{
            background: 'none',
            border: 'none',
            color: '#ff4d4d',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            cursor: 'pointer',
            padding: '10px',
            fontWeight: '600'
          }}
        >
          <RotateCcw size={16} /> Zerar Contador
        </button>
      </div>
    </div>
  );
}