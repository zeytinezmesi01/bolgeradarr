export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') { res.status(200).end(); return; }

  const MAPS_KEY = process.env.MAPS_KEY || 'AIzaSyCGN0eeR9nLQFmwGNyTfMgHcWkQn9H0SRk';
  const { lat, lng, radius, type } = req.query;

  if (!lat || !lng || !type) {
    return res.status(400).json({ error: 'lat, lng, type gerekli' });
  }

  try {
    const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=${radius||2000}&type=${type}&language=tr&key=${MAPS_KEY}`;
    const r = await fetch(url);
    const d = await r.json();
    res.status(200).json(d);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
