# Tài liệu API - Hệ thống Quản lý Phòng khám

Tài liệu này mô tả chi tiết các API endpoints có sẵn trong hệ thống Quản lý Phòng khám để phát triển Frontend.

## Thông tin chung

- **Base URL**: `http://localhost:5000`
- **Authentication**: JWT Token
- **Content-Type**: `application/json`

## Xác thực

Tất cả các API (trừ đăng nhập) yêu cầu JWT token trong header:

```
Authorization: Bearer <token>
```

### Đăng nhập

```
POST /api/users/login
```

**Request Body**:

```json
{
  "username": "string",
  "password": "string"
}
```

**Response**:

```json
{
  "_id": "string",
  "username": "string",
  "email": "string",
  "fullName": "string",
  "role": "admin|doctor|nurse|staff",
  "specialization": "string",
  "phone": "string",
  "active": true,
  "token": "string"
}
```

## Quản lý Bệnh nhân

### Lấy danh sách bệnh nhân

```
GET /api/patients
```

**Query Parameters**:

- `page`: Số trang (mặc định: 1)
- `limit`: Số lượng mỗi trang (mặc định: 10)
- `status`: Lọc theo trạng thái ("Hoạt động", "Tạm dừng", "Mới")

**Response**:

```json
{
  "patients": [
    {
      "_id": "string",
      "name": "string",
      "phone": "string",
      "email": "string",
      "dob": "date",
      "gender": "Nam|Nữ|Khác",
      "address": "string",
      "idNumber": "string",
      "status": "Hoạt động|Tạm dừng|Mới",
      "lastVisit": "date",
      "createdAt": "date",
      "updatedAt": "date"
    }
  ],
  "totalPages": "number",
  "currentPage": "number",
  "total": "number"
}
```

### Tìm kiếm bệnh nhân

```
GET /api/patients/search
```

**Query Parameters**:

- `q`: Từ khóa tìm kiếm (tên, số điện thoại, email, CMND/CCCD)
- `page`: Số trang (mặc định: 1)
- `limit`: Số lượng mỗi trang (mặc định: 10)

**Response**: Tương tự như lấy danh sách bệnh nhân

### Lấy thông tin bệnh nhân theo ID

```
GET /api/patients/:id
```

**Response**:

```json
{
  "_id": "string",
  "name": "string",
  "phone": "string",
  "email": "string",
  "dob": "date",
  "gender": "Nam|Nữ|Khác",
  "address": "string",
  "idNumber": "string",
  "status": "Hoạt động|Tạm dừng|Mới",
  "lastVisit": "date",
  "createdAt": "date",
  "updatedAt": "date"
}
```

### Tạo bệnh nhân mới

```
POST /api/patients
```

**Request Body**:

```json
{
  "name": "string",
  "phone": "string",
  "email": "string",
  "dob": "date",
  "gender": "Nam|Nữ|Khác",
  "address": "string",
  "idNumber": "string",
  "status": "Hoạt động|Tạm dừng|Mới"
}
```

**Response**: Thông tin bệnh nhân đã tạo

### Cập nhật thông tin bệnh nhân

```
PUT /api/patients/:id
```

**Request Body**: Các trường cần cập nhật (tương tự như tạo mới)

**Response**: Thông tin bệnh nhân đã cập nhật

### Cập nhật trạng thái bệnh nhân

```
PATCH /api/patients/:id/status
```

**Request Body**:

```json
{
  "status": "Hoạt động|Tạm dừng|Mới"
}
```

**Response**: Thông tin bệnh nhân đã cập nhật

### Xóa bệnh nhân (Chỉ Admin)

```
DELETE /api/patients/:id
```

**Response**:

```json
{
  "message": "Xóa bệnh nhân thành công"
}
```

## Hồ sơ Bệnh án

### Lấy hồ sơ bệnh án theo ID bệnh nhân

```
GET /api/medical-records/patient/:patientId
```

**Response**:

```json
{
  "_id": "string",
  "patientId": "string",
  "bloodType": "string",
  "allergies": ["string"],
  "chronicDiseases": ["string"],
  "notes": "string",
  "lastCheckup": "date",
  "createdAt": "date",
  "updatedAt": "date"
}
```

