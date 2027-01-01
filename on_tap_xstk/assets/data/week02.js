/* Tuần 2 — Tóm tắt dữ liệu */
(window.XSTK_WEEKS = window.XSTK_WEEKS || {})[2] = {
  week: 2,
  title: "Tóm tắt dữ liệu",
  shortTitle: "Tóm tắt dữ liệu",
  subtitle: "Bảng tần số, mẫu số tỷ lệ, trung tâm – độ phân tán, ngoại lai và ảnh hưởng của nó.",
  docs: [
    { kind: "slide", file: "week02", page: 8, label: "week02.pdf · tr. 8–85, 110", note: "Bảng tần số, trung bình, trung vị, phương sai, tứ phân vị, ngoại lai." },
    { kind: "gioihan", file: "gioihan", page: 5, label: "Giới hạn ôn thi · Tuần 2 (tr. 5–7)", note: "Mẫu 2.1, 2.2, 2.3." },
    { kind: "ps", file: "ps02", page: 1, label: "problem_set_02.pdf · B1–4, 9", note: "Bài ưu tiên làm tay." }
  ],
  summary: [
    { h: "Chọn mẫu số khi tính tỷ lệ", body: "<p>Tỷ lệ 'trong nhóm X' = (phần thuộc X) / (tổng của X). Ví dụ 'trong số được học bổng, bao nhiêu % thuộc A' → mẫu số là <b>tổng cột được</b>; 'tỷ lệ được trong A' → mẫu số là <b>tổng hàng A</b>. Tỷ lệ chung = bình quân gia quyền của tỷ lệ riêng với trọng số là cỡ từng nhóm.</p>" },
    { h: "Đặc trưng trung tâm & phân tán", body: "<p>$\\bar{x}=\\frac{1}{n}\\sum x_i$; trung vị = giá trị giữa (hoặc trung bình hai giá trị giữa) của dãy đã sắp xếp. Phương sai mẫu $s^2=\\frac{\\sum (x_i-\\bar{x})^2}{n-1}$ (mẫu số $n-1$); độ lệch chuẩn $s$ cùng đơn vị với dữ liệu, $s^2$ có đơn vị bình phương. Khoảng biến thiên $= x_{\\max}-x_{\\min}$.</p>" },
    { h: "Tứ phân vị & rào ngoại lai", body: "<p>Quy ước đề: $Q_1, Q_3$ là trung vị của nửa dưới / nửa trên (khi $n$ chẵn thì chia đôi đều). $\\text{IQR}=Q_3-Q_1$. Rào: $Q_1-1{,}5\\,\\text{IQR}$ và $Q_3+1{,}5\\,\\text{IQR}$; giá trị ngoài rào là ngoại lai tiềm năng.</p>" },
    { h: "Độ bền với ngoại lai", body: "<p>Trung bình cộng nhạy với ngoại lai (bị kéo về phía giá trị lớn); trung vị, IQR, khoảng biến thiên (nếu chỉ đổi giá trị giữa dãy) bền hơn. Thay một giá trị cuối 9 → 30: trung vị và IQR giữ nguyên, trung bình tăng.</p>" }
  ],
  traps: [
    "Phương sai mẫu chia n−1 (không phải n): <code>pandas.var()</code> mặc định ddof=1, còn <code>numpy.var()</code> mặc định ddof=0; bài yêu cầu phương sai mẫu dùng ddof=1.",
    "Đơn vị phương sai là bình phương đơn vị dữ liệu (°C² khi nhiệt độ °C) — so sánh độ ổn định nên so phương sai cùng đơn vị với nhau, hoặc dùng độ lệch chuẩn.",
    "Trung bình gộp không cho phép khôi phục trung bình/phương sai riêng từng nhóm.",
    "Đổi trọng số các nhóm (số hồ sơ bằng nhau) làm tỷ lệ chung thay đổi dù tỷ lệ riêng không đổi — hiện tượng kiểu Simpson.",
    "Thêm một giá trị nhỏ bất thường vào mẫu có thể làm trung bình giảm nhưng phương sai tăng mạnh."
  ],
  samples: [
    {
      id: "mau-2.1",
      title: "Mẫu 2.1 · Dạng 1 — Bảng tần số & chọn mẫu số tỷ lệ",
      source: { file: "gioihan", page: 5, text: "Giới hạn ôn thi · tr. 5–6" },
      flags: ["Sẽ điều chỉnh số liệu khi thi"],
      stem: "<p>Một khoa xét học bổng theo hai chương trình.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Chương trình</th><th>Được</th><th>Không được</th></tr></thead><tbody><tr><td>A</td><td>72</td><td>48</td></tr><tr><td>B</td><td>98</td><td>182</td></tr></tbody></table></div>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Bổ sung vào bảng số hồ sơ của từng chương trình, tổng số hồ sơ được và không được học bổng, và tổng số hồ sơ của cả khoa. Tính tỷ lệ được học bổng trong từng chương trình.</p>",
          hint: ["Tổng hàng A = 72 + 48; tổng hàng B = 98 + 182.", "Tỷ lệ được trong A = 72 / tổng hàng A (không phải 72/170)."],
          solution: "<div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Chương trình</th><th>Được</th><th>Không được</th><th>Tổng</th><th>Tỷ lệ được</th></tr></thead><tbody><tr><td>A</td><td>72</td><td>48</td><td>120</td><td>$72/120 = 60\\%$</td></tr><tr><td>B</td><td>98</td><td>182</td><td>280</td><td>$98/280 = 35\\%$</td></tr><tr><td><b>Tổng</b></td><td><b>170</b></td><td><b>230</b></td><td><b>400</b></td><td>$170/400 = 42{,}5\\%$</td></tr></tbody></table></div>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Trong số người được học bổng, bao nhiêu phần trăm thuộc A? So sánh với tỷ lệ được trong A.</p>",
          hint: ["'Trong số người được học bổng' → mẫu số là tổng cột được = 170.", "So sánh 72/170 với 72/120."],
          solution: "<p>Trong 170 người được học bổng, số thuộc A là 72 → tỷ lệ $72/170 = 36/85 \\approx 42{,}35\\%$.</p><p>Tỷ lệ được trong A là $72/120 = 60\\%$. Hai tỷ lệ khác nhau vì <b>khác mẫu số và khác chiều điều kiện</b>: $72/170$ là cơ cấu của A <i>trong nhóm được</i>; $72/120$ là tỷ lệ được <i>trong nhóm A</i>. Kết luận: A chiếm chưa tới một nửa số học bổng (42,35%) dù tỷ lệ đỗ trong A cao (60%).</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Giả sử hai chương trình có số hồ sơ bằng nhau và tỷ lệ được học bổng trong từng chương trình không đổi. Tính tỷ lệ được học bổng chung của cả hai chương trình.</p>",
          hint: ["Hai nhóm cùng cỡ → trọng số 1/2 mỗi nhóm.", "Tỷ lệ chung = (60% + 35%)/2."],
          solution: "<p>Khi hai chương trình có số hồ sơ bằng nhau, tỷ lệ chung là trung bình cộng (trọng số bằng nhau) của hai tỷ lệ riêng:</p><p>$$\\frac{60\\% + 35\\%}{2} = \\mathbf{47{,}5\\%}.$$</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Vì sao tỷ lệ được học bổng chung trong tình huống giả định ở ý c khác tỷ lệ chung tính từ bảng ban đầu?</p>",
          options: ["Tổng hai tỷ lệ riêng phải bằng 100%.", "Tỷ lệ riêng của A tăng.", "Trọng số của các chương trình thay đổi."],
          answer: 2,
          why: "Tỷ lệ chung là bình quân gia quyền của tỷ lệ riêng với trọng số là tỷ lệ hồ sơ mỗi chương trình. Ban đầu A chiếm $120/400 = 30\\%$, B chiếm $70\\%$ → chung $= 0{,}3(60\\%) + 0{,}7(35\\%) = 42{,}5\\%$. Khi số hồ sơ bằng nhau, trọng số là $50/50$ → $47{,}5\\%$. Tỷ lệ riêng không đổi; chỉ trọng số đổi.",
          notes: ["Hai tỷ lệ riêng 60% và 35% cộng lại 95% ≠ 100% — không có quy tắc nào bắt buộc bằng 100%.", "Tỷ lệ riêng của A giữ nguyên 60% theo giả thiết.", "Đúng: trọng số chuyển từ 30/70 sang 50/50."]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Hai hàng của bảng <code>t</code> đếm số hồ sơ thuộc A, B; hai cột là được và không được. Biểu thức này cho tỷ lệ nào?</p><pre><code>t.loc[\"A\", \"được\"] / t[\"được\"].sum()</code></pre>",
          options: ["Tỷ lệ thuộc A trong toàn bộ hồ sơ.", "Tỷ lệ được học bổng trong A.", "Tỷ lệ thuộc A trong số hồ sơ được học bổng.", "Tỷ lệ chung được học bổng."],
          answer: 2,
          why: "Tử là số hồ sơ A được học bổng (72); mẫu số <code>t[\"được\"].sum()</code> là tổng cột được (170) → 72/170 = tỷ lệ A trong số người được học bổng.",
          notes: ["Sẽ là 72/400 — cần chia <code>t.loc[\"A\"].sum()</code> cho <code>t.values.sum()</code>.", "Sẽ là 72/tổng hàng A (72/120).", "Đúng: 72/170.", "Sẽ là <code>t[\"được\"].sum()/t.values.sum()</code> (170/400)."]
        }
      ]
    },
    {
      id: "mau-2.2",
      title: "Mẫu 2.2 · Dạng 2 — So sánh trung bình & phương sai hai máy",
      source: { file: "gioihan", page: 6, text: "Giới hạn ôn thi · tr. 6" },
      flags: ["Sẽ điều chỉnh số liệu khi thi"],
      stem: "<p>Hai máy có các nhiệt độ ghi được như sau.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Máy</th><th>Lần 1</th><th>Lần 2</th><th>Lần 3</th><th>Lần 4</th><th>Lần 5</th></tr></thead><tbody><tr><td>A</td><td>68</td><td>70</td><td>71</td><td>72</td><td>74</td></tr><tr><td>B</td><td>62</td><td>64</td><td>66</td><td>80</td><td>88</td></tr></tbody></table></div>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Với từng máy, tính trung bình, trung vị và tổng bình phương độ lệch của năm nhiệt độ so với trung bình của chính máy đó.</p>",
          hint: ["Máy A: tổng 355 → trung bình 71; ghép cặp lệch −3, −1, 0, 1, 3.", "Máy B: tổng 360 → trung bình 72; lệch −10, −8, −6, 8, 16.", "Tổng bình phương độ lệch = Σ(x − x̄)² (chưa chia)."],
          solution: "<p><b>Máy A:</b> $\\sum x = 355$, $\\bar{x}_A = 71$. Độ lệch: $-3,-1,0,1,3$ → tổng bình phương $= 9+1+0+1+9 = \\mathbf{20}$. Trung vị (giá trị thứ 3) $= \\mathbf{71}$.</p><p><b>Máy B:</b> $\\sum x = 360$, $\\bar{x}_B = 72$. Độ lệch: $-10,-8,-6,8,16$ → tổng bình phương $= 100+64+36+64+256 = \\mathbf{520}$. Trung vị $= \\mathbf{66}$.</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Tính phương sai mẫu của từng máy. Dựa vào phương sai, xác định máy có nhiệt độ ổn định hơn theo nghĩa ít biến động hơn. Ghi đơn vị của phương sai nếu nhiệt độ tính bằng °C.</p>",
          hint: ["Phương sai mẫu = tổng bình phương độ lệch / (n − 1) = …/4.", "Đơn vị của phương sai là bình phương đơn vị nhiệt độ."],
          solution: "<p>$s_A^2 = 20/4 = \\mathbf{5\\,°C^2}$; $s_B^2 = 520/4 = \\mathbf{130\\,°C^2}$.</p><p>Vì $5 < 130$, máy <b>A</b> có nhiệt độ ổn định hơn (ít biến động hơn). Đơn vị phương sai là $°C^2$ (nếu muốn cùng thang °C thì so độ lệch chuẩn: $s_A=\\sqrt{5}\\approx 2{,}24$; $s_B=\\sqrt{130}\\approx 11{,}40$ °C).</p>"
        },
        {
          label: "c", kind: "mc",
          prompt: "<p>Nếu chỉ giữ trung bình gộp của cả 10 lần đo và không giữ dữ liệu riêng từng máy, cặp thông tin nào không xác định được chỉ từ trung bình gộp?</p>",
          options: [
            "Trung bình gộp và tổng số máy đã nêu trong đề.",
            "Trung bình và phương sai mẫu riêng của từng máy.",
            "Tổng của 10 nhiệt độ và trung bình gộp (biết có 10 lần đo).",
            "Tổng số lần đo và tổng số máy đã nêu trong đề."
          ],
          answer: 1,
          why: "Trung bình gộp $= 715/10 = 71{,}5$ chỉ cho biết tổng của 10 số. Từ đó không tách được trung bình riêng từng máy (nhiều cặp trung bình máy khác nhau cho cùng tổng), và hoàn toàn không có thông tin về phương sai từng máy.",
          notes: ["Trung bình gộp và số máy (2) là dữ kiện đã biết.", "Đúng: không khôi phục được cả trung bình lẫn phương sai riêng.", "Tổng = 10 × trung bình gộp = 715 → suy được ngay.", "Số lần đo (10) và số máy (2): đã biết."]
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Để thể hiện cả vị trí và độ phân tán với 5 điểm mỗi nhóm, chọn hình nào?</p>",
          options: ["Một biểu đồ tròn.", "Hai biểu đồ điểm dùng chung thang đo.", "Hai cột biểu diễn trung bình."],
          answer: 1,
          why: "Biểu đồ điểm (dot plot) vẽ từng quan sát trên cùng thang đo cho thấy cả trung tâm lẫn độ phân tán và hình dạng (B có các điểm xa 80, 88). Hai cột trung bình che mất phân tán; biểu đồ tròn dành cho tỷ lệ phần trăm.",
          notes: ["Biểu đồ tròn không có khái niệm vị trí/độ phân tán cho dữ liệu số.", "Đúng: dot plot hai nhóm chung thang đo.", "Chỉ hiện trung bình, giấu độ phân tán (A và B cùng trung bình ~72 nhưng phân tán rất khác)."]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> <code>df</code> là bảng dạng dài gồm 10 phép đo, mỗi hàng một phép đo; <code>may</code> là mã máy, <code>nhiet_do</code> là nhiệt độ. Đại lượng nào được tính riêng theo máy?</p><pre><code>df.groupby(\"may\")[\"nhiet_do\"].var(ddof=1)</code></pre>",
          options: [
            "Phương sai của hai trung bình máy.",
            "Độ lệch chuẩn mẫu theo máy.",
            "Phương sai mẫu với mẫu số 4 ở mỗi máy.",
            "Phương sai với mẫu số 5 ở mỗi máy."
          ],
          answer: 2,
          why: "<code>groupby(\"may\")</code> tách theo máy; <code>.var(ddof=1)</code> tính phương sai mẫu (chia n−1 = 4) cho từng nhóm 5 quan sát: A → 5; B → 130.",
          notes: ["Sai: đây là var trong từng nhóm, không phải var của hai trung bình.", "Sai: <code>var</code> không phải <code>std</code>.", "Đúng: ddof=1 → mẫu số 5 − 1 = 4.", "ddof=0 mới cho mẫu số 5."]
        }
      ]
    },
    {
      id: "mau-2.3",
      title: "Mẫu 2.3 · Dạng 3 — Ảnh hưởng của một ngoại lai",
      source: { file: "gioihan", page: 7, text: "Giới hạn ôn thi · tr. 7" },
      stem: "<p>Thời gian xử lý (giây) đã sắp xếp là 4, 5, 5, 6, 6, 7, 7, 8, 8, 9. Sau kiểm tra, giá trị cuối được sửa thành 30.</p>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Tính trung bình, trung vị, khoảng biến thiên và IQR trước và sau khi sửa. Lấy tứ phân vị là trung vị của hai nửa mẫu.</p>",
          hint: ["n = 10 → nửa dưới là 5 giá trị đầu, nửa trên là 5 giá trị sau.", "Trung vị = trung bình hai giá trị giữa (vị trí 5 và 6).", "Q1 = phần tử thứ 3 (4,5,5,6,6) = 5; Q3 = phần tử thứ 8 (7,7,8,8,9) = 8."],
          solution: "<div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th></th><th>Ban đầu: …8, 8, 9</th><th>Sau sửa: …8, 8, 30</th></tr></thead><tbody><tr><td>Tổng</td><td>65</td><td>86</td></tr><tr><td>Trung bình</td><td>$65/10 = 6{,}5$</td><td>$86/10 = 8{,}6$</td></tr><tr><td>Trung vị</td><td>$(6+7)/2 = 6{,}5$</td><td>$(6+7)/2 = 6{,}5$</td></tr><tr><td>Khoảng biến thiên</td><td>$9-4 = 5$</td><td>$30-4 = 26$</td></tr><tr><td>$Q_1$; $Q_3$</td><td>5; 8</td><td>5; 8</td></tr><tr><td>IQR $= Q_3-Q_1$</td><td>3</td><td>3</td></tr></tbody></table></div>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Tính hàng rào trên $Q_3 + 1{,}5\\,\\text{IQR}$ cho dữ liệu ban đầu và dữ liệu đã sửa. Trong mỗi trường hợp, xác định giá trị cuối có phải ngoại lai theo quy tắc này không.</p>",
          hint: ["$Q_3$, IQR không đổi sau khi sửa → cùng một hàng rào.", "So 9 và 30 với hàng rào trên."],
          solution: "<p>Hàng rào trên $= Q_3 + 1{,}5\\,\\text{IQR} = 8 + 1{,}5 \\times 3 = 12{,}5$ (giây) cho cả hai trường hợp.</p><ul><li>Ban đầu: giá trị cuối $9 \\le 12{,}5$ → <b>không</b> phải ngoại lai.</li><li>Sau sửa: $30 > 12{,}5$ → <b>là</b> ngoại lai tiềm năng theo quy tắc 1,5 IQR.</li></ul>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Thay giá trị 9 ban đầu bằng $k \\ge 9$, giữ nguyên chín giá trị còn lại. Tìm $k$ nhỏ nhất để trung bình của 10 giá trị đạt ít nhất 8 giây.</p>",
          hint: ["Tổng 9 giá trị còn lại = 65 − 9 = 56.", "Điều kiện (56 + k)/10 ≥ 8."],
          solution: "<p>Tổng 9 giá trị còn lại $= 65 - 9 = 56$. Trung bình mới:</p><p>$$\\frac{56 + k}{10} \\ge 8 \\iff 56 + k \\ge 80 \\iff k \\ge 24.$$</p><p>Vậy $k$ nguyên nhỏ nhất là $\\mathbf{k = 24}$ (giây).</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Chọn nhận định đúng cho phép sửa trên.</p>",
          options: [
            "Trung vị và IQR có thể cùng giữ nguyên dù trung bình tăng.",
            "Trung vị tăng vì tổng tăng.",
            "IQR tăng cùng lượng với khoảng biến thiên."
          ],
          answer: 0,
          why: "Sau khi đổi giá trị lớn nhất 9 → 30: trung vị vẫn là trung bình của hai giá trị giữa (6 và 7) = 6,5; $Q_1=5$, $Q_3=8$ không đổi nên IQR vẫn 3; trong khi trung bình tăng 6,5 → 8,6 và khoảng biến thiên tăng 5 → 26. Chỉ số bền vững mới 'không đổi'.",
          notes: ["Đúng: minh họa trực tiếp từ ý a.", "Tổng tăng nhưng trung vị chỉ phụ thuộc thứ tự và hai giá trị giữa → không đổi.", "IQR giữ nguyên (3); khoảng biến thiên tăng 21 → không cùng lượng."]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> <code>x</code> là mảng NumPy chứa mẫu đã sắp xếp ban đầu. Đoạn mã dưới đây in <code>0.0 2.0999999999999996</code>. Hai số lần lượt biểu thị đại lượng nào?</p><pre><code>y = x.copy()\ny[-1] = 30\nprint(np.median(y)-np.median(x), y.mean()-x.mean())</code></pre>",
          options: [
            "Hiệu trung vị và hiệu trung bình (sau trừ trước), lần lượt là 0 và xấp xỉ 2,1 giây.",
            "Hiệu trung vị và hiệu tổng (sau trừ trước), lần lượt là 0 và 21 giây.",
            "Hiệu trung bình và hiệu trung vị (sau trừ trước), lần lượt là 2,1 và 0 giây.",
            "Hiệu khoảng biến thiên và hiệu IQR (sau trừ trước)."
          ],
          answer: 0,
          why: "Số thứ nhất $= \\text{median}(y)-\\text{median}(x) = 6{,}5-6{,}5 = 0$; số thứ hai $= \\bar{y}-\\bar{x} = 8{,}6-6{,}5 = 2{,}1$ (sai số dấu phẩy động 2,0999…). Thứ tự đúng là hiệu trung vị trước, hiệu trung bình sau.",
          notes: ["Đúng: trung vị không đổi, trung bình tăng 2,1 giây.", "Sai đơn vị: hiệu trung bình là 2,1 chứ không phải tổng 21.", "Ngược thứ tự: số đầu là hiệu trung vị (0).", "Không phải range/IQR."]
        }
      ]
    }
  ],
  extras: [
    {
      id: "extra-2.1",
      title: "Luyện thêm 2.1 · Biến đổi tuyến tính Y = aX + b & thêm một quan sát",
      source: { file: "gk2", page: 17, text: "Đề mẫu 905 · Câu 2 · tr. 17 (và 904 · Câu 2; 902 · Bài 3)" },
      stem: "<p>Dữ liệu <b>X</b> có độ lệch chuẩn mẫu 4. Đổi thang đo <b>Y = −3X + 11</b>. Một mẫu khác đã sắp xếp: 1, 3, 4, 6, 9, 10, 12, 18 (quy ước $Q_1$, $Q_3$ là trung vị của hai nửa).</p>",
      parts: [
        {
          label: "a", kind: "mc",
          prompt: "<p>Độ lệch chuẩn mẫu của $Y$ bằng bao nhiêu?</p>",
          options: ["36", "4", "12", "23"],
          answer: 2,
          why: "Phép dịch không đổi độ lệch chuẩn; phép nhân với $a$ nhân độ lệch chuẩn với $|a|$: $s_Y = |-3|\\times 4 = 12$. (Phương sai $= 9 \\times 16 = 144$.)",
          notes: ["36 = 9 × 4 nhầm đem phương sai (16)… thực ra 36 = 9×4 không phải đại lượng đúng.", "4 là độ lệch chuẩn của X, bỏ qua hệ số −3.", "Đúng: |−3|·4 = 12.", "23 = 11 + 3·4 nhầm công thức sang trung bình."]
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Tính IQR của mẫu 8 giá trị (1, 3, 4, 6, 9, 10, 12, 18). Nếu nhân mọi giá trị với −3 rồi cộng 11 thì IQR mới bằng bao nhiêu?</p>",
          hint: ["Nửa dưới: 1, 3, 4, 6 → $Q_1$ là trung bình 3 và 4.", "Nửa trên: 9, 10, 12, 18 → $Q_3$ là trung bình 10 và 12.", "Phép dịch không đổi IQR; nhân với −3 nhân IQR với |−3|."],
          solution: "<p>Nửa dưới $[1,3,4,6]$: $Q_1 = (3+4)/2 = 3{,}5$. Nửa trên $[9,10,12,18]$: $Q_3 = (10+12)/2 = 11$.</p><p>$$\\text{IQR} = 11 - 3{,}5 = \\mathbf{7{,}5}.$$</p><p>Với $Y = -3X + 11$: khoảng cách giữa các tứ phân vị bị nhân bởi $|-3|=3$ (đảo thứ tự không ảnh hưởng khoảng cách) → $\\text{IQR}_Y = 3 \\times 7{,}5 = \\mathbf{22{,}5}$.</p>"
        },
        {
          label: "c", kind: "mc",
          prompt: "<p>9 lần chạy có thời gian trung bình 24 giây. Một lần chạy bổ sung mất 12 giây. Trung bình của 10 lần là bao nhiêu giây?</p>",
          options: ["24", "25,2", "22,8", "18"],
          answer: 2,
          why: "Tổng 9 lần $= 9 \\times 24 = 216$; thêm 12 → tổng 228; $\\bar{x} = 228/10 = 22{,}8$ giây. Giá trị mới 12 nhỏ hơn trung bình cũ nên kéo trung bình xuống.",
          notes: ["24 chỉ đúng nếu giá trị mới cũng bằng 24.", "25,2 = (9·24 + 36)/10 — sai giá trị bổ sung.", "Đúng: 228/10 = 22,8.", "18 = (24+12)/2 — bỏ qua trọng số 9 lần."]
        },
        {
          label: "d", kind: "essay",
          prompt: "<p>9 lần chạy thử có thời gian trung bình 30 giây và $\\sum(x_i - 30)^2 = 36$. Chạy thêm một lần mất 10 giây.</p><p>(i) Tính thời gian trung bình của 10 lần. (ii) Tính phương sai mẫu của 10 lần (mẫu số 9). (iii) Nhận định “Sau khi bổ sung, phương sai mẫu lớn hơn phương sai mẫu ban đầu” đúng hay sai? Giải thích.</p>",
          hint: [
            "(i) Tổng mới = 9·30 + 10 = 280 → trung bình mới 28.",
            "(ii) Với trung bình mới 28: $\\sum_{i=1}^{9}(x_i-28)^2 = \\sum[(x_i-30)+2]^2 = 36 + 0 + 9\\cdot 4 = 72$; cộng $(10-28)^2 = 324$ → 396; chia 9.",
            "(iii) So $36/8$ với $396/9$."
          ],
          solution: "<p>(i) $\\bar{x}_{10} = \\frac{9\\cdot 30 + 10}{10} = \\frac{280}{10} = \\mathbf{28}$ giây.</p><p>(ii) Phân rã quanh trung bình mới: $\\sum_{i=1}^{9}(x_i-28)^2 = \\sum_{i=1}^{9}[(x_i-30)+2]^2 = 36 + 2\\cdot 2\\sum(x_i-30) + 9\\cdot 4 = 36 + 0 + 36 = 72$. Thêm quan sát mới: $(10-28)^2 = 324$. Tổng bình phương độ lệch $= 72+324 = 396$, nên:</p><p>$$s^2_{10} = \\frac{396}{9} = \\mathbf{44}\\ (\\text{giây}^2),\\quad s_{10} = \\sqrt{44} \\approx 6{,}63\\text{ giây}.$$</p><p>(iii) <b>Đúng.</b> Ban đầu $s^2_9 = 36/8 = 4{,}5$ giây²; sau bổ sung $s^2_{10} = 44$ giây² $> 4{,}5$. Giá trị mới 10 lệch rất xa trung bình mới 28 nên làm phương sai tăng mạnh.</p>"
        }
      ]
    },
    {
      id: "extra-2.2",
      title: "Luyện thêm 2.2 · Gộp hai lớp: trung bình & tổng bình phương độ lệch",
      source: { file: "gk2", page: 3, text: "Đề mẫu 901 · Bài 3 · tr. 3" },
      stem: "<p>Lớp A có 15 sinh viên, điểm trung bình 5, $\\sum(x_i - 5)^2 = 40$. Lớp B có 30 sinh viên, điểm trung bình 8, $\\sum(x_i - 8)^2 = 60$.</p>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Tính điểm trung bình chung của hai lớp.</p>",
          hint: ["Trung bình chung = tổng điểm hai lớp / tổng số sinh viên.", "Tổng lớp A = 15·5 = 75; lớp B = 30·8 = 240."],
          solution: "<p>$$\\bar{x}_{AB} = \\frac{15\\cdot 5 + 30\\cdot 8}{15+30} = \\frac{75+240}{45} = \\frac{315}{45} = \\mathbf{7}.$$</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Tính tổng bình phương độ lệch của toàn bộ sinh viên quanh điểm trung bình chung.</p>",
          hint: [
            "Phân rã theo từng lớp: $\\sum(x_i - \\bar{x})^2 = \\sum(x_i - \\bar{x}_\\text{lớp})^2 + n_\\text{lớp}(\\bar{x}_\\text{lớp} - \\bar{x})^2$.",
            "Lớp A thêm $15(5-7)^2$; lớp B thêm $30(8-7)^2$."
          ],
          solution: "<p>Dùng phân rã trong nhóm + giữa nhóm:</p><p>$$\\sum_{AB}(x_i-7)^2 = \\underbrace{40 + 15(5-7)^2}_{A} + \\underbrace{60 + 30(8-7)^2}_{B} = (40+60) + (60+30) = \\mathbf{190}.$$</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Nhận định: “Tổng bình phương độ lệch của điểm toàn khóa bằng tổng của hai số đã cho ở hai lớp.” Đúng hay sai? Giải thích.</p>",
          hint: ["Hai số đã cho là 40 và 60 — đo quanh trung bình từng lớp.", "Trung bình chung 7 khác trung bình mỗi lớp → xuất hiện phần giữa nhóm."],
          solution: "<p><b>Sai.</b> Hai số 40 và 60 đo độ lệch <i>quanh trung bình riêng từng lớp</i>; tổng quanh trung bình chung 7 còn phải kể phần lệch giữa các trung bình lớp: $15(5-7)^2 + 30(8-7)^2 = 60 + 30 = 90$. Do đó tổng đúng là $40+60+90 = 190 \\ne 40+60 = 100$.</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Phương sai mẫu của toàn bộ 45 sinh viên (mẫu số $n-1$) bằng biểu thức nào?</p>",
          options: ["$190/44$", "$190/45$", "$100/44$", "$190/43$"],
          answer: 0,
          why: "Tổng bình phương độ lệch quanh trung bình chung là 190; phương sai mẫu chia $n-1 = 45-1 = 44$ → $190/44 = 95/22 \\approx 4{,}32$.",
          notes: ["Đúng: 190 / (45 − 1).", "Chia n là phương sai tổng thể (ddof=0), không phải phương sai mẫu.", "100 = 40+60 bỏ quên phần giữa nhóm 90.", "Mẫu số 43 không có cơ sở."]
        }
      ]
    }
  ]
};
