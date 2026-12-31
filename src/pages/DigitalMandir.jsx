import React from "react";
import { Link } from "react-router-dom";

export default function DigitalMandir() {
  return (
    <div className="pageContainer">
      <div className="pageInner">
        <Link to="/" className="backLink">
          <span aria-hidden="true">←</span> Back to SS Studio
        </Link>

        <div className="detailCard">
          <img
            src="/mandir.jpg"
            alt="Digital Mandir"
            className="bannerImage"
          />

          <h1>Digital Mandir</h1>

          <p className="appDesc">
            Your digital companion for daily spiritual activities,
            darshan, aartis and devotional content.
          </p>

          <h2>Features</h2>

          <ul className="featureList">
            <li>Daily Darshan</li>
            <li>Aarti Collection</li>
            <li>Bhajan Audio</li>
            <li>Temple Information</li>
            <li>Festival Updates</li>
          </ul>

          <a
            href="/digital_mandir.apk"
            download
            className="downloadBtn"
          >
            Download APK
            <span aria-hidden="true">↓</span>
          </a>

          <div className="policySection">
            <h2>Privacy Policy</h2>

            <p>
              Digital Mandir does not collect, store, sell,
              rent or share personal information.
            </p>

            <a
              href="/privacy-policy.html"
              target="_blank"
              rel="noreferrer"
            >
              View Full Privacy Policy
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
