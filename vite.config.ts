import {defineConfig} from 'vite';

export default defineConfig({
  plugins: [
    {
      name: 'trusted-types-csp',
      configureServer({middlewares}) {
        middlewares.use((req, res, next) => {
          res.setHeader(
            'Content-Security-Policy',
            "require-trusted-types-for 'script';",
          );
          next();
        });
      },
    },
  ],
});
