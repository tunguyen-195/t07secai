# Chính sách bảo mật

Chính sách bảo mật này mô tả cách thông tin cá nhân được thu thập, sử dụng và chia sẻ khi bạn sử dụng Promptfoo Command Line Interface (CLI), thư viện và trang web.

## Chúng tôi không thu thập thông tin cá nhân

Promptfoo không thu thập thông tin cá nhân (PII) khi bạn sử dụng CLI, thư viện hoặc trang web. Mã nguồn được thực thi trên máy của bạn và bất kỳ cuộc gọi đến API mô hình ngôn ngữ (LLM) (OpenAI, Anthropic, etc.) đều được gửi trực tiếp đến nhà cung cấp LLM. Chúng tôi không có quyền truy cập vào các yêu cầu hoặc phản hồi này. Hơn nữa, chúng tôi không bán hoặc trao đổi dữ liệu với bên thứ ba nào khác.

API keys được đặt là các biến môi trường cục bộ và không được truyền đi đâu khác ngoài API LLM trực tiếp (OpenAI, Anthropic, etc).

Promptfoo chạy cục bộ và tất cả dữ liệu vẫn còn trên máy của bạn, đảm bảo rằng các đầu vào và đầu ra của LLM không được lưu trữ hoặc truyền đi đâu khác.

## Chia sẻ và Lưu Trữ Thông Tin

Nếu bạn chạy lệnh chia sẻ rõ ràng, các đầu vào/đầu ra của bạn được lưu trữ trong Cloudflare KV trong 2 tuần. Điều này chỉ xảy ra khi bạn chạy `promptfoo share` hoặc nhấp vào nút "Chia sẻ" trong giao diện web UI. Thông tin được chia sẻ này tạo ra URL có thể được sử dụng để xem kết quả. URL hợp lệ trong 2 tuần và công khai, có nghĩa là bất kỳ ai biết URL cũng có thể xem kết quả của bạn. Sau 2 tuần, tất cả dữ liệu liên quan đến URL sẽ bị xóa vĩnh viễn. Để vô hiệu hóa chia sẻ, đặt: `PROMPTFOO_DISABLE_SHARING=1`.

## Telemetry

Promptfoo thu thập cơ bản thông tin telemetry ẩn danh mặc định. Thông tin telemetry này giúp chúng tôi quyết định cách tiêu tốn thời gian trên phát triển. Một sự kiện được ghi lại khi lệnh được chạy (ví dụ: `init`, `eval`, `view`) hoặc một khẳng định được sử dụng (cùng với loại khẳng định, ví dụ: `is-json`, `similar`, `llm-rubric`). Không thu thập thông tin bổ sung.

Để vô hiệu hóa telemetry, đặt biến môi trường sau: `PROMPTFOO_DISABLE_TELEMETRY=1`.

Promptfoo chủ động cung cấp các điểm cuối dự định không cản trở sinh trắc học khi chạy `promptfoo redteam generate`. Bạn có thể vô hiệu hóa sinh trắc học từ xa với: `PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=1`

CLI kiểm tra kho lưu trữ gói NPM cập nhật. Nếu có phiên bản mới hơn có sẵn, nó sẽ thông báo cho người dùng. Để vô hiệu hóa, đặt: `PROMPTFOO_DISABLE_UPDATE=1`.

## GDPR và Đồng ý Xử Lý Dữ Liệu

Promptfoo được thiết kế để tuân thủ Luật Bảo Vệ Dữ Liệu Cá Nhân (GDPR). Vì chúng tôi không thu thập hoặc xử lý thông tin cá nhân (PII), và tất cả các hoạt động được thực hiện cục bộ trên máy của bạn với dữ liệu không được truyền đi hoặc lưu trữ ở đâu khác, nhu cầu đồng ý xử lý dữ liệu (DPA) dưới GDPR không áp dụng trong trường hợp này.

Tuy nhiên, chúng tôi cam kết bảo mật và bảo vệ tất cả người dùng và dữ liệu của họ. Nếu bạn có bất kỳ câu hỏi hoặc lo ngại nào về việc tuân thủ GDPR, vui lòng liên hệ qua GitHub hoặc Discord.
