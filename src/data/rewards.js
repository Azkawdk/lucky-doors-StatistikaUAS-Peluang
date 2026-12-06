import { Coins, Gem, PackageOpen, Crown, Sparkles, Circle } from 'lucide-react';
export const REWARDS = {
  bronze:    { id: 'bronze',    name: 'Bronze Coin',   coins: 50,  color: '#CD7F32', Icon: Coins, gem: false },
  silver:    { id: 'silver',    name: 'Silver Coin',   coins: 100, color: '#D5DCE8', Icon: Coins, gem: false },
  gold:      { id: 'gold',      name: 'Gold Coin',     coins: 200, color: '#F5C451', Icon: Coins, gem: false },
  crystal:   { id: 'crystal',   name: 'Crystal Gem',   coins: 300, color: '#72C9FF', Icon: Gem,   gem: true },
  legendary: { id: 'legendary', name: 'Legendary Gem', coins: 500, color: '#FF7BD5', Icon: Crown, gem: true },
  empty:     { id: 'empty',     name: 'Empty Chest',   coins: 0,   color: '#7C7A8E', Icon: PackageOpen, gem: false },
  red:       { id: 'red',       name: 'Red Gem',       coins: 50,  color: '#FF5C70', Icon: Gem,   gem: false },
  blue:      { id: 'blue',      name: 'Blue Gem',      coins: 100, color: '#5B8CFF', Icon: Gem,   gem: false },
  golden:    { id: 'golden',    name: 'Golden Gem',    coins: 300, color: '#FFD84D', Icon: Sparkles, gem: false }
};
export const FallbackIcon = Circle;
