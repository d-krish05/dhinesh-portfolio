// Site-wide settings. The page title and description are set in index.html.

const siteConfig = {
  brand: 'Dhinesh',
  // Values come from .env (see .env.example). Empty means the feature falls back gracefully.
  integrations: {
    splineSceneUrl: import.meta.env.VITE_SPLINE_SCENE_URL || '',
    contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
  },
};

export default siteConfig;
