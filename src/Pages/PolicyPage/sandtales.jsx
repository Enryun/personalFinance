import React from 'react';
import { SandTalesPage } from '../AppIntroduction/SandTales/sandtales';
import { copy, support } from '../AppIntroduction/SandTales/content';

const policies = {
  en: {
    date: 'Last updated December 27, 2026',
    intro: 'James Thang develops SandTales for iPhone and iPad. You can paint without an account or internet connection. The app does not send your artwork or activity to me, display ads, or use third-party analytics or tracking.',
    sections: [
      ['Paintings and preferences', 'SandTales keeps drafts, finished paintings, previews, custom colors and preferences on your device. The app does not sync your gallery to a server. Your device backups may include app data, depending on your settings.'],
      ['Device motion', 'While you paint, SandTales uses the direction of gravity from your device to move loose sand. The app does not save or transmit motion readings. You can also clear loose sand with Sweep.'],
      ['Photos and sharing', 'When you save a painting to Photos, SandTales asks for permission to add an image. It does not request access to read your photo library. You can change this permission in Settings. Sharing prepares a temporary image on your device. You choose the destination in the system share sheet. The receiving app or service handles the image under its own privacy policy.'],
      ['Removing your data', 'Deleting SandTales removes its local data from that device. Images you saved to Photos, copies you shared and device backups are separate. Manage those copies in Photos, the destination service or your backup settings.'],
      ['Email and external services', 'If you send a support email, I receive your email address, message and any attachments you include. I use them to respond to your request. Links to websites and App Store reviews open services with their own privacy practices.'],
    ],
    contact: 'Questions or requests',
    note: 'For privacy questions or to request deletion of support correspondence, email me at',
  },
  vi: {
    date: 'Cập nhật ngày 27 tháng 12 năm 2026',
    intro: 'Tôi là James Thang, nhà phát triển SandTales dành cho iPhone và iPad. Bạn có thể vẽ tranh mà không cần tài khoản hay kết nối mạng. Ứng dụng không gửi tranh hay thông tin về hoạt động của bạn cho tôi, không hiển thị quảng cáo và không dùng công cụ phân tích hay theo dõi của bên thứ ba.',
    sections: [
      ['Tranh và tùy chọn', 'SandTales lưu tranh đang vẽ, tranh đã hoàn thành, ảnh xem trước, màu cát tự pha và các tùy chọn trên thiết bị của bạn. Ứng dụng không đồng bộ tranh lên máy chủ. Tùy vào cài đặt của bạn, bản sao lưu thiết bị có thể chứa dữ liệu ứng dụng.'],
      ['Chuyển động của thiết bị', 'Khi bạn vẽ, SandTales dùng hướng trọng lực do thiết bị cung cấp để mô phỏng cát trượt theo độ nghiêng. Ứng dụng không lưu hoặc gửi dữ liệu chuyển động đi nơi khác. Bạn cũng có thể dùng nút Quét để gạt cát thừa.'],
      ['Lưu và chia sẻ ảnh', 'Khi bạn lưu tranh vào Ảnh, SandTales chỉ xin quyền thêm ảnh, không xin quyền đọc thư viện ảnh. Bạn có thể thay đổi quyền này trong Cài đặt. Khi bạn chia sẻ, ứng dụng tạo một ảnh tạm trên thiết bị. Bạn chọn nơi nhận trong bảng chia sẻ của hệ thống. Ứng dụng hoặc dịch vụ nhận ảnh sẽ xử lý ảnh theo chính sách riêng của họ.'],
      ['Xóa dữ liệu', 'Khi bạn xóa ứng dụng SandTales, dữ liệu cục bộ của ứng dụng trên thiết bị cũng bị xóa. Bạn cần quản lý riêng các ảnh đã lưu vào Ảnh, bản sao đã chia sẻ và bản sao lưu thiết bị tại nơi lưu tương ứng.'],
      ['Email và dịch vụ bên ngoài', 'Khi bạn gửi email hỗ trợ, tôi nhận được địa chỉ email, nội dung thư và các tệp bạn đính kèm. Tôi dùng thông tin này để trả lời yêu cầu của bạn. Các trang web và dịch vụ đánh giá trên App Store có chính sách quyền riêng tư riêng.'],
    ],
    contact: 'Liên hệ',
    note: 'Nếu có câu hỏi về quyền riêng tư hoặc muốn yêu cầu xóa thư từ hỗ trợ, hãy gửi email đến',
  },
};

export default function SandTalesPrivacy({ location }) {
  const language = location.pathname.startsWith('/vi/') ? 'vi' : 'en';
  const policy = policies[language];
  return (
    <SandTalesPage language={language} policy>
      <article>
        <h1>{copy[language].privacy}</h1>
        <p className="st-kicker">{policy.date}</p>
        <p>{policy.intro}</p>
        {policy.sections.map(([title, text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
        <h2>{policy.contact}</h2>
        <p>{policy.note} <a href={`mailto:${support}?subject=SandTales`}>{support}</a>.</p>
      </article>
    </SandTalesPage>
  );
}
