export const AVATAR_LIST = [
  { id: 'tiger', name: 'Tiger', mlName: 'വേഗൻ', position: '0% 0%' },
  { id: 'deer', name: 'Deer', mlName: 'പുള്ളി', position: '50% 0%' },
  { id: 'robot', name: 'Robo', mlName: 'റോബോ', position: '100% 0%' },
  { id: 'hero', name: 'Super Kid', mlName: 'സൂപ്പർ കിഡ്', position: '0% 100%' },
  { id: 'boy', name: 'Raju', mlName: 'രാജു', position: '50% 100%' },
  { id: 'girl', name: 'Meenu', mlName: 'മീനു', position: '100% 100%' },
];

const byId = Object.fromEntries(AVATAR_LIST.map((avatar) => [avatar.id, avatar]));
export const getAvatar = (id) => byId[id === 'super' ? 'hero' : id] || AVATAR_LIST[0];
export function getAvatarName(id, english) {
  const avatar = getAvatar(id);
  return english ? avatar.name : avatar.mlName;
}
