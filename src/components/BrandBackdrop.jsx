import React from 'react';

export default function BrandBackdrop() {
  const logoSrc = `${import.meta.env.BASE_URL}images/nutifood-logo.png`;

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 select-none overflow-hidden"
      style={{
        backgroundColor: '#EDF6F1',
        backgroundImage: [
          'radial-gradient(ellipse 56% 46% at 14% 14%, rgba(19, 111, 67, 0.2), transparent 72%)',
          'radial-gradient(ellipse 54% 42% at 64% 74%, rgba(255, 205, 0, 0.18), transparent 70%)',
          'radial-gradient(ellipse 46% 40% at 88% 20%, rgba(200, 16, 46, 0.1), transparent 72%)',
          'radial-gradient(ellipse 38% 36% at 16% 88%, rgba(200, 16, 46, 0.08), transparent 72%)',
          'linear-gradient(135deg, #DCEEE4 0%, #EDF6F1 38%, #FBF8F3 72%, #DAEBE1 100%)'
        ].join(', ')
      }}
    >
      <div className="hidden md:flex absolute inset-0 items-center justify-center px-4">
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
          className="relative w-[86vw] max-w-[1100px] select-none object-contain lg:w-[82vw]"
          style={{
            filter: 'blur(8px) saturate(125%)',
            opacity: 0.25
          }}
        />
      </div>
    </div>
  );
}
