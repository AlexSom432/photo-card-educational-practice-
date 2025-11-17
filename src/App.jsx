import { useState } from 'react';
import { useTheme } from './ThemeContext';
import Card from './Card';
import AddCardForm from './components/AddCardForm'; 

function App() {
  const [selectedCard, setSelectedCard] = useState(null);
  const [cards, setCards] = useState([ 
    {
      id: 1,
      title: "Горы",
      description: "Альпы, высота 2500м. Прекрасное место для пеших походов и альпинизма.",
      imageUrl: "https://rgo.ru/upload/s34web.imageadapter/e08bdbb5ae6939f8dca9322f575a1576/yuriy_ufimcev_fioletovyy_zakat_536530.jpg",
      initialLikes: 3
    },
    {
      id: 2,
      title: "Озеро",
      description: "Кристально чистая вода. Идеальное место для рыбалки и отдыха на природе.",
      imageUrl: "https://uraloved.ru/images/mesta/sv-obl/severka/peschanoe-02.jpg",
      initialLikes: 5
    },
    {
      id: 3,
      title: "Лес",
      description: "Густой зеленый лес с разнообразной флорой и фауной. Отличное место для прогулок.",
      imageUrl: "https://cdn.национальныепроекты.рф/upload/webp/0c4/cbfwm2ll0gjz541r8h9s76l14oh918n7.webp",
      initialLikes: 8
    },
    {
      id: 4,
      title: "Небо",
      description: "Голубое небо с облаками. Прекрасный вид для медитации и размышлений.",
      imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZK5XunK98-62UJx4A7A4Q4apVfHmGIcxDuw&s",
      initialLikes: 2
    }
  ]);
  
  const { darkMode, toggleTheme } = useTheme();
  
  const handleDetails = (title) => {
    setSelectedCard(title);
    setTimeout(() => setSelectedCard(null), 3000);
  };
  
  
  const handleAddCard = (newCard) => {
    setCards(prevCards => [...prevCards, newCard]);
  };

  return (
    <div className="app-container" data-theme={darkMode ? "dark" : "light"}>
      <div className="header">
        <h1 className="app-title">Мои карточки с лайками</h1>
        <button 
          onClick={toggleTheme}
          className="theme-toggle"
        >
          {darkMode ? '🌞 Светлая тема' : '🌙 Темная тема'}
        </button>
      </div>
      
      {selectedCard && (
        <div className="notification">
          Сейчас просматривается: <strong>{selectedCard}</strong>
        </div>
      )}
      
      {}
      <AddCardForm onAddCard={handleAddCard} />
      
      <div className="cards-grid">
        {cards.map(card => (
          <Card 
            key={card.id}
            title={card.title} 
            description={card.description} 
            imageUrl={card.imageUrl}
            initialLikes={card.initialLikes}
            onDetails={handleDetails}
          />
        ))}
      </div>
    </div>
  );
}

export default App;