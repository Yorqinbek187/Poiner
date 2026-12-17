import ServiceCard from './ServiceCard'
import ServiceConnectors from './ServiceConnectors'
import BackgroundDecorations from './BackgroundDecorations'
import './Services.css'

const cards = [
  {
    title: 'Web2',
    variant: 'web2',
    items: [
      'Разработка сайтов',
      'разработка моб приложений',
      'CRM',
      'Мобильные платформы',
      'Автоматизация данных',
      'Доработка ПО',
      'Тех поддержка',
    ],
  },
  {
    title: 'Креатив',
    variant: 'creative',
    items: [
      'разработка дизайн проектов, лого, прототипов, мудбордов',
      'брендинг',
      'Разработка дизайн концепта',
      'рекламные видеоролики, монтаж видео',
      'Сценарий и копирайтер',
    ],
  },
  {
    title: 'Web3',
    variant: 'web3',
    items: [
      'Консультация в области криптовалют',
      'Аудит контрактов',
      'Аудит крипто - бирж и обменников',
      'Разработка Крипто проектов',
      'Токеномика / Токеному',
      'Crypto consulting',
      'Crypto Law consulting',
      'Trading',
      'Smart contracts',
      'Разработка Web3 проектов / Crypto projects development',
    ],
  },
  {
    title: 'Обучение',
    variant: 'education',
    items: [
      'курсы по программированию',
      'курсы Web3, Crypto, Blockchain',
      'Project Management',
    ],
  },
  {
    title: 'Маркетинговые услуги',
    variant: 'marketing',
    items: [],
  },
]

export default function Services() {
  return (
    <main className="services-page">
      <BackgroundDecorations />
      <div className="content-container services-content">
        <h1>Наши услуги</h1>
        <div className="services-composition">
          <ServiceConnectors />
          <div className="services-grid">
            {cards.map((card) => <ServiceCard key={card.title} {...card} />)}
          </div>
        </div>
        <div className="services-brand">
          <svg viewBox="0 0 54 54" aria-hidden="true">
            <polygon points="27,5 50,20 44,43 17,49 4,28" fill="#6d8997" />
            <polygon points="27,5 50,20 27,29 4,28" fill="#98adb4" />
            <polygon points="27,29 50,20 44,43 17,49" fill="#5f7d8c" />
          </svg>
          <span>PIONER</span>
          <i />
        </div>
      </div>
    </main>
  )
}
