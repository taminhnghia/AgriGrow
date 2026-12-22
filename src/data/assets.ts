export const MEDIA_ASSETS = {
  hero: '/src/assets/images/hero_vietnam_farm_1797909567608.jpg',
  factory: '/src/assets/images/factory_production_1797909568171.jpg',
  npk: '/src/assets/images/product_npk_bag_1797909566956.jpg',
  organic: '/src/assets/images/product_organic_liquid_1797909569048.jpg',
  durian: '/src/assets/images/crop_durian_orchard_1797909566428.jpg',
  coffee: '/src/assets/images/crop_coffee_highlands_1797909569489.jpg',
} as const;

export type MediaKey = keyof typeof MEDIA_ASSETS;

export const MEDIA_ALT: Record<MediaKey, string> = {
  hero: 'Toàn cảnh đồng ruộng bậc thang và vườn cây ăn trái Việt Nam lúc bình minh',
  factory: 'Dây chuyền sản xuất và đóng gói phân bón tự động hiện đại',
  npk: 'Hạt phân bón NPK và bao bì mẫu tối giản trên nền đá sáng',
  organic: 'Chai dinh dưỡng hữu cơ sinh học cùng đất màu mỡ và mầm cây',
  durian: 'Vườn sầu riêng xanh tốt sai trái tại Việt Nam',
  coffee: 'Rẫy cà phê trên đất đỏ bazan Tây Nguyên vào sáng sớm',
};