### Lấy hồ sơ bệnh án theo ID

```
GET /api/medical-records/:id
```

**Response**: Tương tự như lấy theo ID bệnh nhân

### Tạo hồ sơ bệnh án mới

```
POST /api/medical-records
```

**Request Body**:

```json
{
  "patientId": "string",
  "bloodType": "string",
  "allergies": ["string"],
  "chronicDiseases": ["string"],
  "notes": "string",
  "lastCheckup": "date"
}
```

**Response**: Thông tin hồ sơ bệnh án đã tạo

### Cập nhật hồ sơ bệnh án

```
PUT /api/medical-records/:id
```

**Request Body**: Các trường cần cập nhật (tương tự như tạo mới)

**Response**: Thông tin hồ sơ bệnh án đã cập nhật

### Xóa hồ sơ bệnh án

```
DELETE /api/medical-records/:id
```

**Response**:

```json
{
  "message": "Xóa hồ sơ bệnh thành công"
}
```

## Chẩn đoán

### Lấy danh sách chẩn đoán theo ID bệnh nhân

```
GET /api/diagnoses/patient/:patientId
```

**Query Parameters**:

- `page`: Số trang (mặc định: 1)
- `limit`: Số lượng mỗi trang (mặc định: 10)

**Response**:

```json
{
  "diagnoses": [
    {
      "_id": "string",
      "medicalRecordId": "string",
      "patientId": "string",
      "date": "date",
      "diagnosis": "string",
      "treatment": "string",
      "doctorId": {
        "_id": "string",
        "fullName": "string",
        "specialization": "string"
      },
      "createdAt": "date",
      "updatedAt": "date"
    }
  ],
  "totalPages": "number",
  "currentPage": "number",
  "total": "number"
}
```

### Lấy chẩn đoán theo ID

```
GET /api/diagnoses/:id
```

**Response**:

```json
{
  "_id": "string",
  "medicalRecordId": "string",
  "patientId": "string",
  "date": "date",
  "diagnosis": "string",
  "treatment": "string",
  "doctorId": {
    "_id": "string",
    "fullName": "string",
    "specialization": "string"
  },
  "createdAt": "date",
  "updatedAt": "date"
}
```

### Tạo chẩn đoán mới (Chỉ Bác sĩ)

```
POST /api/diagnoses
```

**Request Body**:

```json
{
  "medicalRecordId": "string",
  "patientId": "string",
  "date": "date",
  "diagnosis": "string",
  "treatment": "string"
}
```

**Response**: Thông tin chẩn đoán đã tạo

### Cập nhật chẩn đoán (Chỉ Bác sĩ)

```
PUT /api/diagnoses/:id
```

**Request Body**: Các trường cần cập nhật (tương tự như tạo mới)

**Response**: Thông tin chẩn đoán đã cập nhật

### Xóa chẩn đoán (Chỉ Bác sĩ)

```
DELETE /api/diagnoses/:id
```

**Response**:

```json
{
  "message": "Xóa chẩn đoán thành công"
}
```

## Lịch hẹn

### Lấy danh sách lịch hẹn

```
GET /api/appointments
```

**Query Parameters**:

- `page`: Số trang (mặc định: 1)
- `limit`: Số lượng mỗi trang (mặc định: 10)
- `status`: Lọc theo trạng thái ("Đã xác nhận", "Chờ", "Đang khám", "Đã hoàn thành", "Hủy")

**Response**:

```json
{
  "appointments": [
    {
      "_id": "string",
      "patientId": {
        "_id": "string",
        "name": "string",
        "phone": "string"
      },
      "date": "date",
      "time": "string",
      "reason": "string",
      "room": "string",
      "status": "Đã xác nhận|Chờ|Đang khám|Đã hoàn thành|Hủy",
      "notes": "string",
      "doctorId": {
        "_id": "string",
        "fullName": "string",
        "specialization": "string"
      },
      "createdAt": "date",
      "updatedAt": "date"
    }
  ],
  "totalPages": "number",
  "currentPage": "number",
  "total": "number"
}
```

### Lấy lịch hẹn theo ngày

```
GET /api/appointments/date/:date
```

