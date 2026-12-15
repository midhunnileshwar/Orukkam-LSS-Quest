import React from 'react';

export default function PortalBrand() {
  return (
    <div className="portal-brand">
      <img src={import.meta.env.BASE_URL + 'orukkam-mark.webp'} width="44" height="44" alt="" />
      <span>Orukkam</span>
    </div>
  );
}
