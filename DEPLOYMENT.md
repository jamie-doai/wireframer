# ProtoKit Deployment Guide

## Vercel Deployment

ProtoKit is ready to deploy to Vercel as a static site.

### Prerequisites

- Vercel account
- GitHub repository (recommended) or Vercel CLI

### Quick Deploy

#### Option 1: GitHub Integration (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Vite and use these settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. Click "Deploy"

#### Option 2: Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
```

Follow the prompts. Vercel will auto-detect the configuration.

### Configuration

The `vercel.json` file handles SPA routing by redirecting all routes to `index.html`:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

This ensures React Router handles all routes client-side.

### What Works

✅ Flow selector homepage  
✅ All flow navigation and step progression  
✅ Interactive Mermaid diagrams  
✅ Variant switching (if configured)  
✅ Notes panel  
✅ All prototype screens and data  
✅ ProtoImage with Picsum placeholders (requires internet)

### Environment Variables (Optional)

If you want to enable PostHog analytics:

1. In Vercel project settings, go to "Environment Variables"
2. Add:
   - `VITE_POSTHOG_KEY` = your PostHog project API key
   - `VITE_POSTHOG_HOST` = your PostHog instance URL (or `https://app.posthog.com`)

Then update `src/config/prototype.ts`:

```ts
export const prototype = {
  // ... other config
  analytics: true, // Enable analytics
}
```

### Build Verification

Before deploying, verify the build locally:

```bash
npm run build
npm run preview
```

Visit `http://localhost:4173` to test the production build.

### Performance Notes

The build includes Mermaid diagram library which creates large chunks (see build warnings). This is expected and won't affect functionality, just initial load time for diagram-heavy flows.

Consider these optimizations if needed:
- Use dynamic imports for rarely-used diagram types
- Implement route-based code splitting
- Add loading states for Mermaid diagrams

### Custom Domain

In Vercel project settings:
1. Go to "Domains"
2. Add your custom domain
3. Follow DNS configuration instructions

### Troubleshooting

**Routes return 404:**
- Ensure `vercel.json` exists in the project root
- Verify the rewrite rule is configured

**Flows not displaying:**
- Check browser console for errors
- Verify flow JSON files exist in `src/projects/{activeProject}/flows/`
- Ensure `prototype.ts` lists the flow IDs in the `flows` array

**Images not loading:**
- ProtoImage uses Picsum CDN (requires internet)
- Check network connectivity
- Verify Picsum isn't blocked by network policies
