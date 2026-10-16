---
title: "OpenDaylight (ODL)"
date: 2022-05-11
category: "SDN"
excerpt: "1.1 Tổng quan OpenDaylight"
cover: "/images/opendaylight-odl-2022-05-11_081505.png"
draft: false
---**1.1 Tổng quan OpenDaylight**

Dự án OpenDaylight (ODL) là một nền tảng mã nguồn mở cho Mạng do Phần mềm Xác định SDN sử dụng các giao thức mở để cung cấp khả năng kiểm soát tập trung, theo chương trình và giám sát thiết bị mạng.

Giống như hệ điều hành cung cấp giao diện cho các thiết bị, ODL cung cấp giao diện cho phép kiểm soát và quản lý các thiết bị mạng.

**1.2 Nguyên nhân lịch sử hình thành OpenDaylight**

Ngày nay việc thúc đẩy ra mô hình kinh doanh mới đòi hỏi dữ liệu lớn đến các trung tâm dữ liệu đã làm gia tăng độ phức tạp của việc tính toán, mặc khác các mạng máy tính cũng phức tạp hơn như các máy ảo, mạng ảo, hệ thống phát hiện xâm nhập, thiết bị chuyển mạch, tường lửa, bộ cân bằng tải hiện nay. Việc quản lý mạng trong trung tâm dữ liệu là một nhiệm vụ khó khăn đòi hỏi sự đổi mới thông qua chuyển đổi do phần mềm xác định SDN. SDN đã thay đổi cách sử dụng quản lý mạng.

Để thiết kế, quản lý và các dịch vụ mạng Ảo hóa chức năng mạng (NFV) được sử dụng. Các chức năng mạng như Dịch vụ tên miền (DNS), dịch địa chỉ mạng (NAT) và Hệ thống phát hiện xâm nhập (IDS), v.v. được (NFV) tách khỏi các thiết bị phần cứng độc quyền. Khái niệm mới ra đời khi nhiều Chức năng mạng ảo đang cung cấp dịch vụ thông qua ghép nối. Mặt khác SDN là một công nghệ mới nổi tách logic trung tâm khỏi cơ sở hạ tầng. SDN có thể được quản lý tập trung và có thể thực hiện các thay đổi năng động, tiết kiệm chi phí và dễ sử dụng. Được thành lập bởi nhóm Open Networking Foundation (ONF).

ODL xuất hiện với mục tiêu đẩy nhanh việc áp dụng SDN và tạo cơ sở vững chắc cho các chức năng ảo hóa, hợp tác với các công ty lớn nhất trong lĩnh vực mạng. Vào tháng 4 năm 2013 việc thành lập dự án ODL được thực hiện bởi Linux Foundation, được cộng đồng và ngành hỗ trợ để thúc đẩy việc áp dụng các mô hình mạng mới của SDN và NFV. Thành viên sáng lập là các công ty quan trọng như Arista Networks, Big Switch Networks, Brocade, Cisco, Citrix, Ericsson, HP, IBM, Juniper Networks, Microsoft, NEC, Nuage Networks, PLUMgrid, Red Hat và VMware. Thành viên sáng lập cam kết cung cấp các nguồn lực kinh tế và kỹ thuật để giúp phát triển nền tảng, mục tiêu thúc đẩy sự đổi mới và tạo ra đột phá trong tương lai.

Các bản phát hành ODL.

| Hydro | năm 2014 |
| --- | --- |
| Helium | năm 2014 |
| Lithium | năm 2015 |
| Berili | năm 2016 |
| Boron | năm 2016 |
| Carbon | năm 2017 |
| Nitrogen | năm 2017 |
| Oxygen | năm 2018 |
| Fluorine | năm 2018 |
| Neon | năm 2019 |
| Sodium | năm 2019 |
| Magnesium | năm 2020 |
| Aluminium | năm 2020 |
| Silicon | năm 2021 |
| Phosphorus | năm 2021 |

**1.3 Khái Niệm ODL**

Nền tảng ODL được mô tả là một nền tảng mã nguồn mở, mô-đun để tự động hóa các mạng. Một phần của khái niệm của ODL là các khái niệm của các mô-đun như BGPCEP, TransportPCE, NETCONF, YANG Tools… có hơn 50 mô-đun mở rộng khả năng của các mạng do ODL quản lý. Mỗi mô-đun có một cấu trúc chính, chức năng và mã… Sẽ được trình bài trong chương 2 kiến trúc và cơ chế hoạt động.

