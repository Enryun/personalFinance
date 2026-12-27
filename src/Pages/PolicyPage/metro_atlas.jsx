import React from 'react';
import { Link } from 'react-router-dom';
import './policy.scss';

const supportEmail = 'jamesthang1996@gmail.com';
const appleMapsPrivacy = 'https://www.apple.com/legal/privacy/data/en/apple-maps/';
const firebasePrivacy = 'https://firebase.google.com/support/privacy';
const googlePrivacy = 'https://policies.google.com/privacy';
const appleLicense = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';

export function MetroAtlasPrivacy() {
  return (
    <main className="metro-atlas-legal">
      <h1>Metro Atlas Privacy Policy</h1>
      <p><a href="#tieng-viet" lang="vi">Đọc bản tiếng Việt</a></p>
      <p>James Thang develops Metro Atlas for iPhone and iPad. This policy covers the app and the Metro Atlas Explore pages opened inside it.</p>

      <h2>Location and saved journeys</h2>
      <p>With your permission, the app uses your current location to show it on the map, find nearby metro stations, or set a journey endpoint. Apple’s mapping services handle map requests, place searches, address lookups, and walking directions. Those requests may include search terms and coordinates. Metro Atlas does not send your GPS coordinates or route search terms to its analytics services. Read <a href={appleMapsPrivacy}>Apple Maps &amp; Privacy</a> for Apple’s handling of these requests.</p>
      <p>Metro Atlas requires no account. Saved journeys and settings stay on your device. You can remove saved journeys in the app or delete its local data by deleting the app. If you share a trip, the route details in the export are sent through the service you choose.</p>

      <h2>Analytics, diagnostics, and support</h2>
      <p>Google Analytics in the app and on embedded Explore pages helps us understand feature usage. It can receive app or browser identifiers, app and device information, interaction events such as screens and chapters viewed, and approximate location inferred from an IP address. Explore can store a browser identifier in a cookie. Firebase Crashlytics receives crash traces, device and OS information, and recent app events when available, so we can diagnose crashes. The app is ad-free, and we do not use this data for targeted advertising or sell it. Google processes these data for the described services under its <a href={googlePrivacy}>privacy policy</a> and <a href={firebasePrivacy}>Firebase data protection terms</a>.</p>
      <p>Explore pages and station photos are loaded over the internet. Their hosting and image providers receive standard request information such as your IP address. If you email us for support, we receive your email address and anything you choose to include. We use that information to respond and resolve the issue.</p>

      <h2>Retention and your choices</h2>
      <p>Google Analytics event data is subject to the retention settings of the applicable analytics property. Firebase documents a 90-day retention period for Crashlytics stack traces and associated identifiers before removal begins. We keep support emails for as long as needed to handle the request and maintain necessary records.</p>
      <p>You can revoke location access under iOS Settings → Privacy &amp; Security → Location Services → Metro Atlas. For privacy questions or to withdraw consent or request access to or deletion of information we hold, email <a href={`mailto:${supportEmail}`}>{supportEmail}</a>. Include enough detail for us to locate the relevant records.</p>
      <p><Link to="/policy/metro-atlas-eula/">Metro Atlas Terms of Use</Link></p>

      <section lang="vi" id="tieng-viet" aria-labelledby="metro-atlas-privacy-vi">
        <h2 id="metro-atlas-privacy-vi">Chính sách quyền riêng tư của Metro Atlas</h2>
        <p>James Thang phát triển Metro Atlas cho iPhone và iPad. Chính sách này áp dụng cho ứng dụng và các trang Khám phá được mở trong ứng dụng.</p>

        <h3>Vị trí và hành trình đã lưu</h3>
        <p>Khi bạn cho phép, ứng dụng dùng vị trí hiện tại để hiển thị vị trí trên bản đồ, tìm ga metro gần bạn hoặc đặt điểm đi hay điểm đến. Dịch vụ bản đồ của Apple xử lý các yêu cầu hiển thị bản đồ, tìm địa điểm, tra địa chỉ và chỉ đường đi bộ. Các yêu cầu này có thể chứa từ khóa tìm kiếm và tọa độ. Metro Atlas không gửi tọa độ GPS hoặc từ khóa tìm hành trình cho dịch vụ phân tích. Xem cách Apple xử lý các yêu cầu này tại <a href={appleMapsPrivacy}>Apple Maps và quyền riêng tư</a>.</p>
        <p>Metro Atlas không yêu cầu tài khoản. Hành trình đã lưu và cài đặt nằm trên thiết bị của bạn. Bạn có thể xóa hành trình trong ứng dụng hoặc xóa ứng dụng để xóa dữ liệu lưu trên thiết bị. Khi bạn chia sẻ hành trình, thông tin trong bản xuất được gửi qua dịch vụ bạn chọn.</p>

        <h3>Phân tích, chẩn đoán lỗi và hỗ trợ</h3>
        <p>Google Analytics trong ứng dụng và trên các trang Khám phá giúp chúng tôi hiểu cách người dùng sử dụng các tính năng. Dịch vụ này có thể nhận mã định danh của ứng dụng hoặc trình duyệt, thông tin về ứng dụng và thiết bị, dữ liệu tương tác như màn hình và chương đã xem, cùng vị trí gần đúng suy ra từ địa chỉ IP. Các trang Khám phá có thể lưu mã định danh trình duyệt trong cookie. Firebase Crashlytics nhận thông tin về lỗi, thiết bị, hệ điều hành và các thao tác gần thời điểm lỗi nếu có, để giúp chúng tôi khắc phục sự cố. Ứng dụng không có quảng cáo. Chúng tôi không bán dữ liệu này hoặc dùng dữ liệu để nhắm mục tiêu quảng cáo. Google xử lý dữ liệu theo <a href={googlePrivacy}>Chính sách quyền riêng tư của Google</a> và <a href={firebasePrivacy}>các điều khoản bảo vệ dữ liệu của Firebase</a>.</p>
        <p>Các trang Khám phá và ảnh nhà ga được tải qua Internet. Đơn vị lưu trữ và nhà cung cấp ảnh nhận thông tin cơ bản của yêu cầu tải dữ liệu, chẳng hạn như địa chỉ IP. Khi bạn gửi email hỗ trợ, chúng tôi nhận địa chỉ email và nội dung bạn gửi để phản hồi và xử lý yêu cầu.</p>

        <h3>Thời gian lưu dữ liệu và quyền của bạn</h3>
        <p>Thời gian lưu dữ liệu sự kiện Google Analytics phụ thuộc vào cài đặt của thuộc tính Analytics tương ứng. Theo Firebase, Crashlytics lưu dấu vết lỗi và mã định danh liên quan trong 90 ngày trước khi bắt đầu xóa. Chúng tôi giữ email hỗ trợ trong thời gian cần để xử lý yêu cầu và lưu hồ sơ cần thiết.</p>
        <p>Bạn có thể tắt quyền truy cập vị trí trong Cài đặt iOS → Quyền riêng tư &amp; Bảo mật → Dịch vụ định vị → Metro Atlas. Nếu muốn hỏi về quyền riêng tư, rút lại sự đồng ý, yêu cầu xem hoặc xóa thông tin do chúng tôi lưu giữ, hãy gửi email đến <a href={`mailto:${supportEmail}`}>{supportEmail}</a> và cung cấp đủ thông tin để chúng tôi xác định dữ liệu liên quan.</p>
        <p><Link to="/policy/metro-atlas-eula/">Điều khoản sử dụng Metro Atlas</Link></p>
      </section>
    </main>
  );
}

