import React, { useState } from 'react';
import './PublicNoticeModal.css';

const PublicNoticeModal = () => {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="public-notice-overlay">
      <div className="public-notice-modal">
        <div className="public-notice-header">
          <h2>PUBLIC NOTICE</h2>
          <button className="public-notice-close" onClick={() => setIsOpen(false)} aria-label="Close Notice">
            ×
          </button>
        </div>
        <div className="public-notice-content">
          <p>
            It has come to our notice that some financial fraudsters are using the name of our Company for delivering their financial products/services through the electronic and web-based apps. We being a responsible financial entity hereby inform you that such apps are neither developed nor used by us for delivering any of our financial products/services.
          </p>
          <p>
            Thus, in view of the interest of the public at large, we appeal to all our clients, customers and general masses not to entertain into such apps and also do not share any of your personal information, data, etc. through such apps. In case, you notice any such instances, please inform to us immediately by Email : <strong>sabrimalafpl@gmail.com</strong> or Telephone :- 06742303999, 06743137080.
          </p>
          <ul>
            <li>Compliance Officer</li>
            <li>Sabrimala Fintech Pvt Ltd</li>
            <li>Plot No-21, Nuagaon square, Lingi Pur</li>
            <li>Raghunath Pur,Bhubaneswar, Odisha, 751002</li>
          </ul>
          <div className="public-notice-footer">
            <strong>Issued in public interest by Sabrimala Fintech Pvt Ltd</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicNoticeModal;
