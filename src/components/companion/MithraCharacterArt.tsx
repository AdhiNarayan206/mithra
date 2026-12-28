import type { RefObject } from "react";

export type MithraArtVariant = "bust" | "face";

interface CharacterSvgProps {
  svgRef: RefObject<SVGSVGElement | null>;
  uid: string;
  variant: MithraArtVariant;
}

const VIEW_BOX: Record<MithraArtVariant, string> = {
  bust: "0 0 240 280",
  face: "46 52 148 148",
};

function EyeContents({ uid }: { uid: string }) {
  return (
    <>
      <ellipse cx="0" cy="0" rx="13" ry="15" fill="#fffaf3" />
      <circle cx="0" cy="1.5" r="10.5" fill={`url(#${uid}-iris)`} />
      <circle cx="0" cy="1.5" r="10.5" fill="none" stroke="var(--mc-iris-deep)" strokeOpacity="0.45" strokeWidth="1" />
      <ellipse cx="0" cy="2.5" rx="4.3" ry="5.4" fill="#2c1c12" />
      <ellipse cx="0" cy="8" rx="6" ry="3" fill="var(--mc-iris-light)" opacity="0.72" />
      <circle cx="-4.6" cy="-4" r="3.6" fill="#ffffff" opacity="0.96" />
      <circle cx="4.6" cy="5.2" r="1.7" fill="#ffffff" opacity="0.9" />
    </>
  );
}

/*
 * Layered SVG art for Mithra, the anime-style companion (viewBox 240 x 280).
 * The parent (MithraCharacter) animates these groups by `data-part` name.
 * Static attributes below are the neutral idle frame, so SSR already shows her.
 */
