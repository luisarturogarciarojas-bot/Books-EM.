import catalogsData from '../data/catalogs.json';

export default function handler(req: any, res: any) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'GET') {
    return res.status(200).json(catalogsData);
  }

  if (req.method === 'PUT') {
    const catalogs = req.body?.catalogs || catalogsData;
    return res.status(200).json({ success: true, catalogs });
  }

  return res.status(200).json(catalogsData);
}
