export const COFFEE_TYPES = [
  { id: 1, name: 'Espresso', caffeinePerMl: 2.12, icon: '☕' },
  { id: 2, name: 'Americano', caffeinePerMl: 0.53, icon: '☕' },
  { id: 3, name: 'Latte', caffeinePerMl: 0.43, icon: '🥛' },
  { id: 4, name: 'Cappuccino', caffeinePerMl: 0.53, icon: '☕' },
  { id: 5, name: 'Mocha', caffeinePerMl: 0.43, icon: '🍫' },
  { id: 6, name: 'Cold Brew', caffeinePerMl: 0.67, icon: '🧊' },
  { id: 7, name: 'Macchiato', caffeinePerMl: 1.33, icon: '☕' },
  { id: 8, name: 'Flat White', caffeinePerMl: 0.53, icon: '🥛' },
];

export const TOPPINGS = [
  { id: 1, name: 'Tanpa Tambahan', calories: 0 },
  { id: 2, name: 'Gula (1 sendok)', calories: 16 },
  { id: 3, name: 'Gula (2 sendok)', calories: 32 },
  { id: 4, name: 'Vanilla Syrup', calories: 20 },
  { id: 5, name: 'Caramel Syrup', calories: 25 },
  { id: 6, name: 'Hazelnut Syrup', calories: 20 },
  { id: 7, name: 'Whipped Cream', calories: 50 },
];

export const CAFFEINE_LIMITS = {
  safe: 200,
  moderate: 300,
  high: 400,
};
