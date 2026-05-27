/**
 * Escritório JR Advocacia - Link na Bio Interaction Script
 * This script manages interactive features and acts as a semantic analytics layer.
 * Ready for out-of-the-box integration with GTM (Google Tag Manager) or Facebook Pixel.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize analytics layer if already existing, otherwise prepare one.
  window.dataLayer = window.dataLayer || [];

  console.log('⚖️ Escritório JR Advocacia - Analytics tracking system online.');

  /**
   * Universal tracker handler that logs button clicks in a structured schema.
   * Modulate this to map directly to Google Tag Manager dataLayer or Facebook Pixel events.
   *
   * @param {string} trackingLabel - The clean unique identifier of the button/link.
   * @param {string} title - The consumer-facing title of the clicked option.
   * @param {string} destination - Where this link is pointing to.
   */
  function trackEvent(trackingLabel, title, destination) {
    const eventPayload = {
      event: 'bio_link_click',
      click_timestamp: new Date().toISOString(),
      link_payload: {
        tracking_id: trackingLabel,
        link_title: title,
        destination_url: destination,
        device_view: window.innerWidth < 480 ? 'mobile' : 'desktop'
      }
    };

    // 1. Log to developer console (as requested)
    console.group(`📊 Analytics Click Event: [${trackingLabel}]`);
    console.log('Event Name: %c' + eventPayload.event, 'color: #D4AF37; font-weight: bold;');
    console.log('Timestamp :', eventPayload.click_timestamp);
    console.log('Structured Payload:', eventPayload.link_payload);
    console.groupEnd();

    // 2. Future Google Tag Manager (GTM) Integration
    // window.dataLayer.push(eventPayload);

    // 3. Future Facebook Pixel Tracking
    // if (typeof fbq !== 'undefined') {
    //   fbq('trackCustom', 'BioLinkClick', eventPayload.link_payload);
    // }
  }

  // Define tracking targets list
  const trackableElements = [
    // Action Link buttons
    { selector: '#btn-whatsapp', title: 'Fale com um Advogado agora' },
    { selector: '#btn-practice-areas', title: 'Nossas Áreas de Atuação' },
    { selector: '#btn-location', title: 'Visite nosso Escritório' },
    // Social footer buttons
    { selector: '#btn-social-instagram', title: 'Social - Instagram' },
    { selector: '#btn-social-linkedin', title: 'Social - LinkedIn' },
    { selector: '#btn-social-email', title: 'Social - E-mail' }
  ];

  // Map events to each defined target
  trackableElements.forEach(({ selector, title }) => {
    const element = document.querySelector(selector);
    if (element) {
      element.addEventListener('click', (event) => {
        const trackingLabel = element.getAttribute('data-tracking-label') || 'unknown';
        const destination = element.getAttribute('href') || '#';
        
        // Track the click event
        trackEvent(trackingLabel, title, destination);
      });
    }
  });

  // ==========================================================================
  // Interactive Leaflet Map Initialization
  // ==========================================================================
  function initInteractiveMap() {
    const lat = -3.9016;
    const lng = -42.2356;
    const mapElement = document.getElementById('map-container');
    
    if (!mapElement) return;

    // Use Leaflet global L namespace from the CDN
    if (typeof L !== 'undefined') {
      // Create dark map centered on Esperantina coordinates
      const map = L.map('map-container', {
        center: [lat, lng],
        zoom: 16,
        scrollWheelZoom: false, // Protect bio page scrolling
        zoomControl: true,
        dragging: true
      });

      // Dark-themed tile layer to blend with Modern Luxury aesthetic
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions" target="_blank">CARTO</a>',
        maxZoom: 20
      }).addTo(map);

      // Elegant gold pulsing marker DivIcon
      const goldPulsingIcon = L.divIcon({
        className: 'custom-gold-marker',
        html: `
          <div class="marker-pin-outer">
            <div class="marker-pin-inner"></div>
          </div>
        `,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });

      // Place our customized pointer on coordinates
      const marker = L.marker([lat, lng], { icon: goldPulsingIcon }).addTo(map);

      // Customized popup showing firm name in serif layout
      marker.bindPopup(`
        <div style="background: transparent; text-align: center; font-family: 'Inter', sans-serif;">
          <strong style="color: #D4AF37; font-family: 'Playfair Display', serif; font-size: 14px; display: block; margin-bottom: 2px;">JR Advocacia</strong>
          <span style="color: #ffffff; font-size: 10px; font-weight: 300;">Inteligência Estratégica</span>
        </div>
      `, {
        closeButton: false,
        offset: [0, -4]
      }).openPopup();

      // Hook navigation button analytic action
      const navBtn = document.getElementById('btn-map-navigation');
      if (navBtn) {
        navBtn.addEventListener('click', () => {
          trackEvent('google-maps-navigation', 'Como Chegar - Rota', navBtn.getAttribute('href'));
        });
      }
    } else {
      console.warn('Leaflet maps library was not loaded properly.');
    }
  }

  // Trigger the maps initialization safely
  setTimeout(initInteractiveMap, 100);
});
