import { useState } from 'react';
import { getAvatarUrl } from '../../utils/avatar.js';

// Fills its parent circle with the user's picture, or their initial if there is none or it can't load
export const Avatar = ({ user }) => {
  const url = getAvatarUrl(user);
  const [failedUrl, setFailedUrl] = useState('');

  if (!url || url === failedUrl) return user?.username?.charAt(0).toUpperCase() || 'U';

  return (
    <img
      src={url}
      alt=""
      referrerPolicy="no-referrer"
      onError={() => setFailedUrl(url)}
      style={{ width: '100%', height: '100%', borderRadius: 'inherit', objectFit: 'cover' }}
    />
  );
};

export default Avatar;
