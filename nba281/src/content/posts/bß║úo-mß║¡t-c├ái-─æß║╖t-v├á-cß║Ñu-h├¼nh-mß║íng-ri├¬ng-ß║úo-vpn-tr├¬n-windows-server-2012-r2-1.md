---
title: Bảo Mật - Cài đặt và Cấu hình mạng riêng ảo VPN trên Windows Server 2012 R2
slug: bao-mat-cai-dat-cau-hinh-vpn-windows-server-2012-r2
date: 2024-06-06
category: "he-thong"
excerpt: "Hướng dẫn chi tiết cài đặt và cấu hình VPN Client-to-Site (PPTP) trên Windows Server 2012 R2 qua 5 giai đoạn: cài hệ điều hành, thiết lập mạng, dựng Domain Controller, Join Domain và kiểm tra trên máy Client."
cover: /images/июнь-19-_04.png
draft: false
---
Trong Lab sẽ hướng dẫn chi tiết cấu hình từng giai đoạn:

**Phụ lục**

[**1.**... **Cài đặt hệ điều hành Windows Server 2012 Datacenter trên VMware**. 1](#_Toc113892036)

[**2.**... **Cài môi trường mạng: WanWmnet1, LanWmnet2**. 14](#_Toc113892037)

[**3.**... **Cài dịch vụ Domain controller, tạo OU, Group và User**. 19](#_Toc113892038)

[**4.**... **Join Domain, cài VPN server Client To Site bằng giao thức PPTP**. 45](#_Toc113892039)

[**5.**... **Test lại trên máy ảo Client 10**. 62](#_Toc113892040)

1. **Cài đặt hệ điều hành Windows Server 2012 Datacenter trên VMware****.**

https://youtu.be/iVpr8J6\_Ceo

**Chuẩn bị 3 máy ảo.**

- Windows Server 2012 Datacenter **đóng vai trò** **Primary Domain Controller** **gọi tắt là (PDC)**

- Windows Server 2012 Datacenter **đóng vai trò VPN SERVER.**

- Windows **10 đóng vai trò Client** **làm việc từ xa bằng VPN.**

Key Windows Server 2012 Datacenter**: BH9T4-4N7CW-67J3M-64J36-WW98Y**

**Nội dung bài lab:** Cài đặt hệ điều hành Windows server 2012 Datacenter (Full Installation)

\- Tên máy: _PDC_

\- IP Address: 192.168.2.2

\- Subnet Mask: 255.255.255.0

\- Default gateway: 192.168.2.1

\- Preferred DNS Server: 192.168.2.2

**Hướng dẫn chi tiết:**

Cài đặt hệ điều hành Windows server 2012 Datacenter (GUI).

Trên VMware® Workstation 16 Pro 16.2

Mở **VMware Workstation.**

Chọn **File** \=> **New Virtual Machine**

![](/images/bao-mat-cai-dat-va-cau-hinh-mang-rieng-ao-vpn-tren-windows-server-2012-r2-image.png)

Tại cửa sổ **New Virtual Machine Wizard**, chọn vào **Typical (recommended)**

**Vì phiên bản Workstation 16 mới nhất nên chọn mặc định luôn**

![](/images/bao-mat-cai-dat-va-cau-hinh-mang-rieng-ao-vpn-tren-windows-server-2012-r2-image-1.png)

Tại cửa sổ **Guest Operating System Installation** chọn vào **_I will install the operating system later_**

**_Next_** để tiếp tục.

![](/images/bao-mat-cai-dat-va-cau-hinh-mang-rieng-ao-vpn-tren-windows-server-2012-r2-image-2.png)

**Tại** **Select a Guest Openrating System**

- **Chọn** **Microsoft Windows**

- **Version** **chọn** **Windows Server 2012**

- **Chọn** **next** **để tiếp tục**

**Tại Name the Virtual Machine**

- **Name the Virtual Machine** **đặt tên là PDC DAIVIET.LOCAL**

- **Location** **chọn** **Browse** **để chọn nơi lưu máy ảo**

- **Chọn next để tiếp tục**

![](/images/bao-mat-cai-dat-va-cau-hinh-mang-rieng-ao-vpn-tren-windows-server-2012-r2-image-3.png)

**Tại Virtual Machine Location**

- **Chọn nơi lưu thông thường mặc là ổ đĩa C (Chọn lại lưu trên ổ D)**

- **Chọn** **Make New** **Folder để tạo thư mục mới và đặt tên cho thư mục.**

- **Ok** **để tạo**

![](/images/bao-mat-cai-dat-va-cau-hinh-mang-rieng-ao-vpn-tren-windows-server-2012-r2-image-4.png)

Tại **Specify Disk Capacity**, điền vào dung lượng ổ đĩa cứng

Tại cửa sổ **Ready to Create Virtual Machine**, Chọn **_custom hardware_** để điều chỉnh thông cpu.

Tại cửa sổ **Processor Configuration**, chọn như hình bên dưới.

Tại cửa sổ **Ready to Create Virtual Machine**, ấn **_Finish_** để kết thúc quá trình tạo máy ảo.

[bao-mat-cai-dat-va-cau-hinh-mang-rieng-ao-vpn-tren-windows-server-2012-r2](https://nguoibian281.wordpress.com/wp-content/uploads/2024/06/bao-mat-cai-dat-va-cau-hinh-mang-rieng-ao-vpn-tren-windows-server-2012-r2.pdf)[Tải về](https://nguoibian281.wordpress.com/wp-content/uploads/2024/06/bao-mat-cai-dat-va-cau-hinh-mang-rieng-ao-vpn-tren-windows-server-2012-r2.pdf)
