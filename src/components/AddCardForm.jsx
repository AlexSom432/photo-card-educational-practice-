import { useState } from 'react';

function AddCardForm({ onAddCard }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: ''
  });
  const [errors, setErrors] = useState({});
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };
  
  const validate = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Название обязательно';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Описание обязательно';
    }
    
    if (!formData.imageUrl.trim()) {
      newErrors.imageUrl = 'URL изображения обязателен';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validate()) {
      onAddCard({
        id: Date.now(),
        title: formData.title,
        description: formData.description,
        imageUrl: formData.imageUrl,
        initialLikes: 0
      });
      
     
      setFormData({ title: '', description: '', imageUrl: '' });
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="add-card-form">
      <h2>Добавить новую карточку</h2>
      
      <div className="form-group">
        <label>Название</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={errors.title ? 'error' : ''}
        />
        {errors.title && <span className="error-message">{errors.title}</span>}
      </div>
      
      <div className="form-group">
        <label>Описание</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="3"
          className={errors.description ? 'error' : ''}
        />
        {errors.description && <span className="error-message">{errors.description}</span>}
      </div>
      
      <div className="form-group">
        <label>URL изображения</label>
        <input
          type="text"
          name="imageUrl"
          value={formData.imageUrl}
          onChange={handleChange}
          className={errors.imageUrl ? 'error' : ''}
        />
        {errors.imageUrl && <span className="error-message">{errors.imageUrl}</span>}
      </div>
      
      <button type="submit" className="submit-btn">Добавить карточку</button>
    </form>
  );
}

export default AddCardForm;