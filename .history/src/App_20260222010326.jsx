:root {
  --primary: #007bff;
  --bg: #121212;
  --card: #1e1e1e;
  --text: #ffffff;
  --success: #4caf50;
  --danger: #ff4d4d;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background-color: var(--bg);
  color: var(--text);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}

.app-container {
  width: 100%;
  max-width: 500px;
  margin: 0 auto;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* HEADER - Sua logo de 130px centralizada */
.header {
  padding: 10px 20px; 
  min-height: 110px;
  text-align: center;
  border-bottom: 1px solid #333;
  background: #1a1a1a;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-header {
  height: 130px;
  width: auto;
  display: block;
  object-fit: contain;
  margin: -10px 0;
}

/* CONTENT - Ajustado para centralizar a água sem quebrar o treino */
.content {
  padding: 20px;
  flex: 1;
  width: 100%;
  padding-bottom: 80px;
  display: flex;          /* Ativa o alinhamento flexível */
  flex-direction: column; /* Mantém um item abaixo do outro */
  align-items: center;    /* Centraliza os itens horizontalmente */
}

.view {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* CHECKBOXES - Exatamente como você deixou */
input[type="checkbox"] {
  width: 25px !important;
  height: 25px !important;
  min-width: 25px !important;
  min-height: 25px !important;
  cursor: pointer;
  accent-color: var(--primary);
  margin: 0;
}

/* Containers de Grupo */
.grupo-container {
  width: 100%;
  background: rgba(255, 255, 255, 0.03);
  padding: 20px;
  border-radius: 15px;
  margin-bottom: 25px;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.card-item {
  background: var(--card);
  padding: 14px;
  border-radius: 12px;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.concluido {
  text-decoration: line-through;
  color: #666;
}

/* Água - Círculo centralizado */
.water-circle {
  width: 180px;
  height: 180px;
  border: 6px solid var(--primary);
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 20px auto; /* Margin auto para garantir o centro */
  font-size: 32px;
  font-weight: bold;
}

.btn-add {
  background: var(--primary);
  color: white;
  border: none;
  padding: 18px;
  border-radius: 12px;
  font-weight: bold;
  width: 100%;
  font-size: 18px;
  cursor: pointer;
}

/* Tab Bar */
.tab-bar {
  position: fixed;
  bottom: 0;
  width: 100%;
  max-width: 500px;
  background: #1a1a1a;
  display: flex;
  border-top: 1px solid #333;
  z-index: 1000;
}

.tab-bar button {
  flex: 1;
  padding: 20px 0;
  background: none;
  border: none;
  color: #888;
  font-weight: bold;
  cursor: pointer;
}

.tab-bar button.active {
  color: var(--primary);
  border-top: 2px solid var(--primary);
}