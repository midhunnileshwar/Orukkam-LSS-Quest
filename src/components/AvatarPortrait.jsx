import React from 'react';
import { getAvatar } from '../data/avatars';
import sheet from '../assets/companions.webp';

export default function AvatarPortrait({ id, size = 40 }) {
  return (
    <span
      aria-hidden="true"
      className="avatar-portrait"
      style={{
        width: size,
        aspectRatio: '1 / 1',
        backgroundImage: 'url(' + sheet + ')',
        backgroundPosition: getAvatar(id).position,
      }}
    />
  );
}
