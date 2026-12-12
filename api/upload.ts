export default function handler(req: any, res: any) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { dataUrl, images } = req.body || {};
  if (Array.isArray(images)) {
    return res.status(200).json({ success: true, urls: images });
  }
  return res.status(200).json({ success: true, url: dataUrl || '' });
}
