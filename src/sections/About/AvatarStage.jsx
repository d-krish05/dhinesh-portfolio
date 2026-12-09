import { Suspense, lazy, useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import ErrorBoundary from '../../components/common/ErrorBoundary.jsx';
import siteConfig from '../../data/siteConfig.js';
import profile from '../../data/profile.js';
import useInView from '../../hooks/useInView.js';
import { hasValue } from '../../utils/content.js';
import FallbackAvatar from './FallbackAvatar.jsx';

// The Spline runtime is large, so it is its own chunk and is only requested when it is actually needed.
const Spline = lazy(() => import('@splinetool/react-spline'));

const LOAD_TIMEOUT_MS = 20000;

/**
 * Left column of About. Behaviour:
 *  - no scene URL configured: show the vector fallback (the Spline code is never downloaded)
 *  - scene configured: download and start it only once the stage is near the viewport
 *  - fallback stays visible until the scene reports it has loaded, and is restored if loading fails
 *  - visitors who prefer reduced motion, or have Save-Data on, get the fallback plus an opt-in button
 */
export default function AvatarStage() {
  const sceneUrl = siteConfig.integrations.splineSceneUrl;
  const configured = hasValue(sceneUrl);
  const reduce = useReducedMotion();
  const saveData = typeof navigator !== 'undefined' && navigator.connection?.saveData === true;
  const autoLoad = !reduce && !saveData;

  const [ref, nearViewport] = useInView({ rootMargin: '150px' });
  const [optedIn, setOptedIn] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const shouldLoad = configured && nearViewport && !failed && (autoLoad || optedIn);

  // react-spline has no error callback: a bad scene URL becomes an unhandled promise rejection and
  // onLoad never fires. While a scene is loading, treat either of those as a failure and keep the fallback.
  useEffect(() => {
    if (!shouldLoad || loaded) return undefined;
    const fail = () => setFailed(true);
    const timer = setTimeout(fail, LOAD_TIMEOUT_MS);
    window.addEventListener('unhandledrejection', fail);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('unhandledrejection', fail);
    };
  }, [shouldLoad, loaded]);

  const showScene = shouldLoad && !failed;
  const label = showScene && loaded ? profile.avatar.alt : profile.avatar.fallbackAlt;

  return (
    <div ref={ref} className="relative mx-auto aspect-[4/5] w-full max-w-[26rem] lg:max-w-none">
      <div className={`absolute inset-0 transition-opacity duration-700 ${loaded && showScene ? 'opacity-0' : 'opacity-100'}`}>
        <FallbackAvatar alt={label} />
      </div>

      {showScene ? (
        <ErrorBoundary fallback={null} onError={() => setFailed(true)}>
          <Suspense fallback={null}>
            <div
              className={`absolute inset-0 overflow-hidden rounded-blob transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
              role="img"
              aria-label={profile.avatar.alt}
            >
              <Spline scene={sceneUrl} onLoad={() => setLoaded(true)} style={{ width: '100%', height: '100%' }} />
            </div>
          </Suspense>
        </ErrorBoundary>
      ) : null}

      {configured && !autoLoad && !optedIn && !failed ? (
        <button
          type="button"
          onClick={() => setOptedIn(true)}
          className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-pill border border-line bg-surface/90 px-4 py-2 text-sm font-medium backdrop-blur transition-colors hover:border-accent hover:text-accent"
        >
          Load interactive 3D avatar
        </button>
      ) : null}
    </div>
  );
}
