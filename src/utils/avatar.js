// The backend gives every new account this placeholder picture. startsWith also catches
// links that were saved joined onto it, when it was still pre-filled in the Settings box.
const PLACEHOLDER_AVATAR = 'https://placehold.co/200x200';

export const getAvatarUrl = (user) => {
  const url = user?.avatar?.url || '';
  return url.startsWith(PLACEHOLDER_AVATAR) ? '' : url;
};
