import fs from 'fs';

async function searchCarWale() {
  const res = await fetch('https://www.carwale.com/mini-cars/countryman/images/', {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
    }
  });
  const html = await res.text();
  const re = /https:\/\/imgd\.aeplcdn\.com\/[^\"]+\.(jpg|webp|png)/gi;
  const urls = [...new Set(html.match(re) || [])];
  console.log('Found', urls.length, 'images from CarWale');
  urls.slice(0, 15).forEach(u => console.log(u));
}

searchCarWale().catch(console.error);

