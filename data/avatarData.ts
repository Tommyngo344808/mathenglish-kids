import { Avatar, AvatarAccessory, Pet } from '../types/gamification';

export const AVATARS: Avatar[] = [
  { id: 'avatar-1', name: 'Happy Kid', imageUrl: '👦', unlockLevel: 1 },
  { id: 'avatar-2', name: 'Smart Girl', imageUrl: '👧', unlockLevel: 1 },
  { id: 'avatar-3', name: 'Cool Boy', imageUrl: '🧒', unlockLevel: 1 },
  { id: 'avatar-4', name: 'Genius', imageUrl: '🤓', unlockLevel: 5 },
  { id: 'avatar-5', name: 'Superhero', imageUrl: '🦸', unlockLevel: 10 },
  { id: 'avatar-6', name: 'Wizard', imageUrl: '🧙', unlockLevel: 15 },
  { id: 'avatar-7', name: 'Astronaut', imageUrl: '👨‍🚀', unlockLevel: 20 },
  { id: 'avatar-8', name: 'Scientist', imageUrl: '👩‍🔬', unlockLevel: 25 },
];

export const ACCESSORIES: AvatarAccessory[] = [
  // Hats
  {
    id: 'hat-1',
    name: { en: 'Party Hat', vi: 'Nón tiệc' },
    type: 'HAT',
    imageUrl: '🎉',
    price: 100,
    unlockLevel: 1,
  },
  {
    id: 'hat-2',
    name: { en: 'Crown', vi: 'Vương miện' },
    type: 'HAT',
    imageUrl: '👑',
    price: 500,
    unlockLevel: 5,
  },
  {
    id: 'hat-3',
    name: { en: 'Graduation Cap', vi: 'Mũ tốt nghiệp' },
    type: 'HAT',
    imageUrl: '🎓',
    price: 300,
    unlockLevel: 3,
  },
  {
    id: 'hat-4',
    name: { en: 'Wizard Hat', vi: 'Mũ phù thủy' },
    type: 'HAT',
    imageUrl: '🧙‍♂️',
    price: 800,
    unlockLevel: 10,
  },

  // Glasses
  {
    id: 'glasses-1',
    name: { en: 'Cool Sunglasses', vi: 'Kính râm' },
    type: 'GLASSES',
    imageUrl: '😎',
    price: 200,
    unlockLevel: 2,
  },
  {
    id: 'glasses-2',
    name: { en: 'Smart Glasses', vi: 'Kính thông minh' },
    type: 'GLASSES',
    imageUrl: '🤓',
    price: 400,
    unlockLevel: 5,
  },

  // Outfits
  {
    id: 'outfit-1',
    name: { en: 'Superhero Cape', vi: 'Áo choàng siêu anh hùng' },
    type: 'OUTFIT',
    imageUrl: '🦸',
    price: 1000,
    unlockLevel: 8,
  },
  {
    id: 'outfit-2',
    name: { en: 'Space Suit', vi: 'Bộ đồ phi hành gia' },
    type: 'OUTFIT',
    imageUrl: '👨‍🚀',
    price: 1500,
    unlockLevel: 15,
  },
  {
    id: 'outfit-3',
    name: { en: 'Lab Coat', vi: 'Áo blouse' },
    type: 'OUTFIT',
    imageUrl: '👩‍🔬',
    price: 800,
    unlockLevel: 12,
  },

  // Backgrounds
  {
    id: 'bg-1',
    name: { en: 'Rainbow', vi: 'Cầu vồng' },
    type: 'BACKGROUND',
    imageUrl: '🌈',
    price: 300,
    unlockLevel: 3,
  },
  {
    id: 'bg-2',
    name: { en: 'Stars', vi: 'Sao trời' },
    type: 'BACKGROUND',
    imageUrl: '✨',
    price: 400,
    unlockLevel: 5,
  },
  {
    id: 'bg-3',
    name: { en: 'Galaxy', vi: 'Thiên hà' },
    type: 'BACKGROUND',
    imageUrl: '🌌',
    price: 1000,
    unlockLevel: 10,
  },
];

export const PETS: Pet[] = [
  {
    id: 'pet-1',
    name: { en: 'Math Dog', vi: 'Chó Toán' },
    species: 'dog',
    imageUrl: '🐕',
    level: 1,
    xp: 0,
    unlockLevel: 1,
    abilities: ['Gives hints', 'Cheers you on'],
  },
  {
    id: 'pet-2',
    name: { en: 'Smart Cat', vi: 'Mèo Thông Minh' },
    species: 'cat',
    imageUrl: '🐱',
    level: 1,
    xp: 0,
    unlockLevel: 3,
    abilities: ['Bonus XP', 'Lucky charm'],
  },
  {
    id: 'pet-3',
    name: { en: 'Wise Owl', vi: 'Cú Mèo Khôn Ngoan' },
    species: 'owl',
    imageUrl: '🦉',
    level: 1,
    xp: 0,
    unlockLevel: 5,
    abilities: ['Extra hints', 'Wisdom boost'],
  },
  {
    id: 'pet-4',
    name: { en: 'Dragon', vi: 'Rồng' },
    species: 'dragon',
    imageUrl: '🐉',
    level: 1,
    xp: 0,
    unlockLevel: 10,
    abilities: ['Double XP', 'Fire power'],
  },
  {
    id: 'pet-5',
    name: { en: 'Unicorn', vi: 'Kỳ Lân' },
    species: 'unicorn',
    imageUrl: '🦄',
    level: 1,
    xp: 0,
    unlockLevel: 15,
    abilities: ['Magic boost', 'Rainbow power'],
  },
];
