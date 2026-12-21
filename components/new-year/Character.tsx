"use client";

import { useId } from "react";
import styles from "./Character.module.css";

type CharacterProps = {
  gender: "male" | "female";
  mood?: "happy" | "wave" | "love" | "excited" | "point";
  size?: number;
};

export default function Character({
  gender,
  mood = "happy",
  size = 190,
}: CharacterProps) {
  const female = gender === "female";

  const id = useId().replace(/:/g, "");

  const faceId = `face-${id}`;
  const hairId = `hair-${id}`;
  const shirtId = `shirt-${id}`;
  const hatId = `hat-${id}`;
  const blushId = `blush-${id}`;

  return (
    <div
      className={`${styles.wrapper} ${styles[mood]}`}
      style={{ width: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 300 300"
        className={styles.character}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Face gradient */}

          <radialGradient
            id={faceId}
            cx="38%"
            cy="28%"
            r="80%"
          >
            <stop offset="0%" stopColor="#fff0c9" />
            <stop offset="55%" stopColor="#ffd094" />
            <stop offset="100%" stopColor="#e99b56" />
          </radialGradient>

          {/* Hair gradient */}

          <linearGradient
            id={hairId}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#724235" />
            <stop offset="50%" stopColor="#452633" />
            <stop offset="100%" stopColor="#25172b" />
          </linearGradient>

          {/* Clothing */}

          <linearGradient
            id={shirtId}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor={female ? "#ff96bb" : "#73c9ff"}
            />

            <stop
              offset="100%"
              stopColor={female ? "#d72b68" : "#325fc7"}
            />
          </linearGradient>

          {/* Party hat */}

          <linearGradient
            id={hatId}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#dc9aff" />
            <stop offset="100%" stopColor="#7534dc" />
          </linearGradient>

          {/* Cheeks */}

          <radialGradient id={blushId}>
            <stop
              offset="0%"
              stopColor="#ff7085"
              stopOpacity="0.8"
            />

            <stop
              offset="100%"
              stopColor="#ff7085"
              stopOpacity="0"
            />
          </radialGradient>
        </defs>

        {/* Ground shadow */}

        <ellipse
          cx="150"
          cy="280"
          rx="78"
          ry="11"
          fill="#000000"
          opacity="0.18"
          className={styles.shadow}
        />

        {/* Decorative sparkles */}

        <g className={styles.sparkleOne}>
          <path
            d="M43 48 L48 62 L62 67 L48 72 L43 86 L38 72 L24 67 L38 62 Z"
            fill="#ffde79"
          />
        </g>

        <g className={styles.sparkleTwo}>
          <path
            d="M255 40 L259 51 L270 55 L259 59 L255 70 L251 59 L240 55 L251 51 Z"
            fill="#fff0ae"
          />
        </g>

        <g className={styles.sparkleThree}>
          <path
            d="M35 206 L39 216 L49 220 L39 224 L35 234 L31 224 L21 220 L31 216 Z"
            fill="#c4a4ff"
          />
        </g>

        {/* Female back hair */}

        {female && (
          <path
            d="M68 200
               Q36 90 79 57
               Q150 9 218 61
               Q263 105 228 216
               Q218 243 194 229
               L99 230
               Q70 239 68 200Z"
            fill={`url(#${hairId})`}
          />
        )}

        {/* Body */}

        <path
          d="M79 255
             Q77 203 111 190
             Q150 174 189 190
             Q223 203 221 255
             Q150 291 79 255Z"
          fill={`url(#${shirtId})`}
        />

        {/* Shirt detail */}

        <path
          d="M107 196
             Q150 233 193 196"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.7"
          strokeWidth="6"
          strokeLinecap="round"
        />

        <circle cx="150" cy="229" r="4" fill="#fff2c0" />
        <circle cx="150" cy="245" r="4" fill="#fff2c0" />

        {/* Left arm */}

        <path
          d="M92 207 Q65 214 66 244"
          stroke={female ? "#e54a82" : "#477ad9"}
          strokeWidth="27"
          strokeLinecap="round"
          fill="none"
        />

        <circle
          cx="65"
          cy="247"
          r="15"
          fill={`url(#${faceId})`}
        />

        {/* Animated waving hand */}

        <g className={styles.wavingArm}>
          <path
            d="M207 213
               Q242 217 250 178"
            stroke={female ? "#e54a82" : "#477ad9"}
            strokeWidth="27"
            strokeLinecap="round"
            fill="none"
          />

          <g transform="translate(250 159) rotate(12)">
            <rect
              x="-17"
              y="-7"
              width="34"
              height="36"
              rx="16"
              fill={`url(#${faceId})`}
              stroke="#e4a16b"
              strokeWidth="1"
            />

            <rect
              x="-16"
              y="-22"
              width="8"
              height="25"
              rx="4"
              fill="#ffcf95"
            />

            <rect
              x="-7"
              y="-30"
              width="8"
              height="30"
              rx="4"
              fill="#ffdbab"
            />

            <rect
              x="2"
              y="-27"
              width="8"
              height="28"
              rx="4"
              fill="#ffd5a0"
            />

            <rect
              x="11"
              y="-19"
              width="7"
              height="23"
              rx="4"
              fill="#ffce92"
            />

            <rect
              x="-24"
              y="0"
              width="11"
              height="23"
              rx="5"
              fill="#ffce92"
              transform="rotate(-35 -18 10)"
            />

            <path
              d="M-10 12 Q0 5 10 12"
              fill="none"
              stroke="#eeb17b"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* Animated head */}

        <g className={styles.head}>
          {/* Ears */}

          <circle
            cx="72"
            cy="136"
            r="18"
            fill="#efad75"
          />

          <circle
            cx="228"
            cy="136"
            r="18"
            fill="#efad75"
          />

          <circle cx="72" cy="136" r="9" fill="#e99a73" />
          <circle cx="228" cy="136" r="9" fill="#e99a73" />

          {/* Face */}

          <ellipse
            cx="150"
            cy="127"
            rx="82"
            ry="83"
            fill={`url(#${faceId})`}
          />

          {/* Hair */}

          {female ? (
            <>
              <path
                d="M69 130
                   Q40 71 90 42
                   Q149 9 207 43
                   Q243 65 231 132
                   Q201 115 186 70
                   Q140 101 91 98
                   Q79 108 69 130Z"
                fill={`url(#${hairId})`}
              />

              <path
                d="M89 81 Q137 55 178 54"
                stroke="#9b6553"
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
                opacity="0.45"
              />

              <path
                d="M80 93 Q60 147 82 189"
                stroke="#452635"
                strokeWidth="15"
                strokeLinecap="round"
                fill="none"
              />

              <path
                d="M220 94 Q239 147 218 189"
                stroke="#452635"
                strokeWidth="15"
                strokeLinecap="round"
                fill="none"
              />

              {/* Earrings */}

              <circle
                cx="72"
                cy="152"
                r="6"
                fill="#ffdc70"
              />

              <circle
                cx="228"
                cy="152"
                r="6"
                fill="#ffdc70"
              />
            </>
          ) : (
            <>
              <path
                d="M70 120
                   Q43 69 74 49
                   Q81 24 121 32
                   Q148 5 181 30
                   Q220 24 228 57
                   Q248 78 227 119
                   Q217 87 192 80
                   Q172 92 149 82
                   Q111 104 89 83
                   Q76 97 70 120Z"
                fill={`url(#${hairId})`}
              />

              <path
                d="M91 59 Q120 39 151 51"
                fill="none"
                stroke="#99604d"
                strokeWidth="7"
                strokeLinecap="round"
                opacity="0.5"
              />
            </>
          )}

          {/* Eyebrows */}

          <g className={styles.eyebrows}>
            <path
              d="M101 111 Q115 102 128 110"
              stroke="#633927"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />

            <path
              d="M172 110 Q186 102 199 111"
              stroke="#633927"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          {/* Cute eyes */}

          {mood === "love" ? (
            <g className={styles.heartEyes}>
              <path
                d="M115 150
                   C85 130 104 114 115 128
                   C126 114 145 130 115 150Z"
                fill="#ef3d69"
              />

              <path
                d="M185 150
                   C155 130 174 114 185 128
                   C196 114 215 130 185 150Z"
                fill="#ef3d69"
              />
            </g>
          ) : (
            <g className={styles.eyes}>
              <ellipse
                cx="115"
                cy="134"
                rx="12"
                ry="16"
                fill="#302037"
              />

              <ellipse
                cx="185"
                cy="134"
                rx="12"
                ry="16"
                fill="#302037"
              />

              <circle
                cx="111"
                cy="128"
                r="4.5"
                fill="#ffffff"
              />

              <circle
                cx="181"
                cy="128"
                r="4.5"
                fill="#ffffff"
              />

              <circle
                cx="120"
                cy="140"
                r="2"
                fill="#ffffff"
                opacity="0.7"
              />

              <circle
                cx="190"
                cy="140"
                r="2"
                fill="#ffffff"
                opacity="0.7"
              />

              {female && (
                <>
                  <path
                    d="M105 124 L99 119"
                    stroke="#302037"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  <path
                    d="M195 124 L201 119"
                    stroke="#302037"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </>
              )}
            </g>
          )}

          {/* Rosy cheeks */}

          <ellipse
            cx="99"
            cy="156"
            rx="21"
            ry="12"
            fill={`url(#${blushId})`}
          />

          <ellipse
            cx="201"
            cy="156"
            rx="21"
            ry="12"
            fill={`url(#${blushId})`}
          />

          {/* Nose */}

          <path
            d="M145 147 Q150 154 155 147"
            stroke="#db975e"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />

          {/* Smiling mouth */}

          <g className={styles.mouth}>
            <path
              d="M126 163
                 Q150 170 174 163
                 Q168 190 150 190
                 Q132 190 126 163Z"
              fill="#7e2940"
            />

            <path
              d="M136 183
                 Q150 172 164 183
                 Q150 194 136 183Z"
              fill="#ff7890"
            />

            <path
              d="M130 165 Q150 171 170 165"
              stroke="#fff9ec"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          {/* New Year party hat */}

          <g className={styles.partyHat}>
            <path
              d="M160 45 L196 8 L223 66 Z"
              fill={`url(#${hatId})`}
              stroke="#f9d778"
              strokeWidth="2"
            />

            <path
              d="M176 30 L213 45"
              stroke="#ffda74"
              strokeWidth="6"
            />

            <path
              d="M160 45 Q191 63 223 66"
              stroke="#ffda74"
              strokeWidth="7"
              strokeLinecap="round"
              fill="none"
            />

            <circle
              cx="196"
              cy="9"
              r="8"
              fill="#ffdf82"
            />

            <circle
              cx="194"
              cy="6"
              r="3"
              fill="#fff8d3"
            />
          </g>
        </g>

        {/* Floating hearts */}

        <g className={styles.hearts}>
          <path
            d="M48 126
               C20 107 37 90 48 104
               C59 90 76 107 48 126Z"
            fill="#ff688d"
          />

          <path
            d="M263 104
               C240 89 254 75 263 86
               C272 75 286 89 263 104Z"
            fill="#ff9eba"
          />
        </g>
      </svg>
    </div>
  );
}