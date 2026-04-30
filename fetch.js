const https = require('https');
https.get("https://source.unsplash.com/random/800x800?horse", (res) => {
  console.log(res.headers.location);
});
