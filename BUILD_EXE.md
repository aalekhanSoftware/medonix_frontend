# Medonix Frontend — Build & Deployment Guide

## Build Commands

```bash
cd F:\aalekhan\medonix_frontend

# Install dependencies (first time)
npm install

# Dev server (http://localhost:4200, hot reload)
npm start

# Production build (output to docs/)
npm run build

# Build with custom base-href
ng build --base-href "https://admin.medonixsurgitech.com/"

# Deploy to GitHub Pages
ng deploy --base-href "https://aalekhanSoftware.github.io/medonix_frontend/"
```

## Build Output

- `npm run build` → outputs to `docs/` folder (GitHub Pages ready)
- `angular.json` controls output path and build options

## Environment Configuration

File: `src/environments/environment.ts`

| Property | Description | Example |
|----------|-------------|---------|
| `apiUrl` | Backend API base URL | `http://localhost:8080` |
| `encryptionKey` | AES-256 key (must be 32 chars) | `32-char-secret-key-here` |
| `production` | Production flag | `true` / `false` |

## Deployment Options

### GitHub Pages
```bash
ng deploy --base-href "https://aalekhanSoftware.github.io/medonix_frontend/"
```

### Custom Domain (admin.medonixsurgitech.com)
```bash
ng build --base-href "https://admin.medonixsurgitech.com/"
# Upload docs/ contents to web server
```

### Local Development
```bash
npm start  # http://localhost:4200
```

## Build Checklist

- [ ] `npm install` completes without errors
- [ ] `ng build` succeeds (no template/type errors)
- [ ] `environment.ts` has correct `apiUrl` and `encryptionKey`
- [ ] Backend is running at configured `apiUrl`
- [ ] Build output in `docs/` (for GitHub Pages)
