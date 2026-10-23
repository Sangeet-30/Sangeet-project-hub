import React, { useState } from 'react';
import { Download, Share2, Check, X, Smartphone } from 'lucide-react';
import './InstallAppButton.css';

export default function InstallAppButton({ installState, onShowToast, variant = 'header' }) {
  const { canInstall, isStandalone, isInstalled, isIOS, promptInstall } = installState;
  const [showIOSModal, setShowIOSModal] = useState(false);

  // If already running standalone or installed, show subtle installed badge or nothing in header
  if (isStandalone || isInstalled) {
    if (variant === 'footer' || variant === 'banner') {
      return (
        <span className="install-badge installed">
          <Check size={14} /> Installed on device
        </span>
      );
    }
    return null;
  }

  const handleClick = async () => {
    if (canInstall) {
      const res = await promptInstall();
      if (res && res.outcome === 'accepted') {
        onShowToast?.('Sangeet\'s Project Hub installed successfully!', 'success');
      }
    } else if (isIOS) {
      setShowIOSModal(true);
    } else {
      // Browser doesn't support beforeinstallprompt or desktop manual
      setShowIOSModal(true);
    }
  };

  return (
    <>
      <button
        type="button"
        className={`btn-install btn-install-${variant}`}
        onClick={handleClick}
        title="Install this website as a progressive web app on your home screen"
        aria-label="Install App"
      >
        <Download size={16} />
        <span>Install App</span>
      </button>

      {showIOSModal && (
        <div className="install-modal-overlay" onClick={() => setShowIOSModal(false)}>
          <div className="install-modal" onClick={(e) => e.stopPropagation()}>
            <div className="install-modal-header">
              <div className="install-modal-title-wrap">
                <Smartphone size={20} className="modal-title-icon" />
                <h3>Install Sangeet's Project Hub</h3>
              </div>
              <button
                type="button"
                className="btn-modal-close"
                onClick={() => setShowIOSModal(false)}
                aria-label="Close instructions"
              >
                <X size={18} />
              </button>
            </div>

            <div className="install-modal-body">
              <p className="modal-desc">
                Add this application to your phone or desktop home screen for quick access, offline launcher capabilities, and a full standalone experience:
              </p>
              
              {isIOS ? (
                <ol className="install-steps">
                  <li>
                    <span className="step-num">1</span>
                    <span>Tap the <strong>Share</strong> button <Share2 size={14} className="inline-icon" /> at the bottom of Safari.</span>
                  </li>
                  <li>
                    <span className="step-num">2</span>
                    <span>Scroll down and select <strong>Add to Home Screen</strong>.</span>
                  </li>
                  <li>
                    <span className="step-num">3</span>
                    <span>Tap <strong>Add</strong> in the top-right corner.</span>
                  </li>
                </ol>
              ) : (
                <ol className="install-steps">
                  <li>
                    <span className="step-num">1</span>
                    <span>Open your browser's options menu (the <strong>⋮</strong> or <strong>⋯</strong> icon).</span>
                  </li>
                  <li>
                    <span className="step-num">2</span>
                    <span>Choose <strong>Install app</strong> or <strong>Add to Home Screen</strong>.</span>
                  </li>
                  <li>
                    <span className="step-num">3</span>
                    <span>Confirm to launch in standalone window mode.</span>
                  </li>
                </ol>
              )}
            </div>

            <div className="install-modal-footer">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setShowIOSModal(false)}
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

