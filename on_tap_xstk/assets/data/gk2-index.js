/* ============================================================
   Ma trận tra cứu 5 đề mẫu trong ĐềMẫu_GK2.pdf (Mã đề 901–905)
   UET.MAT1052 — Xác suất Thống kê (phủ Tuần 1–12)
   ============================================================ */
window.XSTK_GK2 = {
  exams: [
    {
      name: "1", code: "901", pages: "1–3", page: 1,
      mcq: [
        { n: 1, week: 1, topic: "Khảo sát chỉ gửi email công ty — giới hạn suy rộng / thiên lệch chọn mẫu [C1-35-TN]" },
        { n: 2, week: 2, topic: "Bảng kiểm tra đạt/chưa đạt 2 nhóm — chọn đúng mẫu số tỷ lệ trong nhóm A [C2-64-TN]" },
        { n: 3, week: 3, topic: "3 cảm biến × 5 thời điểm — ánh xạ aes(group=...) để vẽ từng đường [C3-32-TN]" },
        { n: 4, week: 4, topic: "Giờ làm thêm & điểm học, thiếu hoàn cảnh gia đình — biến nhiễu (confounder) [C4-106-TN]" },
        { n: 5, week: 5, topic: "Quy tắc nhân chuỗi P(A∩B∩C) = P(A)P(B|A)P(C|A∩B) [C5-42-TN]" },
        { n: 6, week: 5, topic: "Kho A (25%), kho B (75%) — xác suất toàn phần / Bayes [C5-64, C5-74]" },
        { n: 7, week: 6, topic: "Hoán vị lặp chuỗi 5A, 2B, 3C — đếm tổ hợp [C6-14-TN]" },
        { n: 8, week: 6, topic: "Tổng 2 biến Poisson độc lập — P(X+Y = k) [C6-135, C6-112]" },
        { n: 9, week: 7, topic: "Tính phương sai Var(X) từ bảng phân phối 3 giá trị [C7-14-TN]" },
        { n: 10, week: 7, topic: "Phương sai trung bình mẫu Var(X̄_n) = Var(X)/n [C7-72-TN]" },
        { n: 11, week: 7, topic: "Var(2X − Y) khi biết Var(X), Var(Y), Cov(X,Y) [C7-54, C7-45]" },
        { n: 12, week: 9, topic: "Lấy mẫu chỉ ở thư viện — thiên lệch chọn mẫu / khung lấy mẫu [C9-21-TN]" },
        { n: 13, week: 9, topic: "Tỷ lệ mẫu p̂ từ Bernoulli(0,21), n=120 — E(p̂) và Var(p̂) [C9-62-TN]" },
        { n: 14, week: 9, topic: "Tìm cỡ mẫu n tối thiểu cho z-CI 95% có biên sai số ≤ E (np.ceil) [C9-162, C9-16]" },
        { n: 15, week: 10, topic: "Xác suất một vị trí xuất hiện đúng 2 lần trong bootstrap cỡ n=15 [C10-40-TN]" },
        { n: 16, week: 10, topic: "Đọc khoảng tin cậy percentile bootstrap từ phân vị 2,5%–97,5% [C10-90-TN]" },
        { n: 17, week: 10, topic: "Kiểm định z cho tỷ lệ H₀: p = 0,4 (n=200, 105 thành công) [C10-186-TN]" },
        { n: 18, week: 10, topic: "Kiểm định t một mẫu H₀: μ = 50 (n=9, x̄=51,2, s=2) [C10-202, C10-228]" },
        { n: 19, week: 12, topic: "Khách chuyển từ cửa hàng đối chứng sang cửa hàng ưu đãi — vi phạm SUTVA (spillover) [C12-35-TN]" },
        { n: 20, week: 12, topic: "Khu phố giàu dễ mở cửa hàng — biến nhiễu (confounding) [C12-19-TN]" }
      ],
      essays: [
        { n: 1, points: "2,00 đ", weeks: [5, 8], page: 3, title: "Kiểm tra linh kiện (Bayes)", note: "Tỷ lệ lỗi 10%, độ nhạy 80% — cây xác suất, xác suất báo dương & PPV." },
        { n: 2, points: "2,00 đ", weeks: [11], page: 3, title: "Lực kiểm định (z-test, σ=8)", note: "Tính vùng bác bỏ, sai lầm loại I/II và lực kiểm định khi μ thật đổi." },
        { n: 3, points: "1,00 đ", weeks: [2], page: 3, title: "Gộp hai lớp (trung bình & SSD)", note: "Tính trung bình và phương sai gộp từ thống kê tóm tắt 2 lớp." }
      ]
    },
    {
      name: "2", code: "902", pages: "5–7", page: 5,
      mcq: [
        { n: 1, week: 1, topic: "Hai cột bị sắp xếp riêng rồi đặt cạnh nhau — phá ghép cặp [C1-62-TN]" },
        { n: 2, week: 2, topic: "Q1=14, Q3=26 — tính ngưỡng trên ngoại lai Q3 + 1,5·IQR [C2-45-TN]" },
        { n: 3, week: 3, topic: "Thứ tự lọc giao dịch > 11 triệu trước khi đếm theo cửa hàng [C3-57-TN]" },
        { n: 4, week: 4, topic: "Hồi quy đa biến ŷ = 20 + 1,4x − 0,7z — tính độ đổi Δŷ [C4-93-TN]" },
        { n: 5, week: 5, topic: "Quy tắc cộng P(A∪B) = P(A) + P(B) − P(A∩B) [C5-12-TN]" },
        { n: 6, week: 5, topic: "Độ tin cậy hệ gồm nhánh song song A, B nối tiếp bộ điều khiển C [C5-163, C5-34]" },
        { n: 7, week: 6, topic: "X~Poisson(1,1), Y~Poisson(2,2) độc lập — tính P(X+Y=3) [C6-132-TN]" },
        { n: 8, week: 6, topic: "2 phép thử Bernoulli(0,3) — xác suất có điều kiện biết ≥ 1 thành công [C6-63, C6-72]" },
        { n: 9, week: 7, topic: "Đặt Y = X² — tính kỳ vọng E(Y) từ bảng phân phối X [C7-24-TN]" },
        { n: 10, week: 7, topic: "Coupon collector / số loại thẻ khác nhau kỳ vọng E(D) [C7-94-TN]" },
        { n: 11, week: 7, topic: "Khôi phục bảng phân phối 0; 2; 4 từ P(X=0)=0,2 và E(X)=3 rồi tính Var(X) [C7-4, C7-12]" },
        { n: 12, week: 9, topic: "Suy biến khoảng tin cậy Wald khi p̂ = 0 (n=45, 0 thành công) [C9-208-TN]" },
        { n: 13, week: 9, topic: "Phân phối X̄ khi Xᵢ~N(41, 36), n=9 — tính xác suất qua Φ [C9-82-TN]" },
        { n: 14, week: 9, topic: "Tăng cỡ mẫu từ 40 lên 160 — độ rộng KTC giảm một nửa [C9-128, C9-171]" },
        { n: 15, week: 10, topic: "Pairs bootstrap trên 9 cặp (xᵢ, yᵢ) để ước lượng SE hệ số hồi quy [C10-92-TN]" },
        { n: 16, week: 10, topic: "Kỳ vọng có điều kiện trong bootstrap mẫu nhị phân (n=110, 31 số 1) [C10-58-TN]" },
        { n: 17, week: 10, topic: "Phân loại kết quả kiểm định: H₀ sai và bác bỏ H₀ (quyết định đúng / lực) [C10-246-TN]" },
        { n: 18, week: 10, topic: "Kiểm định một tỷ lệ H₀: p=0,5 (n=100, 55 đồng ý) [C10-182, C10-121]" },
        { n: 19, week: 12, topic: "Bảng xác suất gán theo tầng — kiểm tra giả định Positivity [C12-31-TN]" },
        { n: 20, week: 12, topic: "Đất màu ảnh hưởng cả chọn giống mới lẫn năng suất — biến nhiễu [C12-17-TN]" }
      ],
      essays: [
        { n: 1, points: "2,00 đ", weeks: [6], page: 7, title: "Lấy mẫu từ lô hàng (Siêu bội)", note: "Lô 25 linh kiện có 4 lỗi, rút 2 không hoàn lại — PMF, E(X), Var(X)." },
        { n: 2, points: "2,00 đ", weeks: [10, 11], page: 7, title: "Kiểm định một tỷ lệ", note: "So với mốc cũ p₀=0,20 — thống kê z, vùng bác bỏ & kết luận." },
        { n: 3, points: "1,00 đ", weeks: [2], page: 7, title: "Bổ sung một quan sát", note: "Cập nhật trung bình và phương sai khi thêm 1 quan sát mới vào 9 lần chạy." }
      ]
    },
    {
      name: "3", code: "903", pages: "9–11", page: 9,
      mcq: [
        { n: 1, week: 1, topic: "Ghép bảng sinh viên–học phần (1–nhiều) — đơn vị quan sát sau join [C1-61-TN]" },
        { n: 2, week: 2, topic: "9 lần chạy TB 24s + 1 lần 12s — tính trung bình mới [C2-3-TN]" },
        { n: 3, week: 3, topic: "facet_wrap('~ nhom', ncol=4) với 13 mức — bố cục lưới 4×4 (3 ô trống) [C3-24-TN]" },
        { n: 4, week: 4, topic: "y = x² trên {−6, −3, 0, 3, 6} — tương quan r=0 dù phụ thuộc mạnh [C4-123-TN]" },
        { n: 5, week: 5, topic: "Xác suất đúng một trong A, B xảy ra: P(A)+P(B)−2P(A∩B) [C5-24-TN]" },
        { n: 6, week: 5, topic: "Chuyển ngẫu nhiên 1 thẻ từ hộp A sang hộp B — xác suất toàn phần [C5-92, C5-72]" },
        { n: 7, week: 6, topic: "X~Bin(13; 0,34) — biểu diễn P(3 ≤ X ≤ 5) [C6-84-TN]" },
        { n: 8, week: 6, topic: "7 phép thử Bernoulli độc lập — công thức xác suất nhị thức [C6-65-TN]" },
        { n: 9, week: 7, topic: "Tính tuyến tính kỳ vọng E(4X − Y + 5) kể cả khi X, Y phụ thuộc [C7-33-TN]" },
        { n: 10, week: 7, topic: "X đều trên {−1, 0, 1}, Y = X² — Cov(X,Y)=0 nhưng phụ thuộc [C7-101-TN]" },
        { n: 11, week: 7, topic: "Bất đẳng thức Chebyshev áp dụng cho trung bình mẫu X̄_n [C7-75, C7-124]" },
        { n: 12, week: 9, topic: "Diễn giải tần suất đúng cho khoảng tin cậy 95% [27; 32,4] [C9-158-TN]" },
        { n: 13, week: 9, topic: "Sai số chuẩn SE = σ/√n với σ=15, n=144 [C9-48-TN]" },
        { n: 14, week: 9, topic: "Đổi từ KTC 95% sang mức tin cậy khác trên cùng dữ liệu [C9-138, C9-218]" },
        { n: 15, week: 10, topic: "Xác suất rút lặp trong mẫu bootstrap n=8 [C10-6-TN]" },
        { n: 16, week: 10, topic: "Tính ước lượng SE bootstrap từ 5 giá trị {9, 10, 10, 12, 14} [C10-78-TN]" },
        { n: 17, week: 10, topic: "Kiểm định z một tỷ lệ H₀: p=0,4 (n=280, 149 thành công) [C10-190-TN]" },
        { n: 18, week: 11, topic: "Quy tắc bác bỏ & xác suất sai lầm loại I/II (n=16, σ=10) [C11-201, C10-242]" },
        { n: 19, week: 12, topic: "Bảng xác suất gán theo 4 tầng — kiểm tra giả định Positivity [C12-26-TN]" },
        { n: 20, week: 12, topic: "Gán ngẫu nhiên trong nhóm tình nguyện — nội tại cao, khái quát hạn chế [C12-42-TN]" }
      ],
      essays: [
        { n: 1, points: "2,00 đ", weeks: [5], page: 11, title: "Hệ có dự phòng (A, B, C)", note: "Tính độ tin cậy hệ thống song song–nối tiếp & xác suất hậu nghiệm." },
        { n: 2, points: "2,00 đ", weeks: [10, 11], page: 11, title: "Kiểm định t một mẫu", note: "So với công bố 60 ms trên 25 phép đo — thống kê t, df=24 & kết luận." },
        { n: 3, points: "1,00 đ", weeks: [4], page: 11, title: "Hồi quy từ 5 cặp số liệu", note: "Tính tay x̄, ȳ, b1, b0, dự đoán và phần dư." }
      ]
    },
    {
      name: "4", code: "904", pages: "13–15", page: 13,
      mcq: [
        { n: 1, week: 1, topic: "Chỉ ghi tổng thời gian — thiếu biến tách thành phần mạng vs máy chủ [C1-74-TN]" },
        { n: 2, week: 2, topic: "Tìm Q1, Q3 và IQR theo quy ước chia 2 nửa 4 số [C2-31-TN]" },
        { n: 3, week: 3, topic: "Bẫy facet_wrap dùng scales='free_y' (ô A: 17–29, ô B: 170–220) [C3-78-TN]" },
        { n: 4, week: 4, topic: "Độ dốc hồi quy NGƯỢC X theo Y: b(x|y) = r·sX/sY [C4-111-TN]" },
        { n: 5, week: 5, topic: "A, B xung khắc (P>0) — kết luận P(A∩B)=0 và KHÔNG độc lập [C5-122-TN]" },
        { n: 6, week: 5, topic: "Tìm P(A∩B) từ P(A), P(B) và xác suất đúng một biến cố [C5-21, C5-31]" },
        { n: 7, week: 6, topic: "Chọn và phân công 3 chức vụ phân biệt từ 11 người (chỉnh hợp) [C6-5-TN]" },
        { n: 8, week: 6, topic: "Chọn nhóm 3 người có ít nhất 1 kỹ sư và 1 nhà thiết kế (tổ hợp) [C6-21-TN]" },
        { n: 9, week: 7, topic: "Var(3X + 12) = 9·Var(X) [C7-45-TN]" },
        { n: 10, week: 7, topic: "Cận trên Chebyshev cho P(|X−μ| ≥ 7) khi Var(X)=7 [C7-124-TN]" },
        { n: 11, week: 7, topic: "CLT / tổng khối lượng các kiện hàng độc lập [C7-61, C7-175]" },
        { n: 12, week: 9, topic: "Hiểu sai KTC 95% cho trung bình là khoảng chứa 95% tác vụ [C9-271-TN]" },
        { n: 13, week: 9, topic: "Tính số phiếu cần phát khi tỷ lệ trả lời là 57,5% (làm tròn lên) [C9-12-TN]" },
        { n: 14, week: 9, topic: "Trung bình tổng thể phân tầng (30% tầng A, 70% tầng B) [C9-232, C9-38]" },
        { n: 15, week: 10, topic: "Bootstrap n=4: xác suất một vị trí xuất hiện số lần cụ thể [C10-11-TN]" },
        { n: 16, week: 10, topic: "Kỳ vọng số vị trí phân biệt trong bootstrap n=20 [C10-26-TN]" },
        { n: 17, week: 10, topic: "Kiểm định t hai phía H₀: μ=50 (n=25, x̄=52, s=5) [C10-208-TN]" },
        { n: 18, week: 10, topic: "Đối ngẫu KTC 95% [28,4; 31,6] với kiểm định hai phía mức 5% [C9-120, C10-228]" },
        { n: 19, week: 12, topic: "Kiểm tra điều kiện Positivity qua xác suất gán 4 tầng [C12-27-TN]" },
        { n: 20, week: 12, topic: "Ghép theo tuổi tài khoản nhưng thiếu nhu cầu gốc — nhiễu chưa đo [C12-74-TN]" }
      ],
      essays: [
        { n: 1, points: "2,00 đ", weeks: [7], page: 15, title: "Thời gian xử lý phân phối Chuẩn", note: "Chuẩn hóa Z, tính xác suất qua Φ và phân vị ngược." },
        { n: 2, points: "2,00 đ", weeks: [9], page: 15, title: "Đọc lại một khoảng tin cậy", note: "Truy ngược x̄, s từ KTC đã cho và đổi mức tin cậy." },
        { n: 3, points: "1,00 đ", weeks: [3, 13], page: 15, title: "Hai thuật toán, hai loại tác vụ", note: "So sánh gộp vs tách theo tầng — Nghịch lý Simpson." }
      ]
    },
    {
      name: "5", code: "905", pages: "17–19", page: 17,
      mcq: [
        { n: 1, week: 1, topic: "Xác định đơn vị quan sát (mỗi hàng là 1 giao dịch mua hàng) [C1-27-TN]" },
        { n: 2, week: 2, topic: "Đổi thang Y = −3X + 11 → s_Y = |−3|·s_X = 12 [C2-92-TN]" },
        { n: 3, week: 3, topic: "Đếm số bản ghi thỏa A VÀ B (lọc query) [C3-44-TN]" },
        { n: 4, week: 4, topic: "Tính hệ số chặn b0 = ȳ − b1·x̄ [C4-32-TN]" },
        { n: 5, week: 5, topic: "Quy tắc cộng P(A∪B) = P(A) + P(B) − P(A∩B) [C5-15-TN]" },
        { n: 6, week: 5, topic: "Tìm số lần kiểm tra tối thiểu độc lập để phát hiện ≥ 1 lỗi [C5-54-TN]" },
        { n: 7, week: 6, topic: "Đếm chuỗi dài 3 có lặp từ bảng 9 ký hiệu [C6-174-TN]" },
        { n: 8, week: 6, topic: "Rút 3 linh kiện không hoàn lại từ lô 8 (5 lỗi) — Siêu bội [C6-104, C6-92]" },
        { n: 9, week: 7, topic: "Var(X + Y) = Var(X) + Var(Y) + 2·Cov(X,Y) [C7-53-TN]" },
        { n: 10, week: 7, topic: "Kỳ vọng và phương sai tỷ lệ mẫu p̂ từ Bernoulli(0,36) [C7-85-TN]" },
        { n: 11, week: 7, topic: "CLT cho trung bình thời gian xử lý X̄ (μ=20, σ=8) [C7-175, C7-161]" },
        { n: 12, week: 9, topic: "Tự tương quan mạnh khi đo lặp cùng 1 cảm biến — SE thật lớn hơn [C9-248-TN]" },
        { n: 13, week: 9, topic: "Kỳ vọng số khoảng chứa tham số trong 480 mẫu (độ bao phủ 93,5%) [C9-148-TN]" },
        { n: 14, week: 9, topic: "Đo lệch chuẩn hệ thống Y = X + 3 — thiên lệch (bias) vs phương sai [C9-38, C9-221]" },
        { n: 15, week: 10, topic: "Bootstrap n=14: xác suất vị trí không/có xuất hiện [C10-16-TN]" },
        { n: 16, week: 10, topic: "Kỳ vọng có điều kiện bootstrap nhị phân (n=130, 37 số 1) [C10-60-TN]" },
        { n: 17, week: 10, topic: "H₀ đúng và không bác bỏ H₀ — quyết định đúng (1 − α) [C10-241-TN]" },
        { n: 18, week: 11, topic: "Kiểm định z một phía phải mức 5% (giá trị tới hạn 1,645) [C11-218, C11-202]" },
        { n: 19, week: 12, topic: "Thử đường mới làm giảm lưu lượng đường đối chứng — vi phạm SUTVA [C12-36-TN]" },
        { n: 20, week: 12, topic: "Doanh nghiệp lớn dễ mua phần mềm & doanh thu cao — biến nhiễu [C12-22-TN]" }
      ],
      essays: [
        { n: 1, points: "2,00 đ", weeks: [6, 7], page: 19, title: "Bảng phân phối còn thiếu", note: "Tìm xác suất còn thiếu từ tổng = 1 & kỳ vọng; tính Var(X)." },
        { n: 2, points: "2,00 đ", weeks: [10], page: 19, title: "Bootstrap trên mẫu nhỏ (17; 17; 37; 37)", note: "Liệt kê phân phối chính xác của trung bình bootstrap và tính SE." },
        { n: 3, points: "1,00 đ", weeks: [2], page: 19, title: "Sửa một giá trị ghi nhầm", note: "So sánh thay đổi của trung bình vs trung vị khi sửa 1 số liệu cực đoan." }
      ]
    }
  ]
};
