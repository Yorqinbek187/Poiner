import { useState } from 'react'
import { Menu, Search, Send, Phone, X } from 'lucide-react'
import './Header.css'

const navigation = [
  { label: 'Брендинг', href: '#' },
  { label: 'Разработка', href: '#services' },
  { label: 'WEB 3', href: '#' },
  { label: 'Креатив', href: '#services' },
  { label: 'Стартапы', href: '#projects' },
  { label: 'Инвестиции', href: '#' },
  { label: 'Команда', href: '#team' },
]

function VkIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3.9 7.2h2.7c.1 4.8 2.2 7.6 5.7 7.6V7.2h2.6v4.3c3.5-.4 5.5-2.1 5.5-2.1v2.1s-1.9 1.5-4.1 1.6c2.3.5 4 2.1 4.7 4.1h-3c-.8-1.8-2.1-2.9-4.1-3v3h-.5C7.8 17 4.5 13.3 3.9 7.2Z" fill="currentColor" />
    </svg>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="content-container header-container">
        <a className="header-logo" href="#" aria-label="PIONER">PIONER</a>

        <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Основная навигация">
          {navigation.map((item) => <a href={item.href} key={item.label} onClick={() => setOpen(false)}>{item.label}</a>)}
        </nav>

        <div className="header-actions">
          <a className="round-action vk-action" href="#" aria-label="VK"><VkIcon /></a>
          <a className="round-action" href="https://t.me/Axmadjonov_07" target="_blank" rel="noopener noreferrer" aria-label="Telegram"><Send strokeWidth={1.6} /></a>
          <button className="search-action" aria-label="Поиск"><Search strokeWidth={1.7} /></button>
          <a className="phone-action" href="tel:" aria-label="Позвонить"><Phone fill="currentColor" strokeWidth={1.4} /></a>
        </div>

        <button className="menu-action" onClick={() => setOpen(!open)} aria-label={open ? 'Закрыть меню' : 'Открыть меню'}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
