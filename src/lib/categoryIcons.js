import {
    Baby,
    BookOpen,
    Car,
    CookingPot,
    Dumbbell,
    Footprints,
    Gamepad2,
    Gem,
    Headphones,
    Laptop,
    PawPrint,
    Refrigerator,
    Shirt,
    ShoppingBasket,
    Smartphone,
    Sofa,
    Sparkles,
    Tag,
    Watch,
} from 'lucide-react';

/**
 * Keyword -> icon, used when a category has no image uploaded. First match
 * wins, so specific rules (footwear) must come before broad ones ("wear"
 * in apparel).
 */
const ICON_RULES = [
    [/mobile|phone/i, Smartphone],
    [/laptop|computer/i, Laptop],
    [/electronic|gadget|audio|headphone/i, Headphones],
    [/foot|shoe|sneaker/i, Footprints],
    [/apparel|fashion|cloth|wear|shirt/i, Shirt],
    [/watch/i, Watch],
    [/jewel/i, Gem],
    [/beauty|cosmetic|personal care/i, Sparkles],
    [/furniture|home|decor/i, Sofa],
    [/kitchen|cook/i, CookingPot],
    [/appliance/i, Refrigerator],
    [/grocery|food/i, ShoppingBasket],
    [/book/i, BookOpen],
    [/sport|fitness|gym/i, Dumbbell],
    [/toy|game/i, Gamepad2],
    [/baby|kid/i, Baby],
    [/pet/i, PawPrint],
    [/auto|car|bike/i, Car],
];

/** Picks a lucide icon component for a category name. */
export function categoryIcon(name = '') {
    const rule = ICON_RULES.find(([pattern]) => pattern.test(name));
    return rule ? rule[1] : Tag;
}
