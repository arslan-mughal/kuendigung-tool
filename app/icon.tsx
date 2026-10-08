import { ImageResponse } from 'next/og';
 
// Route segment config
export const runtime = 'edge';
 
// Image metadata
export const size = {
  width: 32,
  height: 32,
};
export const contentType = 'image/png';
 
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'transparent',
        }}
      >
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" width="32" height="32">
          {/* Using your exact hex codes for the standalone icon generator */}
          <path d="M25 20C25 15.5817 28.5817 12 33 12H58.5858C60.7075 12 62.742 12.8429 64.2426 14.3431L80.6569 30.7574C82.1571 32.258 83 34.2925 83 36.4142V80C83 84.4183 79.4183 88 75 88H33C28.5817 88 25 84.4183 25 80V20Z" fill="#171b15" />
          <path d="M59 12V28C59 32.4183 62.5817 36 67 36H83L59 12Z" fill="#1f6f5c" />
          <path d="M42 54L52 64L68 44" stroke="#75b298" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    ),
    { ...size }
  );
}