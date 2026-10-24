// Nodemailer requests and refreshes the OAuth2 access token itself when a
// message is sent, so no token is fetched at boot. Fetching one here made
// startup depend on the network and crashed the process when the refresh token
// was rejected.
export default {
  service: 'gmail',
  auth: {
    type: 'OAuth2',
    user: process.env.EMAIL_USER,
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET_KEY,
    refreshToken: process.env.REFRESH_TOKENS
  }
};
