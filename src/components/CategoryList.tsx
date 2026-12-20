import { Cake, Flower2, Gift, Heart, Sparkles, Star, Users, Flame } from 'lucide-react'

const categories = [
  { label: 'Trending', icon: Flame }, { label: 'For Her', icon: Heart },
  { label: 'Bestie Gifts', icon: Users }, { label: 'Birthday', icon: Cake },
  { label: 'Anniversary', icon: Heart }, { label: 'Personalized', icon: Gift },
  { label: 'Self Care', icon: Flower2 }, { label: 'New In', icon: Sparkles }
]

export default function CategoryList() {
  return <section className="category-strip" id="categories" aria-label="Gift categories">
    {categories.map(({ label, icon: Icon }) => <a href="#gifts" className="category-item" key={label}><Icon size={23} strokeWidth={1.6} /><span>{label}</span></a>)}
  </section>
}