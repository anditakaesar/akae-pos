export function getDevEmail() : string {
  if (!process.env.DEV_TEST_LOGIN_EMAIL) {
    return "";
  }

  return process.env.DEV_TEST_LOGIN_EMAIL as string;
}

export function getDevPass() : string {
  if (!process.env.DEV_TEST_LOGIN_PASS) {
    return "";
  }

  return process.env.DEV_TEST_LOGIN_PASS as string;
}