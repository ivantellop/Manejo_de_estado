import ShoppingList from './ShoppingList';
import './index.css'; // Importamos los estilos

function App() {
  return (
    <div className="shopping-list-container">
      <h1>Mi Lista de Compras</h1>
      <ShoppingList />
    </div>
  );
}

export default App;