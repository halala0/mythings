// Common line icons for dashboard, card viewer and capture controls.
const paths = {
  camera: 'M4 6.5h3l1.5-2.7h7L17 6.5h3a2 2 0 0 1 2 2v9.7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.5a2 2 0 0 1 2-2Z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  photos: 'M9 3h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM3 7v12a2 2 0 0 0 2 2h12M7 14l4-4 3 3 3-3 4 4M16.5 7h.1',
  cube: 'M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5',
  cart: 'M2 3h2.6L7 15h11.5l2.8-9H5.5M10 20a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 1 1 2.4 0Zm9 0a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 1 1 2.4 0Z',
  chart: 'M5 20V10m7 10V4m7 16v-7',
  mic: 'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM5 10v1a7 7 0 0 0 14 0v-1m-7 8v4m-3 0h6',
  sun: 'M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19',
  moon: 'M21 13.5A9 9 0 0 1 10.5 3 9 9 0 1 0 21 13.5Z',
  right: 'm9 5 7 7-7 7',
  refresh: 'M3 11a9 9 0 0 1 15-6l2.5 2.5M21 3v5h-5m5 5a9 9 0 0 1-15 6l-2.5-2.5M3 21v-5h5',
  compass: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-5-5-3 7-7 3 3-7Z',
  sparkle: 'M10 4c1.1 5.6 2.9 7.9 8 9-5.1 1.1-6.9 3.4-8 9-1.1-5.6-2.9-7.9-8-9 5.1-1.1 6.9-3.4 8-9Zm8-3v6m-3-3h6'
}

export function symbol(key) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`
}
