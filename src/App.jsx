import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [cars, setCars] = useState([])
  const [cart, setCart] = useState([])
  const [loading, setLoading] = useState(true)
  const [orderStatus, setOrderStatus] = useState(null) // Статус заказа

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

  // --- НОВАЯ ФУНКЦИЯ: ОФОРМЛЕНИЕ ЗАКАЗА ---
  const createOrder = async () => {
    if (cart.length === 0) return

    try {
      // Отправляем POST-запрос на бэкенд
      const response = await axios.post('http://127.0.0.1:8002/api/orders', {
        user_id: "react_player_123",
        items: cart.map(car => ({
          sku: `CAR-${car.id}`, // Генерируем SKU на основе ID машины
          quantity: 1
        }))
      })
      
      // Если успех — показываем статус и очищаем корзину
      setOrderStatus(`Заказ №${response.data.id} успешно создан!`)
      setCart([]) 
      
      // Через 3 секунды убираем сообщение
      setTimeout(() => setOrderStatus(null), 3000)
      
    } catch (error) {
      console.error("Ошибка заказа:", error)
      setOrderStatus("Ошибка при оформлении заказа")
      setTimeout(() => setOrderStatus(null), 3000)
    }
  }

  if (loading) return <h2 style={{textAlign: 'center', marginTop: '50px'}}>Загрузка каталога...</h2>

  return (
    <div className="app-container">
      <header>
        <h1>Folare MiniChamps</h1>
        <div className="cart-info">
          🛒 Корзина: {cart.length} шт. | Сумма: {totalPrice} ₽
          
          {/* Кнопка оформления заказа */}
          <button 
            onClick={createOrder} 
            disabled={cart.length === 0}
            className="checkout-btn"
          >
            Оформить заказ
          </button>
        </div>
      </header>

      {/* Всплывающее сообщение о статусе */}
      {orderStatus && (
        <div style={{ background: '#e6ffe6', padding: '10px', textAlign: 'center', borderRadius: '5px', marginBottom: '20px' }}>
          {orderStatus}
        </div>
      )}

      <main className="catalog">
        {cars.map(car => (
          <div key={car.id} className="car-card">
            <img src={car.image} alt={car.name} />
            <h3>{car.name}</h3>
            <p>{car.price} ₽</p>
            <button 
              onClick={() => addToCart(car)}
              disabled={cart.some(item => item.id === car.id)}
            >
              {cart.some(item => item.id === car.id) ? 'В корзине' : 'Добавить в корзину'}
            </button>
          </div>
        ))}
      </main>
    </div>
  )
}

export default App