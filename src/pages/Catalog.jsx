import { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Catalog() {
  const [cars, setCars] = useState([])
  const [cart, setCart] = useState([])
  const [loading, setLoading] = useState(true)
  const [orderStatus, setOrderStatus] = useState(null)
  
  // --- НОВОЕ: Состояние для поиска и фильтра ---
  const [searchQuery, setSearchQuery] = useState('')
  const [maxPrice, setMaxPrice] = useState('') // Фильтр по максимальной цене

  const navigate = useNavigate()

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8002/api/cars')
        setCars(response.data)
      } catch (error) {
        console.error("Ошибка загрузки:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchCars()
  }, [])

  const addToCart = (car) => {
    if (!cart.find(item => item.id === car.id)) {
      setCart([...cart, car])
    }
  }

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0)

  const createOrder = async () => {
    if (cart.length === 0) return
    try {
      const response = await axios.post('http://127.0.0.1:8002/api/orders', {
        user_id: "react_player_123",
        items: cart.map(car => ({ sku: `CAR-${car.id}`, quantity: 1 }))
      })
      setOrderStatus(`Заказ №${response.data.id} успешно создан!`)
      setCart([]) 
      setTimeout(() => setOrderStatus(null), 3000)
    } catch (error) {
      console.error("Ошибка заказа:", error)
      setOrderStatus("Ошибка при оформлении заказа")
      setTimeout(() => setOrderStatus(null), 3000)
    }
  }

  // --- НОВОЕ: Фильтрация машин ---
  const filteredCars = cars.filter(car => {
    // 1. Поиск по названию (нечувствительный к регистру)
    const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase())
    
    // 2. Фильтр по максимальной цене (если введено значение)
    const matchesPrice = maxPrice === '' || car.price <= Number(maxPrice)
    
    return matchesSearch && matchesPrice
  })

  if (loading) return <h2 style={{textAlign: 'center', marginTop: '50px'}}>Загрузка каталога...</h2>

  return (
    <div className="app-container">
      <header>
        <button onClick={() => navigate('/')} style={{background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', color: '#61dafb', fontWeight: 'bold'}}>
          ← На главную
        </button>
        <h1>Folare MiniChamps</h1>
        <div className="cart-info">
          🛒 Корзина: {cart.length} шт. | Сумма: {totalPrice} ₽
          <button onClick={createOrder} disabled={cart.length === 0} className="checkout-btn">
            Оформить заказ
          </button>
        </div>
      </header>

      {/* --- НОВОЕ: Панель поиска и фильтрации --- */}
      <div className="filters">
        <input 
          type="text" 
          placeholder="Поиск по названию..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <input 
          type="number" 
          placeholder="Макс. цена, ₽" 
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="price-input"
        />
      </div>

      {orderStatus && (
        <div style={{ background: '#e6ffe6', padding: '10px', textAlign: 'center', borderRadius: '5px', marginBottom: '20px' }}>
          {orderStatus}
        </div>
      )}

      {/* Выводим отфильтрованный список */}
      <main className="catalog">
        {filteredCars.length === 0 ? (
          <p>Ничего не найдено по вашему запросу.</p>
        ) : (
          filteredCars.map(car => (
            <div key={car.id} className="car-card">
              <img src={car.image} alt={car.name} />
              <h3>{car.name}</h3>
              <p>{car.price} ₽</p>
              <button onClick={() => addToCart(car)} disabled={cart.some(item => item.id === car.id)}>
                {cart.some(item => item.id === car.id) ? 'В корзине' : 'Добавить в корзину'}
              </button>
            </div>
          ))
        )}
      </main>
    </div>
  )
}

export default Catalog