import https from 'https';
https.get('https://unsplash.com/s/photos/horse', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const urls = data.match(/https:\/\/images\.unsplash\.com\/photo-[a-zA-Z0-9-]+/g);
    console.log(Array.from(new Set(urls || [])).slice(0, 5));
  });
}).on('error', console.error);
