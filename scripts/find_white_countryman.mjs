import fs from 'fs';

async function findWhiteCountryman() {
  const res = await fetch('https://www.carwale.com/mini-cars/countryman/colours/', {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
  });
  const html = await res.text();
  const re = /https:\/\/imgd\.aeplcdn\.com\/[^\"]+\.(jpg|webp|png)/gi;
  const urls = [...new Set(html.match(re) || [])];
  console.log('Found', urls.length, 'colour images');
  urls.forEach(u => console.log(u));
}

findWhiteCountryman().catch(console.error);

