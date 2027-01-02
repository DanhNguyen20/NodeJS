# QuanlyCV — Hệ thống RESTful API Quản lý công việc cá nhân

- **Sinh viên thực hiện:** Nguyễn Thành Danh
- **Lớp:** CD_CNTT18B
- **Ngành:** Công nghệ Thông tin — Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
- **Công nghệ:** Node.js, Express, MongoDB (Mongoose), RESTful API (JSON)
- **Đường dẫn repository:** https://github.com/DanhNguyen20/NodeJS/edit/main/Bai05/QuanlyCV
- **Ứng dụng triển khai (Render):** https://quanlycv-4il0.onrender.com/

---

## Mục lục

1. [Tổng quan bài toán & Kiến trúc](#1-tổng-quan-bài-toán--kiến-trúc)
2. [Cấu trúc thư mục & Mô tả từng tập tin](#2-cấu-trúc-thư-mục--mô-tả-từng-tập-tin)
3. [Thiết kế Schema MongoDB & Quy tắc dữ liệu](#3-thiết-kế-schema-mongodb--quy-tắc-dữ-liệu)
4. [Đặc tả chi tiết RESTful API Endpoints](#4-đặc-tả-chi-tiết-restful-api-endpoints)
5. [Phần 1: Thực hiện & Kiểm thử trên máy cá nhân (`localhost`)](#5-phần-1-thực-hiện--kiểm-thử-trên-máy-cá-nhân-localhost)
6. [Phần 2: Triển khai trên Free Host & Đường link ứng dụng](#6-phần-2-triển-khai-trên-free-host--đường-link-ứng-dụng)
7. [Xử lý sự cố thường gặp (Troubleshooting)](#7-xử-lý-sự-cố-thường-gặp-troubleshooting)
8. [Checklist nộp bài lên GitHub](#8-checklist-nộp-bài-lên-github)

---

## 1. Tổng quan bài toán & Kiến trúc

**QuanlyCV** là hệ thống backend RESTful API xây dựng bằng Node.js và Express, lưu trữ dữ liệu trên MongoDB thông qua Mongoose, phục vụ quản lý các công việc hằng ngày dưới dạng JSON. Hệ thống tách biệt rõ ràng các tầng **Models**, **Controllers**, **Routes** và **Server/Entrypoint**, đồng thời cung cấp giao diện web trực tiếp tại route `/` để thao tác nhanh bên cạnh việc kiểm thử bằng Postman.

### Luồng xử lý yêu cầu (Request Lifecycle)

```text
Client (Postman / Browser)
       │
       ▼  HTTP Request (JSON / Query Params)
Express Middleware (cors, express.json)
       │
       ▼
Routes (routes/taskRoutes.js)
       │
       ▼
Controllers (controllers/taskController.js)
       │
       ▼  Validation & Query
Models (models/Task.js) ◄──────► MongoDB (Local / Atlas)
       │
       ▼  HTTP Status (200, 201, 400, 404, 500) + JSON
Client
