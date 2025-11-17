import { useState, useEffect } from 'react';

function Card({ title, description, imageUrl, initialLikes, onDetails }) {
  const [likes, setLikes] = useState(initialLikes);
  const [isLiked, setIsLiked] = useState(false);


  useEffect(() => {
    const savedLikes = localStorage.getItem(`likes_${title}`);
    const savedIsLiked = localStorage.getItem(`isLiked_${title}`);
    
    if (savedLikes) setLikes(Number(savedLikes));
    if (savedIsLiked) setIsLiked(savedIsLiked === 'true');
  }, [title]);

 
  useEffect(() => {
    localStorage.setItem(`likes_${title}`, likes.toString());
    localStorage.setItem(`isLiked_${title}`, isLiked.toString());
  }, [likes, isLiked, title]);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
  };

  return (
    <div className="card">
      <div className="image-container">
        <img 
          src={imageUrl} 
          alt={title} 
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/300x180/cccccc/333333?text=Изображение';
          }}
        />
      </div>
      
      <div className="content">
        <h2>{title}</h2>
        
        <div className="like-container">
          <button 
            onClick={handleLike}
            className={isLiked ? 'liked' : ''}
          >
            {isLiked ? '❤️' : '🤍'} Лайк
          </button>
          <span className="count">{likes}</span>
        </div>
        
        <p className="description">{description}</p>
        
        <button 
          className="details-btn"
          onClick={() => onDetails(title)}
        >
          Подробнее
        </button>
      </div>
    </div>
  );
}

export default Card;