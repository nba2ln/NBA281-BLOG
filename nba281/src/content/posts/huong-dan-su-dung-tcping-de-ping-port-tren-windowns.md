---
title: "Hướng dẫn sử dụng Tcping để Ping Port trên Windows"
slug: huong-dan-su-dung-tcping-de-ping-port-tren-windows
date: 2023-04-26
category: "nghien-cuu"
excerpt: "Nhằm mục đích tăng cường bảo mật cho máy chủ, thông thường Firewall sẽ chặn giao thức ping truyền thống (ICMP Protocol)."
cover: "/images/huong-dan-su-dung-tcping-de-ping-port-tren-windowns-2023-04-26_104134.jpg"
draft: false
---Nhằm mục đích tăng cường bảo mật cho máy chủ, thông thường Firewall sẽ chặn giao thức ping truyền thống (ICMP Protocol).

Nhưng nếu biết port mà máy chủ mở, có thể sử dụng công cụ Tcping để kiểm tra thời gian phản hồi từ client đến server rồi từ đó có hướng xử lý phù hợp.

Cũng như ngoài việc Nat port rồi nhưng check không ra port, ta cần kiểm tra port nội bộ đã thông chưa.

Các bước cài đặt và sử dụng:

## Bước 1: Tải tcping.exe và copy vào thư mục Windows

https://www.elifulkerson.com/projects/tcping.php

![](/images/huong-dan-su-dung-tcping-de-ping-port-tren-windowns-anh.png)

Bước 2: Sau khi tải về và giải nén ra xong , copy file tcping.exe vào thư mục ổ đĩa C của máy tính như hình:

![](/images/huong-dan-su-dung-tcping-de-ping-port-tren-windowns-anh-1.png)

Bước 3 Cách như sau: Chạy ứng dụng CMD bằng quyền administrator.

![](/images/huong-dan-su-dung-tcping-de-ping-port-tren-windowns-anh-2.png)

Dùng lệnh : cd.. để trở về ổ đĩa c

![](/images/huong-dan-su-dung-tcping-de-ping-port-tren-windowns-anh-3.png)

Dùng lệnh tcping.exe <IP> <port> để kiểm tra port

![](/images/huong-dan-su-dung-tcping-de-ping-port-tren-windowns-anh-4.png)

Kết quả trang google.com có mở port 443

Bài hướng dẫn ping port cụ thể đến đây kết thúc.
