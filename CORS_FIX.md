# Fix CORS Error - Spring Boot Backend

## Problem
Frontend (React) on `localhost:3000` cannot call backend API on `localhost:8080` due to CORS policy.

## Solution

### Step 1: Add CorsConfig.java to Spring Boot

Tạo file mới trong backend project:
```
src/main/java/com/bkap/config/CorsConfig.java
```

Copy code này vào file:

```java
package com.bkap.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * Cấu hình CORS để cho phép React frontend gọi API
 */
@Configuration
public class CorsConfig {
    
    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**")
                        .allowedOrigins(
                            "http://localhost:3000",
                            "http://localhost:5173",
                            "http://127.0.0.1:3000",
                            "http://127.0.0.1:5173"
                        )
                        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH")
                        .allowedHeaders("*")
                        .allowCredentials(true)
                        .maxAge(3600);
            }
        };
    }
}
```

### Step 2: Restart Spring Boot Backend

1. Dừng backend (Ctrl+C)
2. Start lại backend
3. Xem log xem có error không

### Step 3: Test Frontend

1. Refresh trang React (F5)
2. Mở DevTools → Console
3. Mở DevTools → Network tab
4. Xem request đến `/api/v1/courses`
5. Kiểm tra status code:
   - ✅ 200 = Thành công
   - ❌ 403 = CORS still blocked
   - ❌ 0 = Backend không chạy

### Troubleshooting

**Nếu vẫn lỗi 403 (CORS Forbidden):**
- Backend chưa restart sau khi thêm CorsConfig.java
- Check lại allowedOrigins - phải khớp với địa chỉ của React

**Nếu vẫn lỗi 0 (Network Error):**
- Backend không chạy trên http://localhost:8080
- Check backend logs
- Kiểm tra Spring Boot đã start thành công

**Kiểm tra backend có chạy:**
```bash
curl http://localhost:8080/api/v1/courses
# Nếu có response (không lỗi CORS) = backend OK
```

## Xem Console Logs

Sau khi fix, hãy xem console browser:
```
📤 Request: GET http://localhost:8080/api/v1/courses
✅ Response OK: 200 {...}
✅ Dữ liệu khóa học từ backend: [...]
```

Nếu thấy `✅ Response OK: 200` = **SUCCESS!** 🎉