**Query Parameters**:

- `page`: Số trang (mặc định: 1)
- `limit`: Số lượng mỗi trang (mặc định: 10)

**Response**: Tương tự như lấy danh sách lịch hẹn

### Lấy lịch hẹn theo ID bệnh nhân

```
GET /api/appointments/patient/:patientId
```

**Query Parameters**:

- `page`: Số trang (mặc định: 1)
- `limit`: Số lượng mỗi trang (mặc định: 10)

**Response**: Tương tự như lấy danh sách lịch hẹn

### Lấy lịch hẹn theo ID bác sĩ

```
GET /api/appointments/doctor/:doctorId
```

**Query Parameters**:

- `page`: Số trang (mặc định: 1)
- `limit`: Số lượng mỗi trang (mặc định: 10)

**Response**: Tương tự như lấy danh sách lịch hẹn

### Lấy lịch hẹn theo ID

```
GET /api/appointments/:id
```

**Response**:

```json
{
  "_id": "string",
  "patientId": {
    "_id": "string",
    "name": "string",
    "phone": "string",
    "email": "string"
  },
  "date": "date",
  "time": "string",
  "reason": "string",
  "room": "string",
  "status": "Đã xác nhận|Chờ|Đang khám|Đã hoàn thành|Hủy",
  "notes": "string",
  "doctorId": {
    "_id": "string",
    "fullName": "string",
    "specialization": "string"
  },
  "createdAt": "date",
  "updatedAt": "date"
}
```

### Tạo lịch hẹn mới

```
POST /api/appointments
```

**Request Body**:

```json
{
  "patientId": "string",
  "date": "date",
  "time": "string",
  "reason": "string",
  "room": "string",
  "status": "Đã xác nhận|Chờ|Đang khám|Đã hoàn thành|Hủy",
  "notes": "string",
  "doctorId": "string"
}
```

**Response**: Thông tin lịch hẹn đã tạo

### Cập nhật lịch hẹn

```
PUT /api/appointments/:id
```

**Request Body**: Các trường cần cập nhật (tương tự như tạo mới)

**Response**: Thông tin lịch hẹn đã cập nhật

### Cập nhật trạng thái lịch hẹn

```
PATCH /api/appointments/:id/status
```

**Request Body**:

```json
{
  "status": "Đã xác nhận|Chờ|Đang khám|Đã hoàn thành|Hủy"
}
```

**Response**: Thông tin lịch hẹn đã cập nhật

### Xóa lịch hẹn

```
DELETE /api/appointments/:id
```

**Response**:

```json
{
  "message": "Xóa lịch khám thành công"
}
```

## Đơn thuốc

### Lấy danh sách đơn thuốc

```
GET /api/prescriptions
```

**Query Parameters**:

- `page`: Số trang (mặc định: 1)
- `limit`: Số lượng mỗi trang (mặc định: 10)
- `status`: Lọc theo trạng thái ("Chưa duyệt", "Đã duyệt", "Đã phát hành", "Hủy")

**Response**:

```json
{
  "prescriptions": [
    {
      "_id": "string",
      "patientId": {
        "_id": "string",
        "name": "string"
      },
      "date": "date",
      "status": "Chưa duyệt|Đã duyệt|Đã phát hành|Hủy",
      "doctorId": {
        "_id": "string",
        "fullName": "string"
      },
      "notes": "string",
      "createdAt": "date",
      "updatedAt": "date"
    }
  ],
  "totalPages": "number",
  "currentPage": "number",
  "total": "number"
}
```

### Lấy đơn thuốc theo ID bệnh nhân

```
GET /api/prescriptions/patient/:patientId
```

**Query Parameters**:

- `page`: Số trang (mặc định: 1)
- `limit`: Số lượng mỗi trang (mặc định: 10)

**Response**: Tương tự như lấy danh sách đơn thuốc

### Lấy đơn thuốc theo ID (kèm danh sách thuốc)

```
GET /api/prescriptions/:id
```

**Response**:

