import { getDevEmail, getDevPass } from '@/lib/development';
import { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (process.env.NODE_ENV == 'development') {
    const devCredentials = {
    email: getDevEmail(),
    password: getDevPass(),
  };
    res.status(200).json(devCredentials);
  } else {
    res.status(200).json({});
  }
}
