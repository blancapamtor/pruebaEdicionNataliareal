// =========================================================================
// DISEÑO DE LAS TARJETAS
// Lo usan la web (app.js) y la vista previa del panel: así se ven igual.
// =========================================================================

// Convierte los saltos de línea del panel en párrafos
function formatText(text) {
  if (!text) return '';
  return text
    .replace(/([^\n])\n([^\n\-\*•])/g, '$1 $2')
    .replace(/\n{2,}/g, '</p><p>')
    .replace(/\n/g, '<br>');
}

function featuredCardHTML(item) {
  const longText = formatText(item.body);
  return `
      <article class="news-card card-featured">
        <div class="card-media">
          <img src="${item.image || 'assets/imagenes/base.jpg'}" alt="${item.title || ''}" class="media-img" />
          <span class="badge badge-accent">${item.tag || 'NOTICIA'}</span>
        </div>
        <div class="card-content">
          ${item.frequency ? `<div class="card-meta"><span class="meta-day">${item.frequency}</span></div>` : ''}
          <h3 class="card-title">${item.title || ''}</h3>
          ${item.subtitle ? `<p class="card-subtitle-highlight" style="font-size: 1rem; color: #1f2937; font-weight: 700; margin: 4px 0 12px 0;">${item.subtitle}</p>` : ''}
          
          <ul class="card-details" style="list-style: none; padding: 0; margin-bottom: 12px;">
            ${item.organizer ? `
            <li style="display: flex; align-items: center; gap: 6px; margin-bottom: 6px;">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
              </svg>
              <span>Organiza: <strong>${item.organizer}</strong></span>
            </li>` : ''}

            ${item.location ? `
            <li style="display: flex; align-items: center; gap: 6px; color: #00b4d8; font-weight: 700; margin-bottom: 6px;">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              <span>${item.location}</span>
            </li>` : ''}

            ${item.extra_info ? `<li style="margin-top: 4px; font-size: 0.9rem; color: #475569;"><span>${item.extra_info}</span></li>` : ''}
          </ul>

          <div class="card-actions">
            <button class="btn btn-dark js-trigger-expand-featured" type="button" style="display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; border: none; cursor: pointer;">
              <span class="btn-label">MÁS INFORMACIÓN</span>
              <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="16" height="16" style="transition: transform 0.2s ease;">
                <path d="M6 9l6 6 6-6"/>
              </svg>
            </button>
          </div>

          <div class="expanded-content-featured" style="display: none; margin-top: 15px; padding-top: 15px; border-top: 1px dashed rgba(255,255,255,0.3);">
            ${longText ? `<div class="news-body-text" style="font-size: 0.9rem; line-height: 1.6; text-align: left;"><p>${longText}</p></div>` : ''}
          </div>
        </div>
      </article>
    `;
}

function secondaryCardHTML(item) {
  const longText = formatText(item.body || item.description);
      const mainTag = item.tag || item.etiqueta_principal || 'NOTICIA';
      const subTag = item.status_tag || item.etiqueta_secundaria || '';
      const cardTitle = item.title || item.titulo || '';
      const cardSub = item.subtitle || item.subtitulo || '';
      const cardLoc = item.location || item.lugar || '';
      const cardDate = item.date_str || item.fecha || '';
      const cardExtra = item.extra_info || item.informacion_extra || '';

  return `
        <article class="news-card card-secondary">
          <div class="card-badge-row" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
            <span class="badge badge-subtle">${mainTag}</span>
            ${subTag ? `<span class="status-indicator" style="font-size: 0.8rem; font-weight: 600; color: #64748b; text-transform: uppercase;">${subTag}</span>` : ''}
          </div>

          <h3 class="card-title">${cardTitle}</h3>
          ${cardSub ? `<p class="card-subtitle-highlight" style="font-size: 0.95rem; color: #1f2937; font-weight: 600; margin: 0 0 12px 0;">${cardSub}</p>` : ''}

          ${cardLoc || cardDate ? `
          <div class="card-location" style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 12px; color: #00b4d8;">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18" style="flex-shrink: 0; margin-top: 2px;">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            <div style="font-size: 0.9rem; line-height: 1.3;">
              ${cardLoc ? `<strong style="display: block; color: #1e293b;">${cardLoc}</strong>` : ''}
              ${cardDate ? `<span style="color: #64748b;">${cardDate}</span>` : ''}
            </div>
          </div>` : ''}

          ${cardExtra ? `<p class="secondary-extra-info" style="font-size: 0.85rem; color: #5a6e82; margin: 0 0 16px 0;">${cardExtra}</p>` : ''}

          <button class="btn-cyan-outline js-trigger-expand" type="button">
            <span class="btn-label">MÁS INFORMACIÓN</span>
            <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="16" height="16" style="transition: transform 0.2s ease;">
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </button>

          <div class="expanded-content" style="display: none; margin-top: 15px; padding-top: 15px; border-top: 1px dashed #e2e8f0;">
            ${longText ? `<div class="news-body-text" style="font-size: 0.9rem; line-height: 1.6; color: #374151; text-align: left;"><p>${longText}</p></div>` : ''}
          </div>
        </article>
      `;
}

