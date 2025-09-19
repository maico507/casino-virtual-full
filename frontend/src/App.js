import React, {useEffect, useMemo, useState} from 'react';
import { motion } from 'framer-motion';

const GAMES = Array.from({length:60}).map((_,i)=>({
  id: i+1,
  title: ['Joker\'s Jewels','Pyramid King','5 Lions Megaways','Big Bass Splash','Gates of Olympus','The Dog House','Sugar Rush','Buffalo King Megaways','Gonzo\'s Quest','Cleopatra','Wolf Run','Aviator','John Hunter','Mustang Gold','Madame Destiny'][i%15] + (i>14? ` ${i}`:''),
  provider: ['Pragmatic','PlayTech','RedRake','Hacksaw','NetEnt'][i%5],
  rating: (Math.random()*2+3).toFixed(1),
  thumbnail: `https://picsum.photos/seed/slot${i}/400/240`
}));

function GameCard({game, onPlay}){
  return (
    <motion.div whileHover={{y:-6}} className="bg-white/5 rounded-xl overflow-hidden shadow-md">
      <img src={game.thumbnail} alt={game.title} className="w-full h-40 object-cover" />
      <div className="p-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="font-semibold">{game.title}</div>
            <div className="text-xs text-white/70">{game.provider} · {game.rating}★</div>
          </div>
          <button onClick={()=>onPlay(game)} className="px-3 py-1 rounded-lg bg-emerald-600 text-sm">Jugar</button>
        </div>
      </div>
    </motion.div>
  );
}

export default function App(){
  const [query,setQuery] = useState('');
  const [provider,setProvider] = useState('All');
  const [page,setPage] = useState(1);
  const perPage = 12;
  const providers = useMemo(()=>['All', ...Array.from(new Set(GAMES.map(g=>g.provider)))], []);
  const filtered = useMemo(()=>{
    let r = GAMES.filter(g => g.title.toLowerCase().includes(query.toLowerCase()));
    if (provider!=='All') r = r.filter(g=>g.provider===provider);
    return r;
  },[query,provider]);
  const totalPages = Math.max(1, Math.ceil(filtered.length/perPage));
  const slice = filtered.slice((page-1)*perPage, page*perPage);

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-extrabold">Top Games</h1>
            <div className="text-sm text-white/70">Prototipo — sin dinero real</div>
          </div>
          <div className="flex gap-3">
            <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar juegos" className="px-3 py-2 rounded-lg bg-white/10" />
            <select value={provider} onChange={e=>setProvider(e.target.value)} className="px-3 py-2 rounded-lg bg-white/10">
              {providers.map(p=><option key={p} value={p}>{p}</option>)}
            </select>
          </div>
        </header>
        <main>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {slice.map(g => <GameCard key={g.id} game={g} onPlay={()=>{}} />)}
          </div>
          <div className="flex gap-2 justify-center mt-6">
            <button onClick={()=>setPage(1)} disabled={page===1} className="px-2 py-1 rounded bg-white/10">«</button>
            <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1} className="px-2 py-1 rounded bg-white/10">‹</button>
            <div className="px-3 py-1 rounded bg-amber-500">{page}</div>
            <button onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages} className="px-2 py-1 rounded bg-white/10">›</button>
            <button onClick={()=>setPage(totalPages)} disabled={page===totalPages} className="px-2 py-1 rounded bg-white/10">»</button>
          </div>
        </main>
      </div>
    </div>
  );
}
