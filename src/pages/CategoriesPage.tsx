import { Link } from 'react-router-dom'
import { Heart, Users, Cake, Sparkles, Flower2, Gift, PartyPopper } from 'lucide-react'
const categories = [
  { name:'For Her', desc:'Little luxuries and lovely surprises', icon:Heart, color:'#f7dce5', query:'For Her' },
  { name:'Bestie Gifts', desc:'Because best friends deserve the best', icon:Users, color:'#f4e1ed', query:'Bestie Gifts' },
  { name:'Birthday', desc:'Make her day extra memorable', icon:Cake, color:'#f8e8d9', query:'Birthday' },
  { name:'Anniversary', desc:'Celebrate your favourite memories', icon:PartyPopper, color:'#f4dce0', query:'Anniversary' },
  { name:'Personalized', desc:'Gifts that feel one of a kind', icon:Gift, color:'#e9e3f4', query:'Personalized' },
  { name:'Self Care', desc:'A little me-time, wrapped with love', icon:Flower2, color:'#e5eee6', query:'Self Care' }
]
export default function CategoriesPage(){return <section className="page-section"><div className="page-hero"><p className="script-kicker">✧ find the perfect little something ✧</p><h1>Shop by Category</h1><p>Whatever the occasion, there’s a little something waiting for her.</p></div><div className="category-page-grid">{categories.map(({name,desc,icon:Icon,color,query})=><Link to={`/gifts?category=${encodeURIComponent(query)}`} className="category-tile" key={name}><span style={{background:color}}><Icon size={30}/></span><h2>{name}</h2><p>{desc}</p><b>Explore gifts →</b></Link>)}</div></section>}