---
title: Backups SW, R Cisco
date: 2022-03-29
category: "he-thong"
excerpt: Để sao lưu cấu hình Switch, Router đã thiết lập, việc đầu cần là cài
  đặt TFTP...
cover: /images/backups-sw-r-cisco-lich-su-hinh-thanh-va-phat-trien-cua-putty.jpg
draft: false
---
Backup R, SW to TFTP

Để sao lưu cấu hình Switch, Router đã thiết lập, việc đầu cần là cài đặt TFTP...

https://www.solarwinds.com/free-tools/free-tftp-server/confirmation?program=52&campaign=70150000000CcH2&parentCampaign=70150000000CcH2

từ trang chủ solarwinds.

![](/images/backups-sw-r-cisco-anh.png)

![](/images/backups-sw-r-cisco-anh-3.png)

Tiếp theo có nhiều cách để truy cập vào SW, R Cisco ở đây tôi dùng Telnet từ phần mềm PuTTY

Download PuTTy tại đây: [https://www.putty.org/](https://www.putty.org/)

<figure>

![](/images/backups-sw-r-cisco-lich-su-hinh-thanh-va-phat-trien-cua-putty.jpg)

<figcaption>

Simon Tatham – Người sáng tạo ra PuTTy

</figcaption>

</figure>

![](/images/backups-sw-r-cisco-anh-4.png)

Chúng ta vào thực hành ngay thôi!!!!

\*\*\***Để backup file cấu hình từ bộ nhớ RAM của router ra tftp server ta dùng lệnh:**

```
copy running-config tftp
```

  
xxx#copy running-config tftp:  
Address or name of remote host \[\]? xxx.xx.xx.xxx  
Destination filename \[xxx-confg\]?  
!!  
4400 bytes copied in 1.535 secs (2866 bytes/sec)

\*\*\***Để backup file cấu hình từ bộ nhớ NVRAM của router ra tftp server ta dùng lệnh:**

```
copy startup-config tftp
```

xxx#copy startup-config tftp:  
Address or name of remote host \[\]? xxx.xx.xx.xxx  
Destination filename \[sw8a-confg\]? xxx-nvram-config  
!!  
3069 bytes copied in 0.059 secs (52017 bytes/sec)

Để backup file image từ bộ nhớ flash của router ra tftp server ta dùng lệnh:

Đầu tiên chúng ta show boot để xem flash SW, R

\*\*\***Để backup file image từ bộ nhớ flash của router ra tftp server ta dùng lệnh**

```
show boot
```

SW8A#sh boot  
BOOT path-list : **flash:cxxxx-lanbasek9-mz.122-50.SE5/c2960-lanbasek9-mz.122 -50.SE5.bin**  
Config file : flash:/config.text  
Private Config file : flash:/private-config.text  
Enable Break : no  
Manual Boot : no  
HELPER path-list :  
Auto upgrade : yes  
Auto upgrade path :  
NVRAM/Config file  
buffer size: 65536  
Timeout for Config  
Download: 0 seconds  
Config Download  
via DHCP: disabled (next boot: disabled)

Chúng ta copy BOOT path-list flash dòng in đậm để đỡ tốn công gõ tay nhé bằng cách ( Ctrl+ insert )...v

```
copy flash: tftp
```

  
SW8A#copy flash: tftp:  
Source filename \[\]? flash:xxxx-lanbasek9-mz.122-50.SE5/c2960-lanbasek9-mz.122-50.SE5.bin  
Address or name of remote host \[\]? xxx.xx.xx.xxx  
Destination filename \[xxxxx-lanbasek9-mz.122-50.SE5.bin\]?  
!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!  
8060350 bytes copied in 21.802 secs (369707 bytes/sec)

![](/images/backups-sw-r-cisco-anh-2.png)
