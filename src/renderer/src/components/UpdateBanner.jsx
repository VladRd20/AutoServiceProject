import React from 'react'
import Icon from './Icon'

export default function UpdateBanner({ status, version, percent, notes, onDownload, onInstall, onLater }) {
  const later = onLater && (
    <button type="button" className="update-later" onClick={onLater}>
      Mai târziu
    </button>
  )

  if (status === 'available') {
    return (
      <div className="update-banner">
        <Icon name="info" size={18} className="update-banner-icon" />
        <span className="update-banner-text">
          <span>Versiune nouă disponibilă: v{version}</span>
          {typeof notes === 'string' && notes.trim() && (
            <span className="update-notes" title={notes}>
              {notes.replace(/\s+/g, ' ').trim()}
            </span>
          )}
        </span>
        {later}
        <button type="button" onClick={onDownload}>
          Descarcă
        </button>
      </div>
    )
  }

  if (status === 'downloading') {
    return (
      <div className="update-banner">
        <Icon name="download" size={18} className="update-banner-icon" />
        <span className="update-banner-text">
          <span>
            Se descarcă actualizarea v{version}... {percent ?? 0}%
          </span>
        </span>
        <div className="update-progress">
          <div className="update-progress-fill" style={{ width: `${percent ?? 0}%` }} />
        </div>
      </div>
    )
  }

  if (status === 'downloaded') {
    return (
      <div className="update-banner update-banner-ready">
        <Icon name="check" size={18} className="update-banner-icon" />
        <span className="update-banner-text">
          <span>Actualizare v{version} pregătită</span>
        </span>
        {later}
        <button type="button" onClick={onInstall}>
          Repornește acum
        </button>
      </div>
    )
  }

  return null
}
