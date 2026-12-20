import { Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <p className="script-kicker">♡ trending now ♡</p>
        <h1>Gifts She’ll<br /><em>Actually Love</em><span className="heart-doodle">♡</span></h1>
        <p className="hero-description">Cute, aesthetic & viral gifts for your girlfriend or bestie 💗</p>
        <div className="hero-buttons">
          <a className="button button-dark" href="#gifts">Shop Now <span>♥</span></a>
          <a className="button button-outline" href="#categories">Gift Finder <Sparkles size={15} /></a>
        </div>
        <div className="social-proof"><div className="avatar-stack"><span>👩🏻</span><span>👩🏽</span><span>👩🏼</span><span>👩🏾</span></div><div><b>10K+ happy girlies</b><small>★★★★★</small></div></div>
      </div>
      <div className="hero-gallery">
        <div className="hero-photo photo-tumbler"><img src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=90" alt="Pastel drink tumbler" /><span>♡ #1 Viral Tumbler</span></div>
        <div className="hero-photo photo-bunny"><img src="https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=800&q=90" alt="Soft plush toy" /><span>♡ So Cute</span></div>
        <div className="hero-photo photo-skincare"><img src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=90" alt="Skincare gift set" /><span>♡ Skincare Lover</span></div>
        <div className="hero-photo photo-camera"><img src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=90" alt="Instant camera" /><span>♡ Memory Maker</span></div>
        <div className="note-card">good things<br />take time<br />and cute<br />packages ♡</div>
        <span className="floating-heart">♥</span>
      </div>
    </section>
  )
}