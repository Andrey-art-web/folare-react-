# Folare MiniChamps (React + FastAPI)

Fullstack-приложение для интернет-магазина коллекционных моделей 1/43.

## 🚀 Стек технологий
- **Frontend:** React 18, Vite, Axios, CSS.
- **Backend:** Python, FastAPI, PostgreSQL, SQLAlchemy, Docker.
- **Связь:** REST API.

## 🛠 Что реализовано
- **Каталог товаров:** Данные загружаются с бэкенда (FastAPI) через Axios.
- **Корзина:** Логика добавления товаров и подсчета итоговой суммы реализована на хуках React (`useState`, `useEffect`).
- **Оформление заказа:** POST-запрос на бэкенд создает заказ в базе данных PostgreSQL.

## 📦 Как запустить
1. Запустите бэкенд (в PyCharm):
   ```bash
   docker compose up -d