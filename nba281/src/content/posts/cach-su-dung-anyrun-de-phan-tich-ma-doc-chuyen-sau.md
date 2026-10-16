---
title: "Cách sử dụng AnyRun để phân tích mã độc chuyên sâu"
date: 2024-06-06
category: "CEH"
excerpt: "Dịch vụ phân tích phần mềm độc hại trực tuyến tương tác để nghiên cứu động và tĩnh về hầu hết các loại mối đe dọa sử dụng bất kỳ môi trường nào."
cover: "/images/cach-su-dung-anyrun-de-phan-tich-ma-doc-chuyen-sau-2024-06-06_111800.jpg"
draft: false
---## Tổng quan

ANY.RUN là gì?

Dịch vụ phân tích phần mềm độc hại trực tuyến tương tác để nghiên cứu động và tĩnh về hầu hết các loại mối đe dọa sử dụng bất kỳ môi trường nào.  
Thay thế một bộ công cụ cho nghiên cứu.

Dịch vụ này có thể được sử dụng để phân tích chuyên sâu một cách thuận tiện về các đối tượng độc hại mới (chưa xác định), cũng như để điều tra các sự cố mạng.

![](/images/cach-su-dung-anyrun-de-phan-tich-ma-doc-chuyen-sau-image-5.png)

![](/images/cach-su-dung-anyrun-de-phan-tich-ma-doc-chuyen-sau-image-6.png)

## Phân tích

Những loại nội dung nào ANY.RUN có thể phân tích

Bất kỳ loại nội dung nào có sẵn để mở.

Tất cả các tệp thực thi, tệp Java, tài liệu Microsoft Office, tệp PDF, tập lệnh, email, v.v. đều có thể được lưu trữ.

![](/images/cach-su-dung-anyrun-de-phan-tich-ma-doc-chuyen-sau-image-8.png)

## Kết quả phân tích

Bất kể bạn đã tìm thấy các nghiên cứu hiện có sẵn hay tạo mẫu nghiên cứu của riêng mình, sau khi phân tích xong bạn có rất nhiều thông tin.

### Thông tin

- **Sample source:** điều kiện môi trường mà file hoặc url được chạy và các mối đe dọa được phát hiện.

- **IOC** để liệt kê tất cả các IOC bắt được có liên quan.

- Tùy chọn tải xuống mẫu Sample.

- **Process graph** để hiển thị mối quan hệ cha-con của các quy trình được quan sát. Trong màn hình này, bạn có thể nhấp vào bất kỳ mục nào để biết thêm thông tin về nó.

- **ATT&CK matrix** hiển thị các kỹ thuật được quan sát trong mẫu.

![](/images/cach-su-dung-anyrun-de-phan-tich-ma-doc-chuyen-sau-image-9.png)

### Process

![](/images/cach-su-dung-anyrun-de-phan-tich-ma-doc-chuyen-sau-image-10.png)

- Các quy trình có liên quan được liệt kê bằng dòng lệnh đầy đủ dưới dạng các quy trình mẹ và các quy trình con lồng nhau. Các biểu tượng được hiển thị trong ID quy trình hiển thị các hành vi như mạng thông tin, các tệp thực thi được khởi chạy,…

- Nhấp vào bất kỳ mục nào trong số này sẽ hiển thị cửa sổ chi tiết ở dưới cùng với thông tin bổ sung, cảnh báo và nguy hiểm.

- Màn hình chi tiết nâng cao “More Info” hiển thị dòng lệnh đầy đủ, cũng như các hành động cấp hệ thống của quá trình này, chẳng hạn như tệp đã sửa đổi, thay đổi registry, lưu lượng mạng,… Ví dụ: nhấp vào quy trình PowerShell và sau đó nhấp vào “More Info” sẽ hiển thị lệnh được mã hóa Base64.

### Network

![](/images/cach-su-dung-anyrun-de-phan-tich-ma-doc-chuyen-sau-image-11.png)

- HTTP Requests sẽ hiển thị kết quả HTTP, quy trình gọi, URL đầy đủ, loại tài liệu và một số thứ khác. Nhấp vào một trong các mục sẽ hiển thị thông tin, Tệp hình ảnh có thể trao đổi (EXIF), dữ liệu Hex, cũng như liên kết để tải xuống dữ liệu kết quả.

- Connections hiển thị kết nối theo giao thức, quy trình gọi, thông tin Domain/IP/ASN, port và lưu lượng. Nhấp vào một trong các mục nhập sẽ hiển thị kết xuất Hex của dữ liệu gói trong phiên mạng. Ở đây chúng ta có thể thấy những thứ như HTTP request và response headers cũng như payload data.

- Yêu cầu DNS hiển thị truy vấn và phản hồi.

- Các mối đe dọa sẽ có các cảnh báo được kích hoạt từ một phiên bản Suricata IDS với các chi tiết cảnh báo liên quan.

- Biểu tượng PCAP ở ngoài cùng bên phải cho phép bạn tải xuống bản chụp gói của sample.

## Files

![](/images/cach-su-dung-anyrun-de-phan-tich-ma-doc-chuyen-sau-image-12.png)

- Sửa đổi tệp hiển thị quy trình, đường dẫn đầy đủ và tên tệp cũng như loại tệp của bất kỳ tệp nào được tạo hoặc sửa đổi.

- Nhấp vào bất kỳ mục nào trong này sẽ hiển thị chi tiết của tệp bao gồm hash, MIME, bản xem trước nội dung và thậm chí là tùy chọn tải xuống bản sao.

## Báo cáo

Hiện tại, nền tảng hỗ trợ tạo báo cáo ở định dạng PCAP, JSON, MISP và PDF.

![](/images/cach-su-dung-anyrun-de-phan-tich-ma-doc-chuyen-sau-image-14.png)

Báo cáo của ChatGPT

![](/images/cach-su-dung-anyrun-de-phan-tich-ma-doc-chuyen-sau-image-13.png)

Kết luận

ANY.RUN được nhiều người dùng tin cậy, bao gồm các nhà nghiên cứu cá nhân, doanh nghiệp, tập đoàn, bộ phận bảo mật, CERT, CIRT, SOC và IR...

AnyRun có giao diện khá trực quan
