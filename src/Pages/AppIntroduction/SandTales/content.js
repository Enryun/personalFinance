export const SANDTALES_STORE = 'https://apps.apple.com/app/id6849777176';
export const support = 'jamesthang1996@gmail.com';

export const sandTalesPath = (language, policy = false) =>
  `${language === 'vi' ? '/vi' : ''}${policy ? '/policy' : ''}/sandtales/`;

export const isSandTalesPath = path => /^\/(vi\/)?(policy\/)?sandtales\/?$/.test(path);

export const copy = {
  en: {
    title: 'SandTales | Sand Art Coloring for iPhone and iPad',
    description: 'Try the Vietnamese craft of tranh cát màu on iPhone and iPad. Peel paper, mix colored sand and tilt your device to reveal your painting.',
    support: 'Support', privacy: 'Privacy Policy', home: 'About SandTales', languages: 'Language',
    policyDescription: 'How SandTales handles your paintings, device motion, Photos access, sharing and support emails.',
    availability: 'For iPhone and iPad',
    headline: 'Paint with colored sand',
    intro: 'Peel a petal, pour a little sand, then tilt to watch the loose grains fall away. SandTales brings the Vietnamese craft of tranh cát màu to your fingertips.',
    scan: 'Scan to download',
    download: 'View on App Store',
    butterfly: 'A sand butterfly with turquoise, gold and crimson wings',
    gallery: 'From paper to painting',
    steps: [
      ['05', 'Choose a sketch', 'Start with a lotus or browse five chapters of flowers, animals, heritage, landmarks and ocean life.', 'Illustrated chapters in the sketchbook'],
      ['04', 'Mix your colors', 'Add a few spoonfuls to the flask. Stir with your finger and save the shades you like.', 'Mixing blue and yellow sand in Sand Lab'],
      ['01', 'Peel, pour and tilt', 'Peel away the paper where you want the sand to stick. Pour a color, then tilt or tap Sweep to clear the rest.', 'Pink sand falling onto a butterfly wing'],
      ['08', 'Keep your artwork', 'Return to unfinished paintings in My Gallery. Save your finished picture to Photos or share it with a friend.', 'A finished lantern painting with sharing and saving options'],
    ],
    help: 'Need a hand?', contact: 'Email James Thang for help with SandTales or to suggest a sketch.',
    requirements: 'iOS 17 or iPadOS 17 and later · English and Vietnamese',
  },
  vi: {
    title: 'SandTales | Tranh cát màu trên iPhone và iPad',
    description: 'Làm tranh cát màu trên iPhone và iPad. Bóc giấy, pha màu, rắc cát rồi nghiêng máy để ngắm bức tranh dần hiện ra.',
    support: 'Hỗ trợ', privacy: 'Chính sách quyền riêng tư', home: 'Giới thiệu SandTales', languages: 'Ngôn ngữ',
    policyDescription: 'Cách SandTales xử lý tranh của bạn, dữ liệu chuyển động, quyền thêm ảnh, việc chia sẻ và email hỗ trợ.',
    availability: 'Dành cho iPhone và iPad',
    headline: 'Vẽ tranh cát màu',
    intro: 'Bóc lớp giấy trên một cánh hoa, rắc một ít cát rồi nghiêng máy để cát thừa trượt đi. Cùng SandTales tìm lại niềm vui làm tranh cát màu ngày bé.',
    scan: 'Quét mã để tải ứng dụng',
    download: 'Xem trên App Store',
    butterfly: 'Bươm bướm bằng cát với đôi cánh xanh ngọc, vàng và đỏ thắm',
    gallery: 'Từ trang giấy đến bức tranh',
    steps: [
      ['05', 'Chọn tranh', 'Bắt đầu với một đóa sen hoặc khám phá năm chương về hoa, động vật, di sản, kỳ quan và đại dương.', 'Các chương trong Tuyển tập tranh'],
      ['04', 'Pha màu cát', 'Cho vài thìa cát vào bình, dùng ngón tay khuấy đều rồi lưu lại những màu bạn thích.', 'Pha cát xanh và vàng trong bình'],
      ['01', 'Bóc, rắc và nghiêng', 'Bóc lớp giấy ở chỗ bạn muốn cát bám vào. Rắc cát rồi nghiêng máy hoặc chạm Quét để gạt cát thừa.', 'Cát hồng rơi trên cánh bướm'],
      ['08', 'Lưu tranh', 'Mở Tranh của tôi để vẽ tiếp tranh còn dang dở. Khi hoàn thành, bạn có thể lưu tranh vào Ảnh hoặc chia sẻ với bạn bè.', 'Tranh đèn lồng đã hoàn thành cùng các nút chia sẻ và lưu'],
    ],
    help: 'Bạn cần hỗ trợ?', contact: 'Gửi email cho James Thang nếu bạn cần trợ giúp hoặc muốn gợi ý mẫu tranh mới.',
    requirements: 'iOS 17 hoặc iPadOS 17 trở lên · Tiếng Việt và tiếng Anh',
  },
};