export function CharacterSvg({ svgRef, uid, variant }: CharacterSvgProps) {
  return (
    <svg
      ref={svgRef}
      className="mchar__svg"
      viewBox={VIEW_BOX[variant]}
      preserveAspectRatio={variant === "face" ? "xMidYMid slice" : "xMidYMax meet"}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}-hair`} gradientUnits="userSpaceOnUse" x1="0" y1="36" x2="0" y2="240">
          <stop offset="0" stopColor="#f8f5ef" />
          <stop offset="0.55" stopColor="var(--mc-hair)" />
          <stop offset="1" stopColor="var(--mc-hair-shade)" />
        </linearGradient>
        <linearGradient id={`${uid}-hairBack`} gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="248">
          <stop offset="0" stopColor="var(--mc-hair-shade)" />
          <stop offset="1" stopColor="var(--mc-hair-deep)" />
        </linearGradient>
        <linearGradient id={`${uid}-skin`} gradientUnits="userSpaceOnUse" x1="0" y1="60" x2="0" y2="190">
          <stop offset="0" stopColor="#fcece1" />
          <stop offset="0.6" stopColor="var(--mc-skin)" />
          <stop offset="1" stopColor="var(--mc-skin-shade)" />
        </linearGradient>
        <linearGradient id={`${uid}-iris`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--mc-iris-deep)" />
          <stop offset="0.42" stopColor="var(--mc-iris)" />
          <stop offset="1" stopColor="var(--mc-iris-light)" />
        </linearGradient>
        <linearGradient id={`${uid}-flame`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd27d" />
          <stop offset="0.5" stopColor="var(--mc-iris)" />
          <stop offset="1" stopColor="#e27400" />
        </linearGradient>
        <linearGradient id={`${uid}-blazer`} gradientUnits="userSpaceOnUse" x1="0" y1="200" x2="0" y2="280">
          <stop offset="0" stopColor="var(--mc-blazer-light)" />
          <stop offset="1" stopColor="var(--mc-blazer)" />
        </linearGradient>
        <clipPath id={`${uid}-eye`}>
          <ellipse cx="0" cy="0" rx="13" ry="15" />
        </clipPath>
        <clipPath id={`${uid}-mouth`}>
          <ellipse cx="0" cy="0" rx="7.2" ry="7.6" />
        </clipPath>
      </defs>

      {/* ---- Back hair ---- */}
      <g data-part="back-hair">
        <path
          d="M120 32 C178 30 210 70 208 130 C207 172 200 208 180 240 C172 250 154 248 146 238 L94 238 C86 248 68 250 60 240 C40 208 33 172 32 130 C30 70 62 30 120 32 Z"
          fill={`url(#${uid}-hairBack)`}
        />
        <path
          d="M120 32 C178 30 210 70 208 130 C206 152 202 174 195 196 C192 160 188 110 160 82 C146 68 132 58 120 54 C108 58 94 68 80 82 C52 110 48 160 45 196 C38 174 34 152 32 130 C30 70 62 30 120 32 Z"
          fill="var(--mc-hair-shade)"
          opacity="0.55"
        />
      </g>

      {/* ---- Body: neck, blazer, shirt, orange ribbon ---- */}
      <g data-part="body">
        <path
          d="M108 166 H132 V198 C132 207 126 212 120 216 C114 212 108 207 108 198 Z"
          fill="var(--mc-skin-shade)"
        />
        <path
          d="M108 170 C112 181 116 184 120 184 C124 184 128 181 132 170 V180 C128 189 124 191 120 191 C116 191 112 189 108 180 Z"
          fill="var(--mc-skin-deep)"
          opacity="0.55"
        />
        <path
          d="M26 280 C28 240 54 216 96 205 L120 238 L144 205 C186 216 212 240 214 280 Z"
          fill={`url(#${uid}-blazer)`}
        />
        <path d="M96 205 L120 240 L144 205 L132 197 L120 216 L108 197 Z" fill="#f4f0e8" />
        <path
          d="M96 205 L120 240 L106 253 C93 240 83 227 77 214 Z"
          fill="var(--mc-blazer-light)"
          stroke="#232323"
          strokeOpacity="0.25"
          strokeWidth="1"
        />
        <path
          d="M144 205 L120 240 L134 253 C147 240 157 227 163 214 Z"
          fill="var(--mc-blazer-light)"
          stroke="#232323"
          strokeOpacity="0.25"
          strokeWidth="1"
        />
        {/* Ribbon bow */}
        <g fill="var(--mc-iris)">
          <path d="M120 234 L100 223 C96 230 96 240 101 247 Z" />
          <path d="M120 234 L140 223 C144 230 144 240 139 247 Z" />
          <path d="M116 238 L105 262 L117 255 Z" />
          <path d="M124 238 L135 262 L123 255 Z" />
        </g>
        <path d="M108 230 L116 236 M132 230 L124 236" stroke="#c96a00" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="120" cy="234" r="4.6" fill="#d97400" />
        {/* Tiny lamp pin on the lapel */}
        <circle cx="88" cy="233" r="2.3" fill="var(--mc-iris)" />
      </g>

      {/* ---- Head ---- */}
      <g data-part="head">
        <path
          d="M68 116 C68 82 92 62 120 62 C148 62 172 82 172 116 C172 144 162 168 140 181 C132 186 108 186 100 181 C78 168 68 144 68 116 Z"
          fill={`url(#${uid}-skin)`}
        />
        {/* Soft shadow under the fringe */}
        <path
          d="M70 118 C80 100 98 90 120 90 C142 90 160 100 170 118 C166 98 148 78 120 78 C92 78 74 98 70 118 Z"
          fill="var(--mc-skin-shade)"
          opacity="0.38"
        />
        <ellipse data-part="blush-l" cx="84" cy="151" rx="9.5" ry="4.5" fill="var(--mc-iris)" opacity="0.22" />
        <ellipse data-part="blush-r" cx="156" cy="151" rx="9.5" ry="4.5" fill="var(--mc-iris)" opacity="0.22" />
        <path
          d="M121 145 L122.5 149 L120 149.5"
          fill="none"
          stroke="var(--mc-skin-deep)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Left eye (viewer's left) */}
        <g data-part="eye-l" transform="translate(95 133)">
          <g data-part="eye-open-l">
            <g clipPath={`url(#${uid}-eye)`}>
              <g data-part="gaze-l">
                <EyeContents uid={uid} />
              </g>
            </g>
            <path
              d="M-15 -3 C-11 -16 9 -18 15 -5"
              fill="none"
              stroke="#232323"
              strokeWidth="4.4"
              strokeLinecap="round"
            />
            <path d="M-14.5 -4 L-18.5 -8.5" fill="none" stroke="#232323" strokeWidth="2.6" strokeLinecap="round" />
            <path
              d="M-5 15.5 Q0 17 5 15.5"
              fill="none"
              stroke="#232323"
              strokeOpacity="0.32"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>
          <path
            data-part="eye-happy-l"
            d="M-13 4 Q0 -10 13 4"
            fill="none"
            stroke="#232323"
            strokeWidth="4.2"
            strokeLinecap="round"
            opacity="0"
          />
        </g>

        {/* Right eye (viewer's right) */}
        <g data-part="eye-r" transform="translate(145 133)">
          <g data-part="eye-open-r">
            <g clipPath={`url(#${uid}-eye)`}>
              <g data-part="gaze-r">
                <EyeContents uid={uid} />
              </g>
            </g>
            <path
              d="M-15 -5 C-9 -18 11 -16 15 -3"
              fill="none"
              stroke="#232323"
              strokeWidth="4.4"
              strokeLinecap="round"
            />
            <path d="M14.5 -4 L18.5 -8.5" fill="none" stroke="#232323" strokeWidth="2.6" strokeLinecap="round" />
            <path
              d="M-5 15.5 Q0 17 5 15.5"
              fill="none"
              stroke="#232323"
              strokeOpacity="0.32"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>
          <path
            data-part="eye-happy-r"
            d="M-13 4 Q0 -10 13 4"
            fill="none"
            stroke="#232323"
            strokeWidth="4.2"
            strokeLinecap="round"
            opacity="0"
          />
        </g>

        {/* Brows */}
        <path
          data-part="brow-l"
          d="M82 108 Q95 102 108 106"
          fill="none"
          stroke="#232323"
          strokeOpacity="0.62"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          data-part="brow-r"
          d="M132 106 Q145 102 158 108"
          fill="none"
          stroke="#232323"
          strokeOpacity="0.62"
          strokeWidth="2.6"
          strokeLinecap="round"
        />

        {/* Mouth: soft smile, plus an open mouth used for speaking and delight */}
        <g data-part="mouth-smile" transform="translate(120 160)" opacity="1">
          <path d="M-8 -2 Q0 5.5 8 -2" fill="none" stroke="#232323" strokeWidth="2.6" strokeLinecap="round" />
        </g>
        <g data-part="mouth-open" transform="translate(120 161) scale(1 0.001)" opacity="0">
          <ellipse cx="0" cy="0" rx="7.2" ry="7.6" fill="#3a1f1a" />
          <g clipPath={`url(#${uid}-mouth)`}>
            <ellipse cx="0" cy="5.2" rx="6" ry="4.4" fill="var(--mc-lip)" />
          </g>
        </g>
      </g>

      {/* ---- Flame tuft (drawn under the fringe so its base tucks into the hair) ---- */}
      <g data-part="flame">
        <path
          d="M120 47 C108 41 106 27 122 4 C122 16 134 25 132 39 C130 45 126 48 120 47 Z"
          fill={`url(#${uid}-flame)`}
        />
        <path
          d="M120 44 C114 39 114 31 122 18 C123 27 127 33 125 40 C124 43 122 45 120 44 Z"
          fill="#ffe3ae"
          opacity="0.92"
        />
        <circle cx="120" cy="46" r="4.2" fill="var(--mc-iris)" opacity="0.35" />
      </g>

      {/* ---- Front hair: cap, pointed fringe locks, shine and strand lines ---- */}
      <g data-part="hair-front">
        <path
          d="M120 36 C174 34 204 74 202 132 C194 112 180 98 164 93 C140 86 100 86 76 93 C60 98 46 112 38 132 C36 74 66 34 120 36 Z"
          fill={`url(#${uid}-hair)`}
        />
        <path d="M60 96 C54 106 52 116 54 126 C62 118 70 108 76 96 Z" fill={`url(#${uid}-hair)`} />
        <path d="M76 92 C72 102 74 112 82 120 C86 110 90 100 92 88 Z" fill={`url(#${uid}-hair)`} />
        <path d="M92 86 C92 96 98 106 106 112 C108 102 112 94 116 84 Z" fill={`url(#${uid}-hair)`} />
        <path d="M116 84 C118 94 126 104 138 110 C136 100 140 92 148 86 Z" fill={`url(#${uid}-hair)`} />
        <path d="M148 86 C152 98 162 110 174 118 C174 106 172 96 166 92 Z" fill={`url(#${uid}-hair)`} />
        <path d="M166 92 C174 102 184 112 192 124 C192 112 186 100 178 92 Z" fill={`url(#${uid}-hair)`} />
        <path
          d="M106 92 C108 100 112 107 116 111 M136 90 C140 99 146 106 154 112 M82 94 C80 103 78 110 76 116"
          fill="none"
          stroke="var(--mc-hair-deep)"
          strokeOpacity="0.36"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M72 70 C94 56 148 56 170 70"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.64"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M86 79 C98 72 110 69 122 69"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.46"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>

      {/* ---- Long side locks ---- */}
      <g data-part="lock-l">
        <path
          d="M62 98 C50 122 42 160 44 196 C46 214 52 226 62 232 C66 214 64 194 66 174 C68 146 74 120 78 102 Z"
          fill={`url(#${uid}-hair)`}
        />
        <path
          d="M56 108 C50 132 46 166 48 198"
          fill="none"
          stroke="var(--mc-hair-deep)"
          strokeOpacity="0.3"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path d="M46 210 C52 216 59 216 63 212" fill="none" stroke="var(--mc-iris)" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g data-part="lock-r">
        <path
          d="M178 98 C190 122 198 160 196 196 C194 214 188 226 178 232 C174 214 176 194 174 174 C172 146 166 120 162 102 Z"
          fill={`url(#${uid}-hair)`}
        />
        <path
          d="M184 108 C190 132 194 166 192 198"
          fill="none"
          stroke="var(--mc-hair-deep)"
          strokeOpacity="0.3"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path d="M194 210 C188 216 181 216 177 212" fill="none" stroke="var(--mc-iris)" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* ---- Hair accessories: two orange pins, a little lamp star ---- */}
      <g transform="translate(75 86) rotate(-26)">
        <rect x="-7" y="-1.8" width="14" height="3.6" rx="1.8" fill="var(--mc-iris)" />
      </g>
      <g transform="translate(79 91) rotate(16)">
        <rect x="-7" y="-1.8" width="14" height="3.6" rx="1.8" fill="var(--mc-iris)" />
      </g>
      <path
        transform="translate(174 92)"
        d="M0 -8 L2.2 -2.2 L8 0 L2.2 2.2 L0 8 L-2.2 2.2 L-8 0 L-2.2 -2.2 Z"
        fill="var(--mc-iris)"
      />

      {/* ---- Twinkles (animated per state) ---- */}
      <g data-part="sparkle-0" transform="translate(40 66) scale(1)" opacity="0.3">
        <path d="M0 -7 L1.9 -1.9 L7 0 L1.9 1.9 L0 7 L-1.9 1.9 L-7 0 L-1.9 -1.9 Z" fill="var(--mc-iris)" />
      </g>
      <g data-part="sparkle-1" transform="translate(202 88) scale(0.8)" opacity="0.25">
        <path d="M0 -7 L1.9 -1.9 L7 0 L1.9 1.9 L0 7 L-1.9 1.9 L-7 0 L-1.9 -1.9 Z" fill="#f4f0e8" />
      </g>
      <g data-part="sparkle-2" transform="translate(192 34) scale(0.62)" opacity="0.3">
        <path d="M0 -7 L1.9 -1.9 L7 0 L1.9 1.9 L0 7 L-1.9 1.9 L-7 0 L-1.9 -1.9 Z" fill="var(--mc-iris)" />
      </g>
      <g data-part="sparkle-3" transform="translate(44 150) scale(0.72)" opacity="0.2">
        <path d="M0 -7 L1.9 -1.9 L7 0 L1.9 1.9 L0 7 L-1.9 1.9 L-7 0 L-1.9 -1.9 Z" fill="#f4f0e8" />
      </g>

      {/* ---- Little hearts that float up while she is being patted ---- */}
      <g data-part="hearts" className="mchar__hearts" aria-hidden="true">
        <g transform="translate(60 82)">
          <path
            className="mchar__heart"
            style={{ animationDelay: "0ms" }}
            d="M0 3.6 C-4.2 -0.8 -8.4 2.4 -5.4 6.6 L0 11.6 L5.4 6.6 C8.4 2.4 4.2 -0.8 0 3.6 Z"
            fill="var(--mc-iris)"
          />
        </g>
        <g transform="translate(184 56)">
          <path
            className="mchar__heart"
            style={{ animationDelay: "260ms" }}
            d="M0 3.6 C-4.2 -0.8 -8.4 2.4 -5.4 6.6 L0 11.6 L5.4 6.6 C8.4 2.4 4.2 -0.8 0 3.6 Z"
            fill="#f4f0e8"
          />
        </g>
        <g transform="translate(196 110)">
          <path
            className="mchar__heart"
            style={{ animationDelay: "520ms" }}
            d="M0 3.6 C-4.2 -0.8 -8.4 2.4 -5.4 6.6 L0 11.6 L5.4 6.6 C8.4 2.4 4.2 -0.8 0 3.6 Z"
            fill="var(--mc-iris)"
          />
        </g>
      </g>
    </svg>
  );
}