**1.4 Kiến trúc OpenDaylight**

Cũng giống như kiến trúc SDN, ODL cũng triển khai kiến trúc ba lớp: Lớp ứng dụng, bộ điều khiển, phần tử mạng.

![](/images/opendaylight-odl-anh-7.png)

Lớp ứng dụng mạng và điều phối: trong lớp này, chúng ta có thể tìm thấy các ứng dụng tính toán kỹ thuật lưu lượng mạng (điều khiển và giám sát bộ điều khiển) hoặc các giải pháp sử dụng dịch vụ ảo hóa. DLUX (giao diện người dùng đồ họa ODL) và OpenStack Neutron những ví dụ về các ứng dụng mạng.

Các phần tử mạng: có thể là vật lý hoặc ảo, chúng có thể lập trình được bởi các giao thức được triển khai trong bộ điều khiển. Nhờ lớp trừu tượng hóa dịch vụ của bộ điều khiển, ODL tương thích với hầu hết các phần tử mạng (độc lập với các nhà cung cấp của nó).

Bộ điều khiển: là lớp trung tâm và là nơi thể hiện các trừu tượng SDN. Bộ điều khiển cũng chứa các mô-đun được triển khai cho phép các ứng dụng mạng lấy dữ liệu và thông tin về trạng thái của mạng và nhiều plugin để cho phép giao tiếp với các giao thức mạng khác nhau (OpenFlow, BGP, NETCONF, OVSDB).

Hơn nữa, nó có các API khác nhau cho phép phát triển ứng dụng (DOM, REST hoặc Java).

Bộ điều khiển ODL được thực hiện nghiêm ngặt trong phần mềm và được chứa trong Máy ảo Java (JVM). Như vậy có thể được triển khai trên bất kỳ nền tảng phần cứng và hệ điều hành nào hỗ trợ Java. Bộ điều khiển ODL dựa trên các công nghệ sau:

- **Maven:** công cụ quản lý dự án giúp đơn giản hóa và tự động hóa sự phụ thuộc giữa một dự án hoặc các dự án khác nhau. Công cụ này sẽ giúp các nhà phát triển quản lý tất cả các plugin và phụ thuộc được yêu cầu, cũng như cung cấp khởi động dự án bằng cách sử dụng các nguyên mẫu đã xác định của nó.
- **Java:** là ngôn ngữ lập trình được sử dụng để phát triển các ứng dụng và tính năng trong bộ điều khiển của ODL. Việc phát triển bằng Java cung cấp sự an toàn về thời gian biên dịch cũng như một cách dễ dàng để triển khai các dịch vụ đã xác định.
- **Giao diện cổng dịch vụ mở (OSGi):** là phần cuối của ODL vì cho phép tải động các gói và gói JAR (chúng soạn các ứng dụng) và liên kết các mô-đun với nhau để trao đổi thông tin.
- **Karaf:** ODL sử dụng Apache Karaf để cung cấp một vùng chứa nhẹ cho các mô-đun tính năng. Điều này cho phép các tính năng khác nhau trong ODL được đóng gói thành các mô-đun có thể được tải theo yêu cầu mà không cần khởi động lại hoặc không ổn định. Khả năng này giúp bạn dễ dàng chạy chỉ với các tính năng cần thiết trong trường hợp sử dụng của bạn và kích hoạt các tính năng bổ sung khi cần thiết.
- **YANG:** Là mấu chốt của hành vi điều khiển theo mô hình trong bộ điều khiển. Các nhà phát triển sẽ sử dụng YANG để lập mô hình chức năng ứng dụng và tạo các API từ các mô hình đã xác định, sau này sẽ được sử dụng để cung cấp các triển khai của nó. YANG hỗ trợ lập mô hình dữ liệu hoạt động và cấu hình, cũng như RPC và thông báo.

ODL cũng dựa trên các giao thức hướng mô hình, NETCONF và RESTCONF, NETCONF được sử dụng để xác định các kho dữ liệu và các tương tác được hỗ trợ của nó với các ứng dụng (giao dịch, hoạt động, v.v.), trong khi RESTCONF được sử dụng để xử lý truy cập bên ngoài….

**1.4 Cơ chế hoạt động bộ điều khiển OpenDaylight**

![](/images/opendaylight-odl-anh-8.png)