```json
{
  "prescription": {
    "_id": "string",
    "patientId": {
      "_id": "string",
      "name": "string",
      "phone": "string"
    },
    "date": "date",
    "status": "Chưa duyệt|Đã duyệt|Đã phát hành|Hủy",
    "doctorId": {
      "_id": "string",
      "fullName": "string",
      "specialization": "string"
    },
    "notes": "string",
    "createdAt": "date",
    "updatedAt": "date"
  },
  "items": [
    {
      "_id": "string",
      "prescriptionId": "string",
      "name": "string",
      "dosage": "string",
      "frequency": "string",
      "duration": "string",
      "notes": "string",
      "createdAt": "date",
      "updatedAt": "date"
    }
  ]
}
```

### Tạo đơn thuốc mới (Chỉ Bác sĩ)

```
POST /api/prescriptions
```

**Request Body**:

```json
{
  "patientId": "string",
  "date": "date",
  "status": "Chưa duyệt|Đã duyệt|Đã phát hành|Hủy",
  "notes": "string",
  "items": [
    {
      "name": "string",
      "dosage": "string",
      "frequency": "string",
      "duration": "string",
      "notes": "string"
    }
  ]
}
```

**Response**: Thông tin đơn thuốc và danh sách thuốc đã tạo

### Cập nhật đơn thuốc (Chỉ Bác sĩ)

```
PUT /api/prescriptions/:id
```

**Request Body**: Các trường cần cập nhật (không bao gồm danh sách thuốc)

**Response**: Thông tin đơn thuốc đã cập nhật

### Cập nhật trạng thái đơn thuốc

```
PATCH /api/prescriptions/:id/status
```

**Request Body**:

```json
{
  "status": "Chưa duyệt|Đã duyệt|Đã phát hành|Hủy"
}
```

**Response**: Thông tin đơn thuốc đã cập nhật

### Xóa đơn thuốc (Chỉ Bác sĩ)

```
DELETE /api/prescriptions/:id
```

**Response**:

```json
{
  "message": "Xóa đơn thuốc thành công"
}
```

### Thêm thuốc vào đơn thuốc (Chỉ Bác sĩ)

```
POST /api/prescriptions/:id/items
```

**Request Body**:

```json
{
  "name": "string",
  "dosage": "string",
  "frequency": "string",
  "duration": "string",
  "notes": "string"
}
```

**Response**: Thông tin thuốc đã thêm

### Cập nhật thông tin thuốc (Chỉ Bác sĩ)

```
PUT /api/prescriptions/items/:itemId
```

**Request Body**: Các trường cần cập nhật (tương tự như thêm mới)

**Response**: Thông tin thuốc đã cập nhật

### Xóa thuốc khỏi đơn thuốc (Chỉ Bác sĩ)

```
DELETE /api/prescriptions/items/:itemId
```

**Response**:

```json
{
  "message": "Xóa thuốc thành công"
}
```

## Quản lý người dùng

### Đăng ký người dùng mới (Chỉ Admin)

```
POST /api/users/register
```

**Request Body**:

```json
{
  "username": "string",
  "email": "string",
  "password": "string",
  "fullName": "string",
  "role": "admin|doctor|nurse|staff",
  "specialization": "string",
  "phone": "string",
  "active": true
}
```

**Response**: Thông tin người dùng đã tạo kèm token

### Lấy danh sách người dùng (Chỉ Admin)

```
GET /api/users
```

**Query Parameters**:

- `page`: Số trang (mặc định: 1)
- `limit`: Số lượng mỗi trang (mặc định: 10)
- `role`: Lọc theo vai trò ("admin", "doctor", "nurse", "staff")

**Response**:

```json
{
  "users": [
    {
      "_id": "string",
      "username": "string",
      "email": "string",
      "fullName": "string",
      "role": "admin|doctor|nurse|staff",
      "specialization": "string",
      "phone": "string",
      "active": true,
      "createdAt": "date",
      "updatedAt": "date"
    }
  ],
  "totalPages": "number",
  "currentPage": "number",
  "total": "number"
}
```

### Lấy danh sách bác sĩ

```
GET /api/users/doctors
```

**Response**:

```json
[
  {
    "_id": "string",
    "fullName": "string",
    "specialization": "string",
    "email": "string",
    "phone": "string"
  }
]
```

### Lấy thông tin người dùng theo ID (Chỉ Admin)

