import React from 'react';

const UrgencyBadge = ({ level }) => {
  let bgColor, color;

  switch (level?.toLowerCase()) {
    case 'high':
    case 'seek urgent care':
      bgColor = '#fef2f2';
      color = 'var(--urgency-high)';
      break;
    case 'medium':
    case 'visit clinic soon':
      bgColor = '#fffbeb';
      color = 'var(--urgency-med)';
      break;
    case 'low':
    case 'self-care':
    default:
      bgColor = '#f0fdf4';
      color = 'var(--urgency-low)';
      break;
  }

  return (
    <span style={{
      backgroundColor: bgColor,
      color: color,
      padding: '0.25rem 0.75rem',
      borderRadius: '999px',
      fontSize: '0.85rem',
      fontWeight: 600,
      display: 'inline-block',
      border: `1px solid ${color}`
    }}>
      {level}
    </span>
  );
};

export default UrgencyBadge;