Bộ điều khiển là một triển khai của khái niệm Mạng do phần mềm xác định (SDN) và sử dụng các công cụ sau:

Maven: ODL sử dụng Maven tự động hóa quá trình xây dựng. sử dụng pom.xml (Mô hình đối tượng dự án) để viết phụ thuộc giữa các gói và mô tả gói nào cần tải và bắt đầu.

OSGi: công tác này là phần cuối của ODL cho phép tải động các gói và gói tệp JAR cũng như các gói ràng buộc với nhau để trao đổi thông tin.

Các giao diện JAVA: được sử dụng để lắng nghe sự kiện, thông số kỹ thuật và các mẫu hình thành. Các gói cụ thể thực hiện các chức năng gọi lại và chỉ ra trạng thái cụ thể.

API REST: Đây là các API hướng bắc như trình quản lý cấu trúc liên kết, trình theo dõi máy chủ lưu trữ, lập trình luồng, định tuyến tĩnh, v.v.

Bộ điều khiển hiển thị các API hướng bắc mở được các ứng dụng. OSGi và REST hai chiều được hỗ trợ cho các API hướng bắc. OSGi sử dụng cho các ứng dụng chạy trong cùng không gian địa chỉ còn API REST (dựa trên web) sử dụng cho các ứng dụng không cùng không gian địa chỉ với bộ điều khiển. Các ứng dụng chứa các thuật toán sử dụng bộ điều khiển để thu thập thông tin mạng, phân tích và sau đó sắp xếp các quy tắc mới trên mạng. Ở hướng nam, nhiều giao thức được hỗ trợ dưới dạng plugin, chẳng hạn như OpenFlow 1.0, OpenFlow 1.3, BGP-LS, v.v. Bộ điều khiển ODL bắt đầu với một plugin hướng nam OpenFlow 1.0 các ODL khác bắt đầu thêm vào bộ điều khiển. Các mô-đun này được liên kết động thành một lớp trừu tượng dịch vụ gọi là (SAL).

SAL trình bày các dịch vụ mà các mô-đun ở phía bắc. SAL tìm ra cách thực hiện dịch vụ được yêu cầu của bộ điều khiển và thiết bị mạng. SAL cũng cung cấp bảo vệ cho các ứng dụng khi OpenFlow và các giao thức khác, Sal cung cấp thông tin các thiết bị, khả năng truy cập cho bộ điều khiển. v.v. Thông tin này được lưu trữ và quản lý bởi Trình quản lý cấu trúc liên kết. Các thành phần khác như trình xử lý ARP, Trình theo dõi máy chủ, Trình quản lý thiết bị và Trình quản lý chuyển mạch giúp tạo cơ sở dữ liệu cấu trúc liên kết cho Trình quản lý cấu trúc liên kết.

**1.5 Tổng quan về bảo mật ODL**

Thực tế có rất nhiều bộ điều khiển được sử dụng trong SDN như: ODL, Floodlight, POX, NOX, HP VAN... Trong đó ODL có giao diện thân thiện, dễ thao tác, phù hợp cho những người bước đầu tìm hiểu về SDN.

Việc tách mặt phẳng điều khiển và quản lý khỏi mặt phẳng dữ liệu vẫn có thể bị tấn công nhưng sẽ nhỏ hơn

Việc có thông tin tập trung và kiểm soát mạng sẽ cho người quản trị dễ dàng hơn một cách bao quát hơn.

ODL tích hợp các gói OSGi và vùng chứa Karaf Java đều có mức độ cô lập nhập, xuất gói tin. Java cung cấp bảo mật khác nhau như cấp quyền đọc tập tin hoặc mở tập tin.

Các vùng chứa Apache Karaf kiểm soát các thành phần sau: Dịch vụ ủy quyền và xác thực Java (JAAS), cơ chế kiểm soát truy cập (RBAC) và tiện ích mở rộng quản lý Java (JMX)…v.v.

Như vậy các vấn đề bảo mật trong ODL cũng rất nghiêm ngặt, việc các lỗ hổng bảo máy chủ, máy ảo hoặc các thiết bị khác nên cập nhật và vá các lỗ hỏng thường xuyên, các thông tin đăng nhập phải được thay đổi, thực hiện chính sách xác thực cho các thiết bị kết nối dữ liệu cũng như mạng. đó chính là những nguồn cầu nối không đáng tin cậy, lưu lượng từ mạng dữ liệu đến quản lý mạng.
