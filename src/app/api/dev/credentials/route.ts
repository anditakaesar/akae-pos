import { getDevEmail, getDevPass } from '@/lib/development';
import { NextResponse } from 'next/server';

export async function GET() {
  let devCredentials = {};
  if (process.env.NODE_ENV == 'development') {
    devCredentials = {
      email: getDevEmail(),
      password: getDevPass(),
    };
  }
  return NextResponse.json(devCredentials);
}