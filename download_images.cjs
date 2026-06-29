const https = require('https');
const fs = require('fs');
const path = require('path');

const images = [
  // Portfolio
  { name: 'port_1.jpg', url: 'https://images.unsplash.com/photo-1600210491369-0ebfa5c2c7ea?auto=format&fit=crop&q=80&w=1200' },
  { name: 'port_2.jpg', url: 'https://images.unsplash.com/photo-1556912172-45b7abe8b5be?auto=format&fit=crop&q=80&w=1200' },
  { name: 'port_3.jpg', url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200' },
  { name: 'port_4.jpg', url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1200' },
  { name: 'port_5.jpg', url: 'https://images.unsplash.com/photo-1618221118493-9c48ea147b19?auto=format&fit=crop&q=80&w=1200' },
  { name: 'port_6.jpg', url: 'https://images.unsplash.com/photo-1564078516393-ce04bb59e217?auto=format&fit=crop&q=80&w=1200' },
  { name: 'port_7.jpg', url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1200' },
  { name: 'port_8.jpg', url: 'https://images.unsplash.com/photo-1616487190001-c85d774f2603?auto=format&fit=crop&q=80&w=1200' },
  
  // Team
  { name: 'team_1.jpg', url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600' },
  { name: 'team_2.jpg', url: 'https://images.unsplash.com/photo-1560250097001-273ae213ac7a?auto=format&fit=crop&q=80&w=600' },
  { name: 'team_3.jpg', url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600' },
  { name: 'team_4.jpg', url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600' },
  
  // Process
  { name: 'process_1.jpg', url: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=400' },
  { name: 'process_2.jpg', url: 'https://images.unsplash.com/photo-1618221381711-42ca8ab6e908?auto=format&fit=crop&q=80&w=400' },
  { name: 'process_3.jpg', url: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=400' },
  { name: 'process_4.jpg', url: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=400' },

  // Others
  { name: 'studio_hero.jpg', url: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=1600' },
  { name: 'after_room.jpg', url: 'https://images.unsplash.com/photo-1615529182904-1b3eb36a9cb9?auto=format&fit=crop&q=80&w=1200' },
  { name: 'testimonial_bg.jpg', url: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=1600' },
  { name: 'service_1.jpg', url: 'https://images.unsplash.com/photo-1582282697841-f6c6ef031945?auto=format&fit=crop&q=80&w=600' },
  { name: 'service_2.jpg', url: 'https://images.unsplash.com/photo-1511451000636-69922c092c73?auto=format&fit=crop&q=80&w=600' },
  { name: 'service_3.jpg', url: 'https://images.unsplash.com/photo-1550684376-ef3d29cb16b3?auto=format&fit=crop&q=80&w=600' },
];

const dir = path.join(__dirname, 'public', 'images');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

const downloadImage = (url, filename) => {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        return downloadImage(res.headers.location, filename).then(resolve).catch(reject);
      }
      const file = fs.createWriteStream(path.join(dir, filename));
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(path.join(dir, filename), () => reject(err));
    });
  });
};

const run = async () => {
  console.log('Downloading high-res images...');
  for (const img of images) {
    try {
      await downloadImage(img.url, img.name);
      console.log(`Downloaded ${img.name}`);
    } catch (e) {
      console.error(`Failed to download ${img.name}`, e);
    }
  }
  console.log('Done!');
};

run();