export function MetroAtlasTerms() {
  return (
    <main className="metro-atlas-legal">
      <h1>Metro Atlas Terms of Use</h1>
      <p><a href="#tieng-viet" lang="vi">Đọc bản tiếng Việt</a></p>
      <p>The App Store license for Metro Atlas is governed by <a href={appleLicense}>Apple’s standard End User License Agreement</a> unless a separate license is provided through the App Store.</p>
      <h2>Trip plans and future maps</h2>
      <p>Suggested routes and journey times are estimates. Check current service, fares, access, and disruptions with the relevant transport operator before traveling. Future maps show proposals and plans that can change, including line alignments, station locations, and opening dates.</p>
      <p>Some features rely on internet access or third-party services. For questions about the app, email <a href={`mailto:${supportEmail}`}>{supportEmail}</a>. See the <Link to="/policy/metro-atlas/">Metro Atlas Privacy Policy</Link> for how the app handles data.</p>

      <section lang="vi" id="tieng-viet" aria-labelledby="metro-atlas-terms-vi">
        <h2 id="metro-atlas-terms-vi">Điều khoản sử dụng Metro Atlas</h2>
        <p>Giấy phép sử dụng Metro Atlas trên App Store áp dụng <a href={appleLicense}>Thỏa thuận cấp phép người dùng cuối tiêu chuẩn của Apple</a>, trừ khi App Store cung cấp thỏa thuận riêng.</p>
        <h3>Lộ trình và bản đồ quy hoạch</h3>
        <p>Lộ trình và thời gian di chuyển chỉ mang tính tham khảo. Trước khi đi, hãy kiểm tra lịch chạy, giá vé, lối ra vào và các thay đổi dịch vụ với đơn vị vận hành. Bản đồ quy hoạch thể hiện các phương án có thể thay đổi, bao gồm hướng tuyến, vị trí nhà ga và thời điểm đưa vào khai thác.</p>
        <p>Một số tính năng cần kết nối Internet hoặc sử dụng dịch vụ bên thứ ba. Nếu có câu hỏi về ứng dụng, hãy gửi email đến <a href={`mailto:${supportEmail}`}>{supportEmail}</a>. Xem <Link to="/policy/metro-atlas/">Chính sách quyền riêng tư của Metro Atlas</Link> để biết cách ứng dụng xử lý dữ liệu.</p>
      </section>
    </main>
  );
}
