import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()

  return (
    <div className="hero-section">
      <div className="hero-content">
        <h1>ЛЕГЕНДЫ В<br/>МАСШТАБЕ 1/43</h1>
        <p>Коллекционные модели с высочайшей детализацией.<br/>Доставка по РФ.</p>
        <button className="cta-button" onClick={() => navigate('/catalog')}>
          Смотреть каталог
        </button>
      </div>
    </div>
  )
}

export default Home