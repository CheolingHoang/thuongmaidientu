import React from 'react';

export default function BrandBackdrop() {
  const logoSrc = `${import.meta.env.BASE_URL}images/nutifood-logo.png`;

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 select-none overflow-hidden"
      style={{
        background:
          'linear-gradient(135deg, #DCEEE4 0%, #EDF6F1 38%, #F6F7EE 70%, #DAEBE1 100%)'
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 56% 46% at 14% 14%, rgba(19, 111, 67, 0.22), transparent 72%)'
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 54% 42% at 64% 74%, rgba(255, 205, 0, 0.22), transparent 70%)'
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 46% 40% at 88% 20%, rgba(30, 140, 86, 0.16), transparent 72%)'
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 36% 34% at 16% 88%, rgba(200, 16, 46, 0.07), transparent 72%)'
        }}
      />

      <div className="absolute inset-0 flex items-center justify-center px-4">
        <img
          src={logoSrc}
          alt=""
          draggable={false}
          className="ambient-bloom-drift absolute w-[104vw] max-w-[1220px] select-none object-contain"
          style={{
            filter: 'blur(34px) saturate(165%)'
          }}
        />
        <img
          src={logoSrc}
          alt=""
          draggable={false}
          className="relative w-[92vw] max-w-[1100px] select-none object-contain sm:w-[86vw] lg:w-[82vw]"
          style={{
            filter: 'blur(8px) saturate(125%)',
            opacity: 0.25
          }}
        />
      </div>
    </div>
  );
}
