// ==========================================================================
// DỮ LIỆU THÀNH VIÊN, 11 BÀI HỌC TIN HỌC 12 & CẤU HÌNH TƯƠNG TÁC
// ==========================================================================

const BAI11_YOUTUBE_CONFIG = {
  videoId: '8dywenCWPI0',
  watchUrl: 'https://youtu.be/8dywenCWPI0?si=cYHebt7MZw-AsTSr',
  embedBaseUrl: 'https://www.youtube.com/embed/8dywenCWPI0',
  thumbnailUrl: 'https://i.ytimg.com/vi/8dywenCWPI0/hqdefault.jpg'
};

// ==========================================================================
// 1. CENTRALIZED MEMBER DATA & PROFILE METADATA
// ==========================================================================
const MEMBERS_DATA = [
  {
    key: 'tram-anh',
    viewId: 'view-tram-anh',
    name: 'Trâm Anh',
    shortName: 'Trâm Anh',
    displayName: 'TRÂM ANH',
    role: 'Thành viên',
    badgeText: 'THÀNH VIÊN',
    initials: 'TA',
    color: '#ff2a85',
    glow: 'rgba(255,42,133,0.3)',
    avatar: 'images/tram-anh.jpg',
    fallbackUrl: 'https://cdn.phototourl.com/member/2026-10-27-902c7cee-7669-4665-92bf-10919dbb9efd.jpg',
    statsHeader: '✦ CHARACTER STATS [LV.99 MAX]',
    details: [
      { label: 'Họ và tên:', value: 'Đặng Nhựt Trâm Anh', tone: 'strong' },
      { label: 'Ngày sinh:', value: '07/09/2009', tone: 'strong' },
      { label: 'Định hướng:', value: 'Răng Hàm Mặt 🦷', tone: 'pink' },
      { label: 'Tính cách:', value: 'Hướng nội (+50 Focus) · Cầu toàn (+100 Precision)', tone: 'base' },
      { label: 'Mục tiêu Quest:', value: 'Kiếm nhiều tiền 💰', tone: 'gold' },
      { label: 'Sở thích:', value: 'Chơi game 🎮 · Âm nhạc 🎧', tone: 'base' }
    ]
  },
  {
    key: 'hong-giang',
    viewId: 'view-hong-giang',
    name: 'Hồng Giang',
    shortName: 'Hồng Giang',
    displayName: 'LÊ VÕ HỒNG GIANG',
    role: 'Thành viên',
    badgeText: "THÀNH VIÊN • DIRECTOR'S CUT",
    initials: 'HG',
    color: '#f59e0b',
    glow: 'rgba(245,158,11,0.3)',
    avatar: 'images/hong-giang.jpg',
    fallbackUrl: 'https://cdn.phototourl.com/member/2026-10-27-4debf0bf-0907-4c33-a069-8fbad011e54f.jpg',
    ticketHeader: ['VIP GOLDEN TICKET #2412', '★★★★★ PREMIERE'],
    details: [
      { label: 'Họ và tên', value: 'Lê Võ Hồng Giang', tone: 'base' },
      { label: 'Ngày sinh', value: '24/12/2009', tone: 'base' },
      { label: 'Định hướng nghề nghiệp', value: 'Công nghệ sinh học 🧬', tone: 'amber' },
      { label: 'Tính cách', value: 'Năng động · Sâu sắc', tone: 'base' },
      { label: 'Mục tiêu', value: 'Phát triển bản thân ✨', tone: 'gold' },
      { label: 'Sở thích', value: 'Xem phim 🍿🎬', tone: 'base' }
    ]
  },
  {
    key: 'khanh-ngoc',
    viewId: 'view-khanh-ngoc',
    name: 'P.H.Khánh Ngọc',
    shortName: 'Khánh Ngọc',
    displayName: 'Phan Hoàng Khánh Ngọc',
    role: 'Thành viên',
    badgeText: 'Thành viên • Vintage Polaroid Studio',
    defaultCaption: 'Khánh Ngọc ✨',
    capturedDate: '27/10/2009',
    initials: 'KN',
    color: '#f43f5e',
    glow: 'rgba(244,63,94,0.3)',
    avatar: 'images/khanh-ngoc.jpg',
    fallbackUrl: 'https://cdn.phototourl.com/member/2026-11-10-c1a6d8b1-3d73-41ea-b5c8-b380c714c705.jpg',
    details: [
      { label: 'Họ và tên:', value: 'Phan Hoàng Khánh Ngọc' },
      { label: 'Ngày sinh:', value: '27/10/2009' },
      { label: 'Nghề nghiệp mơ ước:', value: 'Y tế sức khoẻ 🩺' },
      { label: 'Tính cách:', value: 'Vui tính · Tình cảm' },
      { label: 'Mục tiêu:', value: 'Hoàn thiện bản thân' },
      { label: 'Sở thích:', value: 'Âm nhạc 🎵 · Chụp hình 📸' }
    ]
  },
  {
    key: 'bao-linh',
    viewId: 'view-bao-linh',
    name: 'Bảo Linh',
    shortName: 'Bảo Linh',
    displayName: 'ĐẶNG BẢO LINH',
    role: 'Thành viên',
    badgeText: 'THÀNH VIÊN • ART STUDIO',
    initials: 'BL',
    color: '#818cf8',
    glow: 'rgba(129,140,248,0.3)',
    avatar: 'images/bao-linh.jpg',
    fallbackUrl: 'https://cdn.phototourl.com/member/2026-10-27-7422e723-5a0d-41f2-9ffe-2bfdc0b277fc.jpg',
    details: [
      { label: '🎨 Họ và tên:', value: 'Đặng Bảo Linh', tone: 'base' },
      { label: '☁️ Ngày sinh:', value: '03/08/2009', tone: 'base' },
      { label: '🩺 Định hướng:', value: 'Điều dưỡng', tone: 'indigo' },
      { label: '✨ Tính cách:', value: 'Sáng tạo · Tự tin', tone: 'base' },
      { label: '🎯 Mục tiêu:', value: 'Hoàn thiện bản thân · Tích luỹ kinh nghiệm', tone: 'base' },
      { label: '🌙 Sở thích:', value: 'Vẽ tranh · Ngủ · Lướt TikTok', tone: 'gold' }
    ]
  },
  {
    key: 'phuc-khang',
    viewId: 'view-phuc-khang',
    name: 'Phúc Khang',
    shortName: 'Phúc Khang',
    displayName: 'NGUYỄN TỐNG PHÚC KHANG',
    role: 'Nhóm trưởng',
    badgeText: '👑 NHÓM TRƯỞNG NHÓM 3',
    initials: 'PK',
    color: '#10b981',
    glow: 'rgba(16,185,129,0.3)',
    avatar: 'images/phuc-khang.jpg',
    fallbackUrl: 'https://cdn.phototourl.com/member/2026-10-27-ca7e1593-30fe-403a-8821-c168596a6f12.jpg',
    details: [
      { label: '🌱 Họ và tên:', value: 'Nguyễn Tống Phúc Khang', tone: 'base' },
      { label: '🎂 Ngày sinh:', value: '25/12/2009', tone: 'base' },
      { label: '🔬 Định hướng:', value: 'Sinh học 🧬', tone: 'bright' },
      { label: '🔥 Tính cách:', value: 'Hoạt bát · Nhiệt tình', tone: 'base' },
      { label: '📈 Mục tiêu:', value: 'Cải thiện bản thân', tone: 'base' },
      { label: '🎵 Sở thích:', value: 'Âm nhạc (Guitar 🎸) · Môn Sinh 🧬', tone: 'soft' }
    ]
  }
];

