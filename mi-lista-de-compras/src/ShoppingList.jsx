import { useState } from "react";

function ShoppingList() {
  // 1. Estado para la lista de productos (ahora un arreglo de objetos)
  const [items, setItems] = useState([]);
  const [inputValue, setInputValue] = useState("");

  // 2. Función para agregar un producto como objeto
  const handleAddItem = () => {
    if (inputValue.trim() === "") return;

    const newItem = {
      id: Date.now(), // Un ID único para cada producto
      name: inputValue,
      purchased: false, // Por defecto, el producto no está comprado
    };

    setItems([...items, newItem]);
    setInputValue("");
  };

  // 3. Función para eliminar un producto por su ID
  const handleRemoveItem = (idToRemove) => {
    const updatedItems = items.filter((item) => item.id !== idToRemove);
    setItems(updatedItems);
  };

  // 4. Función para marcar/desmarcar un producto como comprado
  const handleTogglePurchased = (idToToggle) => {
    const updatedItems = items.map((item) =>
      item.id === idToToggle ? { ...item, purchased: !item.purchased } : item
    );
    setItems(updatedItems);
  };

  return (
    <>
      <div className="add-item-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Agrega un producto"
        />
        <button onClick={handleAddItem}>Agregar</button>
      </div>

      <ul className="shopping-list">
        {/* Mapeamos sobre el estado para renderizar cada objeto */}
        {items.map((item) => (
          <li
            key={item.id}
            style={{ textDecoration: item.purchased ? "line-through" : "none" }}
          >
            <input
              type="checkbox"
              checked={item.purchased}
              onChange={() => handleTogglePurchased(item.id)}
            />
            {item.name}
            <button onClick={() => handleRemoveItem(item.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default ShoppingList;
