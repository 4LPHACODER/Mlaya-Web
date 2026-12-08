import type { Hotspot } from '../components/features/AnnotatedScreenshot'

/**
 * Hotspots on the real screenshots, in % of the 1080 × 2460 capture.
 * Only controls visible in each capture are annotated.
 */
export const dashboardHotspots: Hotspot[] = [
  { id: 'location', label: 'Current location', body: 'The header names the place the readings are for — here, the device’s current location.', instruction: 'Use the search icon to look up another place.', box: { left: 15.5, top: 5.6, width: 28, height: 4.4 } },
  { id: 'precip', label: 'Precipitation', body: 'Available precipitation for the selected location and forecast time.', instruction: 'Read the value on the Weather Radar panel.', box: { left: 4.4, top: 24.5, width: 44, height: 9.6 } },
  { id: 'temp', label: 'Temperature', body: 'Available temperature for the selected location and forecast time, in your chosen unit.', instruction: 'Change °C / °F under Settings → Units.', box: { left: 51.8, top: 24.5, width: 30, height: 9.6 } },
  { id: 'updated', label: 'Last Update', body: 'How long ago this information was retrieved. Check it before relying on a reading.', instruction: 'If it looks old, reconnect and refresh.', box: { left: 8, top: 36.8, width: 40, height: 5.8 } },
  { id: 'forecast', label: 'Forecast Time', body: 'The time the readings describe — this changes as you move the timeline.', instruction: 'Tap Timeline to choose another time.', box: { left: 51.8, top: 36.8, width: 31, height: 5.8 } },
  { id: 'map', label: 'Map controls', body: 'Zoom in and out, and re-centre the map on your location.', instruction: 'Tap + / − to zoom, the target to re-centre.', box: { left: 83.3, top: 31.4, width: 12.4, height: 18.8 } },
  { id: 'refresh', label: 'Refresh', body: 'Requests updated information when you are connected.', instruction: 'Tap Refresh, then confirm the Last Update changed.', box: { left: 83.3, top: 51.2, width: 12.4, height: 5.4 } },
  { id: 'layers', label: 'Layers', body: 'Choose the map overlay: Weather Radar, Wind Forecast, Wave Forecast or Cloud Cover.', instruction: 'Tap Layers and pick an overlay.', box: { left: 51.3, top: 80, width: 18.8, height: 6 } },
  { id: 'timeline', label: 'Timeline', body: 'Opens the forecast timeline slider for stepping through available times.', instruction: 'Tap Timeline and move the slider.', box: { left: 72.8, top: 80, width: 19, height: 6 } },
]

/** Dashboard header icons and bottom shortcuts, for the Getting Started tutorial. */
export const dashboardShortcutHotspots: Hotspot[] = [
  { id: 'search', label: 'Search', body: 'Look up a place by name.', instruction: 'Tap the magnifier and type a place name.', box: { left: 47.2, top: 5.9, width: 8, height: 3.9 } },
  { id: 'saved-icon', label: 'Saved (header)', body: 'Opens your saved locations.', box: { left: 60.6, top: 5.9, width: 8, height: 3.9 } },
  { id: 'bell', label: 'Notification bell', body: 'Opens available in-app messages. The badge shows unread messages.', instruction: 'Tap the bell.', box: { left: 74, top: 5.9, width: 8, height: 3.9 } },
  { id: 'gear', label: 'Settings gear', body: 'Opens Settings: map style, weather notifications and units.', instruction: 'Tap the gear.', box: { left: 87, top: 5.9, width: 8, height: 3.9 } },
  { id: 'spots', label: 'Spots', body: 'Browse outdoor spots and filter by activity.', instruction: 'Tap Spots.', box: { left: 8.2, top: 80, width: 18.8, height: 6 } },
  { id: 'saved', label: 'Saved', body: 'Revisit or delete saved places.', instruction: 'Tap Saved.', box: { left: 29.7, top: 80, width: 18.8, height: 6 } },
  { id: 'layers', label: 'Layers', body: 'Choose Weather Radar, Wind Forecast, Wave Forecast or Cloud Cover.', instruction: 'Tap Layers.', box: { left: 51.3, top: 80, width: 18.8, height: 6 } },
  { id: 'timeline', label: 'Timeline', body: 'Step through available forecast times.', instruction: 'Tap Timeline.', box: { left: 72.8, top: 80, width: 19, height: 6 } },
  { id: 'add-spot', label: 'Add Spot', body: 'Submit a new destination while online.', instruction: 'Tap Add Spot.', box: { left: 8.2, top: 87.3, width: 40.3, height: 4.5 } },
  { id: 'capture', label: 'Capture Moment', body: 'A dashboard shortcut. Its detailed workflow has not yet been documented.', box: { left: 51.6, top: 87.3, width: 40.3, height: 4.5 } },
]

const layerRow = (top: number) => ({ left: 3, top, width: 94, height: 6.6 })

export const layersHotspots: Record<'radar' | 'wind' | 'waves' | 'cloud', Hotspot> = {
  radar: { id: 'l-radar', label: 'Weather Radar', body: 'The default overlay — selected here, shown by the check mark.', instruction: 'Tap the row to switch back to radar.', box: layerRow(58.6) },
  wind: { id: 'l-wind', label: 'Wind Forecast', body: 'Switches the map overlay to available wind information.', instruction: 'Tap Layers, then Wind Forecast.', box: layerRow(67.4) },
  waves: { id: 'l-waves', label: 'Wave Forecast', body: 'Switches the map overlay to available wave information.', instruction: 'Tap Layers, then Wave Forecast.', box: layerRow(76.2) },
  cloud: { id: 'l-cloud', label: 'Cloud Cover', body: 'Switches the map overlay to available cloud cover.', instruction: 'Tap Layers, then Cloud Cover.', box: layerRow(85) },
}

export const timelineHotspots: Hotspot[] = [
  { id: 't-time', label: 'Selected forecast time', body: 'The time the map and readings currently describe.', box: { left: 3, top: 71.5, width: 60, height: 7 } },
  { id: 't-slider', label: 'Timeline slider', body: 'Drag along the dots to step through available forecast times.', instruction: 'Move the slider; the time above updates.', box: { left: 7, top: 80.6, width: 84, height: 3.8 } },
  { id: 't-summary', label: 'Temperature and wind summary', body: 'A one-line summary for the selected time. Wind is shown in your chosen unit (m/s in this capture).', box: { left: 3, top: 87.4, width: 50, height: 3.6 } },
  { id: 't-play', label: 'Play', body: 'Steps through forecast times automatically in the app.', instruction: 'Tap play; tap again to stop.', box: { left: 84.5, top: 87, width: 8.5, height: 4.4 } },
]