const ASSIGNMENTS_DATA = [
  {
    "num": 1,
    "title": "Làm quen với Trí tuệ nhân tạo",
    "accent": "#38bdf8",
    "sections": [
      {
        "heading": "Luyện tập",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Những năng lực trí tuệ nào được thể hiện trong các ứng dụng dịch máy và trợ lí ảo?</p>\n        <ul class=\"list-disc pl-5 space-y-2 mt-2\">\n          <li><strong>Xử lý ngôn ngữ tự nhiên (Natural Language Processing - NLP):</strong> NLP là khả năng của máy tính hiểu, phân tích và tạo ra ngôn ngữ tự nhiên, như tiếng nói hoặc văn bản. Trong ứng dụng dịch máy và trợ lí ảo, NLP giúp máy tính hiểu ý nghĩa của câu và câu trả lời, từ đó có thể dịch hoặc tương tác với người dùng một cách tự nhiên.</li>\n          <li><strong>Học máy (Machine Learning):</strong> Học máy là một phần quan trọng của các ứng dụng dịch máy và trợ lí ảo. Hệ thống học máy được huấn luyện với dữ liệu lớn để cải thiện khả năng dịch và hiểu ngôn ngữ tự nhiên. Học máy cũng giúp trợ lí ảo học từ kinh nghiệm và tương tác với người dùng một cách thông minh hơn theo thời gian.</li>\n          <li><strong>Phân tích ngữ cảnh (Contextual Analysis):</strong> Trong việc dịch và tương tác với người dùng, máy tính cần có khả năng phân tích ngữ cảnh để hiểu ý nghĩa của từng từ, câu và văn bản. Điều này giúp tránh hiểu nhầm và tạo ra các dịch văn bản hoặc câu trả lời phù hợp với tình huống cụ thể.</li>\n          <li><strong>Tính linh hoạt (Flexibility):</strong> Các hệ thống dịch máy và trợ lí ảo cần có khả năng linh hoạt để đối phó với nhiều loại câu hỏi, yêu cầu hoặc tình huống khác nhau từ người dùng. Tính linh hoạt này có thể được đạt được thông qua việc sử dụng các thuật toán và mô hình AI linh hoạt.</li>\n          <li><strong>Giao diện người-máy tương tác (User-Machine Interaction):</strong> Để trở thành một trợ lí ảo hiệu quả, máy tính cần có khả năng tương tác với người dùng một cách tự nhiên và thuận tiện. Các giao diện người-máy tương tác thông minh giúp trợ lí ảo hiểu và đáp ứng nhanh chóng các yêu cầu của người dùng.</li>\n        </ul>"
      },
      {
        "heading": "Vận dụng",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Hãy truy cập internet để tìm hiểu về khả năng của các trợ lí ảo Siri (Apple), Alexa (Amazon),...</p>\n        <p class=\"mt-1\">Các trợ lí ảo hiện đại sử dụng Trí tuệ nhân tạo (AI) để nhận diện giọng nói, hiểu ngôn ngữ tự nhiên và hỗ trợ người dùng thực hiện nhiều tác vụ thông minh:</p>\n\n        <p class=\"font-bold mt-3 text-white\">Siri (Apple):</p>\n        <ul class=\"list-disc pl-5 space-y-1.5 mt-1\">\n          <li>Điều khiển thiết bị và ứng dụng bằng giọng nói (gọi điện, nhắn tin, đặt báo thức, mở ứng dụng, điều chỉnh cài đặt trên iPhone, iPad, Mac...).</li>\n          <li>Tìm kiếm thông tin nhanh, trả lời câu hỏi thường ngày, dự báo thời tiết, chỉ đường qua Apple Maps.</li>\n          <li>Quản lý lịch trình cá nhân, nhắc nhở, ghi chú và điều khiển các thiết bị nhà thông minh tương thích với hệ sinh thái Apple HomeKit.</li>\n          <li>Hỗ trợ dịch thuật cơ bản và tóm tắt/đọc thông báo cho người dùng.</li>\n        </ul>\n\n        <p class=\"font-bold mt-3 text-white\">Alexa (Amazon):</p>\n        <ul class=\"list-disc pl-5 space-y-1.5 mt-1\">\n          <li>Mạnh về điều khiển nhà thông minh (bật/tắt đèn, điều chỉnh nhiệt độ, khóa cửa, camera, loa thông minh Echo...).</li>\n          <li>Phát nhạc, podcast, sách nói, đọc tin tức và cập nhật thông tin thời gian thực.</li>\n          <li>Hỗ trợ mua sắm trực tuyến trên nền tảng Amazon, tạo danh sách mua sắm/việc cần làm và đặt hẹn giờ.</li>\n          <li>Tích hợp nhiều kỹ năng mở rộng (Skills) từ bên thứ ba để chơi trò chơi, tập luyện hoặc kết nối với các dịch vụ khác.</li>\n        </ul>\n\n        <p class=\"font-bold mt-3 text-white\">Một số trợ lí ảo phổ biến khác (ví dụ: Google Assistant, Gemini):</p>\n        <ul class=\"list-disc pl-5 space-y-1.5 mt-1\">\n          <li>Tìm kiếm thông tin chuyên sâu dựa trên nền tảng tìm kiếm của Google, dịch ngôn ngữ, quản lý lịch Google Calendar, gửi email/tin nhắn và điều khiển thiết bị Android cũng như nhà thông minh.</li>\n          <li>Các thế hệ trợ lí AI mới còn có khả năng hội thoại tự nhiên hơn, hỗ trợ soạn thảo văn bản, giải thích kiến thức, lên ý tưởng và thao tác đa phương thức (văn bản, giọng nói, hình ảnh).</li>\n        </ul>"
      }
    ]
  },
  {
    "num": 2,
    "title": "Trí tuệ nhân tạo trong khoa học và đời sống",
    "accent": "#38bdf8",
    "sections": [
      {
        "heading": "Luyện tập 1",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> ChatGPT là một hệ thống AI sử dụng ngôn ngữ để tương tác với con người. Hãy nêu một vài ứng dụng AI sử dụng hình ảnh để tương tác.</p>\n        <p>Có một số ứng dụng AI sử dụng hình ảnh để tương tác với con người. Dưới đây là một số ví dụ:</p>\n        <ul class=\"list-disc pl-5 space-y-2 mt-2\">\n          <li><strong>Nhận dạng khuôn mặt:</strong> Mở khóa điện thoại thông minh (như Face ID), chấm công tự động hoặc kiểm soát an ninh tại sân bay.</li>\n          <li><strong>Xử lý ảnh y tế:</strong> Hỗ trợ bác sĩ phân tích phim chụp X-quang, MRI, CT để phát hiện sớm các dấu hiệu bất thường hoặc bệnh lý.</li>\n          <li><strong>Tìm kiếm và mua sắm qua hình ảnh:</strong> Chụp ảnh sản phẩm để tìm kiếm và mua hàng tương tự trên các sàn thương mại điện tử hoặc qua Google Lens.</li>\n          <li><strong>Làm đẹp và chỉnh sửa ảnh tự động:</strong> Nhận diện chủ thể để xóa phông, làm mịn da, gắn bộ lọc (filter) khuôn mặt trên các ứng dụng chụp ảnh.</li>\n        </ul>"
      },
      {
        "heading": "Luyện tập 2",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Vì sao cần ngăn cấm việc giao toàn quyền quyết định cho AI điều khiển vũ khí sát thương?</p>\n        <p>Việc ngăn cấm việc giao toàn quyền quyết định cho trí tuệ nhân tạo (AI) điều khiển vũ khí sát thương là một vấn đề đáng quan ngại với nhiều lý do sau:</p>\n        <ul class=\"list-disc pl-5 space-y-2 mt-2\">\n          <li><strong>Thiếu trách nhiệm và đạo đức:</strong> AI không có khả năng đạo đức và cảm thông như con người. Nó chỉ thực hiện theo lệnh và thuật toán được lập trình. Do đó, việc giao toàn quyền quyết định cho AI trong việc sử dụng vũ khí sát thương có thể dẫn đến các hành động không đạo đức và thiếu trách nhiệm.</li>\n          <li><strong>Rủi ro mất kiểm soát:</strong> Khi giao toàn quyền quyết định cho AI, có nguy cơ mất kiểm soát và không thể dừng lại các hành động của vũ khí một khi chúng được kích hoạt. Điều này có thể dẫn đến hậu quả không lường trước và không thể kiểm soát được.</li>\n          <li><strong>Sự cố kỹ thuật và hiểu biết hạn chế:</strong> AI có thể gặp phải các sự cố kỹ thuật không mong muốn, hoặc không thể hiểu đúng bản chất của tình huống. Điều này có thể dẫn đến các hành động vô lý hoặc gây tổn thương không cần thiết.</li>\n          <li><strong>Tăng nguy cơ cho cuộc chiến tranh tự động:</strong> Việc sử dụng AI trong việc điều khiển vũ khí sát thương có thể tạo ra các hệ thống vũ khí tự động hoàn toàn, dẫn đến việc xảy ra cuộc chiến tranh tự động mà không có sự can thiệp hoặc kiểm soát từ con người.</li>\n          <li><strong>Đe dọa cho an ninh toàn cầu:</strong> Sự phát triển của vũ khí sử dụng AI có thể tạo ra một đe dọa lớn đến an ninh toàn cầu, khi các hệ thống này có thể được sử dụng một cách không kiểm soát và không có sự can thiệp từ các cơ quan quốc tế.</li>\n        </ul>"
      },
      {
        "heading": "Vận dụng",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Hãy tìm hiểu cách thức hoạt động của ứng dụng tìm đường trên Google Maps để nhận biết các biểu hiện “thông minh” của ứng dụng này.</p>\n        <p>Google Maps là một ứng dụng điều hướng được phát triển bởi Google, và nó tích hợp nhiều tính năng thông minh để cung cấp thông tin địa lý và điều hướng hiệu quả cho người dùng. Dưới đây là một số biểu hiện \"thông minh\" của ứng dụng này:</p>\n        <ul class=\"list-disc pl-5 space-y-2 mt-2\">\n          <li><strong>Thu thập dữ liệu trên toàn cầu:</strong> Google Maps sử dụng hàng tỷ điểm dữ liệu từ hàng triệu người dùng trên khắp thế giới để cập nhật thông tin về giao thông, điểm đến, và các địa điểm khác. Dữ liệu này được cập nhật liên tục để đảm bảo tính chính xác và tin cậy.</li>\n          <li><strong>Phân tích giao thông thời gian thực:</strong> Google Maps sử dụng dữ liệu giao thông thời gian thực để đánh giá tình trạng giao thông trên các tuyến đường. Nó có khả năng dự đoán thời gian di chuyển dựa trên tình trạng giao thông hiện tại và lịch sử di chuyển trước đó.</li>\n          <li><strong>Đề xuất tuyến đường tối ưu:</strong> Dựa trên thông tin về giao thông và tình hình địa lý, Google Maps tự động đề xuất các tuyến đường tối ưu nhất cho người dùng, giúp tiết kiệm thời gian và năng lượng.</li>\n          <li><strong>Tính năng \"Ngày\" và \"Đêm\":</strong> Google Maps có khả năng thay đổi giao diện của ứng dụng dựa trên thời gian trong ngày. Ví dụ, vào ban đêm, nó sẽ chuyển sang chế độ \"Đêm\" với màu sắc tối để giảm cường độ sáng và giúp người dùng dễ nhìn hơn.</li>\n          <li><strong>Tính năng gợi ý điểm đến:</strong> Google Maps có khả năng gợi ý các địa điểm quan trọng xung quanh vị trí hiện tại hoặc địa điểm đã tìm kiếm, bao gồm nhà hàng, khách sạn, cửa hàng, và nhiều hơn nữa, dựa trên lịch sử tìm kiếm và ưa thích của người dùng.</li>\n          <li><strong>Tính năng tìm kiếm bằng giọng nói:</strong> Google Maps cho phép người dùng tìm kiếm và điều hướng bằng cách sử dụng giọng nói, giúp họ tương tác với ứng dụng một cách thuận tiện khi đang lái xe hoặc di chuyển.</li>\n        </ul>"
      }
    ]
  },
  {
    "num": 3,
    "title": "Một số thiết bị mạng thông dụng",
    "accent": "#a855f7",
    "sections": [
      {
        "heading": "Luyện tập 1",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Muốn kết nối các máy tính trong phạm vi gia đình thành một mạng, nên dùng loại thiết bị kết nối nào?</p>\n        <p>Để kết nối các máy tính trong phạm vi gia đình thành một mạng, bạn có thể sử dụng một trong những loại thiết bị sau đây:</p>\n        <ul class=\"list-disc pl-5 space-y-2 mt-2\">\n          <li><strong>Router Wi-Fi (Router không dây):</strong> Đây là lựa chọn phổ biến nhất để tạo ra một mạng gia đình. Router Wi-Fi không chỉ cung cấp kết nối internet cho các thiết bị trong gia đình mà còn cho phép chúng kết nối với nhau qua mạng Wi-Fi. Nó cũng có thể có các cổng Ethernet để kết nối các thiết bị có dây như máy tính để bàn, TV thông minh, hoặc máy in.</li>\n          <li><strong>Switch Ethernet:</strong> Nếu bạn có nhu cầu kết nối nhiều thiết bị có dây trong gia đình, bạn có thể sử dụng một switch Ethernet. Switch sẽ cho phép bạn mở rộng cổng Ethernet trên router và kết nối nhiều máy tính hoặc thiết bị có dây khác nhau với mạng.</li>\n          <li><strong>Bộ kết nối Powerline:</strong> Nếu bạn muốn kết nối các thiết bị có dây mà không muốn dây cáp Ethernet chạy qua nhà, bạn có thể sử dụng bộ kết nối Powerline. Bộ kết nối này sử dụng dây điện trong nhà để truyền dữ liệu, cho phép bạn mở rộng mạng mà không cần dây cáp Ethernet.</li>\n        </ul>"
      },
      {
        "heading": "Luyện tập 2",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Máy tính xách tay thường có khả năng kết nối wi-fi nhưng không có SIM để kết nối với Internet. Làm thế nào để kết nối máy tính xách tay với internet thông qua mạng điện thoại di động?</p>\n        <p>Để kết nối máy tính xách tay với Internet thông qua mạng điện thoại di động, bạn có thể sử dụng một trong các phương pháp sau:</p>\n        <ul class=\"list-disc pl-5 space-y-2 mt-2\">\n          <li><strong>Phát Wi-Fi từ điện thoại di động (Mobile Hotspot):</strong> Bật tính năng điểm phát sóng cá nhân (Personal Hotspot / Wi-Fi Hotspot) trên điện thoại đã đăng ký dữ liệu di động (4G/5G), sau đó kết nối máy tính xách tay vào mạng Wi-Fi đó.</li>\n          <li><strong>Sử dụng điện thoại làm modem (USB Tethering / Bluetooth):</strong> Kết nối điện thoại với máy tính xách tay thông qua cáp USB hoặc Bluetooth và bật chế độ chia sẻ kết nối mạng (USB Tethering).</li>\n          <li><strong>Sử dụng thiết bị định tuyến di động (Bộ phát Wi-Fi 4G/5G):</strong> Lắp SIM di động vào thiết bị phát Wi-Fi cầm tay chuyên dụng để phát sóng cho máy tính xách tay truy cập Internet.</li>\n        </ul>"
      },
      {
        "heading": "Vận dụng 1",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Với sự giúp đỡ của thầy cô giáo hãy tìm hiểu xem mạng máy tính của trường em sử dụng các hub, switch, WAP và router như thế nào. Hãy vẽ lại sơ đồ mạng của trường?</p>\n        <ul class=\"list-disc pl-5 space-y-1.5 mb-3\">\n          <li><strong>Router (Bộ định tuyến):</strong> Kết nối trực tiếp với đường truyền Internet của nhà cung cấp dịch vụ (WAN), thực hiện định tuyến và cấp phát địa chỉ IP cho toàn bộ mạng nội bộ của trường.</li>\n          <li><strong>Switch (Bộ chuyển mạch):</strong> Kết nối từ Router để chia mạng có dây tới các phòng máy tính thực hành, phòng giáo viên, máy in và các thiết bị phát sóng không dây (hiện nay Switch đã thay thế hoàn toàn Hub nhờ tốc độ cao và truyền dữ liệu đúng đích).</li>\n          <li><strong>WAP (Wireless Access Point):</strong> Kết nối với Switch qua cáp mạng để phát sóng Wi-Fi phủ sóng cho các phòng học và khuôn viên trường.</li>\n        </ul>\n        <pre class=\"code-block\">[Internet / WAN] ---- [Router]\n                         |\n                      [Switch]\n                     /   |    \\\n                 [PC1] [PC2] [Printer]\n                         |\n          [Wireless Access Point (WAP)]\n                         |\n                 [Laptop / Điện thoại]</pre>"
      },
      {
        "heading": "Vận dụng 2",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Trên các xe khách đường dài ngày nay hành khách có thể truy cập internet thông qua wi-fi được không hãy tìm hiểu xem điều này được thực hiện như thế nào?</p>\n        <p>Các xe khách đường dài ngày nay thường có dịch vụ Wi-Fi cho hành khách, giúp họ truy cập Internet trong suốt chuyến đi. Điều này được thực hiện thông qua một hệ thống mạng không dây được cài đặt trên xe. Dưới đây là cách thức mà điều này thường được thực hiện:</p>\n        <ul class=\"list-disc pl-5 space-y-2 mt-2\">\n          <li><strong>Modem di động hoặc thiết bị định tuyến di động:</strong> Trên xe khách, thường có một hoặc nhiều thiết bị định tuyến di động (mobile routers) hoặc modem di động được cài đặt. Những thiết bị này thường được kết nối với mạng di động (3G, 4G, hoặc 5G) thông qua một SIM card từ nhà mạng.</li>\n          <li><strong>Bộ khuếch đại tín hiệu và anten:</strong> Để đảm bảo tín hiệu mạng di động mạnh mẽ và ổn định trong suốt chuyến đi, có thể có các bộ khuếch đại tín hiệu và anten được lắp đặt trên xe.</li>\n          <li><strong>Bộ định tuyến trên xe:</strong> Các xe khách thường được trang bị một hoặc nhiều bộ định tuyến (router) để phát sóng mạng Wi-Fi. Bộ định tuyến này được kết nối với modem di động hoặc thiết bị định tuyến di động và tạo ra một mạng Wi-Fi mà hành khách có thể kết nối từ các thiết bị của họ như điện thoại thông minh, máy tính bảng hoặc máy tính xách tay.</li>\n        </ul>"
      }
    ]
  },
  {
    "num": 4,
    "title": "Giao thức mạng",
    "accent": "#a855f7",
    "sections": [
      {
        "heading": "Luyện tập 1",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Hãy quan sát việc gọi điện thoại bằng máy bàn. Những hành động và sự kiện xảy ra khi gọi điện thoại như nhấc ống nghe, quay số, phát nhạc chờ, reo chuông, báo lỗi, nói chuyện, kết thúc cuộc gọi đều phải theo một quy tắc chặt chẽ. Hãy kể ra các quy tắc đó để làm rõ giao thức gọi điện thoại.</p>\n        <p>Quy trình gọi điện thoại bằng máy bàn tuân theo các quy tắc cụ thể, tương tự như một giao thức trong mạng máy tính. Dưới đây là các quy tắc chính:</p>\n        <ul class=\"list-disc pl-5 space-y-2 mt-2\">\n          <li><strong>Nhấc ống nghe:</strong> Bước này bắt đầu khi người dùng nhấc ống nghe từ vị trí treo (hoặc ống nghe đặt trên máy). Hành động này gửi một tín hiệu tới trung tâm dịch vụ điện thoại (trung tâm chuyển mạch) để bắt đầu một cuộc gọi mới.</li>\n          <li><strong>Quay số:</strong> Người dùng quay các số điện thoại mong muốn trên bàn phím số của điện thoại. Mỗi số được quay tạo ra một tín hiệu điện thoại tương ứng.</li>\n          <li><strong>Phát nhạc chờ (nếu cần):</strong> Trong một số trường hợp, khi đang chờ máy bên kia nhận cuộc gọi, người gọi có thể nghe phát nhạc chờ hoặc thông báo khác. Điều này đảm bảo rằng người gọi biết cuộc gọi đang được xử lý.</li>\n          <li><strong>Reo chuông (nếu máy bên kia nhấc ống):</strong> Nếu máy bên kia nhấc ống trong quá trình gọi, điện thoại của người gọi sẽ reo chuông để báo hiệu rằng cuộc gọi đã được kết nối và người nhận đã nhấc ống.</li>\n          <li><strong>Nói chuyện:</strong> Sau khi cuộc gọi đã được kết nối và hai bên đã nhấc ống, họ có thể bắt đầu nói chuyện.</li>\n          <li><strong>Kết thúc cuộc gọi:</strong> Khi cuộc trò chuyện kết thúc, người gọi có thể đặt ống nghe vào vị trí treo hoặc nhấn nút kết thúc cuộc gọi trên điện thoại để kết thúc cuộc gọi.</li>\n          <li><strong>Báo lỗi (nếu có):</strong> Trong trường hợp có lỗi xảy ra trong quá trình gọi điện thoại, điện thoại có thể phát ra các tín hiệu báo lỗi như âm thanh kêu hoặc thông báo trên màn hình.</li>\n        </ul>\n        <p class=\"mt-2 text-slate-200 italic\">Các quy tắc này giúp đảm bảo rằng việc gọi điện thoại diễn ra một cách mạch lạc và đáng tin cậy, tương tự như các giao thức trong mạng máy tính đảm bảo truyền dữ liệu một cách tin cậy và hiệu quả.</p>"
      },
      {
        "heading": "Luyện tập 2",
        "bodyClass": "lesson-body space-y-3",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Xác định địa chỉ IP tương ứng ở dạng thập phân và dạng nhị phân.</p>\n        <div class=\"overflow-x-auto\">\n          <table class=\"w-full text-xs border border-indigo-400/40 border-collapse bg-slate-900/92\">\n            <thead>\n              <tr class=\"bg-indigo-950/75 text-indigo-200\">\n                <th class=\"border border-indigo-400/40 p-2 text-left\">Dạng thập phân (IPv4)</th>\n                <th class=\"border border-indigo-400/40 p-2 text-left\">Dạng nhị phân (32 bit = 4 octet × 8 bit)</th>\n              </tr>\n            </thead>\n            <tbody>\n              <tr>\n                <td class=\"border border-indigo-400/40 p-2 font-bold text-indigo-300\">192.168.1.1</td>\n                <td class=\"border border-indigo-400/40 p-2 font-mono\">11000000 10101000 00000001 00000001</td>\n              </tr>\n              <tr>\n                <td class=\"border border-indigo-400/40 p-2 font-bold text-indigo-300\">172.16.254.1</td>\n                <td class=\"border border-indigo-400/40 p-2 font-mono\">10101100 00010000 11111110 00000001</td>\n              </tr>\n            </tbody>\n          </table>\n        </div>\n        <div class=\"bg-slate-900/88 p-4 rounded-xl border border-indigo-400/40 space-y-2\">\n          <p class=\"font-bold text-indigo-200\">Cách quy đổi:</p>\n          <ul class=\"list-disc pl-5 space-y-1.5\">\n            <li><strong>Từ nhị phân sang thập phân:</strong> Chia dãy 32 bit thành 4 nhóm (mỗi nhóm 8 bit), chuyển từng nhóm sang số thập phân (từ 0 đến 255) và ngăn cách bởi dấu chấm (<code>.</code>).</li>\n            <li><strong>Từ thập phân sang nhị phân:</strong> Đổi từng số thập phân giữa các dấu chấm sang số nhị phân đủ 8 bit (thêm chữ số <code>0</code> ở bên trái nếu chưa đủ 8 bit).</li>\n          </ul>\n        </div>"
      },
      {
        "heading": "Vận dụng 1",
        "bodyHtml": "<div class=\"lesson-question\">\n          <strong>Câu hỏi:</strong> Hãy tìm hiểu giao thức tên miền DNS theo các gợi ý sau:\n          <ul class=\"list-disc pl-5 mt-1 font-normal\">\n            <li>Lợi ích của việc dùng tên miền thay thế cho địa chỉ IP.</li>\n            <li>Các lớp tên miền.</li>\n            <li>Tổ chức nào phụ trách việc cấp tên miền ở Việt Nam.</li>\n          </ul>\n        </div>\n        <p class=\"font-bold\">Lợi ích của việc sử dụng tên miền thay thế cho địa chỉ IP:</p>\n        <ul class=\"list-disc pl-5 space-y-2 mt-2\">\n          <li><strong>Dễ nhớ:</strong> Tên miền thường dễ nhớ hơn các địa chỉ IP dài và phức tạp.</li>\n          <li><strong>Phân cấp:</strong> Tên miền có thể được tổ chức theo cấp độ, từ tên miền cấp cao nhất (top-level domain) đến tên miền cấp thấp hơn, giúp dễ dàng quản lý và nhận diện.</li>\n          <li><strong>Linh hoạt:</strong> Khi cần thay đổi địa chỉ IP của một tài nguyên trên mạng, chỉ cần cập nhật một bản ghi DNS thay vì phải thay đổi tất cả các tham chiếu đến địa chỉ IP.</li>\n        </ul>\n        <p class=\"font-bold mt-4\">Các lớp tên miền:</p>\n        <ul class=\"list-disc pl-5 space-y-2 mt-2\">\n          <li><strong>Top-Level Domain (TLD):</strong> Là phần cuối cùng của tên miền, như \".com\", \".org\", \".net\", \".edu\", \".vn\"...</li>\n          <li><strong>Second-Level Domain (SLD):</strong> Là phần trước TLD, thường là tên của tổ chức, công ty, hoặc cá nhân, như \"example\" trong \"example.com\".</li>\n          <li><strong>Subdomain:</strong> Là các phần con của tên miền, được thêm vào trước SLD, như \"blog.example.com\", \"mail.example.com\".</li>\n        </ul>\n        <p class=\"font-bold mt-4\">Tổ chức phụ trách việc cấp tên miền ở Việt Nam:</p>\n        <p class=\"mt-1\">Tại Việt Nam, việc quản lý và cấp phát tài nguyên Internet thuộc trách nhiệm của <strong>Trung tâm Internet Việt Nam (VNNIC)</strong> – đơn vị sự nghiệp công lập trực thuộc <strong>Bộ Thông tin và Truyền thông</strong>.</p>\n        <p class=\"mt-1\">VNNIC là tổ chức chính thức quản lý, duy trì và cấp phát tên miền quốc gia cấp cao nhất \".vn\" cũng như các tên miền cấp thấp hơn dưới \".vn\".</p>"
      },
      {
        "heading": "Vận dụng 2",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Giao thức ICMP (Internet Control Message Protocol) cho phép gửi một yêu cầu đến một máy tính khác, một thiết bị mạng hay một ứng dụng trên mạng để lấy thông tin phản hồi. Một trong các ứng dụng của giao thức này là lệnh ping của hệ điều hành giúp kiểm tra máy tính của em có được kết nối với một máy tính hay một thiết bị mạng hay không. Hãy tìm hiểu lệnh ping và thử nghiệm sử dụng lệnh này.</p>\n        <p><strong>Ping</strong> là một công cụ được sử dụng để kiểm tra kết nối mạng giữa hai thiết bị bằng cách gửi các gói tin ICMP Echo Request và chờ đợi các gói tin ICMP Echo Reply phản hồi từ thiết bị đích. Thời gian phản hồi (ping latency) là thời gian mà một gói tin mất để đi từ máy gửi đến máy nhận và quay lại, thường được đo bằng mili giây (ms).</p>\n        <p class=\"mt-2\">Để thực hiện lệnh ping trên hệ điều hành Windows hoặc Linux, bạn có thể mở cửa sổ dòng lệnh và nhập lệnh ping theo cú pháp:</p>\n        <pre class=\"code-block mt-1\">ping [địa chỉ IP hoặc tên miền]</pre>\n        <p class=\"mt-2\">Ví dụ:</p>\n        <pre class=\"code-block mt-1\">ping www.google.com</pre>"
      }
    ]
  },
  {
    "num": 5,
    "title": "Thực hành chia sẻ tài nguyên trên mạng",
    "accent": "#a855f7",
    "sections": [
      {
        "heading": "Luyện tập 1",
        "bodyHtml": "<div class=\"lesson-question\">\n          <strong>Câu hỏi:</strong> Lập các nhóm, mỗi nhóm hai máy tính (gọi là máy A và máy B) thực hành chia sẻ thư mục. Trên mỗi máy tính, hãy tạo một thư mục, có ít nhất một thư mục con và một số tệp văn bản.\n          <ul class=\"list-none pl-5 mt-1 font-normal\">\n            <li>a) Máy A chia sẻ tệp và thư mục với quyền read. Máy B kiểm tra lại việc sử dụng các tệp chia sẻ để thấy có thể đọc nhưng không thể sửa.</li>\n            <li>b) Máy A thiết lập lại chế độ chia sẻ với quyền read/write. Máy B kiểm tra lại việc sử dụng các tệp chia sẻ để thấy có thể đọc và sửa được.</li>\n            <li>c) Máy A hủy bỏ chia sẻ. Máy B kiểm tra để thấy rằng không còn được chia sẻ.</li>\n            <li>d) Đảo vai trò, máy B thực hiện các chế độ chia sẻ và máy A kiểm tra.</li>\n          </ul>\n        </div>\n        <p class=\"font-bold\">Quy trình thực hiện các bước theo yêu cầu:</p>\n        <p class=\"mt-1 font-semibold\">1. Lập các nhóm:</p>\n        <ul class=\"list-disc pl-5 space-y-1\">\n          <li>Nhóm 1: Máy A1 và Máy B1</li>\n          <li>Nhóm 2: Máy A2 và Máy B2</li>\n        </ul>\n        <p class=\"mt-3 font-semibold\">2. Thực hiện thực hành:</p>\n        <p class=\"mt-1\"><strong>a) Máy A chia sẻ tệp và thư mục với quyền read:</strong></p>\n        <p class=\"text-xs text-slate-200 pl-4\">Trên Máy A1: Tạo một thư mục và thêm vào ít nhất một tệp văn bản. Chia sẻ thư mục với quyền read.<br>Trên Máy B1: Kết nối đến máy A1 và truy cập vào thư mục chia sẻ. Kiểm tra xem các tệp có thể đọc được nhưng không thể sửa được.</p>\n        <p class=\"mt-2\"><strong>b) Máy A thiết lập lại chế độ chia sẻ với quyền read/write:</strong></p>\n        <p class=\"text-xs text-slate-200 pl-4\">Trên Máy A1: Chỉnh sửa cài đặt chia sẻ để cung cấp quyền read/write.<br>Trên Máy B1: Kiểm tra lại việc sử dụng các tệp chia sẻ để thấy có thể đọc và sửa được.</p>\n        <p class=\"mt-2\"><strong>c) Máy A hủy bỏ chia sẻ:</strong></p>\n        <p class=\"text-xs text-slate-200 pl-4\">Trên Máy A1: Hủy bỏ chia sẻ thư mục.<br>Trên Máy B1: Kiểm tra để thấy rằng thư mục không còn được chia sẻ nữa.</p>\n        <p class=\"mt-2\"><strong>d) Đảo vai trò:</strong> Thực hiện tương tự như trên nhưng lần này Máy B2 chia sẻ và Máy A2 kiểm tra.</p>"
      },
      {
        "heading": "Luyện tập 2",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Thực hành chia sẻ máy in theo từng cặp hai nhóm học sinh. Nhóm 1 chia sẻ máy in để nhóm hai sử dụng, sau đó đổi lại vai trò.</p>\n        <p>Để thực hiện thực hành chia sẻ máy in giữa hai nhóm học sinh, các bước cần thực hiện như sau:</p>\n        <ul class=\"list-disc pl-5 space-y-2 mt-2\">\n          <li><strong>Bước 1: Chuẩn bị máy in và máy tính</strong><br>Nhóm 1: Máy in của nhóm 1, một máy tính của nhóm 1 để chia sẻ máy in.<br>Nhóm 2: Một máy tính của nhóm 2 để sử dụng máy in.</li>\n          <li><strong>Bước 2: Chia sẻ máy in</strong><br>Nhóm 1: Trên máy tính của nhóm 1, chia sẻ máy in sao cho máy tính của nhóm 2 có thể truy cập và sử dụng được.<br>Nhóm 2: Kết nối máy tính của nhóm 2 đến máy in đã được chia sẻ từ nhóm 1.</li>\n          <li><strong>Bước 3: Sử dụng máy in</strong><br>Nhóm 2 sử dụng máy tính của mình để in các tài liệu hoặc hình ảnh bằng máy in đã được chia sẻ từ nhóm 1.</li>\n          <li><strong>Bước 4: Đổi vai trò</strong> Sau khi nhóm 2 sử dụng xong, đảo vai trò giữa hai nhóm.</li>\n          <li><strong>Bước 5: Thực hiện lại từ đầu</strong> Nhóm 2 chia sẻ máy in từ máy tính của mình để nhóm 1 sử dụng và ngược lại.</li>\n        </ul>"
      },
      {
        "heading": "Vận dụng",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Về phương diện lưu trữ, có thể xem toàn bộ đĩa là thư mục lớn nhất chứa các thư mục khác. Có thể chia sẻ toàn bộ đĩa giống như chia sẻ thư mục. Để chia sẻ đĩa cần nháy nút phải chuột vào biểu tượng đĩa, chọn properties rồi thực hiện chia sẻ. Hãy tìm hiểu và thực hiện việc chia sẻ toàn bộ một đĩa.</p>\n        <p class=\"font-bold\">Thực hiện việc chia sẻ toàn bộ một đĩa trên Windows:</p>\n        <ul class=\"list-disc pl-5 space-y-2 mt-2\">\n          <li><strong>Chuẩn bị:</strong> Đảm bảo bạn đã đăng nhập vào máy tính với quyền quản trị. Kiểm tra đĩa mà bạn muốn chia sẻ.</li>\n          <li><strong>Chia sẻ đĩa:</strong>\n            <ul class=\"list-[circle] pl-5 mt-1 space-y-1 text-xs\">\n              <li>Nhấp chuột phải vào biểu tượng đĩa mà bạn muốn chia sẻ (thường là ổ đĩa C: hoặc D:).</li>\n              <li>Chọn \"Properties\" từ menu xuất hiện.</li>\n              <li>Trong cửa sổ Properties, chọn tab \"Sharing\".</li>\n              <li>Nhấn vào nút \"Advanced Sharing...\".</li>\n              <li>Trong cửa sổ mới xuất hiện, đánh dấu vào hộp \"Share this folder\".</li>\n              <li>Đặt tên chia sẻ (Share name) cho đĩa, ví dụ \"Drive_Share\".</li>\n              <li>Nhấn \"Permissions\" để cấu hình quyền truy cập cho người dùng trên mạng.</li>\n              <li>Sau khi cấu hình xong, nhấn \"OK\" để đóng cửa sổ Permissions, sau đó nhấn \"OK\" một lần nữa để hoàn tất việc chia sẻ đĩa.</li>\n            </ul>\n          </li>\n          <li><strong>Kiểm tra trên mạng:</strong> Trên máy tính khác trong cùng mạng LAN, mở File Explorer và nhập địa chỉ <code>\\\\[địa chỉ IP hoặc tên máy tính chứa đĩa chia sẻ]\\[tên chia sẻ]</code> vào thanh địa chỉ và nhấn Enter để truy cập.</li>\n        </ul>"
      }
    ]
  },
  {
    "num": 6,
    "title": "Giao tiếp và ứng xử trong không gian mạng",
    "accent": "#34d399",
    "sections": [
      {
        "heading": "Luyện tập 1",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Hãy kể về một trải nghiệm giao tiếp trong không gian mạng mà em từng tham gia.</p>\n        <p>Em đã từng trải qua một tình huống nhắn tin trên Facebook để trao đổi bài tập với một người bạn cùng lớp. Trong trường hợp này, chúng em đều đang học cùng một môn học và có bài tập cần làm, nhưng do lịch trình bận rộn nên không thể gặp mặt trực tiếp để thảo luận.</p>\n        <p class=\"mt-2\">Thay vì sử dụng email hoặc tin nhắn văn bản thông thường, chúng em quyết định sử dụng tính năng nhắn tin trên Facebook để trao đổi ý kiến và giúp đỡ nhau về các bài tập.</p>\n        <p class=\"mt-2\">Trong cuộc trò chuyện, chúng em đã chia sẻ các câu hỏi và thắc mắc liên quan đến bài tập, trao đổi ý kiến về cách giải quyết và giúp đỡ nhau vượt qua các khó khăn trong quá trình làm bài. Bằng cách này, chúng em có thể hỗ trợ lẫn nhau một cách thuận tiện và linh hoạt mà không cần phải gặp mặt trực tiếp.</p>\n        <p class=\"mt-2\">Cuộc trò chuyện qua tin nhắn trên Facebook đã giúp chúng em hoàn thành bài tập một cách hiệu quả, đồng thời tạo ra một môi trường học tập cộng đồng và hỗ trợ lẫn nhau. Đây là một ví dụ minh họa cho sự linh hoạt và tiện lợi của việc sử dụng các phương tiện truyền thông xã hội để giao tiếp và học tập.</p>"
      },
      {
        "heading": "Luyện tập 2",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Hãy nêu một vài ví dụ minh họa cho việc vận dụng các lợi ích của giao tiếp trong không gian mạng để tạo sự tiện lợi cho công việc hoặc cuộc sống.</p>\n        <p class=\"font-bold\">Một số ví dụ minh họa cho việc vận dụng các lợi ích của giao tiếp trong không gian mạng để tạo sự tiện lợi cho công việc hoặc cuộc sống:</p>\n        <ul class=\"list-disc pl-5 space-y-2 mt-2\">\n          <li><strong>Học trực tuyến:</strong> Việc tham gia các khóa học trực tuyến qua các nền tảng giáo dục như Coursera, Udemy, hay Khan Academy giúp mọi người tiếp cận kiến thức linh hoạt từ bất kỳ đâu, mọi lúc mọi nơi.</li>\n          <li><strong>Làm việc từ xa:</strong> Công nghệ giao tiếp như email, tin nhắn, và cuộc họp trực tuyến như Zoom hay Microsoft Teams cho phép nhân viên làm việc từ xa mà vẫn giao tiếp và làm việc cùng nhau hiệu quả.</li>\n          <li><strong>Mua sắm trực tuyến:</strong> Các nền tảng mua sắm trực tuyến như Amazon, eBay, và Lazada cung cấp sự thuận tiện cho việc mua sắm mọi thứ từ quần áo, đồ điện tử, đến đồ gia dụng mà không cần ra ngoài tốn thời gian.</li>\n          <li><strong>Giao tiếp với người thân và bạn bè:</strong> Ứng dụng nhắn tin và gọi video như Messenger, WhatsApp, và Skype cho phép liên lạc với người thân, bạn bè ở xa dễ dàng, tiết kiệm chi phí và thời gian di chuyển.</li>\n        </ul>"
      },
      {
        "heading": "Vận dụng",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Chọn một tình huống giả định trong học tập hoặc trong cuộc sống, ví dụ như bị ốm cần mượn vở của bạn để chép bài,… Hãy viết một thư điện tử gửi cho bạn để trao đổi tình huống đó.</p>\n        <div class=\"bg-slate-900/88 p-4 rounded-xl border border-indigo-400/40 font-mono text-xs space-y-2\">\n          <p class=\"font-bold text-indigo-300\">Subject: Yêu cầu Mượn Vở Trong Tình Huống Khẩn Cấp</p>\n          <p>Chào bạn,</p>\n          <p>Mình viết email này để xin lỗi vì đã phải làm phiền bạn, nhưng mình đang gặp phải một tình huống khẩn cấp và cần sự giúp đỡ của bạn.</p>\n          <p>Như bạn biết, mình đã bị ốm suốt mấy ngày qua và không thể đến trường được. Vào ngày mai, lịch thi của chúng ta sẽ diễn ra và mình muốn mượn vở ghi của bạn để chuẩn bị cho bài kiểm tra. Vì vậy, mình muốn hỏi bạn liệu có thể mượn vở của bạn được không? Mình sẽ giữ gìn nó cẩn thận và sẽ trả lại ngay sau khi sử dụng xong.</p>\n          <p>Rất mong bạn có thể cho mình mượn vở. Nếu bạn đồng ý, hãy trả lời cho mình biết nhé! Cảm ơn bạn rất nhiều. Mong sớm nhận được phản hồi từ bạn.</p>\n          <p>Trân trọng,<br>[Tên của bạn]</p>\n        </div>"
      }
    ]
  },
  {
    "num": 7,
    "title": "HTML và cấu trúc trang web",
    "accent": "#f472b6",
    "sections": [
      {
        "heading": "Luyện tập 1",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Tìm ví dụ về phần tử HTML không thể lồng, tức là không thể có quan hệ cha con trong cây thông tin của trang web.</p>\n        <p class=\"mb-2\">Các <strong>phần tử rỗng (void elements)</strong> trong HTML như <code>&lt;img&gt;</code>, <code>&lt;br&gt;</code>, <code>&lt;hr&gt;</code>, <code>&lt;meta&gt;</code>, <code>&lt;input&gt;</code> chỉ có thẻ mở mà không có thẻ đóng, không chứa nội dung hay phần tử con bên trong nên <strong>không thể lồng phần tử khác làm con của nó</strong> trong cây thông tin (DOM).</p>\n        <p class=\"mb-2\">Ví dụ minh họa với thẻ <code>&lt;img&gt;</code>:</p>\n        <pre class=\"code-block\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"vi\"&gt;\n&lt;head&gt;\n    &lt;meta charset=\"UTF-8\"&gt;\n    &lt;meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"&gt;\n    &lt;title&gt;Phần tử img&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n    &lt;img src=\"example.jpg\" alt=\"Mô tả hình ảnh\"&gt;\n&lt;/body&gt;\n&lt;/html&gt;</pre>"
      },
      {
        "heading": "Luyện tập 2",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Chọn một văn bản đơn giản soạn thảo tệp HTML để hiển thị nội dung văn bản đó vẽ cây thông tin các phần tử HTML của trang web vừa soạn thảo.</p>\n        <pre class=\"code-block\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"vi\"&gt;\n&lt;head&gt;\n    &lt;meta charset=\"UTF-8\"&gt;\n    &lt;meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"&gt;\n    &lt;title&gt;Văn bản về sen&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n    &lt;p&gt;\"Trong đầm gì đẹp bằng sen, lá xanh bông trắng lại chen nhị vàng.\"&lt;/p&gt;\n&lt;/body&gt;\n&lt;/html&gt;</pre>\n        <p class=\"font-bold mt-3\">Cây thông tin:</p>\n        <pre class=\"code-block\">&lt;html&gt;\n  |\n  ├── &lt;head&gt;\n  |     |\n  |     ├── &lt;meta charset=\"UTF-8\"&gt;\n  |     ├── &lt;meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"&gt;\n  |     └── &lt;title&gt;Văn bản về sen&lt;/title&gt;\n  |\n  └── &lt;body&gt;\n        |\n        └── &lt;p&gt;\"Trong đầm gì đẹp bằng sen, lá xanh bông trắng lại chen nhị vàng.\"&lt;/p&gt;</pre>"
      },
      {
        "heading": "Vận dụng 1",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Em hãy tìm trên mạng các trang web hỗ trợ soạn thảo HTML trực tuyến.</p>\n        <p>Một số trang web phổ biến cung cấp các công cụ soạn thảo HTML trực tuyến:</p>\n        <ul class=\"list-disc pl-5 space-y-1 mt-2\">\n          <li>JSFiddle (<a href=\"https://jsfiddle.net/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-cyan-400 underline\">https://jsfiddle.net/</a>)</li>\n          <li>CodePen (<a href=\"https://codepen.io/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-cyan-400 underline\">https://codepen.io/</a>)</li>\n          <li>JS Bin (<a href=\"https://jsbin.com/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-cyan-400 underline\">https://jsbin.com/</a>)</li>\n          <li>Replit (<a href=\"https://replit.com/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-cyan-400 underline\">https://replit.com/</a>)</li>\n        </ul>"
      },
      {
        "heading": "Vận dụng 2",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Sử dụng phần mềm soạn thảo HTML và soạn thảo trang web có nội dung như Hình 7.7. Lưu ý rằng thẻ <code>&lt;img&gt;</code> với tính năng thể hiện ảnh trên trang web có cú pháp: <code>&lt;img src=\"tên tệp ảnh\"&gt;</code>, trong đó \"tên tệp ảnh\" chính là đường dẫn của tệp hình ảnh cần đưa lên trang.</p>\n        <pre class=\"code-block\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"vi\"&gt;\n&lt;head&gt;\n    &lt;meta charset=\"UTF-8\"&gt;\n    &lt;title&gt;Lịch sử phát triển HTML&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n    &lt;h1&gt;Lịch sử phát triển HTML&lt;/h1&gt;\n    &lt;p&gt;Các chuẩn HTML của trang web hiện nay được nhà vật lý Tim Berners-Lee đưa ra lần đầu tiên vào những năm 1990 của thế kỷ XX tại trung tâm vật lý hạt nhân CERN.&lt;/p&gt;\n    &lt;p&gt;Ý tưởng ban đầu của Berners-Lee là muốn thiết lập một chuẩn chung để thể hiện và chia sẻ các văn bản có thể trao đổi bên trong cơ quan CERN.&lt;/p&gt;\n    &lt;p&gt;Hình ảnh sau là sơ đồ thông tin mà Tim Berners-Lee đưa ra lần đầu tiên để minh họa cho ý tưởng của mình. Trong sơ đồ này lần đầu tiên xuất hiện cụm từ “hypertext” (siêu văn bản).&lt;/p&gt;\n    &lt;img src=\"đường_dẫn_đến_hình_ảnh\" alt=\"Sơ đồ Hypertext của Tim Berners-Lee\" style=\"max-width: 100%; height: auto;\"&gt;\n    &lt;p&gt;Phiên bản đầu tiên của HTML được thiết lập vào cuối năm 1991 mang tên “các thẻ HTML” văn bản này do chính Tim Berners-Lee biên soạn.&lt;/p&gt;\n    &lt;p&gt;Từ đó các phiên bản tiếp theo của HTML lần lượt ra đời cùng với sự phát triển của công nghệ internet.&lt;/p&gt;\n    &lt;p&gt;Phiên bản hiện tại là HTML5, ra đời năm 2014.&lt;/p&gt;\n&lt;/body&gt;\n&lt;/html&gt;</pre>"
      }
    ]
  },
  {
    "num": 8,
    "title": "Định dạng văn bản",
    "accent": "#f472b6",
    "sections": [
      {
        "heading": "Luyện tập 1",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Hãy sửa lại phần tử sau để làm nổi bật ý chính của câu: <code>&lt;p&gt; thẻ strong và thẻ em được sử dụng để nhấn mạnh vào nội dung trong phần tử. Thẻ B chỉ có tác dụng in đậm văn bản &lt;p&gt;</code></p>\n        <pre class=\"code-block\">&lt;p&gt;&lt;strong&gt;Thẻ strong&lt;/strong&gt; và &lt;em&gt;thẻ em&lt;/em&gt; được sử dụng để nhấn mạnh vào nội dung trong phần tử. Thẻ &lt;b&gt;b&lt;/b&gt; chỉ có tác dụng in đậm văn bản.&lt;/p&gt;</pre>"
      },
      {
        "heading": "Luyện tập 2",
        "bodyHtml": "<div class=\"lesson-question\">\n          <strong>Câu hỏi:</strong> Trình bày đoạn văn bản sau bằng mã HTML:\n          <pre class=\"font-mono text-xs font-normal mt-1 bg-black/50 p-2 rounded whitespace-pre-wrap\">INTERNET TỐC ĐỘ CAO\nDịch vụ Internet tốc độ cao là dịch vụ internet cáp quang chất lượng cao, ổn định, giá cả hợp lí.\nCác tính năng nổi bật:\nTốc độ siêu cao từ 150 MBps trở lên\nLắp đặt nhanh chóng trong 24h\nPhù hợp với cá nhân/Hộ gia đình\nTặng modem 2 băng tần\nMiễn phí lắp đặt hỗ trợ 24/7.</pre>\n        </div>\n        <pre class=\"code-block\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"vi\"&gt;\n&lt;head&gt;\n    &lt;meta charset=\"UTF-8\"&gt;\n    &lt;meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"&gt;\n    &lt;title&gt;INTERNET TỐC ĐỘ CAO&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n&lt;h1&gt;INTERNET TỐC ĐỘ CAO&lt;/h1&gt;\n&lt;p&gt;&lt;em&gt;Dịch vụ Internet tốc độ cao là dịch vụ internet cáp quang chất lượng cao, ổn định, giá cả hợp lí.&lt;/em&gt;&lt;/p&gt;\n&lt;h2&gt;Các tính năng nổi bật:&lt;/h2&gt;\n&lt;ul&gt;\n    &lt;li&gt;Tốc độ siêu cao từ 150 MBps trở lên&lt;/li&gt;\n    &lt;li&gt;Lắp đặt nhanh chóng trong 24h&lt;/li&gt;\n    &lt;li&gt;Phù hợp với cá nhân/Hộ gia đình&lt;/li&gt;\n    &lt;li&gt;Tặng modem 2 băng tần&lt;/li&gt;\n    &lt;li&gt;Miễn phí lắp đặt hỗ trợ 24/7&lt;/li&gt;\n&lt;/ul&gt;\n&lt;/body&gt;\n&lt;/html&gt;</pre>"
      },
      {
        "heading": "Vận dụng 1",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Hãy chỉ ra các bước cần thực hiện để sử dụng một màu cụ thể trong bức ảnh làm màu cho tiêu đề một bài thơ.</p>\n        <ol class=\"list-decimal pl-5 space-y-1.5\">\n          <li><strong>Mở ảnh và lấy mã màu:</strong> Mở bức ảnh bằng phần mềm chỉnh sửa ảnh (Paint, Photoshop) hoặc công cụ hút màu (Color Picker) để xác định mã màu cụ thể (dạng HEX như <code>#e63946</code> hoặc RGB như <code>rgb(230, 57, 70)</code>).</li>\n          <li><strong>Tạo tiêu đề bài thơ trong HTML:</strong> Sử dụng thẻ tiêu đề như <code>&lt;h1&gt;</code> hoặc <code>&lt;h2&gt;</code> cho tên bài thơ.</li>\n          <li><strong>Áp dụng màu chữ bằng thuộc tính <code>style</code>:</strong> Gán thuộc tính CSS <code>color</code> với mã màu vừa lấy được vào thẻ tiêu đề. Ví dụ:\n            <pre class=\"code-block mt-1\">&lt;h1 style=\"color: #e63946;\"&gt;Tây Tiến&lt;/h1&gt;</pre>\n          </li>\n          <li><strong>Lưu và kiểm tra:</strong> Lưu tệp HTML và mở trên trình duyệt web để kiểm tra màu sắc hiển thị của tiêu đề.</li>\n        </ol>"
      },
      {
        "heading": "Vận dụng 2",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Hãy đưa ra các định dạng một đoạn văn bản để được kết quả như sau: <button type=\"button\" onclick=\"openRefImageModal()\" class=\"bg-transparent border-0 p-0 text-cyan-400 hover:text-indigo-300 underline font-semibold cursor-pointer\">Hình ảnh tham chiếu</button></p>\n        <p class=\"mb-2\">Các định dạng được sử dụng trong đoạn văn bản gồm:</p>\n        <ul class=\"list-disc pl-5 space-y-1 mb-3\">\n          <li><strong>Định dạng chữ đậm:</strong> dùng thẻ <code>&lt;strong&gt;</code> hoặc <code>&lt;b&gt;</code>.</li>\n          <li><strong>Định dạng chữ nghiêng / chữ thường:</strong> dùng thẻ <code>&lt;em&gt;</code> hoặc đoạn văn bản <code>&lt;p&gt;</code>.</li>\n          <li><strong>Định dạng cỡ chữ và màu sắc:</strong> dùng thuộc tính <code>style=\"font-size: ...; color: ...;\"</code>.</li>\n        </ul>\n        <p class=\"font-semibold text-white pt-1\">Mã HTML minh họa:</p>\n        <pre class=\"code-block\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"vi\"&gt;\n&lt;head&gt;\n    &lt;meta charset=\"UTF-8\"&gt;\n    &lt;title&gt;Định dạng đoạn văn bản&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n    &lt;h2 style=\"color: #dc2626; font-size: 24px;\"&gt;&lt;strong&gt;Tiêu đề nổi bật&lt;/strong&gt;&lt;/h2&gt;\n    &lt;p style=\"color: #1e293b; font-size: 16px;\"&gt;\n        Đây là đoạn văn bản có kết hợp &lt;strong&gt;chữ in đậm&lt;/strong&gt;,\n        &lt;em&gt;chữ in nghiêng&lt;/em&gt; và &lt;span style=\"color: #2563eb;\"&gt;màu sắc tùy chỉnh&lt;/span&gt;\n        bằng thuộc tính &lt;code&gt;style&lt;/code&gt;.\n    &lt;/p&gt;\n&lt;/body&gt;\n&lt;/html&gt;</pre>"
      }
    ]
  },
  {
    "num": 9,
    "title": "Tạo danh sách, bảng",
    "accent": "#f472b6",
    "sections": [
      {
        "heading": "Luyện tập",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Sửa lại chương trình trong Hình 9.5a, sử dụng thuộc tính Style thay vì thuộc tính border để tạo viền cho bảng. Sử dụng màu xanh cho viền của ô hai dòng đầu bảng và sử dụng 3 màu đỏ, vàng, xanh cho ba chữ Toán, Vật lí và Hóa học.</p>\n        <pre class=\"code-block\">&lt;table style=\"border-collapse: collapse;\"&gt;\n  &lt;tr&gt;\n    &lt;th rowspan=\"2\" style=\"border: 2px solid blue;\"&gt;Họ tên&lt;/th&gt;\n    &lt;th colspan=\"3\" style=\"border: 2px solid blue;\"&gt;Điểm thi&lt;/th&gt;\n  &lt;/tr&gt;\n  &lt;tr&gt;\n    &lt;th style=\"border: 2px solid blue; color: red;\"&gt;Toán&lt;/th&gt;\n    &lt;th style=\"border: 2px solid blue; color: goldenrod;\"&gt;Vật lí&lt;/th&gt;\n    &lt;th style=\"border: 2px solid blue; color: green;\"&gt;Hóa học&lt;/th&gt;\n  &lt;/tr&gt;\n&lt;/table&gt;</pre>"
      },
      {
        "heading": "Vận dụng",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Cho trước một bảng dữ liệu cỡ nx4, mỗi hàng tương ứng với một bộ (họ tên, điểm Toán, điểm Vật lí, điểm Hóa học) viết chương trình Python để tạo ra tệp HTML thực hiện việc vẽ bảng tương tự như Hình 9.5 và bổ sung dữ liệu vào các hàng phía dưới.</p>\n        <pre class=\"code-block\">def generate_html_table(data):\n    html_content = '&lt;table style=\"border-collapse: collapse;\"&gt;\\n'\n    # Dòng tiêu đề 1 (gộp 2 hàng cho Họ tên, gộp 3 cột cho Điểm thi)\n    html_content += '  &lt;tr&gt;\\n'\n    html_content += '    &lt;th rowspan=\"2\" style=\"border: 2px solid blue;\"&gt;Họ tên&lt;/th&gt;\\n'\n    html_content += '    &lt;th colspan=\"3\" style=\"border: 2px solid blue;\"&gt;Điểm thi&lt;/th&gt;\\n'\n    html_content += '  &lt;/tr&gt;\\n'\n    # Dòng tiêu đề 2 (3 môn học)\n    html_content += '  &lt;tr&gt;\\n'\n    html_content += '    &lt;th style=\"border: 2px solid blue; color: red;\"&gt;Toán&lt;/th&gt;\\n'\n    html_content += '    &lt;th style=\"border: 2px solid blue; color: goldenrod;\"&gt;Vật lí&lt;/th&gt;\\n'\n    html_content += '    &lt;th style=\"border: 2px solid blue; color: green;\"&gt;Hóa học&lt;/th&gt;\\n'\n    html_content += '  &lt;/tr&gt;\\n'\n    # Thêm dữ liệu cỡ n x 4 vào các hàng phía dưới\n    for row in data:\n        html_content += '  &lt;tr&gt;\\n'\n        for value in row:\n            html_content += f'    &lt;td style=\"border: 2px solid black;\"&gt;{value}&lt;/td&gt;\\n'\n        html_content += '  &lt;/tr&gt;\\n'\n    html_content += '&lt;/table&gt;'\n    return html_content\n\n# Dữ liệu ban đầu\ninitial_data = [\n    [\"Nguyễn Văn A\", \"8.5\", \"7.0\", \"9.0\"],\n    [\"Trần Thị B\", \"7.0\", \"8.0\", \"8.5\"]\n]\n\n# Dữ liệu mới cần bổ sung\nnew_data = [\n    [\"Lê Quang C\", \"6.5\", \"7.5\", \"8.0\"],\n    [\"Phạm Thị D\", \"9.0\", \"8.5\", \"7.5\"]\n]\n\n# Kết hợp dữ liệu cũ và mới\ncombined_data = initial_data + new_data\n\n# Tạo nội dung HTML cho bảng dữ liệu\nhtml_content = generate_html_table(combined_data)\n\n# Lưu nội dung HTML vào tệp\nwith open(\"data_table.html\", \"w\", encoding=\"utf-8\") as file:\n    file.write(html_content)\n\nprint(\"Tạo tệp HTML thành công!\")</pre>"
      }
    ]
  },
  {
    "num": 10,
    "title": "Tạo liên kết",
    "accent": "#f472b6",
    "sections": [
      {
        "heading": "Luyện tập 1",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Viết đoạn mã để tạo liên kết quay về trang chủ CLB.html trong trang thong_tin.html.</p>\n        <pre class=\"code-block\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"vi\"&gt;\n&lt;head&gt;\n    &lt;meta charset=\"UTF-8\"&gt;\n    &lt;title&gt;Thông tin&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n    &lt;!-- Nội dung của trang thông tin --&gt;\n    &lt;h1&gt;Thông tin CLB&lt;/h1&gt;\n    &lt;p&gt;Đây là trang thông tin về CLB của chúng ta.&lt;/p&gt;\n    &lt;!-- Liên kết quay về trang chủ --&gt;\n    &lt;a href=\"CLB.html\"&gt;Quay về trang chủ&lt;/a&gt;\n&lt;/body&gt;\n&lt;/html&gt;</pre>"
      },
      {
        "heading": "Luyện tập 2",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Viết một trang web giới thiệu bản thân, trong đó để ít nhất 3 liên kết tới trang web (có thể là Facebook) của ba bạn cùng lớp.</p>\n        <pre class=\"code-block\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"vi\"&gt;\n&lt;head&gt;\n    &lt;meta charset=\"UTF-8\"&gt;\n    &lt;title&gt;Giới thiệu bản thân&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n    &lt;h1&gt;Giới thiệu bản thân&lt;/h1&gt;\n    &lt;p&gt;Xin chào! Tôi là [Tên của bạn], đây là một trang web giới thiệu về bản thân tôi.&lt;/p&gt;\n    &lt;h2&gt;Bạn cùng lớp&lt;/h2&gt;\n    &lt;ul&gt;\n        &lt;li&gt;&lt;a href=\"https://www.facebook.com/friend1\" target=\"_blank\" rel=\"noopener noreferrer\"&gt;Facebook của Bạn 1&lt;/a&gt;&lt;/li&gt;\n        &lt;li&gt;&lt;a href=\"https://www.facebook.com/friend2\" target=\"_blank\" rel=\"noopener noreferrer\"&gt;Facebook của Bạn 2&lt;/a&gt;&lt;/li&gt;\n        &lt;li&gt;&lt;a href=\"https://www.facebook.com/friend3\" target=\"_blank\" rel=\"noopener noreferrer\"&gt;Facebook của Bạn 3&lt;/a&gt;&lt;/li&gt;\n    &lt;/ul&gt;\n    &lt;p&gt;Cảm ơn bạn đã ghé thăm!&lt;/p&gt;\n&lt;/body&gt;\n&lt;/html&gt;</pre>"
      },
      {
        "heading": "Vận dụng",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Viết thêm các đoạn giới thiệu (địa điểm, số thành viên, thành tích, phí hội viên, điện thoại liên hệ) cho từng câu lạc bộ ở dưới bảng Lịch hoạt động công tác CLB thể thao rồi đặt liên kết từ tên câu lạc bộ trong bảng đến đoạn giới thiệu tương ứng.</p>\n        <pre class=\"code-block\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"vi\"&gt;\n&lt;head&gt;\n    &lt;meta charset=\"UTF-8\"&gt;\n    &lt;meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"&gt;\n    &lt;title&gt;Lịch hoạt động công tác CLB thể thao&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n    &lt;h1&gt;Lịch hoạt động công tác CLB thể thao&lt;/h1&gt;\n    &lt;table&gt;\n        &lt;tr&gt;\n            &lt;th&gt;Tên câu lạc bộ&lt;/th&gt;\n            &lt;th&gt;Lịch hoạt động&lt;/th&gt;\n        &lt;/tr&gt;\n        &lt;tr&gt;\n            &lt;td&gt;&lt;a href=\"#club1\"&gt;Câu lạc bộ A&lt;/a&gt;&lt;/td&gt;\n            &lt;td&gt;Thứ Hai, Thứ Tư, Thứ Sáu - 18:00 đến 20:00&lt;/td&gt;\n        &lt;/tr&gt;\n        &lt;tr&gt;\n            &lt;td&gt;&lt;a href=\"#club2\"&gt;Câu lạc bộ B&lt;/a&gt;&lt;/td&gt;\n            &lt;td&gt;Thứ Ba, Thứ Năm - 16:00 đến 18:00&lt;/td&gt;\n        &lt;/tr&gt;\n    &lt;/table&gt;\n    &lt;h2 id=\"club1\"&gt;Câu lạc bộ A&lt;/h2&gt;\n    &lt;p&gt;Địa điểm: Sân Bóng XYZ&lt;/p&gt;\n    &lt;p&gt;Thành viên: 50&lt;/p&gt;\n    &lt;p&gt;Thành tích: Đạt giải nhất giải đấu Thể thao X năm 20XX&lt;/p&gt;\n    &lt;p&gt;Phí hội viên: 100.000 đồng/tháng&lt;/p&gt;\n    &lt;p&gt;Điện thoại liên hệ: 0123 456 789&lt;/p&gt;\n    &lt;h2 id=\"club2\"&gt;Câu lạc bộ B&lt;/h2&gt;\n    &lt;p&gt;Địa điểm: Bể Bơi ABC&lt;/p&gt;\n    &lt;p&gt;Thành viên: 30&lt;/p&gt;\n    &lt;p&gt;Thành tích: Huy chương vàng môn bơi lội tại Hội thao Y năm 20XX&lt;/p&gt;\n    &lt;p&gt;Phí hội viên: 150.000 đồng/tháng&lt;/p&gt;\n    &lt;p&gt;Điện thoại liên hệ: 0987 654 321&lt;/p&gt;\n&lt;/body&gt;\n&lt;/html&gt;</pre>"
      }
    ]
  },
  {
    "num": 11,
    "title": "Chèn tệp tin đa phương tiện và khung nội tuyến",
    "accent": "#f472b6",
    "sections": [
      {
        "heading": "Luyện tập 1",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Cho ảnh có kích thước gốc là 720x450 pixel chèn ảnh vào trang web bằng câu lệnh: <code>&lt;img src=\"images/1.png\" alt=\"chiếc lá\" width=\"600\"&gt;</code>. Hỏi ảnh trong trang web có kích thước bao nhiêu?</p>\n        <p>Kích thước của ảnh trong trang web sau khi chèn được xác định bởi thuộc tính <code>width=\"600\"</code> (nghĩa là chiều rộng là <strong>600 pixels</strong>).</p>\n        <p class=\"mt-2\">Do không chỉ định thuộc tính <code>height</code>, trình duyệt sẽ tự động tính chiều cao theo đúng tỉ lệ khung hình gốc của ảnh:</p>\n        <p class=\"mt-2\">Chiều cao = <code>(450 / 720) × 600 = 375 pixels</code>.</p>\n        <p class=\"mt-2\">Vậy kích thước ảnh hiển thị trên trang web là: <strong>600 × 375 pixels</strong>.</p>"
      },
      {
        "heading": "Luyện tập 2",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Chèn thêm một số ảnh của mình vào trang web giới thiệu bản thân (em đã tạo ở phần luyện tập, Bài 10).</p>\n        <pre class=\"code-block\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"vi\"&gt;\n&lt;head&gt;\n    &lt;meta charset=\"UTF-8\"&gt;\n    &lt;title&gt;Giới thiệu bản thân&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n    &lt;h1&gt;Giới thiệu bản thân&lt;/h1&gt;\n    &lt;p&gt;Xin chào! Tôi là [Tên của bạn], đây là một trang web giới thiệu về bản thân tôi.&lt;/p&gt;\n    &lt;h2&gt;Ảnh của tôi&lt;/h2&gt;\n    &lt;img src=\"path_to_your_image/image1.jpg\" alt=\"Ảnh của bạn 1\" width=\"250\"&gt;\n    &lt;img src=\"path_to_your_image/image2.jpg\" alt=\"Ảnh của bạn 2\" width=\"250\"&gt;\n    &lt;img src=\"path_to_your_image/image3.jpg\" alt=\"Ảnh của bạn 3\" width=\"250\"&gt;\n    &lt;h2&gt;Bạn cùng lớp&lt;/h2&gt;\n    &lt;ul&gt;\n        &lt;li&gt;&lt;a href=\"https://www.facebook.com/friend1\" target=\"_blank\" rel=\"noopener noreferrer\"&gt;Facebook của Bạn 1&lt;/a&gt;&lt;/li&gt;\n        &lt;li&gt;&lt;a href=\"https://www.facebook.com/friend2\" target=\"_blank\" rel=\"noopener noreferrer\"&gt;Facebook của Bạn 2&lt;/a&gt;&lt;/li&gt;\n        &lt;li&gt;&lt;a href=\"https://www.facebook.com/friend3\" target=\"_blank\" rel=\"noopener noreferrer\"&gt;Facebook của Bạn 3&lt;/a&gt;&lt;/li&gt;\n    &lt;/ul&gt;\n    &lt;p&gt;Cảm ơn bạn đã ghé thăm!&lt;/p&gt;\n&lt;/body&gt;\n&lt;/html&gt;</pre>"
      },
      {
        "heading": "Vận dụng",
        "bodyClass": "lesson-body space-y-3",
        "bodyHtml": "<p class=\"lesson-question\"><strong>Câu hỏi:</strong> Tạo một khung nội tuyến và liên kết đến bài hát em yêu thích (ví dụ trên YouTube) vào trang web giới thiệu bản thân.</p>\n        <div id=\"bai11-youtube-box\" class=\"aspect-video w-full rounded-xl overflow-hidden shadow-sm border border-indigo-400/40 bg-black relative\">\n          <iframe id=\"bai11-youtube-iframe\" class=\"w-full h-full border-0\" loading=\"lazy\" src=\"https://www.youtube.com/embed/8dywenCWPI0?rel=0&enablejsapi=1\" title=\"Video YouTube - Bài 11 Vận dụng\" referrerpolicy=\"strict-origin-when-cross-origin\" allow=\"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share\" allowfullscreen></iframe>\n        </div>\n        <p class=\"text-xs text-slate-200\">\n          🔗 Liên kết YouTube: <a href=\"https://youtu.be/8dywenCWPI0?si=cYHebt7MZw-AsTSr\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-cyan-400 font-semibold underline hover:text-indigo-300 break-all\">https://youtu.be/8dywenCWPI0?si=cYHebt7MZw-AsTSr</a>\n        </p>\n        <p class=\"font-semibold text-white pt-1\">Mã HTML minh họa:</p>\n        <pre class=\"code-block\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"vi\"&gt;\n&lt;head&gt;\n    &lt;meta charset=\"UTF-8\"&gt;\n    &lt;title&gt;Bài hát yêu thích&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n    &lt;h2&gt;Bài hát yêu thích của tôi&lt;/h2&gt;\n    &lt;iframe width=\"560\" height=\"315\" src=\"https://www.youtube.com/embed/8dywenCWPI0\" title=\"Video YouTube\" allowfullscreen&gt;&lt;/iframe&gt;\n    &lt;p&gt;Mở trực tiếp trên YouTube: &lt;a href=\"https://youtu.be/8dywenCWPI0\" target=\"_blank\" rel=\"noopener noreferrer\"&gt;Nghe nhạc trên YouTube&lt;/a&gt;&lt;/p&gt;\n&lt;/body&gt;\n&lt;/html&gt;</pre>"
      }
    ]
  }
];

const GUITAR_STRINGS = [
  { note: 'E2', freq: 82.41, height: 10, label: 'Dây E2' },
  { note: 'A2', freq: 110.00, height: 9, label: 'Dây A2' },
  { note: 'D3', freq: 146.83, height: 8, label: 'Dây D3' },
  { note: 'G3', freq: 196.00, height: 7, label: 'Dây G3' },
  { note: 'B3', freq: 246.94, height: 6, label: 'Dây B3' },
  { note: 'E4', freq: 329.63, height: 5, label: 'Dây E4' }
];
