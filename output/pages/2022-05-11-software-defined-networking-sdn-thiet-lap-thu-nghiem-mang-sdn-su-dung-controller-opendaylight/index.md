---
title: "SDN"
date: 2022-05-11
---

- ![](images/anh-4.png)
    
- ![](images/anh-9.png)
    
- ![](images/anh-1.png)
    
- ![](images/anh-8.png)
    

**Tìm hiểu software Defined Networking, thiết lập thử nghiệm mạng software Defined Networks sử dụng Controller OpenDaylight**

Kể từ cuộc cách mạng công nghệ thông tin năm 2011 khởi đầu cho phong trào là Software Defined Networrk (SDN) là opennetworking (NFV) từ chuyển đổi tách mặt phẳng điều khiên và để đổi mới, OpenFlow là tiêu chuẩn đầu tiên để tách mặt phẳng điều khiển mạng và dữ liệu, cho đến năm 2017 Giải pháp 'Edge Cloud', với 70% nhà khai thác dự định triển khai CORD để chuyển đổi mạng. Một dự án khác là nền tảng Cho SDN là.

Dự án OpenDaylight (ODL), do Linux dẫn đầu, xác định việc triển khai bộ điều khiển SDN, cung cấp một sự đổi mới liên quan đến các giải pháp SDN khác.

Hiện tại SDN đang trong giai đoạn phát triển thứ hai (NG-SDN) mã nguồn mở tích hợp một số công nghệ cho phép và lắp ráp để cung cấp giải pháp mạng độc lập, có thể lập trình, không chạm, có thể xác minh được xây dựng trên phần cứng hộp trắng và phần mềm mã nguồn mở.

Theo báo cáo Gartner công ty tư vấn công nghệ đã chỉ ra SDN hiện đang là xu thế quan trọng. Môi trường thuận lợi và dễ triển khai SDN là các Cloud Data Center. Hiện nay, các nhà cung cấp nội dung lớn như Google, Facebook, Amazon đã ứng dụng triển khai SDN vào trong các Data Center và thực hiện ảo hóa các thành phần điều khiển, như AT&T đưa ra mục tiêu ảo hóa được 75% các phần tử trong mạng vào năm 2020.

Global Market Insights dự báo ước tính sẽ tăng trưởng với tốc độ tăng trưởng kép hàng năm (CAGR) hơn 40% trong khoảng thời gian dự báo 2019-2025.

Nhìn chung, các nhà cung cấp dịch vụ truyền thông (CSP) hàng đầu trên thế giới đã đưa vào triển khai SDN trong những năm gần đây. Các thiết bị chuyển mạch được lựa chọn bởi có thể được lập trình để linh hoạt sử dụng các giao thức khác nhau, như OpenFlow hoặc các biến thể khác của southbound API để tạo các kết nối định tuyến. Một số nhà cung cấp sản phẩm đã được hình tiếp tục phát triển công nghệ SDN.

Việc nghiên cứu, ứng dụng công nghệ mới nói chung và nhất là các công nghệ liên quan đến tự động hóa, thông minh hạ tầng mạng truyền tải viễn thông và CNTT nói riêng. SDN là một trong những ứng dụng phổ biến đối với mạng truyền tải hiện nay mà các nhà cung cấp dịch vụ viễn thông định hướng triển khai, với việc phân tách phần điều khiển mạng (Control Plane) và chức năng vận chuyển dữ liệu (Forwarding Plane/Data Plane), SDN cho phép việc điều khiển mạng có thể lập trình được dễ dàng và cơ sở hạ tầng mạng độc lập với các ứng dụng và dịch vụ mạng.

##### [Software Defined Networking](https://nguoibian281.wordpress.com/2022/05/11/sdn/)

[![](images/anh-2.png)](https://nguoibian281.wordpress.com/2022/05/11/sdn/)

Nguyên tắc chính Mạng do phần mềm xác định (SDN), là sự tách biệt vật lý của mặt phẳng điều khiển mạng khỏi mặt phẳng chuyển tiếp, bằng cách thêm một mặt phẳng điều khiển duy nhất điều khiển một số thiết bị. cho phép quản lý tập trung và trạng thái của mạng. SDN với mục tiêu đơn giản hóa việc tạo và quản lý mạng, cung cấp một số lợi ích so với các mạng truyền thống. Một mặt, các phần tử mạng có thể được đơn giản hóa mà không làm giảm hiệu suất. Mặt khác, SDN cải thiện tính linh hoạt và hiệu suất của các tác vụ mạng nhờ tập trung vào một phần tử logic duy nhất, bộ điều khiển.

##### [OpenDaylight](https://nguoibian281.wordpress.com/2022/05/11/opendaylight-odl/)

[![](images/anh-3.png)](https://nguoibian281.wordpress.com/2022/05/11/opendaylight-odl/)

Dự án OpenDaylight (ODL) là một nền tảng mã nguồn mở cho Mạng do Phần mềm Xác định SDN sử dụng các giao thức mở để cung cấp khả năng kiểm soát tập trung, theo chương trình và giám sát thiết bị mạng.

Giống như hệ điều hành cung cấp giao diện cho các thiết bị, ODL cung cấp giao diện cho phép kiểm soát và quản lý các thiết bị mạng.

##### [Mininet](https://nguoibian281.wordpress.com/2022/05/11/mininet/)

[![](images/anh-4.png)](https://nguoibian281.wordpress.com/2022/05/11/mininet/)

Mininet là một trình giả lập mạng tạo ra một mạng gồm các máy chủ ảo, bộ chuyển mạch, bộ điều khiển và liên kết. Các máy chủ Mininet chạy phần mềm Unix / Linux và các thiết bị chuyển mạch của nó hỗ trợ OpenFlow để định tuyến tùy chỉnh rất linh hoạt cho SDN, Mininet cho phép phát triển SDN trên bất kỳ laptop hoặc PC và các thiết kế SDN có thể di chuyển liên tục giữa Mininet và phần cứng thực chạy với tốc độ đường truyền trong triển khai trực tiếp. Mininet cho phép

Cung cấp một mạng thử nghiệm đơn giản và không tốn chi phí để phát triển các ứng dụng OpenFlow và cũng cho phép nhiều người làm việc độc lập trên cùng một cấu trúc SDN, ODL. Chạy API Python để tạo thêm các mạng để mở rộng mô hình mạng ảo.

Mininet cũng cung cấp CLI cấu trúc liên kết OpenFlow, để gỡ lỗi hoặc chạy thử nghiệm một các dễ dàng và chính xác trên toàn mạng giả lập không cần kết nối các thiết bị vật lý….

* * *
