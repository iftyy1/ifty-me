import React, { useState } from 'react';

const SNOOPY_NOTES = [
  'Zzz…',
  'Happy Holidays!',
  'Merry Christmas ✦',
  'Cozy winter build',
];

export const FestiveSnoopy: React.FC = () => {
  const [noteIdx, setNoteIdx] = useState(0);
  const [bouncing, setBouncing] = useState(false);

  const handlePet = () => {
    setNoteIdx((i) => (i + 1) % SNOOPY_NOTES.length);
    setBouncing(true);
    window.setTimeout(() => setBouncing(false), 520);
  };

  return (
    <button
      type="button"
      className={`festive-snoopy ${bouncing ? 'is-happy' : ''}`}
      onClick={handlePet}
      aria-label="Snoopy wearing a Christmas hat — click to say hello"
      data-cursor="PET"
    >
      <span className="snoopy-bubble" aria-live="polite">
        {SNOOPY_NOTES[noteIdx]}
      </span>

      <svg
        className="snoopy-svg"
        viewBox="0 0 206 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-hidden="true"
      >
        {/* Subtle shadow right on the evergreen roof ledge */}
        <ellipse cx="104" cy="83.5" rx="68" ry="3.2" fill="#071d16" opacity="0.32" />

        {/* Back leg / big Snoopy paw (slightly behind) */}
        <path
          d="M 155 68 C 161 55, 164 42, 172 41 C 179 40, 182 51, 178 63 C 175 72, 169 80, 159 81"
          fill="#EAEFF3"
          stroke="#121918"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M 173 45.5 C 175 46.5, 176.5 48, 177.5 49.5" stroke="#121918" strokeWidth="1.7" strokeLinecap="round" />

        {/* Little wagging tail */}
        <path
          className="snoopy-tail"
          d="M 173 75 C 181 71, 187 68, 190 64 C 191 69, 186 77, 175 80"
          fill="#FFFFFF"
          stroke="#121918"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Santa Christmas hat (draping off the back-left of Snoopy's head) */}
        <g className="snoopy-hat">
          {/* Red felt cone */}
          <path
            d="M 40 47 C 25 40, 10 46, 7 66 C 6.5 72, 16 76, 37 74 Z"
            fill="#A81C2E"
            stroke="#121918"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* Subtle darker red fold shadow */}
          <path
            d="M 28 54 C 19 55, 13 60, 13 67"
            stroke="#7F1321"
            strokeWidth="1.9"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Fluffy white pom-pom */}
          <circle
            className="snoopy-pom"
            cx="8"
            cy="70"
            r="6.4"
            fill="#FFFFFF"
            stroke="#121918"
            strokeWidth="2.2"
          />
        </g>

        {/* Snoopy torso & rounded tummy */}
        <path
          d="M 73 62 C 92 48, 126 48, 148 61 C 156 66, 161 74, 156 81 L 72 81 Z"
          fill="#FFFFFF"
          stroke="#121918"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />

        {/* Classic black beagle spot along his back */}
        <path
          d="M 103 80 C 103 70, 125 69, 128 80 Z"
          fill="#121918"
        />

        {/* Front leg / iconic oversized Snoopy foot pointing up */}
        <path
          d="M 144 67 C 149 52, 151 35, 161 34 C 170 33, 174 47, 169 61 C 165 72, 158 80, 148 81"
          fill="#FFFFFF"
          stroke="#121918"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Foot toe ink marks */}
        <path d="M 162.5 39.5 C 165 40.5, 166.8 42, 168 44" stroke="#121918" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M 164.5 45 C 166.8 46, 168.2 47.5, 169.2 49.2" stroke="#121918" strokeWidth="1.8" strokeLinecap="round" />

        {/* Cozy folded arm & paw resting on his tummy */}
        <path
          d="M 85 69 C 91 57, 106 54, 115 60 C 119 63, 116 69, 109 69.5 C 102 70, 94 70, 89 72"
          fill="#FFFFFF"
          stroke="#121918"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M 111.5 62.5 L 114.8 63.2" stroke="#121918" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M 110.5 66 L 114 66.2" stroke="#121918" strokeWidth="1.6" strokeLinecap="round" />

        {/* Classic Peanuts Snoopy head & upward-pointing snout */}
        <path
          d="M 72 80 C 56 82, 42 78, 39 67 C 37 56, 42 47, 50 45 C 46 34, 46 18, 57 16 C 68 14, 74 28, 70 43 C 68 51, 70 57, 73.5 62"
          fill="#FFFFFF"
          stroke="#121918"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Cranberry collar & tiny gold jingle bell wrapping around the neck */}
        <path
          d="M 73.5 61.5 C 76.5 67.5, 76.5 74.5, 74 80.5"
          stroke="#A81C2E"
          strokeWidth="5.8"
          strokeLinecap="round"
        />
        <path
          d="M 71 61 C 74 67.5, 74 74.5, 71.5 80.5 M 76.2 62 C 79 67.5, 79 74.5, 76.5 80.5"
          stroke="#121918"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="77.5" cy="59.5" r="3.4" fill="#D4AA5B" stroke="#121918" strokeWidth="1.6" />
        <line x1="76.2" y1="60.4" x2="79" y2="59.2" stroke="#121918" strokeWidth="1.1" strokeLinecap="round" />

        {/* Fluffy white fur brim of the Santa hat wrapping his forehead */}
        <path
          d="M 36 46 C 32 48, 31 53, 34 57 C 31 61, 32 67, 36 70 C 35 74, 39 78, 44 76 C 47 74, 47 69, 44 65 C 46 60, 45 54, 42 51 C 43 47, 40 44, 36 46 Z"
          fill="#FFFFFF"
          stroke="#121918"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Iconic round black nose at tip of snout */}
        <ellipse
          cx="55.5"
          cy="16.5"
          rx="6.2"
          ry="4.8"
          transform="rotate(-14 55.5 16.5)"
          fill="#121918"
        />
        <ellipse
          cx="53.6"
          cy="14.9"
          rx="1.8"
          ry="1.05"
          transform="rotate(-14 53.6 14.9)"
          fill="#FFFFFF"
          opacity="0.85"
        />

        {/* Peaceful closed-eye arc & happy Peanuts smile */}
        <path
          d="M 52 46 Q 56 42.5 60 45.8"
          stroke="#121918"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M 46.5 42.5 Q 48.8 40.5 51 41.8"
          stroke="#121918"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M 67.5 45 C 67 51, 63 54.5, 58.5 53.5"
          stroke="#121918"
          strokeWidth="1.9"
          strokeLinecap="round"
        />

        {/* Classic black floppy teardrop ear resting beside his cheek */}
        <path
          d="M 55 58 C 47 57, 41 64, 43 72 C 45 78.5, 54 79.5, 59.5 74.5 C 63.5 70.5, 61.5 59.5, 55 58 Z"
          fill="#121918"
        />
      </svg>
    </button>
  );
};
