/* Tuần 12 — Kết quả tiềm năng và thiết kế thí nghiệm ngẫu nhiên */
(window.XSTK_WEEKS = window.XSTK_WEEKS || {})[12] = {
  week: 12,
  title: "Kết quả tiềm năng & thiết kế thí nghiệm ngẫu nhiên",
  shortTitle: "Nhân quả & RCT",
  subtitle: "Tác động cá thể, ATE/ATT/ATC, ba giả định nhân quả (SUTVA, ignorability, positivity) và thiết kế gán ngẫu nhiên.",
  docs: [
    { kind: "slide", file: "week12", page: 14, label: "week12.pdf · tr. 14–58", note: "Kết quả tiềm năng, ATE/ATT/ATC, giả định và RCT." },
    { kind: "gioihan", file: "gioihan", page: 31, label: "Giới hạn ôn thi · Tuần 12 (tr. 31–33)", note: "Mẫu 12.1, 12.2, 12.3." },
    { kind: "ps", file: "ps12", page: 1, label: "problem_set_12.pdf · B1–5, 8–16, 19–24", note: "Bài ưu tiên làm tay." }
  ],
  summary: [
    { h: "Kết quả tiềm năng & bảng quan sát", body: "<p>Mỗi cá thể $i$ có hai kết quả tiềm năng: $Y_i(1)$ (nếu nhận can thiệp, $Z=1$) và $Y_i(0)$ (nếu đối chứng, $Z=0$). Tác động cá thể $\\tau_i=Y_i(1)-Y_i(0)$.</p><p>Thực tế chỉ quan sát được $Y_i=Y_i(Z_i)$: nếu $Z_i=1$ thấy $Y_i(1)$, còn $Y_i(0)$ là <b>phản thực</b> (không quan sát được); nếu $Z_i=0$ thì ngược lại. Tổng quát, mỗi cá thể chỉ quan sát được $1$ trong $2$ kết quả tiềm năng.</p>" },
    { h: "ATE, ATT, ATC", body: "<p>$$ATE=\\frac1N\\sum_{i=1}^N(Y_i(1)-Y_i(0)),\\quad ATT=\\frac1{N_1}\\sum_{Z_i=1}\\tau_i,\\quad ATC=\\frac1{N_0}\\sum_{Z_i=0}\\tau_i.$$</p><p>Quan hệ: $ATE=\\frac{N_1}{N}ATT+\\frac{N_0}{N}ATC$ (trung bình có trọng số theo tỷ lệ nhóm). Chênh lệch quan sát $\\bar Y_{Z=1}-\\bar Y_{Z=0}$ chỉ bằng ATE khi nhóm được gán <b>ngẫu nhiên</b>; nếu không, nó trộn tác động với khác biệt nền (selection bias).</p>" },
    { h: "Ba giả định để diễn giải nhân quả", body: "<p><b>1. SUTVA</b> (xử lý ổn định, không can thiệp lẫn nhau): kết quả tiềm năng của một đơn vị không phụ thuộc vào cách các đơn vị khác được xử lý; không có spillover, không biến thể của xử lý.</p><p><b>2. Ignorability</b> (không nhiễu có điều kiện / unconfoundedness): sau khi điều chỉnh biến đo được, $Y(1),Y(0)$ độc lập với $Z$ — không có biến nào vừa ảnh hưởng xử lý vừa ảnh hưởng kết quả mà chưa đo.</p><p><b>3. Positivity</b> (chồng lấn): với mọi nhóm biến nền có mặt trong tổng thể, $0&lt;P(Z=1\\mid X)&lt;1$ — mỗi tầng đều có người ở cả hai nhóm.</p>" },
    { h: "Gán ngẫu nhiên (RCT) — lợi thế", body: "<p>Gán ngẫu nhiên (không hoàn lại, mỗi tập đơn vị được gán có xác suất bằng nhau) làm cho nhóm được gán cân bằng <b>về kỳ vọng</b> ở mọi đặc điểm nền, cả đo được lẫn không đo được → loại bỏ nhiễu hệ thống, chênh lệch quan sát là ước lượng không chệch của tác động trên quần thể tham gia (ITA). Nhưng gán ngẫu nhiên không bảo đảm 'giống hệt' từng cá nhân và không tự động mở rộng tính đại diện cho quần thể rộng hơn (hiệu lực bên ngoài vẫn phụ thuộc cách tuyển mẫu).</p>" },
    { h: "Can thiệp không tuân thủ (non-compliance)", body: "<p>Nếu gán ngẫu nhiên nhưng một số người không dùng đúng nhóm: phân tích theo nhóm <b>được gán</b> (intention-to-treat, ITT) giữ được lợi thế ngẫu nhiên. Phân tích theo <b>phương pháp thực dùng</b> (as-treated/per-protocol) làm nhóm bị tái trộn lẫn: người chuyển nhóm có thể khác biệt (động cơ, hoàn cảnh) → mất cân bằng, nhiễu quay lại. Lỗi: coi 'dùng thực tế' như 'được gán'.</p>" },
    { h: "Các nhận diện sai thường gặp", body: "<p>'p &lt; 0,05 đủ chứng minh nhân quả' — sai, kiểm định chỉ nói về chênh lệch trong dữ liệu, không loại nhiễu. 'Cỡ mẫu đủ lớn sẽ tự loại bỏ nhiễu' — sai, tăng $n$ chỉ giảm dao động, không sửa thiên lệch hệ thống. 'Ghép cặp cân bằng' chỉ cân bằng biến <b>đã đo</b>; vẫn cần giả định không nhiễu còn lại. 'Mọi đặc điểm nền giống hệt nhau' sau ngẫu nhiên hóa — chỉ cân bằng về kỳ vọng, không giống hệt từng đặc điểm.</p>" }
  ],
  traps: [
    "Nhóm được gán $Z=1$ có $Y(0)$ là phản thực; nhóm $Z=0$ có $Y(1)$ là phản thực. Không được 'đọc' cả hai cột như dữ liệu quan sát được trong nghiên cứu thực tế.",
    "Chênh lệch quan sát $\\bar Y_{Z=1}-\\bar Y_{Z=0}$ không bằng ATE khi gán không ngẫu nhiên; ATE là đại lượng giả định tính từ đủ cả hai kết quả tiềm năng cho mọi cá thể.",
    "ATE dương không có nghĩa mọi cá thể đều hưởng lợi: tác động cá thể có thể âm (kiểm tra từng $\\tau_i$).",
    "ATT và ATC khác ATE nếu tác động không đồng nhất; ATE = trung bình có trọng số theo cỡ nhóm — kiểm tra $(N_1/N)ATT+(N_0/N)ATC$.",
    "Ba giả định gắn với ba chi tiết khác nhau: quy định chỉ cho một nhóm (thiếu chồng lấn → positivity), biến ảnh hưởng cả chọn lựa lẫn kết quả không đo (→ ignorability), chia sẻ tài liệu/spillover (→ SUTVA).",
    "So sánh theo phương pháp <b>thực dùng</b> (as-treated) khi có người không tuân thủ sẽ phá tính ngẫu nhiên; dùng nhóm <b>được gán</b> (ITT) để giữ lợi thế.",
    "Gán ngẫu nhiên không bảo đảm 'mọi đặc điểm nền giống hệt nhau'; chỉ là cân bằng về kỳ vọng (không có khác biệt hệ thống có chủ đích).",
    "Tầng có $P(Z=1\\mid X)=0$ hoặc $1$ vi phạm positivity (không có chồng lấn) — tầng có tỷ trọng dương trong tổng thể nên không thể bỏ qua để suy rộng.",
    "Một tầng mẫu nhỏ chỉ có một phương pháp không chứng minh xác suất chọn bằng 0 trong tổng thể — đó có thể là dao động ngẫu nhiên của mẫu nhỏ."
  ],
  samples: [
    {
      id: "mau-12.1",
      title: "Mẫu 12.1 · Dạng 1 — Kết quả tiềm năng, ATE, ATT, ATC",
      source: { file: "gioihan", page: 31, text: "Giới hạn ôn thi · tr. 31" },
      stem: "<p>Bảng giả định cho biết cả hai điểm tiềm năng. $Z=1$ khi được gán phương pháp mới, $Z=0$ khi được gán phương pháp cũ; mọi người tuân thủ.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Sinh viên</th><th>Y(1)</th><th>Y(0)</th><th>Z</th></tr></thead><tbody><tr><td>A</td><td>80</td><td>70</td><td>1</td></tr><tr><td>B</td><td>76</td><td>72</td><td>0</td></tr><tr><td>C</td><td>68</td><td>70</td><td>1</td></tr><tr><td>D</td><td>84</td><td>76</td><td>0</td></tr><tr><td>E</td><td>78</td><td>72</td><td>1</td></tr></tbody></table></div>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Đây là bảng giả định dùng để minh họa, không phải dữ liệu có thể quan sát đầy đủ trong nghiên cứu thực tế. $Y(1)$ và $Y(0)$ là điểm tiềm năng dưới phương pháp mới và cũ. Dựa vào $Z$, chọn từ hai cột đã cho để điền cột điểm quan sát và cột điểm tiềm năng không quan sát được (phản thực). Cụ thể, nếu $Z=1$ thì chọn $Y(1)$ làm điểm quan sát; nếu $Z=0$ thì chọn $Y(0)$. Điểm phản thực là điểm còn lại; không cần ước lượng điểm phản thực.</p>",
          hint: [
            "Công thức quan sát: $Y=Z\\cdot Y(1)+(1-Z)\\cdot Y(0)$.",
            "Với $Z=1$: quan sát $Y(1)$, phản thực $Y(0)$. Với $Z=0$: quan sát $Y(0)$, phản thực $Y(1)$.",
            "Điền bảng: A (Z=1) 80 / 70; B (Z=0) 72 / 76; C (Z=1) 68 / 70; D (Z=0) 76 / 84; E (Z=1) 78 / 72."
          ],
          solution: "<p>Điểm quan sát là $Y=Y(Z)$: nếu $Z=1$ lấy $Y(1)$, nếu $Z=0$ lấy $Y(0)$. Điểm còn lại là phản thực (không quan sát được).</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Sinh viên</th><th>Z</th><th>Điểm quan sát Y</th><th>Điểm phản thực (không quan sát được)</th></tr></thead><tbody><tr><td>A</td><td>1</td><td>$Y(1)=80$</td><td>$Y(0)=70$</td></tr><tr><td>B</td><td>0</td><td>$Y(0)=72$</td><td>$Y(1)=76$</td></tr><tr><td>C</td><td>1</td><td>$Y(1)=68$</td><td>$Y(0)=70$</td></tr><tr><td>D</td><td>0</td><td>$Y(0)=76$</td><td>$Y(1)=84$</td></tr><tr><td>E</td><td>1</td><td>$Y(1)=78$</td><td>$Y(0)=72$</td></tr></tbody></table></div><p>Nhận xét: ở mỗi sinh viên chỉ có một trong hai kết quả tiềm năng quan sát được — đó là 'vấn đề cơ bản của suy luận nhân quả'.</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Tính tác động cá thể $Y(1)-Y(0)$ của từng sinh viên, tác động trung bình trên cả năm sinh viên (ATE), trên nhóm được gán cách mới (ATT) và nhóm được gán cách cũ (ATC). Kiểm tra ATE có bằng trung bình có trọng số của ATT và ATC, với trọng số là tỷ lệ sinh viên thuộc mỗi nhóm hay không.</p>",
          hint: [
            "$\\tau_i=Y(1)-Y(0)$: A $10$; B $4$; C $−2$; D $8$; E $6$.",
            "$ATE=\\frac{10+4-2+8+6}{5}=\\frac{26}{5}=5{,}2$; $ATT$ (A,C,E) $=\\frac{10-2+6}{3}=\\frac{14}{3}$; $ATC$ (B,D) $=\\frac{4+8}{2}=6$.",
            "Kiểm tra: $\\frac35\\cdot\\frac{14}{3}+\\frac25\\cdot6=\\frac{14}{5}+\\frac{12}{5}=\\frac{26}{5}=5{,}2$ ✓."
          ],
          solution: "<p><b>Tác động cá thể</b> $\\tau_i=Y_i(1)-Y_i(0)$:</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Sinh viên</th><th>Z</th><th>Y(1)</th><th>Y(0)</th><th>τ = Y(1) − Y(0)</th></tr></thead><tbody><tr><td>A</td><td>1</td><td>80</td><td>70</td><td>10</td></tr><tr><td>B</td><td>0</td><td>76</td><td>72</td><td>4</td></tr><tr><td>C</td><td>1</td><td>68</td><td>70</td><td>−2</td></tr><tr><td>D</td><td>0</td><td>84</td><td>76</td><td>8</td></tr><tr><td>E</td><td>1</td><td>78</td><td>72</td><td>6</td></tr></tbody></table></div><p>$$ATE=\\frac{10+4-2+8+6}{5}=\\frac{26}{5}=\\boxed{5{,}2}.$$</p><p>Nhóm $Z=1$ (A, C, E — 3 sinh viên): $$ATT=\\frac{10+(-2)+6}{3}=\\frac{14}{3}\\approx\\boxed{4{,}667}.$$</p><p>Nhóm $Z=0$ (B, D — 2 sinh viên): $$ATC=\\frac{4+8}{2}=\\boxed{6}.$$</p><p><b>Kiểm tra trọng số:</b> tỷ lệ nhóm mới $3/5$, nhóm cũ $2/5$:</p><p>$$\\frac35\\cdot\\frac{14}{3}+\\frac25\\cdot6=\\frac{14}{5}+\\frac{12}{5}=\\frac{26}{5}=5{,}2=ATE\\quad\\checkmark.$$</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Tính điểm quan sát trung bình của từng nhóm và chênh lệch mới trừ cũ. So sánh chênh lệch này với ATE ở ý b. Trong nghiên cứu thực tế, điểm tiềm năng nào của mỗi sinh viên không quan sát được?</p>",
          hint: [
            "Quan sát nhóm $Z=1$: A 80, C 68, E 78 → trung bình $226/3\\approx75{,}33$. Nhóm $Z=0$: B 72, D 76 → trung bình $74$.",
            "Chênh lệch $=226/3-74=4/3\\approx1{,}333$; ATE $=5{,}2$ — không bằng nhau.",
            "Thực tế: nhóm $Z=1$ không quan sát được $Y(0)$; nhóm $Z=0$ không quan sát được $Y(1)$."
          ],
          solution: "<p><b>Điểm quan sát trung bình:</b></p><ul><li>Nhóm $Z=1$: $\\bar Y_1=\\frac{80+68+78}{3}=\\frac{226}{3}\\approx75{,}33$.</li><li>Nhóm $Z=0$: $\\bar Y_0=\\frac{72+76}{2}=\\frac{148}{2}=74$.</li></ul><p><b>Chênh lệch quan sát:</b></p><p>$$\\bar Y_1-\\bar Y_0=\\frac{226}{3}-74=\\frac{226-222}{3}=\\frac43\\approx\\boxed{1{,}333}.$$</p><p>So với $ATE=5{,}2$: chênh lệch quan sát nhỏ hơn nhiều. Lý do: nhóm được gán mới có nền thấp hơn — $Y(0)$ trung bình của nhóm $Z=1$ là $(70+70+72)/3=70{,}67$ so với nhóm $Z=0$ là $(72+76)/2=74$, lệch $−3{,}33$; chênh lệch quan sát $=ATT+$ lệch nền $=4{,}667-3{,}333=1{,}333$. Khi gán không ngẫu nhiên, chênh lệch quan sát bị trộn bởi khác biệt nền (selection bias) chứ không bằng ATE.</p><p><b>Phản thực:</b> nhóm $Z=1$ (A, C, E) không quan sát được $Y(0)$ (điểm nếu học cách cũ); nhóm $Z=0$ (B, D) không quan sát được $Y(1)$ (điểm nếu học cách mới). Mỗi sinh viên chỉ quan sát được đúng một trong hai kết quả tiềm năng.</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Nếu ATE dương, kết luận nào vẫn có thể xảy ra?</p>",
          options: [
            "Mọi cá thể đều cải thiện đúng bằng ATE.",
            "Chênh lệch quan sát luôn đúng bằng ATE.",
            "Một số cá thể chịu tác động âm."
          ],
          answer: 2,
          why: "ATE dương là trung bình dương; tác động cá thể có thể không đồng nhất và có thể âm — chính bảng này có C với $\\tau_C=-2$ dù ATE $=5{,}2&gt;0$. Chênh lệch quan sát chỉ bằng ATE khi gán ngẫu nhiên (ở đây không).",
          notes: [
            "Sai: cá thể có tác động khác nhau (10, 4, −2, 8, 6), không ai 'đúng bằng ATE'.",
            "Sai: chênh lệch quan sát $=4/3\\ne5{,}2$; chỉ bằng ATE khi gán ngẫu nhiên.",
            "Đúng: trung bình dương vẫn có thể đi kèm cá thể bị tác động âm (C: −2)."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> <code>Y1</code>, <code>Y0</code> và <code>Z</code> là các mảng theo bảng. Kết quả sau là gì?</p><pre><code>tau = Y1-Y0\nprint(tau[Z==1].mean())</code></pre>",
          options: [
            "ATE.",
            "ATT.",
            "Chênh lệch trung bình điểm quan sát giữa hai nhóm.",
            "ATC."
          ],
          answer: 1,
          why: "<code>tau</code> $=[10,4,-2,8,6]$; <code>tau[Z==1]</code> $=[10,-2,6]$ — tác động cá thể của nhóm được gán mới ($Z=1$) → trung bình $14/3\\approx4{,}667=$ <b>ATT</b>.",
          notes: [
            "Sai: ATE lấy trung bình <code>tau.mean()</code> trên cả 5 người $=5{,}2$.",
            "Đúng: trung bình $\\tau$ trên nhóm $Z=1$ là ATT.",
            "Sai: chênh lệch điểm quan sát dùng $Y=Y(Z)$ (chỉ cột quan sát), không dùng <code>tau</code> đầy đủ.",
            "Sai: ATC lấy <code>tau[Z==0].mean()</code> $=(4+8)/2=6$."
          ]
        }
      ]
    },
    {
      id: "mau-12.2",
      title: "Mẫu 12.2 · Dạng 2 — Đánh giá ba giả định nhân quả",
      source: { file: "gioihan", page: 32, text: "Giới hạn ôn thi · tr. 32–33" },
      stem: "<p>Trường quy định sinh viên năm nhất chỉ học phương pháp mới. Ở các năm sau, sinh viên tự chọn. Động cơ học tập ảnh hưởng cả lựa chọn lẫn điểm nhưng không được ghi. Tài liệu của nhóm mới còn được chia sẻ sang nhóm cũ.</p>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Với mỗi chi tiết sau — quy định ở năm nhất, động cơ học tập không được ghi, chia sẻ tài liệu giữa hai nhóm — xác định giả định nhân quả tương ứng bị đe dọa (positivity/chồng lấn, ignorability/không nhiễu có điều kiện, hoặc SUTVA/giả định về xử lý ổn định). Giải thích vì sao chi tiết đó gây vấn đề.</p>",
          hint: [
            "Quy định năm nhất: sinh viên năm nhất luôn nhận phương pháp mới ($P(Z=1)=1$) → không có nhóm so sánh → positivity.",
            "Động cơ không ghi: ảnh hưởng cả lựa chọn ($Z$) lẫn điểm ($Y$) mà không đo → nhiễu ẩn → ignorability.",
            "Chia sẻ tài liệu: nhóm cũ được hưởng một phần can thiệp → kết quả phụ thuộc xử lý của người khác → SUTVA."
          ],
          solution: "<ul><li><b>Quy định ở năm nhất → positivity (chồng lấn) bị đe dọa.</b> Mọi sinh viên năm nhất bắt buộc học phương pháp mới: $P(Z=1\\mid\\text{năm nhất})=1$, $P(Z=0\\mid\\text{năm nhất})=0$. Không có sinh viên năm nhất nào học phương pháp cũ, nên không thể so sánh hai phương pháp trong tầng năm nhất; cần ngoại suy từ các năm khác (giả định thêm).</li><li><b>Động cơ không ghi → ignorability (không nhiễu có điều kiện) bị đe dọa.</b> Động cơ ảnh hưởng cả việc <i>tự chọn</i> phương pháp ($Z$) lẫn <i>điểm</i> ($Y$) và không được đo → không điều chỉnh được → nhiễu ẩn giữa nhóm tự chọn và kết quả.</li><li><b>Chia sẻ tài liệu → SUTVA (xử lý ổn định, không can thiệp lẫn nhau) bị đe dọa.</b> Nhóm cũ cũng được dùng tài liệu của nhóm mới → kết quả tiềm năng của nhóm cũ phụ thuộc vào việc nhóm mới được can thiệp; can thiệp bị 'rò rỉ' nên so sánh không còn tách bạch hai phiên bản xử lý.</li></ul>"
        },
        {
          label: "b", kind: "mc",
          prompt: "<p><b>Trắc nghiệm.</b> Giả sử có thể thay đổi quy định và tổ chức hai nhóm không trao đổi tài liệu. Phương án nào đồng thời xử lý ba vấn đề ở ý a và diễn giải đúng phạm vi nếu vẫn phải loại sinh viên năm nhất?</p>",
          options: [
            "Giữ quy định năm nhất, chỉ tăng số sinh viên; nếu loại năm nhất vẫn suy rộng ngay cho họ.",
            "Cho phép cả hai phương pháp, phân bổ ngẫu nhiên trong từng năm, tổ chức hai nhóm không trao đổi tài liệu; nếu buộc loại năm nhất, quần thể đích chỉ gồm sinh viên các năm sau đủ điều kiện.",
            "Chỉ đo động cơ, giữ nguyên quy định năm nhất và việc chia sẻ tài liệu; suy rộng cho mọi năm.",
            "Chỉ ngừng chia sẻ tài liệu, giữ cơ chế tự chọn và quy định năm nhất; coi mọi giả định đã thỏa mãn."
          ],
          answer: 1,
          why: "Cho phép cả hai phương pháp + phân bổ ngẫu nhiên trong từng năm xử lý positivity và ignorability; không trao đổi tài liệu xử lý SUTVA; nếu buộc loại năm nhất thì quần thể đích chỉ còn các năm sau — không suy rộng sai cho năm nhất.",
          notes: [
            "Sai: tăng cỡ mẫu không sửa được thiếu chồng lấn, tự chọn hay rò rỉ; suy rộng cho năm nhất là sai.",
            "Đúng: xử lý đủ ba giả định và nêu đúng phạm vi quần thể đích (các năm sau).",
            "Sai: chỉ đo động cơ không sửa positivity (năm nhất) và SUTVA (chia sẻ tài liệu); suy rộng mọi năm là sai.",
            "Sai: chưa xử lý tự chọn (ignorability) và năm nhất (positivity); tuyên bố 'mọi giả định đã thỏa mãn' là sai."
          ]
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Xét một tình huống khác: trong một năm học, cả hai phương pháp đều được phép và toàn bộ mẫu của năm đó gồm $5$ sinh viên, tình cờ cả $5$ chọn cùng một phương pháp. Có quan sát được cả hai phương pháp trong tầng mẫu này không? Chỉ từ kết quả đó có thể kết luận rằng một phương pháp có xác suất được chọn bằng $0$ trong tổng thể của năm học đó không? Giải thích.</p>",
          hint: [
            "Cả 5 chọn cùng một phương pháp → trong tầng mẫu này chỉ quan sát một phương pháp, không có nhóm so sánh.",
            "Mẫu nhỏ: nếu mỗi người chọn độc lập với xác suất $1/2$, xác suất cả 5 cùng một phương pháp $=2(1/2)^5=1/16$ — vẫn xảy ra bình thường.",
            "Không thể kết luận xác suất tổng thể bằng 0 từ 5 người; cần thêm dữ liệu/cơ chế phân bổ."
          ],
          solution: "<p><b>Quan sát được cả hai phương pháp?</b> Không. Cả $5$ sinh viên đều chọn cùng một phương pháp → tầng mẫu này chỉ có một nhóm, không có nhóm so sánh → trong tầng mẫu không quan sát được cả hai phương pháp.</p><p><b>Kết luận xác suất tổng thể bằng 0?</b> Không thể. Cỡ mẫu chỉ $5$: nếu mỗi sinh viên chọn độc lập với xác suất $1/2$ cho mỗi phương pháp, xác suất cả $5$ cùng chọn một phương pháp là</p><p>$$2\\cdot\\left(\\frac12\\right)^5=\\frac{1}{16}=6{,}25\\%,$$</p><p>không hiếm. Việc cả $5$ chọn cùng một phương pháp có thể là dao động ngẫu nhiên dù xác suất thật dương; từ dữ liệu này chỉ kết luận được 'không có chồng lấn <i>trong tầng mẫu</i>' và không so sánh được ở tầng đó. Muốn kết luận về positivity trong tổng thể năm học cần cỡ mẫu lớn hơn và/hoặc biết cơ chế phân bổ.</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Khi chia dữ liệu theo năm học, nhận định nào đúng về khả năng so sánh hai phương pháp và vấn đề nhiễu?</p>",
          options: [
            "Loại bỏ mọi nhiễu do động cơ.",
            "Khôi phục ngay nhóm đối chứng năm nhất.",
            "Cho phép so sánh trong từng năm có đủ hai nhóm, nhưng chưa xử lý được động cơ chưa đo."
          ],
          answer: 2,
          why: "Chia theo năm học giúp so sánh trong các năm có cả hai nhóm (giảm khác biệt theo năm), nhưng động cơ học tập vẫn chưa được đo — nhiễu ẩn trong từng năm vẫn còn; và năm nhất vẫn không có nhóm đối chứng.",
          notes: [
            "Sai: động cơ chưa đo vẫn là nhiễu ẩn trong từng năm; chia tầng không 'loại bỏ mọi nhiễu'.",
            "Sai: quy định năm nhất không đổi → năm nhất vẫn chỉ có phương pháp mới, không có nhóm đối chứng.",
            "Đúng: so sánh được trong năm có đủ hai nhóm, nhưng nhiễu do động cơ chưa đo vẫn chưa xử lý."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Xét một nghiên cứu khác với dữ liệu năm sinh viên dưới đây (mỗi hàng là một sinh viên), chưa biết cơ chế phân bổ phương pháp học. <code>nam_hoc</code> là năm học, <code>phuong_phap</code> là phương pháp học. Từ bảng đếm do lệnh cuối tạo ra, có thể kết luận gì về năm nhất?</p><pre><code>df = pd.DataFrame({\n  \"nam_hoc\": [1, 1, 2, 2, 2],\n  \"phuong_phap\": [\"mới\", \"mới\", \"mới\", \"cũ\", \"cũ\"]\n})\npd.crosstab(df[\"nam_hoc\"], df[\"phuong_phap\"])</code></pre>",
          options: [
            "Đã chứng minh SUTVA đúng.",
            "Đã chứng minh có nhiễu ẩn.",
            "Không quan sát thấy một phương pháp trong tầng đó; cần biết thêm cơ chế phân bổ để kết luận về chồng lấn trong tổng thể.",
            "Mọi cơ chế phân bổ đều vi phạm positivity."
          ],
          answer: 2,
          why: "Bảng đếm cho thấy năm 1: chỉ có 2 sinh viên, cả 2 học phương pháp mới; năm 2: 1 mới, 2 cũ. Năm 1 chỉ quan sát thấy một phương pháp — nhưng mẫu quá nhỏ ($n=2$) để kết luận xác suất chọn phương pháp cũ trong tổng thể năm 1 bằng 0; phải biết cơ chế phân bổ mới kết luận được về positivity.",
          notes: [
            "Sai: bảng đếm không kiểm chứng được SUTVA (cần thông tin về ảnh hưởng lẫn nhau).",
            "Sai: bảng đếm không chứng minh có nhiễu ẩn; cần giả định ignorability, không suy từ tần số.",
            "Đúng: chỉ thấy một phương pháp ở tầng năm 1 trong mẫu nhỏ; cần thêm cơ chế phân bổ để kết luận tổng thể.",
            "Sai: không thể kết luận 'mọi cơ chế đều vi phạm' từ một bảng đếm mẫu nhỏ."
          ]
        }
      ]
    },
    {
      id: "mau-12.3",
      title: "Mẫu 12.3 · Dạng 3 — Thiết kế thí nghiệm ngẫu nhiên",
      source: { file: "gioihan", page: 32, text: "Giới hạn ôn thi · tr. 32–33" },
      stem: "<p>Có $80$ sinh viên đủ điều kiện và đồng ý thử hai cách học trong bốn tuần. Phương án I gán $40$ người đến sớm nhất dùng cách mới, $40$ người còn lại dùng cách cũ. Phương án II bốc thăm ngẫu nhiên không hoàn lại $40$ trong $80$ mã sinh viên (mọi tập $40$ mã có xác suất như nhau) để gán cách mới, $40$ mã còn lại được gán cách cũ.</p>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Xác định đơn vị được gán phương pháp, phương pháp can thiệp và phương pháp đối chứng. Đề xuất một biến kết quả đo bằng cùng quy trình ở cả hai nhóm sau bốn tuần.</p>",
          hint: [
            "Đơn vị được gán: từng sinh viên (80 người).",
            "Can thiệp: cách học mới (4 tuần); đối chứng: cách học cũ.",
            "Kết quả: điểm một bài kiểm tra chuẩn hóa sau 4 tuần, cùng đề, cùng thang chấm, chấm mù nhóm."
          ],
          solution: "<p><b>Đơn vị được gán:</b> <b>từng sinh viên</b> (80 sinh viên; mỗi người là một đơn vị).</p><p><b>Can thiệp:</b> dùng <b>cách học mới</b> trong bốn tuần. <b>Đối chứng:</b> dùng <b>cách học cũ</b> trong cùng bốn tuần.</p><p><b>Biến kết quả:</b> điểm bài kiểm tra cuối khóa sau bốn tuần (cùng một đề, cùng thang điểm, chấm theo cùng quy trình — lý tưởng là chấm mù không biết nhóm), phản ánh mức nắm kiến thức sau bốn tuần.</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>So sánh cách xác định ai được dùng phương pháp mới trong hai phương án. Nêu một đặc điểm của sinh viên có thể liên quan đồng thời đến giờ đến và kết quả học, làm sai lệch so sánh trong phương án I.</p>",
          hint: [
            "Phương án I: 'đến sớm nhất' — không ngẫu nhiên, theo thứ tự đến; có thể liên quan đặc điểm nền.",
            "Phương án II: bốc thăm 40/80 không hoàn lại → mỗi sinh viên $P(\\text{mới})=1/2$; mọi tập 40 mã đồng xác suất → cân bằng kỳ vọng theo mọi đặc điểm nền.",
            "Đặc điểm: động cơ/kỷ luật học tập (hoặc nếp sinh hoạt, bận rộn) — người đến sớm chăm hơn → học tốt hơn."
          ],
          solution: "<p><b>Phương án I:</b> gán theo thứ tự thời gian — $40$ người <b>đến sớm nhất</b> vào nhóm mới, còn lại nhóm cũ. Đây không phải gán ngẫu nhiên mà theo một đặc điểm có thể tương quan với kết quả.</p><p><b>Phương án II:</b> bốc thăm ngẫu nhiên $40$ trong $80$ mã, không hoàn lại, mọi tập $40$ mã đồng xác suất → mỗi sinh viên có xác suất $40/80=1/2$ được dùng cách mới; cơ chế độc lập với đặc điểm của sinh viên → hai nhóm cân bằng về kỳ vọng ở mọi đặc điểm nền (đo được lẫn không đo được).</p><p><b>Đặc điểm gây nhiễu trong I:</b> ví dụ <b>động cơ / tính kỷ luật học tập</b> (hoặc giờ sinh hoạt, mức bận rộn): sinh viên chăm chỉ, có nếp dậy sớm đến sớm hơn; cùng đặc điểm đó cũng làm điểm học cao hơn → nhóm 'đến sớm nhất' vừa có nền cao hơn vừa được nhận can thiệp, nên chênh lệch quan sát bị lẫn hiệu ứng của động cơ (nhiễu).</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Theo phương án II, $5$ người được gán cách mới lại dùng cách cũ; giả sử $40$ người gán cách cũ đều tuân thủ. Lập bảng số sinh viên $2\\times2$, hàng là phương pháp được gán, cột là phương pháp thực dùng (mới/cũ), kèm tổng hàng và cột. Giải thích vì sao so sánh điểm theo phương pháp thực dùng có thể làm mất lợi thế của gán ngẫu nhiên.</p>",
          hint: [
            "Gán mới (40): thực dùng mới $40-5=35$, thực dùng cũ $5$.",
            "Gán cũ (40): thực dùng mới $0$, thực dùng cũ $40$.",
            "Tổng cột: dùng mới $35$, dùng cũ $45$. Nhóm 'dùng cũ' gồm 40 người gán cũ + 5 người không tuân thủ → nhóm bị tái trộn lẫn, mất ngẫu nhiên."
          ],
          solution: "<div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Được gán \\ Thực dùng</th><th>Mới</th><th>Cũ</th><th>Tổng hàng</th></tr></thead><tbody><tr><td><b>Gán mới</b></td><td>35</td><td>5</td><td>40</td></tr><tr><td><b>Gán cũ</b></td><td>0</td><td>40</td><td>40</td></tr><tr><td><b>Tổng cột</b></td><td>35</td><td>45</td><td>80</td></tr></tbody></table></div><p><b>Vì sao so sánh theo phương pháp thực dùng làm mất lợi thế gán ngẫu nhiên:</b> so sánh 'as-treated' lấy $35$ người dùng mới so với $45$ người dùng cũ — trong đó $45$ người gồm $40$ người gán cũ và $5$ người gán mới nhưng <b>không tuân thủ</b> (chuyển sang cách cũ). Việc một người không tuân thủ là tự chọn, có thể liên quan đến động cơ, hoàn cảnh hay phản ứng với phương pháp — đặc điểm ảnh hưởng cả kết quả. Do đó nhóm 'dùng mới' và 'dùng cũ' không còn được tạo bởi ngẫu nhiên, có thể khác biệt hệ thống về nền → nhiễu quay trở lại. Lợi thế ngẫu nhiên chỉ được bảo toàn khi so sánh theo nhóm <b>được gán</b> (intention-to-treat: $40$ gán mới so với $40$ gán cũ).</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Ngẫu nhiên hóa bảo đảm điều gì trong thiết kế này?</p>",
          options: [
            "Mọi đặc điểm nền sẽ giống hệt giữa hai nhóm.",
            "Mỗi sinh viên có xác suất được gán cách mới bằng $1/2$.",
            "Mẫu tự nguyện đại diện mọi sinh viên."
          ],
          answer: 1,
          why: "Bốc thăm $40$ trong $80$ mã không hoàn lại: mỗi sinh viên có xác suất $40/80=1/2$ vào nhóm mới. Ngẫu nhiên hóa cân bằng hai nhóm <b>về kỳ vọng</b>, không bảo đảm mọi đặc điểm nền giống hệt từng cá nhân; và không sửa được tính đại diện của mẫu tự nguyện.",
          notes: [
            "Sai: ngẫu nhiên hóa cân bằng về kỳ vọng, không làm mọi đặc điểm nền giống hệt nhau.",
            "Đúng: xác suất được gán cách mới $=40/80=1/2$ cho mỗi sinh viên.",
            "Sai: mẫu gồm người tình nguyện → không tự động đại diện cho mọi sinh viên."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> <code>ids</code> chứa $80$ mã duy nhất. Dòng nào gán đúng $40$ sinh viên vào nhóm mới theo phương án II?</p><pre><code>ids = np.arange(80)</code></pre>",
          options: [
            "<code>rng.choice(ids, size=80, replace=False)</code>",
            "<code>rng.choice(ids, size=40, replace=False)</code>",
            "<code>rng.choice(ids, size=40, replace=True)</code>",
            "<code>ids[:40]</code>"
          ],
          answer: 1,
          why: "Phương án II: bốc thăm ngẫu nhiên $40$ trong $80$ mã <b>không hoàn lại</b> → <code>rng.choice(ids, size=40, replace=False)</code>: mỗi tập $40$ mã đồng xác suất, mỗi sinh viên có xác suất $1/2$.",
          notes: [
            "Sai: size=80 lấy hết cả 80 mã (chỉ là hoán vị toàn bộ), không chia nhóm.",
            "Đúng: 40 mã ngẫu nhiên không hoàn lại.",
            "Sai: <code>replace=True</code> có thể chọn trùng mã → không 'mỗi tập 40 mã đồng xác suất', số người khác nhau bị chọn trùng.",
            "Sai: <code>ids[:40]</code> lấy 40 mã đầu theo thứ tự, không ngẫu nhiên."
          ]
        }
      ]
    }
  ],
  extras: [
    {
      id: "extra-12.1",
      title: "Luyện thêm 12.1 · Positivity theo tầng & nhiễu chưa đo khi ghép cặp (Đề 904 · Câu 19–20)",
      source: { file: "gk2", page: 15, text: "Đề mẫu 904 · Câu 19–20 · tr. 15" },
      stem: "<p>Một nghiên cứu quan sát so sánh hai phương án điều trị. Với bốn tầng theo biến nền $X$ đều có tỉ trọng dương trong tổng thể, xác suất được gán $Z=1$ như sau:</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Tầng X</th><td>1</td><td>2</td><td>3</td><td>4</td></tr></thead><tbody><tr><th>P(Z = 1 | X)</th><td>0,2</td><td>0,35</td><td>0</td><td>0,8</td></tr></tbody></table></div>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Tầng nào vi phạm positivity cho so sánh hai phương án? Tính $P(Z=0\\mid X)$ cho tầng đó.</p>",
          hint: [
            "Positivity: $0&lt;P(Z=1\\mid X)&lt;1$ cho mọi tầng có tỉ trọng dương.",
            "Tầng 3 có $P(Z=1\\mid X=3)=0$ → vi phạm.",
            "$P(Z=0\\mid X=3)=1-0=1$."
          ],
          solution: "<p>Positivity đòi hỏi mọi tầng có tỉ trọng dương đều có $0&lt;P(Z=1\\mid X)&lt;1$. Ở bảng: tầng 1 ($0{,}2$), tầng 2 ($0{,}35$), tầng 4 ($0{,}8$) đều trong khoảng $(0;1)$; riêng <b>tầng 3</b> có</p><p>$$P(Z=1\\mid X=3)=0\\quad\\Longrightarrow\\quad P(Z=0\\mid X=3)=1.$$</p><p>Vậy tầng vi phạm positivity là <b>tầng 3</b> — không có người nào trong tầng 3 nhận $Z=1$ (và mọi người tầng 3 nhận $Z=0$). $\\boxed{\\text{Tầng 3}}$</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Nêu định nghĩa positivity (chồng lấn) cho so sánh hai phương án. Vì sao tầng 3 là vấn đề ngay cả khi các tầng 1, 2, 4 đều thỏa?</p>",
          hint: [
            "Positivity: $0&lt;P(Z=1\\mid X)&lt;1$ với mọi $X$ có $P(X)&gt;0$.",
            "Tầng 3 có tỉ trọng dương trong tổng thể nhưng không có người nhận $Z=1$ → không có nhóm can thiệp để so sánh trong tầng.",
            "Không ước lượng được tác động điều trị cho tầng 3; bỏ tầng 3 sẽ thay đổi quần thể đích (không suy rộng được cho toàn bộ)."
          ],
          solution: "<p><b>Định nghĩa positivity (chồng lấn):</b> với mọi giá trị $x$ của biến nền có mặt trong tổng thể ($P(X=x)&gt;0$),</p><p>$$0&lt;P(Z=1\\mid X=x)&lt;1.$$</p><p>Nghĩa là mỗi tầng đều có người ở <b>cả hai</b> nhóm $Z=1$ và $Z=0$ → có 'đối chứng' trong cùng tầng để so sánh.</p><p><b>Vì sao tầng 3 là vấn đề:</b> tầng 3 có tỉ trọng dương trong tổng thể (có người thuộc tầng 3) nhưng $P(Z=1\\mid X=3)=0$ → <b>không ai</b> nhận $Z=1$ trong tầng 3, nên không quan sát được kết quả dưới can thiệp cho tầng 3 và không có nhóm so sánh nội tầng; không ước lượng được tác động điều trị cho tầng 3. Không thể 'bỏ qua' tầng 3 vì tầng này có tỉ trọng dương: kết luận chỉ còn áp dụng cho tầng 1, 2, 4 (thay đổi quần thể đích). Các tầng 1, 2, 4 thỏa positivity không bù được cho tầng 3.</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Một nghiên cứu khác ghép người dùng theo tuổi tài khoản; nhu cầu sử dụng trước khi đăng ký chưa được đo. Hai nhóm cân bằng tốt ở các biến đã ghép. Đánh giá nhận định: “Cân bằng tốt ở các biến đã ghép (p-value kiểm tra cân bằng lớn) chứng minh hai nhóm giống nhau về mọi yếu tố, nên mọi kết quả tiềm năng độc lập với can thiệp.” Đúng hay sai? Giải thích.</p>",
          hint: [
            "Ghép cặp/cân bằng chỉ tác động trên biến <b>đã đo</b> (tuổi tài khoản, ...).",
            "Nhu cầu sử dụng trước đăng ký chưa đo vẫn có thể ảnh hưởng cả việc nhận can thiệp lẫn kết quả.",
            "p-value lớn chỉ nói dữ liệu không phát hiện khác biệt — không 'chứng minh' hai nhóm giống nhau; vẫn cần giả định ignorability cho biến chưa đo."
          ],
          solution: "<p><b>Sai.</b> Ghép cặp theo tuổi tài khoản chỉ cân bằng <b>các biến đã đo</b> (tuổi tài khoản và các biến đưa vào ghép); nó không đảm bảo cân bằng cho biến chưa đo như <b>nhu cầu sử dụng trước khi đăng ký</b>. Biến này có thể ảnh hưởng cả việc nhận can thiệp lẫn kết quả → nhiễu ẩn còn lại. Hơn nữa, p-value kiểm tra cân bằng lớn không 'chứng minh' hai nhóm giống nhau về mọi yếu tố (không bác bỏ khác biệt chỉ là thiếu bằng chứng khác biệt, nhất là với mẫu nhỏ) — và cân bằng trên biến đo được không chứng minh được $Y(1),Y(0)$ độc lập với $Z$. Vẫn cần <b>giả định không có nhiễu còn lại</b> (ignorability) sau khi điều chỉnh các biến đã đo. $\\boxed{\\text{Sai}}$</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p><b>Trắc nghiệm (Đề 904 · Câu 20).</b> Ghép người dùng theo tuổi tài khoản; nhu cầu sử dụng trước đăng ký chưa được đo. Hai nhóm cân bằng tốt ở các biến đã ghép. Phát biểu nào đúng?</p>",
          options: [
            "p-value kiểm tra cân bằng lớn chứng minh hai nhóm giống nhau về mọi yếu tố.",
            "Đã chứng minh mọi kết quả tiềm năng độc lập với can thiệp.",
            "Ghép cặp tự biến nghiên cứu thành gán ngẫu nhiên thật.",
            "Vẫn cần giả định không có nhiễu còn lại sau điều chỉnh các biến đã đo."
          ],
          answer: 3,
          why: "Ghép cặp chỉ cân bằng biến đã đo; biến chưa đo (nhu cầu sử dụng trước đăng ký) vẫn có thể gây nhiễu. Vì vậy vẫn cần giả định ignorability: không còn nhiễu sau khi điều chỉnh các biến đã đo. Ghép cặp không phải gán ngẫu nhiên thật.",
          notes: [
            "Sai: p-value lớn không chứng minh hai nhóm giống nhau về mọi yếu tố (không bác bỏ ≠ chứng minh bằng nhau).",
            "Sai: chưa chứng minh được độc lập — biến chưa đo có thể vẫn gây nhiễu.",
            "Sai: ghép cặp là điều chỉnh quan sát, không tạo ra gán ngẫu nhiên.",
            "Đúng: cần giả định không nhiễu còn lại sau điều chỉnh biến đo được."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Cho <code>p = np.array([0.2, 0.35, 0, 0.8])</code> ứng với $X=1,2,3,4$. Lệnh nào trả về đúng tầng vi phạm positivity?</p>",
          options: [
            "<code>np.where((p <= 0) | (p >= 1))[0] + 1</code>",
            "<code>np.argmax(p) + 1</code>",
            "<code>np.where(p < 0.5)[0] + 1</code>",
            "<code>np.sum(p == 0)</code>"
          ],
          answer: 0,
          why: "Positivity vi phạm khi $P(Z=1\\mid X)\\le0$ hoặc $\\ge1$: <code>np.where((p <= 0) | (p >= 1))[0] + 1</code> tìm chỉ số (0-based) rồi cộng 1 → tầng <code>[3]</code>.",
          notes: [
            "Đúng: điều kiện $\\le0$ hoặc $\\ge1$ → tầng 3.",
            "Sai: <code>argmax</code> chỉ tìm tầng có xác suất lớn nhất (tầng 4, $0{,}8$) — không phải vi phạm.",
            "Sai: $p&lt;0{,}5$ cho tầng 1, 2, 3 — tầng 1 và 2 vẫn thỏa positivity.",
            "Sai: đếm số tầng có $p=0$ → trả về $1$ (số đếm), không phải tầng nào."
          ]
        }
      ]
    },
    {
      id: "extra-12.2",
      title: "Luyện thêm 12.2 · Nhận diện SUTVA/Confounding & chuẩn hóa tỷ lệ (Đề 904 · Bài 3; Đề 901 · Câu 19–20; Đề 905 · Câu 19)",
      source: { file: "gk2", page: 15, text: "Đề mẫu 904 · Bài 3 · tr. 15" },
      stem: "<p>Xét ba tình huống quan sát: <b>(I)</b> Giá ưu đãi ở cửa hàng A làm khách đổi từ cửa hàng B sang A. <b>(II)</b> Thử đường mới làm lưu lượng trên đường đối chứng giảm dù người ở đó không nhận can thiệp. <b>(III)</b> Ở một khu phố, cửa hàng mới dễ mở ở khu giàu và cư dân khu giàu vốn chi tiêu nhiều hơn.</p>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Với (I) và (II), giả định nhân quả nào bị vi phạm? Liên hệ với (Đề 905 · Câu 19): “Thử đường mới làm lưu lượng trên đường đối chứng giảm dù người ở đó không nhận can thiệp.”</p>",
          hint: [
            "(I): khách của B bị ảnh hưởng bởi can thiệp ở A → kết quả tiềm năng của B phụ thuộc can thiệp của A.",
            "(II): người ở đường đối chứng cũng bị thay đổi lưu lượng → ảnh hưởng lẫn nhau giữa đơn vị.",
            "Cả hai: vi phạm SUTVA (xử lý ổn định / không can thiệp lẫn nhau)."
          ],
          solution: "<p>Cả (I) và (II) vi phạm <b>SUTVA</b> (giả định về xử lý ổn định, đặc biệt là <b>không can thiệp lẫn nhau / no interference</b>): kết quả tiềm năng của một đơn vị phụ thuộc vào cách các đơn vị <i>khác</i> được xử lý.</p><ul><li><b>(I):</b> khách hàng của B đổi sang A vì ưu đãi ở A → kết quả của B (doanh thu) bị ảnh hưởng bởi việc A có can thiệp hay không; 'B không nhận can thiệp' không còn giữ được vai trò đối chứng sạch.</li><li><b>(II):</b> lưu lượng trên đường đối chứng giảm khi thử đường mới dù người ở đó không nhận can thiệp → dòng xe chuyển sang đường mới, ảnh hưởng chéo giữa các tuyến → không thỏa 'không can thiệp lẫn nhau'.</li></ul><p>Hệ quả: $Y_i(0)$ của đơn vị đối chứng phụ thuộc vào việc các đơn vị khác được can thiệp; so sánh can thiệp vs đối chứng không còn tách bạch hiệu ứng. (Đề 905 · Câu 19: tình huống (II) → đáp án là 'không ảnh hưởng giữa các đơn vị bị vi phạm' — SUTVA.)</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Với (III), biến nào là biến gây nhiễu? Giải thích vì sao nó thỏa vai trò biến gây nhiễu và vì sao 'p < 0,05' hay 'cỡ mẫu lớn' không loại bỏ được vấn đề này.</p>",
          hint: [
            "Biến gây nhiễu: thu nhập khu phố trước khi mở cửa hàng.",
            "Nó ảnh hưởng cả khả năng mở cửa hàng (Z) lẫn chi tiêu (Y).",
            "Tăng n: chỉ giảm dao động lấy mẫu, không sửa thiên lệch hệ thống; p < 0,05 chỉ nói chênh lệch quan sát khó do ngẫu nhiên."
          ],
          solution: "<p><b>Biến gây nhiễu:</b> <b>thu nhập (mức giàu có) của khu phố trước khi mở cửa hàng</b>.</p><p>Nó thỏa vai trò biến gây nhiễu vì ảnh hưởng đồng thời: (1) khả năng khu phố được mở cửa hàng mới ($Z$) — khu giàu dễ thu hút doanh nghiệp; (2) chi tiêu của cư dân ($Y$) — khu giàu vốn chi tiêu nhiều hơn. Do đó so sánh chi tiêu giữa khu có/không có cửa hàng trộn hiệu ứng cửa hàng với khác biệt thu nhập.</p><p><b>Vì sao p-value nhỏ / cỡ mẫu lớn không giải quyết:</b> kiểm định $p&lt;0,05$ chỉ cho thấy chênh lệch quan sát khó xảy ra do dao động ngẫu nhiên nếu không có khác biệt; nó <b>không</b> loại trừ thiên lệch hệ thống do biến gây nhiễu. Tăng cỡ mẫu làm SE nhỏ, p càng nhỏ nhưng <b>không</b> thu hẹp khoảng cách ước lượng so với giá trị thật — thiên lệch vẫn nguyên. Cần điều chỉnh biến gây nhiễu hoặc thiết kế (gán ngẫu nhiên) để xử lý.</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p><b>(Đề 904 · Bài 3)</b> Hai thuật toán A và B, mỗi thuật toán chạy $100$ tác vụ gồm hai loại dễ và khó. A: $20$ tác vụ dễ (thành công $85\\%$), $80$ tác vụ khó (thành công $30\\%$). B: $70$ tác vụ dễ (thành công $80\\%$), $30$ tác vụ khó (thành công $20\\%$). Tính tỷ lệ thành công chung của A trên $100$ tác vụ đã chạy; tính tỷ lệ thành công của B khi chuẩn hóa theo cơ cấu mục tiêu $60\\%$ tác vụ dễ, $40\\%$ tác vụ khó. Đánh giá nhận định: “Thuật toán có tỉ lệ thành công cao hơn trên từng loại tác vụ cũng có tỉ lệ thành công chung cao hơn trong $100$ tác vụ đã chạy.”</p>",
          hint: [
            "A chung: $20(0{,}85)+80(0{,}30)=17+24=41$ trên 100 → 41%.",
            "B chuẩn hóa 60/40: $0{,}6(0{,}80)+0{,}4(0{,}20)=0{,}48+0{,}08=0{,}56$ → 56%.",
            "B chung thực chạy: $70(0{,}8)+30(0{,}2)=56+6=62\\%$; A thắng trên từng loại (85>80, 30>20) nhưng chung A 41% < B 62% → nhận định Sai (nghịch lý Simpson)."
          ],
          solution: "<p><b>Tỷ lệ chung của A</b> trên 100 tác vụ đã chạy:</p><p>$$\\frac{20\\cdot0{,}85+80\\cdot0{,}30}{100}=\\frac{17+24}{100}=\\frac{41}{100}=\\boxed{41\\%}.$$</p><p><b>B chuẩn hóa theo cơ cấu 60% dễ / 40% khó:</b></p><p>$$0{,}60\\cdot0{,}80+0{,}40\\cdot0{,}20=0{,}48+0{,}08=0{,}56=\\boxed{56\\%}.$$</p><p><b>Nhận định:</b> Trên từng loại tác vụ, A cao hơn B: dễ $85\\%&gt;80\\%$; khó $30\\%&gt;20\\%$. Nhưng tỷ lệ chung trên 100 tác vụ đã chạy: A $=41\\%$, còn B $=\\frac{70\\cdot0{,}80+30\\cdot0{,}20}{100}=\\frac{56+6}{100}=62\\%$ → A <b>thấp hơn</b> B. Vậy nhận định <b>Sai</b> — đây là nghịch lý Simpson: A nhận nhiều tác vụ khó ($80\\%$) hơn hẳn B ($30\\%$), nên tỷ lệ chung bị kéo xuống dù A làm tốt hơn ở mỗi loại. Muốn so sánh công bằng cần chuẩn hóa theo cùng cơ cấu (A chuẩn hóa 60/40: $0{,}6\\cdot85+0{,}4\\cdot30=51+12=63\\%$ so với B $56\\%$).</p><p>$\\boxed{\\text{Sai}}$</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Từ bảng ở ý c, tỷ lệ thành công chuẩn hóa của B theo cơ cấu mục tiêu $60\\%$ tác vụ dễ, $40\\%$ tác vụ khó là:</p>",
          options: ["$62\\%$", "$56\\%$", "$63\\%$", "$41\\%$"],
          answer: 1,
          why: "B: $0{,}60\\cdot80\\%+0{,}40\\cdot20\\%=48\\%+8\\%=56\\%$. ($62\\%$ là tỷ lệ chung thực chạy của B; $63\\%$ là tỷ lệ chuẩn hóa của A; $41\\%$ là tỷ lệ chung của A.)",
          notes: [
            "Sai: 62% là tỷ lệ chung của B trên 100 tác vụ thực chạy (cơ cấu 70/30), chưa chuẩn hóa.",
            "Đúng: $0{,}6(80\\%)+0{,}4(20\\%)=56\\%$.",
            "Sai: 63% là tỷ lệ chuẩn hóa của A theo cùng cơ cấu 60/40.",
            "Sai: 41% là tỷ lệ chung của A trên 100 tác vụ thực chạy."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Biểu thức nào tính tỷ lệ thành công chuẩn hóa của B (B có $80\\%$ thành công trên tác vụ dễ và $20\\%$ trên tác vụ khó) theo cơ cấu mục tiêu $60\\%$ dễ / $40\\%$ khó?</p>",
          options: [
            "<code>0.6*0.80 + 0.4*0.20</code>",
            "<code>(70*0.80 + 30*0.20)/100</code>",
            "<code>0.2*0.80 + 0.8*0.20</code>",
            "<code>0.6*0.20 + 0.4*0.80</code>"
          ],
          answer: 0,
          why: "Chuẩn hóa = lấy tỷ lệ thành công theo từng tầng nhân với trọng số cơ cấu mục tiêu rồi cộng: $0{,}6\\times0{,}80+0{,}4\\times0{,}20=0{,}56$ (B).",
          notes: [
            "Đúng: $0{,}56$ — trọng số mục tiêu 60/40 nhân tỷ lệ B theo tầng.",
            "Sai: $(70\\cdot0{,}8+30\\cdot0{,}2)/100=0{,}62$ — tỷ lệ chung thực chạy của B (cơ cấu 70/30), chưa chuẩn hóa.",
            "Sai: $0{,}2(0{,}8)+0{,}8(0{,}2)=0{,}32$ — trọng số 20/80 (cơ cấu của A), không phải mục tiêu.",
            "Sai: $0{,}6(0{,}2)+0{,}4(0{,}8)=0{,}44$ — đảo tỷ lệ dễ/khó của B."
          ]
        }
      ]
    }
  ]
};
