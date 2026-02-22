import React from 'react';
import { Droplets, RotateCcw, Plus } from 'lucide-react';

export default function Agua({ agua, setAgua }) {
  const meta = 3000;

  return (
    /* A view agora força o preenchimento total para o centro funcionar */
    <div className="view" style={{ 
      width: '100%', 
      display: 'block',
      textAlign: 'center' 
    }}>
      
      {/* O grupo-container aqui usa margin: 0 auto para centralizar no braço */}
      <div className="grupo-container" style={{ 
        width: '95%', 
        maxWidth: '400px', 
        margin: '0 auto', 
        display: 'inline-block', /* Permite que o textAlign do pai funcione */
        textAlign: 'left'        /* Volta o texto interno ao normal */
      }}>
        
        <div style={{ textAlign: 'center', marginBottom: '10px' }}>
          <h2 style={{ 
            color: '#007bff', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '10px', 
            justifyContent: 'center',
            margin: '0' 
          }}>
            <Droplets size={28} /> Hidratação
          </h2>
          <p style={{ color: '#888', margin: '5px 0' }}>Meta: {meta}ml</p>
        </div>

        {/* Círculo centralizado com margin: auto */}
        <div className="water-circle" style={{ margin: '30px auto' }}>
          <span style={{ fontSize: '14px', color: '#888', fontWeight: 'normal' }}>Total</span>
          {agua}
          <span style={{ fontSize: '16px' }}>ml</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', width: '100%' }}>
          <button className="btn-add" onClick={() => setAgua(agua + 250)}>
            <Plus size={20} style={{ marginRight: '8px' }} /> Adicionar 250ml
          </button>

          <button 
            onClick={() => setAgua(0)} 
            style={{
              background: 'transparent',
              border: '1px solid #ff4d4d',
              color: '#ff4d4d',
              borderRadius: '12px',
              padding: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              cursor: 'pointer',
              fontWeight: 'bold',
              width: '100%'
            }}
          >
            <RotateCcw size={16} /> Zerar Contador
          </button>
        </div>
      </div>
    </div>
  );
}