```
GET /api/users/:id
```

**Response**:

```json
{
  "_id": "string",
  "username": "string",
  "email": "string",
  "fullName": "string",
  "role": "admin|doctor|nurse|staff",
  "specialization": "string",
  "phone": "string",
  "active": true,
  "createdAt": "date",
  "updatedAt": "date"
}
```

### Lấy thông tin người dùng hiện tại

```
GET /api/users/profile
```

**Response**: Tương tự như lấy thông tin người dùng theo ID

### Cập nhật thông tin người dùng

```
PUT /api/users/:id
```

**Request Body**: Các trường cần cập nhật (tương tự như đăng ký, ngoại trừ password)

**Response**: Thông tin người dùng đã cập nhật

### Cập nhật mật khẩu (Chỉ tài khoản của mình)

```
PATCH /api/users/:id/password
```

**Request Body**:

```json
{
  "currentPassword": "string",
  "newPassword": "string"
}
```

**Response**:

```json
{
  "message": "Cập nhật mật khẩu thành công"
}
```

### Xóa người dùng (Chỉ Admin)

```
DELETE /api/users/:id
```

**Response**:

```json
{
  "message": "Xóa người dùng thành công"
}
```

## Thống kê

### Lấy thống kê mới nhất

```
GET /api/stats/latest
```

**Response**:

```json
{
  "_id": "string",
  "date": "date",
  "totalPatients": "number",
  "activePatients": "number",
  "pausedPatients": "number",
  "newPatients": "number",
  "appointmentsToday": "number",
  "completedAppointments": "number",
  "pendingAppointments": "number",
  "createdAt": "date",
  "updatedAt": "date"
}
```

### Tạo thống kê cho ngày hôm nay (Chỉ Admin)

```
POST /api/stats/generate
```

**Response**: Thống kê đã tạo

## Nhật ký hoạt động

### Lấy danh sách nhật ký hoạt động (Chỉ Admin)

```
GET /api/activity-logs
```

**Query Parameters**:

- `page`: Số trang (mặc định: 1)
- `limit`: Số lượng mỗi trang (mặc định: 10)

**Response**:

```json
{
  "logs": [
    {
      "_id": "string",
      "userId": {
        "_id": "string",
        "username": "string",
        "fullName": "string"
      },
      "action": "string",
      "entityType": "string",
      "entityId": "string",
      "details": "object",
      "createdAt": "date"
    }
  ],
  "totalPages": "number",
  "currentPage": "number",
  "total": "number"
}
```

### Lấy nhật ký hoạt động của người dùng (Chỉ Admin)

```
GET /api/activity-logs/user/:userId
```

**Query Parameters**:

- `page`: Số trang (mặc định: 1)
- `limit`: Số lượng mỗi trang (mặc định: 10)

**Response**: Tương tự như lấy danh sách nhật ký hoạt động

### Lấy nhật ký hoạt động của đối tượng (Chỉ Admin)

```
GET /api/activity-logs/entity/:entityType/:entityId
```

**Query Parameters**:

- `page`: Số trang (mặc định: 1)
- `limit`: Số lượng mỗi trang (mặc định: 10)

**Response**: Tương tự như lấy danh sách nhật ký hoạt động

## Xử lý lỗi

Tất cả các API đều trả về mã lỗi HTTP phù hợp và thông báo lỗi dưới dạng JSON:

```json
{
  "message": "Mô tả lỗi"
}
```

hoặc

```json
{
  "errors": [
    {
      "msg": "Mô tả lỗi",
      "param": "Tên trường lỗi",
      "location": "body|query|params"
    }
  ]
}
```

## Mã lỗi phổ biến

- `400 Bad Request`: Yêu cầu không hợp lệ
- `401 Unauthorized`: Chưa xác thực hoặc token không hợp lệ
- `403 Forbidden`: Không có quyền truy cập
- `404 Not Found`: Không tìm thấy tài nguyên
- `500 Internal Server Error`: Lỗi máy chủ

## Ghi chú

- Tất cả các ngày đều ở định dạng ISO (YYYY-MM-DD)
- Tất cả các ID đều là MongoDB ObjectID
- Phân trang bắt đầu từ 1
