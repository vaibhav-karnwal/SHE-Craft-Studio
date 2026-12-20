const stories = [
  { title: 'Aesthetic Unboxing', text: 'makes it special 💗', image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=700&q=85' },
  { title: 'Cute Packaging', text: 'you’ll love 💗', image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=700&q=85' },
  { title: 'Made for Memories', text: 'that last forever 💗', image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=700&q=85' },
]

export default function WhyGiftVerse() {
  return <section className="why-section" id="about">
    <div className="why-copy"><p className="script-kicker">♡ a reason to shop ♡</p><h2>Why Girls Love<br /><em>SHE Craft Studio</em> ♡</h2><ul><li>Trendy & viral gifts</li><li>Aesthetic packaging</li><li>Perfect for every occasion</li><li>Made with love 💗</li></ul><a className="button button-dark" href="#gifts">Explore Now ✦</a></div>
    <div className="story-grid">
      {stories.slice(0,3).map(story => <article className="story-card" key={story.title}><img src={story.image} alt={story.title} /><b>{story.title}</b><span>{story.text}</span></article>)}
      <article className="story-card"><img src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=700&q=85" alt="Beautifully wrapped gift" /><b>Perfect for Her</b><span>always & forever 💗</span></article>
    </div>
  </section>
}