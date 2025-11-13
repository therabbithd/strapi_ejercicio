export default ({ env }) => ({
  host: '0.0.0.0',
  port: env.int('PORT', 1337),
  url: env('PUBLIC_URL', env('RENDER_EXTERNAL_URL')),
  app: {
    keys: env.array('APP_KEYS'),
  },
  proxy: true,
});

