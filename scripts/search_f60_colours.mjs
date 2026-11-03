import fs from 'fs';

async function searchOldCountryman() {
  const res = await fetch('https://www.carwale.com/mini-cars/countryman-2018-2021/colours/', {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
  });
  const html = await res.text();
  const re = /https:\/\/imgd\.aeplcdn\.com\/[^\"]+\.(jpg|webp|png)/gi;
  const urls = [...new Set(html.match(re) || [])];
  console.log('Found', urls.length, 'images from 2018-2021 Countryman:');
  urls.slice(0, 25).forEach(u => console.log(u));
}

searchOldCountryman().catch(console.error);

