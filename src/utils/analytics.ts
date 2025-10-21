// Performance analytics utilities
export const trackPageLoad = (pageName: string) => {
  const loadTime = performance.now();
  console.log(`Page ${pageName} loaded in ${loadTime.toFixed(2)}ms`);
  
  // Send to analytics if available
  if (typeof (window as any).gtag !== 'undefined') {
    (window as any).gtag('event', 'page_load_time', {
      page_title: pageName,
      value: Math.round(loadTime)
    });
  }
};

export const trackUserInteraction = (action: string, element: string) => {
  console.log(`User interaction: ${action} on ${element}`);
  
  // Send to analytics if available
  if (typeof (window as any).gtag !== 'undefined') {
    (window as any).gtag('event', action, {
      event_category: 'engagement',
      event_label: element
    });
  }
};

// Core Web Vitals tracking
export const trackWebVitals = () => {
  // Track Largest Contentful Paint (LCP)
  new PerformanceObserver((entryList) => {
    const entries = entryList.getEntries();
    const lastEntry = entries[entries.length - 1];
    console.log('LCP:', lastEntry.startTime);
  }).observe({ entryTypes: ['largest-contentful-paint'] });

  // Track First Input Delay (FID)
  new PerformanceObserver((entryList) => {
    const entries = entryList.getEntries();
    entries.forEach((entry: any) => {
      console.log('FID:', entry.processingStart - entry.startTime);
    });
  }).observe({ entryTypes: ['first-input'] });

  // Track Cumulative Layout Shift (CLS)
  let clsValue = 0;
  new PerformanceObserver((entryList) => {
    const entries = entryList.getEntries();
    entries.forEach((entry: any) => {
      if (!entry.hadRecentInput) {
        clsValue += entry.value;
      }
    });
    console.log('CLS:', clsValue);
  }).observe({ entryTypes: ['layout-shift'] });
};