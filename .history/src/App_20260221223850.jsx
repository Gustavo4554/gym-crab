import React, { useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import Treino from './views/Treino';
import Progressao from './views/Progressao';
import Agua from './views/Agua';
import './App.css';

function App() {
  const [abaAtiva, setAbaAtiva] = useState('treino');

  // Dados centrais que serão passados para as views
  const [exercicios, setExercicios] = useLocalStorage('meu_treino_dados', [
    { id: 1, nome: 'Supino Reto', feito: false },
    { id: 2, nome: 'Agachamento', feito: false },
    { id: 3, nome: 'Puxada Costa', feito: false }
  ]);
  const [cargas, setCargas] = useLocalStorage('minhas_cargas', { 1: 0, 2: 0, 3: 0 });
  const [agua, setAgua] = useLocalStorage('quantidade_agua', 0);

  return (
    <div className="app-container">
      <header className="header">
        <h1>MyTraining ⚡</h1>
      </header>

      <main className="content">
        {abaAtiva === 'treino' && <Treino exercicios={exercicios} setExercicios={setExercicios} />}
        {abaAtiva === 'cargas' && <Progressao exercicios={exercicios} cargas={cargas} setCargas={setCargas} />}
        {abaAtiva === 'agua' && <Agua agua={agua} setAgua={setAgua} />}
      </main>

      <nav className="tab-bar">
        <button onClick={() => setAbaAtiva('treino')} className={abaAtiva === 'treino' ? 'active' : ''}>Treino</button>
        <button onClick={() => setAbaAtiva('cargas')} className={abaAtiva === 'cargas' ? 'active' : ''}>Cargas</button>
        <button onClick={() => setAbaAtiva('agua')} className={abaAtiva === 'agua' ? 'active' : ''}>Água</button>
      </nav>
    </div>
  );
}

export default App;