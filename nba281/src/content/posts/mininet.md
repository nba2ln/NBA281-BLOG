---
title: "Mininet"
date: 2022-05-11
category: "SDN"
excerpt: "1.1 Tổng quan Mininet"
cover: "/images/mininet-anh-4.png"
draft: false
---1.1 Tổng quan Mininet

Mininet là một trình giả lập mạng tạo ra một mạng gồm các máy chủ ảo, bộ chuyển mạch, bộ điều khiển và liên kết. Các máy chủ Mininet chạy phần mềm Unix / Linux và các thiết bị chuyển mạch của nó hỗ trợ OpenFlow để định tuyến tùy chỉnh rất linh hoạt cho SDN, Mininet cho phép phát triển SDN trên bất kỳ laptop hoặc PC và các thiết kế SDN có thể di chuyển liên tục giữa Mininet và phần cứng thực chạy với tốc độ đường truyền trong triển khai trực tiếp. Mininet cho phép

Cung cấp một mạng thử nghiệm đơn giản và không tốn chi phí để phát triển các ứng dụng OpenFlow và cũng cho phép nhiều người làm việc độc lập trên cùng một cấu trúc SDN, ODL. Chạy API Python để tạo thêm các mạng để mở rộng mô hình mạng ảo.

Mininet cũng cung cấp CLI cấu trúc liên kết OpenFlow, để gỡ lỗi hoặc chạy thử nghiệm một các dễ dàng và chính xác trên toàn mạng giả lập không cần kết nối các thiết bị vật lý….

![](/images/mininet-anh-9.png)

**1.2 Nguyên nhân lịch sử hình thành Mininet**

Các kỹ thuật và nền tảng mô phỏng mạng có lịch sử phong phú và được mở rộng rất nhiều như các thủ nghiệm PlannetLab, Emulab các nghiên cứu lập trình, thí nghiệm bằng phương pháp tĩnh. Người có công rất lớn với dự án Original Mininet là Bob Lantz và Team Mininet từ năm 2013 Mininet phát triển và được hỗ trợ thông qua Open Networking Labs cho các dự án OpenFlow dựa trên nền tảng SDN.

Các sinh viên của Stanford đã sử dụng Mininet (chủ yếu, cũng như các hệ thống khác như Mahimahi, Emulab) để tái tạo các kết quả nghiên cứu điều này đã giúp nâng cao hiểu biết, kiến thức và khả năng của họ đồng thời đóng góp có giá trị cho lĩnh vực này bằng cách kiểm tra và xác minh kết quả.

Mininet được cấp phép mã nguồn mở bởi BSD do các nhà phát triển đồng ý.

**1.3 Kiến trúc Mininet**

Một tập lệnh Mininet ban đầu, được viết bằng Python sử dụng bộ chứa Linux để mô phỏng mạng OpenFlow. Tập lệnh này đã phát triển thành một hệ thống mã nguồn mở. Original Mininet sử dụng ảo hóa hệ điều hành để mô phỏng các máy chủ, chuyển mạch (Switch) và liên kết mạng. Mininet sử dụng cơ chế vùng chứa Linux, cho phép các nhóm quy trình có các chế độc lập về tài nguyên hệ thống, như CPU, RAM….

**1.4 Cơ chế hoạt động Mininet**

ID tiến trình, tên người dùng, hệ thống tập tin và giao diện mạng chạy cùng một nhân. Mininet tạo vùng chứa gắn với không gian tên mạng (network namespace) mỗi không gian tên mạng chứa một giao diện mạng ảo bao gồm bộ đệm ARP và định tuyến. Giao diện ảo kết nối với bộ chuyển mạch ảo (Switch) thông qua liên kết Ethernet ảo

Mỗi không giang tên mạng có một tập hợp cấu trúc riêng biệt kết hợp CLI và API để mở rộng, tạo mẫu, tương tác, tùy chỉnh và chia sẻ mạng do phần mềm xác định cũng như tạo một đường dẫn để chạy trên phần cứng thực.
