/* ============================================================
   Lộ trình ôn tập 7 ngày cường độ cao — UET.MAT1052 (HK I 2026–2027)
   ============================================================ */
window.XSTK_ROADMAP = {
  days: [
    {
      day: 1,
      title: "Tuần 1–3: Dữ liệu, Tóm tắt & Biểu đồ (Simpson)",
      goal: "Thành thạo chọn đơn vị quan sát & mẫu số tỷ lệ; tính tay trung bình, trung vị, s², Q1/Q3/IQR, rào 1.5·IQR; đặc tả biểu đồ plotnine, bẫy cắt trục & đọc code pandas/plt.",
      tasks: [
        {
          id: "d1-w1", kind: "Lý thuyết",
          text: "Tuần 1: Khung dữ liệu (tidy), kiểu biến thống kê vs kiểu lưu trữ, 5 loại khẳng định (mô tả, khái quát, liên hệ, nhân quả, dự đoán).",
          links: [
            { file: "week01", page: 4, label: "week01.pdf (tr. 4–55, 70)" },
            { file: "gioihan", page: 2, label: "Giới hạn (tr. 2–4)" },
            { file: "ps01", page: 1, label: "problem_set_01 (B1–4, 8)" }
          ]
        },
        {
          id: "d1-w2", kind: "Lý thuyết",
          text: "Tuần 2: Tóm tắt dữ liệu, ngoại lai (1.5·IQR), biến đổi tuyến tính Y = aX + b, gộp trung bình & SSD hai nhóm.",
          links: [
            { file: "week02", page: 8, label: "week02.pdf (tr. 8–85, 110)" },
            { file: "gioihan", page: 4, label: "Giới hạn (tr. 4–7)" },
            { file: "ps02", page: 1, label: "problem_set_02 (B1–4, 9)" }
          ]
        },
        {
          id: "d1-w3", kind: "Lý thuyết",
          text: "Tuần 3: Ngữ pháp đồ họa (plotnine), điều kiện hóa, Nghịch lý Simpson, bẫy facet scales=\"free_y\" & thứ tự lọc query/groupby.",
          links: [
            { file: "week03", page: 8, label: "week03_plotnine.pdf (tr. 8–75)" },
            { file: "gioihan", page: 7, label: "Giới hạn (tr. 7–10)" },
            { file: "ps03", page: 1, label: "problem_set_03 (B1, 2, 5)" }
          ]
        },
        {
          id: "d1-p1", kind: "Bài tập",
          text: "Làm trọn bộ Mẫu 1.1–1.3 và 2 bài luyện thêm Tuần 1 (đủ a–e, tự chấm d–e).",
          links: [{ url: "pages/week01.html", label: "Mở Tuần 1" }]
        },
        {
          id: "d1-p2", kind: "Bài tập",
          text: "Làm trọn bộ Mẫu 2.1–2.3 và 2 bài luyện thêm Tuần 2 (chú ý câu [Điều chỉnh số liệu]).",
          links: [{ url: "pages/week02.html", label: "Mở Tuần 2" }]
        },
        {
          id: "d1-p3", kind: "Bài tập",
          text: "Làm trọn bộ Mẫu 3.1–3.3 và bài luyện thêm Tuần 3.",
          links: [{ url: "pages/week03.html", label: "Mở Tuần 3" }]
        }
      ]
    },
    {
      day: 2,
      title: "Tuần 4–6: Hồi quy tuyến tính, Xác suất & BNN rời rạc",
      goal: "Tính tay OLS b1, b0, SSE, biến giả; vẽ cây Bayes (cả bài theo d); phân biệt đúng Nhị thức vs Siêu bội vs Poisson & tham số scipy.stats.hypergeom(k, M, n, N).",
      tasks: [
        {
          id: "d2-w4", kind: "Lý thuyết",
          text: "Tuần 4: Tương quan Pearson r, OLS đơn/đa biến, biến chỉ báo, tính không đảo ngược b(y|x) vs b(x|y), đòn bẩy & ngoại suy.",
          links: [
            { file: "week04", page: 14, label: "week04.pdf (tr. 14–78)" },
            { file: "gioihan", page: 10, label: "Giới hạn (tr. 10–13)" },
            { file: "ps04", page: 1, label: "problem_set_04 (B1–6, 9–10)" }
          ]
        },
        {
          id: "d2-w5", kind: "Lý thuyết",
          text: "Tuần 5: Biến cố, độc lập vs xung khắc, xác suất có điều kiện, xác suất toàn phần & Bayes, hệ nối tiếp–song song.",
          links: [
            { file: "week05", page: 17, label: "week05.pdf (tr. 17–72)" },
            { file: "gioihan", page: 13, label: "Giới hạn (tr. 13–15)" },
            { file: "ps05", page: 1, label: "problem_set_05 (B10–25)" }
          ]
        },
        {
          id: "d2-w6", kind: "Lý thuyết",
          text: "Tuần 6: BNN rời rạc (PMF, CDF), kỳ vọng/phương sai, phân phối Bernoulli, Nhị thức, Siêu bội, Poisson.",
          links: [
            { file: "week06", page: 16, label: "week06.pdf (tr. 16–71)" },
            { file: "gioihan", page: 15, label: "Giới hạn (tr. 15–18)" },
            { file: "ps06", page: 1, label: "problem_set_06 (B1–23)" }
          ]
        },
        {
          id: "d2-p4", kind: "Bài tập",
          text: "Làm Mẫu 4.1–4.3 + bài luyện thêm Tuần 4.",
          links: [{ url: "pages/week04.html", label: "Mở Tuần 4" }]
        },
        {
          id: "d2-p5", kind: "Bài tập",
          text: "Làm Mẫu 5.1–5.3 (đặc biệt Mẫu 5.3 theo chữ số d ngày sinh) + bài luyện thêm Tuần 5.",
          links: [{ url: "pages/week05.html", label: "Mở Tuần 5" }]
        },
        {
          id: "d2-p6", kind: "Bài tập",
          text: "Làm Mẫu 6.1–6.3 + bài luyện thêm Tuần 6.",
          links: [{ url: "pages/week06.html", label: "Mở Tuần 6" }]
        }
      ]
    },
    {
      day: 3,
      title: "Tuần 7–9: BNN liên tục, CLT, Ôn tích hợp & Khoảng tin cậy",
      goal: "Tính tích phân PDF/CDF cơ bản, chuẩn hóa Φ(z), áp dụng Chebyshev & CLT (theo d); phân biệt z-CI vs t-CI, ddof=1, cỡ mẫu np.ceil & diễn giải tần suất 95%.",
      tasks: [
        {
          id: "d3-w7", kind: "Lý thuyết",
          text: "Tuần 7: BNN liên tục (PDF/CDF, Đều, Chuẩn, Mũ), bất đẳng thức Chebyshev, WLLN & CLT.",
          links: [
            { file: "week07", page: 4, label: "week07.pdf (tr. 4–77)" },
            { file: "gioihan", page: 18, label: "Giới hạn (tr. 18–20)" },
            { file: "ps07", page: 1, label: "problem_set_07 (B1–27)" }
          ]
        },
        {
          id: "d3-w8", kind: "Lý thuyết",
          text: "Tuần 8: Ôn tích hợp Tuần 1–7 (kỳ vọng lợi nhuận, Bayes sàng lọc, phối hợp phân phối).",
          links: [
            { file: "gioihan", page: 20, label: "Giới hạn (tr. 20–23)" }
          ]
        },
        {
          id: "d3-w9", kind: "Lý thuyết",
          text: "Tuần 9: Phân phối lấy mẫu, độ chệch/tự tương quan, khoảng tin cậy (t-CI, z-CI tỷ lệ, Wald) & bài toán cỡ mẫu n.",
          links: [
            { file: "week09", page: 5, label: "week09.pdf (tr. 5–78)" },
            { file: "gioihan", page: 23, label: "Giới hạn (tr. 23–25)" },
            { file: "ps09", page: 1, label: "problem_set_09 (B1–17)" }
          ]
        },
        {
          id: "d3-p7", kind: "Bài tập",
          text: "Làm Mẫu 7.1–7.3 (chú ý Mẫu 7.3 theo d) + bài luyện thêm Tuần 7.",
          links: [{ url: "pages/week07.html", label: "Mở Tuần 7" }]
        },
        {
          id: "d3-p8", kind: "Bài tập",
          text: "Làm Mẫu 8.1–8.3 (chú ý Mẫu 8.1(c) theo d) + bài luyện thêm Tuần 8.",
          links: [{ url: "pages/week08.html", label: "Mở Tuần 8" }]
        },
        {
          id: "d3-p9", kind: "Bài tập",
          text: "Làm Mẫu 9.1–9.3 + bài luyện thêm Tuần 9 (truy ngược x̄, s từ KTC & cỡ mẫu).",
          links: [{ url: "pages/week09.html", label: "Mở Tuần 9" }]
        }
      ]
    },
    {
      day: 4,
      title: "Tuần 10–12: Bootstrap, Kiểm định giả thuyết & Nhân quả",
      goal: "Phân biệt phân phối bootstrap (tâm p̂) vs phân phối dưới H₀ (tâm p₀), binom.sf(k-1); tính sai lầm I/II, lực kiểm định, mất mát kỳ vọng FP/FN; tính ATE/ATT/ATC & giả định nhân quả.",
      tasks: [
        {
          id: "d4-w10", kind: "Lý thuyết",
          text: "Tuần 10: Bootstrap (lấy lại có hoàn lại), kiểm định hoán vị, mở đầu kiểm định (H₀, H₁, p-value).",
          links: [
            { file: "week10", page: 4, label: "week10.pdf (tr. 4–65, 97–109)" },
            { file: "gioihan", page: 25, label: "Giới hạn (tr. 25–28)" },
            { file: "ps10", page: 1, label: "problem_set_10 (B1–11, 17–18)" }
          ]
        },
        {
          id: "d4-w11", kind: "Lý thuyết",
          text: "Tuần 11: Kiểm định 1 & 2 mẫu (z, t, χ²), sai lầm loại I/II (α, β), lực kiểm định (1 − β) & hàm mất mát.",
          links: [
            { file: "week11", page: 4, label: "week11.pdf (tr. 4–77)" },
            { file: "gioihan", page: 28, label: "Giới hạn (tr. 28–31)" },
            { file: "ps11", page: 1, label: "problem_set_11 (B1–15)" }
          ]
        },
        {
          id: "d4-w12", kind: "Lý thuyết",
          text: "Tuần 12: Suy luận nhân quả — Kết quả tiềm năng, ATE/ATT/ATC, 3 giả định (SUTVA, Ignorability, Positivity) & chuẩn hóa theo tầng.",
          links: [
            { file: "week12", page: 14, label: "week12.pdf (tr. 14–48)" },
            { file: "gioihan", page: 31, label: "Giới hạn (tr. 31–33)" },
            { file: "ps12", page: 1, label: "problem_set_12 (B1–5, 8–16, 19–24)" }
          ]
        },
        {
          id: "d4-p10", kind: "Bài tập",
          text: "Làm Mẫu 10.1–10.3 + bài luyện thêm Tuần 10 (bootstrap mẫu nhỏ & hoán vị).",
          links: [{ url: "pages/week10.html", label: "Mở Tuần 10" }]
        },
        {
          id: "d4-p11", kind: "Bài tập",
          text: "Làm Mẫu 11.1–11.3 + bài luyện thêm Tuần 11 (lực kiểm định khi đổi n).",
          links: [{ url: "pages/week11.html", label: "Mở Tuần 11" }]
        },
        {
          id: "d4-p12", kind: "Bài tập",
          text: "Làm Mẫu 12.1–12.3 + bài luyện thêm Tuần 12.",
          links: [{ url: "pages/week12.html", label: "Mở Tuần 12" }]
        }
      ]
    },
    {
      day: 5,
      title: "Tuần 13–15: Thiết kế thí nghiệm, Đánh giá hồi quy & Logistic",
      goal: "Phân biệt Block vs Cluster, Cohort vs Case–control (OR bất biến); kiểm định ρ, R² vs RSE, R²_adj, VIF, tương tác; sigmoid/log-odds/OR, ma trận nhầm lẫn & chọn ngưỡng theo chi phí.",
      tasks: [
        {
          id: "d5-w13", kind: "Lý thuyết",
          text: "Tuần 13: Thiết kế thí nghiệm (hiệu lực nội tại/khái quát, phân khối, phân cụm, A/B testing), Thuần tập vs Bệnh–chứng (RD/RR/OR).",
          links: [
            { file: "week13", page: 9, label: "week13.pdf (tr. 9–65)" },
            { file: "gioihan", page: 34, label: "Giới hạn (tr. 34–38)" },
            { file: "ps13", page: 1, label: "problem_set_13 (B1–19)" }
          ]
        },
        {
          id: "d5-w14", kind: "Lý thuyết",
          text: "Tuần 14: Kiểm định tương quan ρ, phần dư, RSS/TSS/R², R²_adj, RSE, đa cộng tuyến VIF & số hạng tương tác.",
          links: [
            { file: "week14", page: 6, label: "week14.pdf (tr. 6–63)" },
            { file: "gioihan", page: 38, label: "Giới hạn (tr. 38–41)" },
            { file: "ps14", page: 1, label: "problem_set_14 (B1–15)" }
          ]
        },
        {
          id: "d5-w15", kind: "Lý thuyết",
          text: "Tuần 15: Sai số dự đoán RMSE, quá khớp, cross-validation, hồi quy logistic (log-odds, odds, sigmoid), ma trận nhầm lẫn, Precision/Recall/F1.",
          links: [
            { file: "week15", page: 5, label: "week15.pdf (tr. 5–41)" },
            { file: "gioihan", page: 41, label: "Giới hạn (tr. 41–44)" },
            { file: "ps15", page: 1, label: "problem_set_15 (B1–14)" }
          ]
        },
        {
          id: "d5-p13", kind: "Bài tập",
          text: "Làm đủ 5 mẫu Tuần 13 (Mẫu 13.1–13.5) + bài luyện thêm.",
          links: [{ url: "pages/week13.html", label: "Mở Tuần 13" }]
        },
        {
          id: "d5-p14", kind: "Bài tập",
          text: "Làm Mẫu 14.1–14.3 + bài luyện thêm Tuần 14.",
          links: [{ url: "pages/week14.html", label: "Mở Tuần 14" }]
        },
        {
          id: "d5-p15", kind: "Bài tập",
          text: "Làm Mẫu 15.1–15.3 + bài luyện thêm Tuần 15.",
          links: [{ url: "pages/week15.html", label: "Mở Tuần 15" }]
        }
      ]
    },
    {
      day: 6,
      title: "Tổng ôn kỹ năng không máy tính, Python & Đề GK2 (901–903)",
      goal: "Làm trơn tru các câu đọc mã Python (pandas, numpy, scipy.stats), thuộc cây quyết định chọn kiểm định/phân phối & không dính bẫy diễn giải.",
      tasks: [
        {
          id: "d6-cs", kind: "Tổng ôn",
          text: "Đọc kỹ Sổ tay công thức + Cheat sheet Python + Mẹo tính tay không máy tính.",
          links: [{ url: "cheatsheet.html", label: "Sổ tay công thức" }]
        },
        {
          id: "d6-gl", kind: "Tổng ôn",
          text: "Lọc Từ điển thuật ngữ theo nhóm \"Bẫy lý thuyết\" và \"Thuật ngữ Python\" để rà toàn bộ ngộ nhận dễ mất điểm.",
          links: [{ url: "glossary.html", label: "Từ điển thuật ngữ" }]
        },
        {
          id: "d6-gk2", kind: "Luyện đề",
          text: "Luyện chuyên đề bẫy & câu tính tay trong Đề mẫu 1–3 (Mã 901–903) — đối chiếu theo ma trận GK2.",
          links: [
            { url: "gk2-index.html", label: "Ma trận GK2" },
            { file: "gk2", page: 1, label: "ĐềMẫu_GK2.pdf (tr. 1–12)" }
          ]
        },
        {
          id: "d6-py", kind: "Tổng ôn",
          text: "Rà nhanh lại toàn bộ 47 ý (e) đọc mã Python trong các trang Tuần 1–15, ghi chú những hàm còn ngập ngừng.",
          links: [{ url: "cheatsheet.html#python", label: "Cheat sheet Python" }]
        }
      ]
    },
    {
      day: 7,
      title: "Rà soát câu sai & Luyện đề tổng hợp bấm giờ",
      goal: "Đạt độ chính xác > 90% khi không dùng máy tính, kiểm soát tốt thời gian 120 phút & chốt sổ tay in PDF.",
      tasks: [
        {
          id: "d7-mock", kind: "Luyện đề",
          text: "Làm bấm giờ 120 phút (không máy tính) Đề mẫu 4 (Mã 904) hoặc Đề mẫu 5 (Mã 905).",
          links: [
            { file: "gk2", page: 13, label: "Mã 904 (tr. 13–15)" },
            { file: "gk2", page: 17, label: "Mã 905 (tr. 17–19)" }
          ]
        },
        {
          id: "d7-w1315", kind: "Luyện đề",
          text: "Làm lại 5 bài đại diện Tuần 13–15 (phần không có trong GK2): 13.2, 13.4, 14.1, 14.2, 15.2.",
          links: [
            { file: "gioihan", page: 34, label: "Giới hạn (tr. 34–44)" },
            { url: "pages/week13.html", label: "Tuần 13" },
            { url: "pages/week14.html", label: "Tuần 14" },
            { url: "pages/week15.html", label: "Tuần 15" }
          ]
        },
        {
          id: "d7-err", kind: "Tổng ôn",
          text: "Rà lại các câu đánh dấu sai/chưa chắc trong 6 ngày trước và kiểm tra lại công thức đổi theo d ngày sinh (Mẫu 5.3, 7.3, 8.1c).",
          links: [
            { url: "pages/week05.html", label: "Mẫu 5.3" },
            { url: "pages/week07.html", label: "Mẫu 7.3" },
            { url: "pages/week08.html", label: "Mẫu 8.1(c)" }
          ]
        },
        {
          id: "d7-print", kind: "Chốt",
          text: "Mở Sổ tay công thức → Ctrl+P in ra giấy A4 / lưu PDF để đọc lướt lần cuối trước khi ngủ.",
          links: [{ url: "cheatsheet.html", label: "In Sổ tay A4" }]
        }
      ]
    }
  ]
};
