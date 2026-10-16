---
title: "Hướng dẫn sử dụng Tcping để Ping Port trên Windowns"
date: 2023-04-26
categories: 
  - "nghien-cuu"
coverImage: "2023-04-26_104134.jpg"
---

Nhằm mục đích tăng cường bảo mật cho máy chủ, thông thường Firewall sẽ chặn giao thức ping truyền thống (ICMP Protocol).

Nhưng nếu biết port mà máy chủ mở, có thể sử dụng công cụ Tcping để kiểm tra thời gian phản hồi từ client đến server rồi từ đó có hướng xử lý phù hợp.

Cũng như ngoài việc Nat port rồi nhưng check không ra port, ta cần kiểm tra port nội bộ đã thông chưa.

Các bước cài đặt và sử dụng:

## Bước 1: Tải tcping.exe và copy vào thư mục Windows

https://www.elifulkerson.com/projects/tcping.php

![](images/anh.png)

Bước 2: Sau khi tải về và giải nén ra xong , copy file tcping.exe vào thư mục ổ đĩa C của máy tính như hình:

![](images/anh-1.png)

Bước 3 Cách như sau: Chạy ứng dụng CMD bằng quyền administrator.

![](images/anh-2.png)

Dùng lệnh : cd.. để trở về ổ đĩa c

![](images/anh-3.png)

Dùng lệnh tcping.exe <IP> <port> để kiểm tra port

![](images/anh-4.png)

Kết quả trang google.com có mở port 443

Bài hướng dẫn ping port cụ thể đến đây kết thúc.
