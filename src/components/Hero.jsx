import BrandLogo from './BrandLogo'
import GeometricArtwork from './GeometricArtwork'
import CategoryLabels from './CategoryLabels'
import './Hero.css'

export default function Hero() {
  return (
    <main className="hero">
      <div className="content-container hero-container">
        <section className="hero-copy">
          <BrandLogo />
          <h1>It&apos;s high time you told your<br />story</h1>
          <p>
            A need to tell and hear stories is essential to the species Homo<br className="desktop-break" />
            sapiens — second in necessity apparently after nourishment
          </p>
        </section>
        <div className="hero-art">
          <GeometricArtwork />
          <CategoryLabels />
        </div>
      </div>
    </main>
  )
}
