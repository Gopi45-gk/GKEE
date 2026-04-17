import express from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 8080;

// Serve static compiled Vite files from /dist
app.use(express.static(path.join(__dirname, 'dist')));

// Proxy requests intended for NVIDIA to avoid CORS during production
app.use(
  '/api/nvidia',
  createProxyMiddleware({
    target: 'https://integrate.api.nvidia.com',
    changeOrigin: true,
    pathRewrite: {
      '^/api/nvidia': '', // Strip /api/nvidia from the path before hitting NVIDIA securely
    },
    onProxyReq: (proxyReq) => {
      // We inject the API key on the backend to keep it safe from the browser!
      const API_KEY = process.env.VITE_NVIDIA_API_KEY || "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";
      proxyReq.setHeader('Authorization', `Bearer ${API_KEY}`);
    }
  })
);

// Fallback for React Router (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Google Cloud Run server listening on port ${PORT}`);
});
