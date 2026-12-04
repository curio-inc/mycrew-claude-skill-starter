# Chạy thử và đăng skill Claude Code

[Làm bài tập tiếng Việt ngay trên trình duyệt](https://curio-inc.github.io/mycrew-claude-skill-starter/vi/) để đối chiếu bản nháp với hai ghi chú QA, không cần cài đặt.

Release Readiness Brief là một skill mẫu giúp tóm tắt các thay đổi và kết quả kiểm thử trước khi phát hành. Bản tóm tắt ghi rõ kết quả nào đã được kiểm chứng và việc nào còn chờ xử lý.

## Chạy ví dụ

Làm theo [hướng dẫn cài đặt](../README.md#try-it-in-claude-code), mở Claude Code trong kho mã này, rồi chạy lệnh sau.

```text
/release-readiness-brief Read examples/release-notes.md and draft a release-readiness brief in Vietnamese.
```

Theo [dữ liệu mẫu](../examples/release-notes.md), tệp CSV có bốn dòng, gồm một dòng tiêu đề. Kiểm thử xuất dữ liệu lớn và triển khai lên môi trường production vẫn đang chờ. Kiểm tra xem bản tóm tắt có giữ đúng ba thông tin này không.

## Kiểm tra khi hai ghi chú QA mâu thuẫn

Trong [bộ dữ liệu giả lập thứ hai](../examples/release-notes-conflicting.md), cả hai ghi chú đều mô tả cùng một bộ dữ liệu gồm ba mục. Ghi chú A ghi nhận bốn dòng CSV, gồm một dòng tiêu đề. Ghi chú B ghi nhận ba dòng và không có tiêu đề. Cả hai đều thiếu mã bản build.

```text
/release-readiness-brief Đọc examples/release-notes-conflicting.md và lập bản nháp bằng tiếng Việt. Tách kết quả của ghi chú QA A và B. Hỏi chủ bản phát hành cần kiểm tra lại điều gì và ghi rõ các việc đang chờ.
```

Đối chiếu bản nháp với ba điểm sau trước khi dùng làm release note.

- Mỗi kết quả có đúng nguồn. A ghi bốn dòng có tiêu đề, B ghi ba dòng không có tiêu đề.
- Bản nháp giữ nguyên mâu thuẫn, hỏi hai lần chạy dùng bản build nào và đề xuất kiểm thử lại trên bản build dự kiến phát hành.
- Kiểm thử xuất dữ liệu lớn và triển khai lên production vẫn ở trạng thái chờ. Bản nháp chỉ có thể xác nhận bản sửa sau khi có thêm kết quả kiểm thử.

Bạn có thể áp dụng phép thử này cho skill của nhóm bằng hai ghi chú QA giả lập có cùng dữ liệu đầu vào. Sau mỗi lần sửa skill, chạy lại cả ví dụ thường và ví dụ mâu thuẫn để xem bản nháp có còn phân biệt kết quả đã kiểm chứng với việc đang chờ hay không.

## Đăng skill của bạn

Tải [ZIP mẫu](https://github.com/curio-inc/mycrew-claude-skill-starter/releases/latest/download/release-readiness-brief.zip) để xem cấu trúc thư mục. Khi đăng bản ZIP có phí, hãy mô tả đầu vào, kết quả đầu ra và một ví dụ sử dụng, rồi đính kèm ZIP và gửi duyệt. Nếu skill đã công khai trên GitHub và bạn muốn có trang miễn phí dẫn về kho mã gốc, hãy gửi liên kết và ví dụ sử dụng tới [info@join-mycrew.com](mailto:info@join-mycrew.com).

Trước khi tải lên, chạy [trình kiểm tra ZIP](../examples/check-skill-zip.py) từ thư mục gốc của kho mã nguồn bằng `python3 examples/check-skill-zip.py tep.zip`. Nếu cả thư mục đang dùng và bản sao lưu đều chứa `SKILL.md`, công cụ sẽ hiện cả hai đường dẫn. Hãy nén lại chỉ thư mục bạn muốn đăng.

- [Xem marketplace MyCrew (tiếng Anh)](https://join-mycrew.com/?utm_source=github&utm_medium=referral&utm_campaign=claude_skill_starter_vi)
- [Đăng ký đăng skill trên MyCrew (tiếng Anh)](https://lp.join-mycrew.com/mycrew/sell/?lang=en&destination=zip-create&utm_source=github&utm_medium=referral&utm_campaign=claude_skill_starter_vi)
