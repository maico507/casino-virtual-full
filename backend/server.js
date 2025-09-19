const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Dummy health
app.get('/api/health', (req,res)=> res.json({ok:true}));

// Simple in-memory mock until DB is ready
const games = Array.from({length:20}).map((_,i)=>({
  id: i+1, title: `Slot ${i+1}`, provider: ['Pragmatic','Hacksaw','NetEnt'][i%3],
  thumbnail: `https://picsum.photos/seed/api${i}/400/240`
}));

app.get('/api/games', (req,res)=>{
  const { q, provider } = req.query;
  let out = games;
  if (q) out = out.filter(g => g.title.toLowerCase().includes(String(q).toLowerCase()));
  if (provider) out = out.filter(g => g.provider === provider);
  res.json({data: out});
});

let balanceByUser = { }; // sandbox

app.post('/api/wallet/recharge', (req,res)=>{
  const { userId='guest', amount=1000 } = req.body || {};
  balanceByUser[userId] = (balanceByUser[userId] || 0) + Number(amount);
  res.json({balance: balanceByUser[userId]});
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log('API running on '+PORT));