function classCardHTML(item) {
  return `
    <article class="class-card">
      <div class="card-top">
        <span class="level-badge">${item.badge || ''}</span>
        <h3 class="card-title">${item.title || ''}</h3>

        <div class="schedule-block">
          ${(item.schedules || []).map(s => `
            <div style="margin-bottom: 20px;">
              ${s.sub_title ? `
                <h4 style="font-size: 0.95rem; font-weight: 800; color: #1e293b; letter-spacing: 0.05em; text-transform: uppercase; margin: 20px 0 10px 0;">
                  ${s.sub_title}
                </h4>
              ` : ''}
              
              <details class="schedule-item">
                <summary>
                  <div class="summary-header">
                    ${s.city ? `
                      <span class="city-tag" style="display: block; color: #00b4d8; font-weight: 700; font-size: 0.85rem; letter-spacing: 0.05em; margin-bottom: 6px; text-transform: uppercase;">
                        ${s.city}
                      </span>
                    ` : ''}
                    
                    ${(s.time_slots || []).map(ts => `
                      <div class="schedule-meta" style="margin-bottom: 4px; font-size: 0.95rem; color: #1e293b;">
                        <strong>${ts.day || ''}</strong>
                        ${ts.time_slot ? `<span> · ${ts.time_slot}</span>` : ''}
                        ${ts.meta_extra ? `<span style="color: #6b7280; font-weight: normal;"> (${ts.meta_extra})</span>` : ''}
                      </div>
                    `).join('')}

                    ${s.address ? `
                      <small class="schedule-address" style="display: flex; align-items: center; gap: 4px; color: #6b7280; margin-top: 6px; font-size: 0.85rem;">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14">
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                        </svg>
                        ${s.address}
                      </small>
                    ` : ''}
                  </div>
                  <div class="toggle-icon"></div>
                </summary>
                
                <div class="item-extra-info" style="padding-top: 10px; border-top: 1px dashed #e2e8f0; margin-top: 8px;">
                  ${s.description ? `
                    <div style="font-size: 0.88rem; color: #334155; line-height: 1.5; white-space: pre-line; margin-bottom: 8px; text-align: left;">
                      ${s.description}
                    </div>
                  ` : ''}
                  ${s.map_link ? `
                    <a href="${s.map_link}" target="_blank" rel="noopener noreferrer" class="location-link" style="display: inline-block; color: #00b4d8; font-weight: 600; text-decoration: none; font-size: 0.85rem; margin-top: 4px;">
                      📍 Ver ubicación en mapa
                    </a>
                  ` : ''}
                </div>
              </details>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="card-bottom" style="margin-top: auto; padding-top: 15px;">
        <a href="contacto.html" class="btn">¡APÚNTATE!</a>
      </div>
    </article>
  `;
}

function galleryItemHTML(item) {
        const src = item.file_url || item.image;
        if (!src) return '';

        const isVideo = item.media_type === 'video' || src.match(/\.(mp4|webm|mov|ogg)$/i);
        const layoutClass = item.layout_type || 'item-1';
        const title = item.title || 'Tango Natalia Vicente';
        const captionText = item.caption || '';

        return `
          <figure class="gallery-item ${layoutClass}">
            ${isVideo ? `
              <video src="${src}" autoplay loop muted playsinline controlslist="nodownload"></video>
            ` : `
              <img src="${src}" alt="${title}" loading="lazy">
            `}
            ${captionText ? `<figcaption class="gallery-caption">${captionText}</figcaption>` : ''}
          </figure>
        `;
}
