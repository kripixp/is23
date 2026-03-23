import React, { useState } from 'react';

export default function Header() {
  return (
    <header className="w-full bg-gray-100 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🐾</span>
          <span className="text-xl font-semibold">Хвостики</span>
        </div>

        <div className="flex w-1/2">
          <input
            type="text"
            placeholder="Поиск..."
            className="w-full px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none"
          />
          <button className="bg-orange-400 text-white px-6 py-2 rounded-r-md hover:bg-orange-500">
            Найти
          </button>
        </div>

        <button className="bg-orange-400 text-white px-6 py-2 rounded-md hover:bg-orange-500">
          Вход
        </button>
      </div>

      <nav className="flex gap-6 mt-4 text-gray-700">
        <a href="#" className="hover:text-black">Каталог</a>
        <a href="#" className="hover:text-black">Собаки</a>
        <a href="#" className="hover:text-black">Кошки</a>
        <a href="#" className="hover:text-black">Грызуны</a>
        <a href="#" className="hover:text-black">Птицы</a>
        <a href="#" className="hover:text-black">Рептилии</a>
        <a href="#" className="hover:text-black">Ветаптека</a>
      </nav>
    </header>
  );
}