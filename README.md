# Trusted Types Error in Vite

This is a minimal Vite app that enables trusted types enforcement for scripts.

```
# Install deps:
npm i

# Start the app:
npm run dev

# Open the app in the browser. Then ^C to quit Vite.

# Restart the app:
npm run dev
```

Expected: Vite client runtime recovers and reconnects.

Actual: Vite client runtime fails with:

```
This document requires 'TrustedScriptURL' assignment. The action has been blocked.
```
