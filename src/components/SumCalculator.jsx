import React, { useState } from "react";

export default function SumCalculator() {
   // Trạng thái cho hai ô nhập (lưu ở dạng chuỗi vì input type=text)
   const [num1, setNum1] = useState("");
   const [num2, setNum2] = useState("");

   const [sum, setSum] = useState(null);
   // Thông báo lỗi nếu dữ liệu nhập không hợp lệ
   const [error, setError] = useState("");

   // Hàm được gọi khi người dùng bấm nút tính
   const handleCalculate = () => {
      // Xóa lỗi cũ trước khi tính lại
      setError("");

      const a = parseFloat(num1);
      const b = parseFloat(num2);

      // Nếu một trong hai không phải số -> báo lỗi
      if (isNaN(a) || isNaN(b)) {
         // Đặt sum về null (không hiển thị kết quả)
         setSum(null);
         // Đặt thông báo lỗi hiển thị cho người dùng
         setError("Vui lòng nhập hai số hợp lệ!");
         return;
      }

      // Nếu hợp lệ, tính tổng và lưu vào state
      setSum(a + b);
   };

   return (
      <div className="sum-container">
         <div className="sum-card">
            {/* Tiêu đề component (đã chuyển sang tiếng Việt) */}
            <h2 className="sum-title">Sum Calculator</h2>

            {/* Hàng chứa hai ô input; trên màn hình nhỏ sẽ xếp dọc nhờ CSS */}
            <div className="inputs-row">
               {/* Ô nhập số thứ nhất: cập nhật `num1` khi người dùng nhập */}
               <input
                  className="sum-input"
                  type="text"
                  value={num1}
                  placeholder="Enter number 1"
                  onChange={(e) => setNum1(e.target.value)}
               />

               {/* Ô nhập số thứ hai: cập nhật `num2` khi người dùng nhập */}
               <input
                  className="sum-input"
                  type="text"
                  value={num2}
                  placeholder="Enter number 2"
                  onChange={(e) => setNum2(e.target.value)}
               />
            </div>

            {/* Nút gọi hàm tính  */}
            <button className="sum-button" onClick={handleCalculate}>
               Calculate Sum
            </button>
            {/* Hiển thị lỗi nếu có */}
            {error && <p className="sum-error">{error}</p>}

            {/* Hiển thị kết quả nếu đã có và không có lỗi */}
            {sum !== null && !error && (
               <p className="sum-result">
                  <strong>Kết quả:</strong> {sum}
               </p>
            )}
         </div>
      </div>
   );
}
