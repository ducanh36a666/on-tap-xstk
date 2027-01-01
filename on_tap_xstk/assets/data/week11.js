/* Tuần 11 — Kiểm định một tham số, sai lầm và lực kiểm định */
(window.XSTK_WEEKS = window.XSTK_WEEKS || {})[11] = {
  week: 11,
  title: "Kiểm định một tham số, sai lầm & lực kiểm định",
  shortTitle: "Kiểm định & lực",
  subtitle: "Kiểm định t một trung bình, kiểm định z một tỷ lệ, sai lầm loại I/II, lực kiểm định và lựa chọn ngưỡng theo chi phí.",
  docs: [
    { kind: "slide", file: "week11", page: 4, label: "week11.pdf · tr. 4–77", note: "Kiểm định giả thuyết: một trung bình, một tỷ lệ, sai lầm và lực." },
    { kind: "gioihan", file: "gioihan", page: 28, label: "Giới hạn ôn thi · Tuần 11 (tr. 28–30)", note: "Mẫu 11.1, 11.2, 11.3 (11.2a–c sẽ điều chỉnh số liệu)." },
    { kind: "ps", file: "ps11", page: 1, label: "problem_set_11.pdf · B1–15", note: "Bài ưu tiên làm tay." }
  ],
  summary: [
    { h: "Kiểm định t một trung bình (σ chưa biết)", body: "<p>Tổng thể chuẩn, $\\sigma$ chưa biết: thống kê $t=\\dfrac{\\bar x-\\mu_0}{s/\\sqrt n}$ có phân phối Student $t$ với $df=n-1$ dưới $H_0:\\mu=\\mu_0$.</p><p>Quy tắc bác bỏ ở mức $\\alpha$ (một phía phải, $H_A:\\mu&gt;\\mu_0$): $t&gt;t_{\\alpha;n-1}$; một phía trái: $t&lt;-t_{\\alpha;n-1}$; hai phía: $|t|&gt;t_{\\alpha/2;n-1}$. Nếu $\\sigma$ đã biết, thay $t$ bằng $z$ (chuẩn hóa).</p>" },
    { h: "Kiểm định z một tỷ lệ", body: "<p>$H_0:p=p_0$; thống kê dùng <b>sai số chuẩn theo $H_0$</b>:</p><p>$$z=\\frac{\\hat p-p_0}{\\sqrt{\\dfrac{p_0(1-p_0)}{n}}}.$$</p><p>Điều kiện xấp xỉ: $np_0\\ge10$ và $n(1-p_0)\\ge10$ (hoặc theo $\\hat p$). Một phía phải bác bỏ khi $z\\ge z_\\alpha$ ($1{,}645$ ở $\\alpha=5\\%$); hai phía khi $|z|\\ge z_{\\alpha/2}$ ($1{,}96$). Số 'thành công' nhỏ nhất để bác bỏ: $k\\ge n\\left(p_0+z_\\alpha\\sqrt{p_0(1-p_0)/n}\\right)$, làm tròn lên.</p>" },
    { h: "Sai lầm loại I, loại II và lực", body: "<p><b>Sai lầm loại I</b>: bác bỏ $H_0$ khi $H_0$ đúng (xác suất $\\alpha$, 'báo động giả' khi bình thường). <b>Sai lầm loại II</b>: không bác bỏ $H_0$ khi $H_0$ sai (xác suất $\\beta$; ở đây 'bỏ sót' 1 ca lỗi). <b>Lực kiểm định</b> $=1-\\beta=P(\\text{bác bỏ }H_0\\mid H_A\\text{ đúng})$ — xác suất phát hiện hiệu ứng khi nó thực sự có.</p><p>Lực tăng khi: hiệu ứng thật lớn hơn, $n$ lớn hơn, $\\alpha$ lớn hơn (nhưng $\\alpha$ tăng → sai lầm loại I tăng), $\\sigma$ nhỏ hơn. Giữ nguyên ngưỡng (quy tắc bác bỏ) và $\\alpha$, tăng $n$ làm lực tăng.</p>" },
    { h: "Tính lực kiểm định z", body: "<p>Một phía phải, $H_0:\\mu=\\mu_0$, $\\sigma$ biết, mức $\\alpha$: bác bỏ khi $\\bar X&gt;\\mu_0+z_\\alpha\\frac{\\sigma}{\\sqrt n}$. Tại giá trị thật $\\mu_1&gt;\\mu_0$:</p><p>$$\\text{Lực}=\\Phi\\left(\\frac{\\mu_1-\\mu_0}{\\sigma/\\sqrt n}-z_\\alpha\\right).$$</p><p>Ngưỡng trung bình mẫu $=\\mu_0+z_\\alpha\\frac{\\sigma}{\\sqrt n}$; tăng $n$ gấp 4 → $SE$ giảm một nửa → lực tăng (tiến gần 1). $\\alpha$ do ngưỡng $z_\\alpha$ quyết định, không đổi khi tăng $n$.</p>" },
    { h: "Chọn ngưỡng theo chi phí", body: "<p>Với $N$ ca gồm $N_0$ ca bình thường và $N_1$ ca lỗi: số báo động giả kỳ vọng $=N_0\\cdot P(\\text{báo động}\\mid H_0)$; số bỏ sót kỳ vọng $=N_1\\cdot(1-\\text{lực})$. Tổn thất kỳ vọng $=c_{FP}\\cdot(\\text{báo động giả})+c_{FN}\\cdot(\\text{bỏ sót})$. So sánh các ngưỡng: chọn ngưỡng có tổn thất nhỏ hơn. Khi chi phí bỏ sót tăng, ngưỡng 'nhạy' hơn (lực cao, chấp nhận báo động giả nhiều) thắng thế.</p>" }
  ],
  traps: [
    "Chọn đuôi theo <b>câu hỏi đặt trước</b>: 'có vượt / lớn hơn / cao hơn' → một phía phải; 'có khác' → hai phía. Không nhìn số liệu rồi mới chọn đuôi cho có lợi.",
    "Kiểm định một tỷ lệ dùng $SE_0=\\sqrt{p_0(1-p_0)/n}$ (theo $H_0$), <b>không</b> dùng $\\sqrt{\\hat p(1-\\hat p)/n}$ (cái đó dùng cho khoảng tin cậy).",
    "Không bác bỏ $H_0$ ≠ chứng minh $H_0$ đúng; chỉ là 'chưa đủ bằng chứng'. 'Tỷ lệ thật chắc chắn bằng/nhỏ hơn 60%' là kết luận sai.",
    "Lực $=P(\\text{bác bỏ}\\mid H_A)$ không phải 'tỷ lệ báo động đúng' $=P(H_A\\mid \\text{báo động})$ (PPV), cũng không phải 'tỷ lệ phân loại đúng'.",
    "Tăng $n$ làm giảm $\\beta$ (tăng lực) mà <b>không</b> làm tăng $\\alpha$: ngưỡng bác bỏ vẫn đặt bởi $z_\\alpha$/$t_{\\alpha}$; $SE$ nhỏ đi kéo ngưỡng sát $\\mu_0$, lực tăng.",
    "Một phía vs hai phía: cùng $t$ (vd. $2{,}0$, $df=24$), một phía bác bỏ ($2{,}0&gt;1{,}711$) nhưng hai phía không ($2{,}0&lt;2{,}064$). Luôn ghi rõ đối thuyết và giá trị tới hạn tương ứng.",
    "Sai lầm loại II là 'không báo động khi có lỗi' $=$ bỏ sót; đừng nhầm với 'báo động khi bình thường' (loại I).",
    "Chi phí: bỏ sót 1 ca lỗi tốn $c_{FN}$, báo động giả tốn $c_{FP}$. Tổng $=c_{FP}\\cdot FP+c_{FN}\\cdot FN$; khi $c_{FN}$ giảm mạnh, ngưỡng ít nhạy (lực thấp hơn, báo động giả ít hơn) có thể thắng."
  ],
  samples: [
    {
      id: "mau-11.1",
      title: "Mẫu 11.1 · Dạng 1 — Kiểm định t một trung bình tổng thể",
      source: { file: "gioihan", page: 28, text: "Giới hạn ôn thi · tr. 28–29" },
      stem: "<p>Dây chuyền đặt mục tiêu thời gian trung bình không vượt $50$ giây. Mẫu ngẫu nhiên có $25$ lượt độc lập, trung bình $52$ giây, độ lệch chuẩn mẫu $5$ giây. Giả sử tổng thể chuẩn.</p>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Gọi $\\mu$ là thời gian xử lý trung bình tổng thể. Để kiểm tra dây chuyền có vượt mục tiêu $50$ giây hay không, viết giả thuyết không và đối thuyết, rồi tính thống kê kiểm định tại $\\mu=50$.</p>",
          hint: [
            "Câu hỏi 'có vượt 50' → $H_A: \\mu&gt;50$; $H_0: \\mu=50$.",
            "$\\sigma$ chưa biết, tổng thể chuẩn → $t=\\frac{\\bar x-\\mu_0}{s/\\sqrt n}$ với $df=n-1=24$.",
            "$t=\\frac{52-50}{5/\\sqrt{25}}=\\frac{2}{1}=2$."
          ],
          solution: "<p><b>Giả thuyết:</b> $\\mu$ = thời gian xử lý trung bình tổng thể. Mục tiêu 'không vượt $50$ giây'; câu hỏi 'có vượt $50$ hay không':</p><p>$$H_0: \\mu=50\\qquad\\text{vs}\\qquad H_A: \\mu&gt;50\\quad(\\text{một phía phải}).$$</p><p><b>Thống kê kiểm định:</b> $\\sigma$ chưa biết, tổng thể chuẩn, $n=25$ nhỏ → dùng $t$ với $df=n-1=24$:</p><p>$$t=\\frac{\\bar x-\\mu_0}{s/\\sqrt n}=\\frac{52-50}{5/\\sqrt{25}}=\\frac{2}{1}=\\boxed{2{,}0}.$$</p><p>Sai số chuẩn của trung bình: $SE=s/\\sqrt{25}=1$ giây.</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Dùng thống kê ở ý a để quyết định có bác bỏ giả thuyết không ở mức ý nghĩa $5\\%$ hay không. Kết luận theo câu hỏi về thời gian trung bình. Cho $t$ tới hạn một phía $1{,}711$ và hai phía $2{,}064$.</p>",
          hint: [
            "Một phía phải, $\\alpha=5\\%$, $df=24$ → bác bỏ khi $t&gt;1{,}711$.",
            "$t=2{,}0&gt;1{,}711$ → bác bỏ $H_0$.",
            "Kết luận: có bằng chứng ở mức 5% rằng thời gian trung bình vượt 50 giây."
          ],
          solution: "<p>Kiểm định một phía phải $H_A:\\mu&gt;50$ ở $\\alpha=5\\%$, $df=24$: bác bỏ $H_0$ khi $t&gt;t_{0{,}05;24}=1{,}711$.</p><p>Giá trị quan sát $t=2{,}0&gt;1{,}711$ → <b>bác bỏ $H_0$</b>. (Giá trị $p$ một phía nằm giữa $0{,}025$ và $0{,}05$, nhỏ hơn $0{,}05$.)</p><p><b>Kết luận ngữ cảnh:</b> ở mức ý nghĩa $5\\%$, dữ liệu cho đủ bằng chứng rằng thời gian xử lý trung bình của dây chuyền <b>vượt quá $50$ giây</b> — cần điều chỉnh để đạt mục tiêu.</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Nếu câu hỏi nghiên cứu được đặt trước là thời gian trung bình có <b>khác</b> $50$ giây hay không (theo cả hai hướng), hãy nêu đối thuyết và quyết định kiểm định ở mức $5\\%$. So sánh với ý b.</p>",
          hint: [
            "Khác theo cả hai hướng → $H_A:\\mu\\ne50$; bác bỏ khi $|t|&gt;t_{0{,}025;24}=2{,}064$.",
            "$|t|=2{,}0&lt;2{,}064$ → không bác bỏ $H_0$.",
            "Khác với ý b vì $\\alpha$ chia hai đuôi (mỗi đuôi 2,5%) nên tới hạn lớn hơn; $p$ hai phía nằm giữa 0,05 và 0,10."
          ],
          solution: "<p><b>Đối thuyết hai phía:</b> $H_0:\\mu=50$ vs $H_A:\\mu\\ne50$.</p><p>Bác bỏ khi $|t|&gt;t_{0{,}025;24}=2{,}064$. Ta có $|t|=2{,}0&lt;2{,}064$ → <b>không bác bỏ $H_0$</b> ở mức $5\\%$. (Giá trị $p$ hai phía nằm giữa $0{,}05$ và $0{,}10$; $\\approx0{,}057$.)</p><p><b>So sánh với ý b:</b> cùng số liệu và cùng $\\alpha=5\\%$ nhưng kết luận ngược nhau: một phía bác bỏ, hai phía không. Vì hai phía đặt $\\alpha/2=2{,}5\\%$ cho mỗi đuôi nên tới hạn lớn hơn ($2{,}064$ so với $1{,}711$) — cần bằng chứng mạnh hơn để kết luận 'có khác biệt' theo cả hai hướng. Điều này cho thấy tầm quan trọng của việc chọn đối thuyết trước khi xem số liệu.</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Vì sao cần chọn đối thuyết trước khi xem số liệu?</p>",
          options: [
            "Để xác định độ lệch chuẩn mẫu bằng $0$.",
            "Để hướng kiểm định phản ánh câu hỏi đặt ra và mức sai lầm đã chọn.",
            "Để luôn thu được $p$ nhỏ hơn."
          ],
          answer: 1,
          why: "Chọn đối thuyết (một phía/hai phía) và mức $\\alpha$ trước khi xem dữ liệu giữ cho hướng kiểm định phản ánh đúng câu hỏi nghiên cứu và kiểm soát sai lầm loại I ở mức đã định. Chọn đuôi sau khi xem số liệu sẽ thổi phồng tỷ lệ dương tính giả (p-hacking).",
          notes: [
            "Sai: độ lệch chuẩn mẫu tính từ dữ liệu ($s=5$), không phụ thuộc đối thuyết.",
            "Đúng: hướng kiểm định gắn với câu hỏi và mức sai lầm loại I đã chọn.",
            "Sai: mục đích không phải làm $p$ nhỏ; chọn đuôi để có lợi là vi phạm quy trình."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> <code>T</code> là thống kê kiểm định đã tính, dương. Trong SciPy, <code>sf</code> (survival function) trả về xác suất đuôi phải; <code>cdf</code> trả về xác suất đuôi trái. <code>dfree</code> là số bậc tự do. Lệnh nào cho giá trị $p$ của đối thuyết trung bình vượt $50$?</p><pre><code>dfree = 25-1</code></pre>",
          options: [
            "<code>norm.sf(T)/dfree</code>",
            "<code>2*t.sf(T, dfree)</code>",
            "<code>t.cdf(T, dfree)</code>",
            "<code>t.sf(T, dfree)</code>"
          ],
          answer: 3,
          why: "Đối thuyết một phía phải ($\\mu&gt;50$) → $p=P(T_{24}&gt;t_{obs})$, đuôi phải của phân phối $t$: <code>t.sf(T, dfree)</code> (= $1-$<code>cdf</code>).",
          notes: [
            "Sai: <code>norm.sf(T)</code> dùng phân phối chuẩn (sai vì $\\sigma$ chưa biết, $n=25$ nhỏ) và chia cho $dfree$ không có cơ sở.",
            "Sai: nhân 2 là giá trị $p$ <b>hai phía</b> (và <code>t.sf</code> cần tham số bậc tự do đúng cú pháp).",
            "Sai: <code>t.cdf(T, dfree)</code> $=P(T\\le t_{obs})$ — xác suất đuôi trái, là $1-p$ cho đối thuyết phải.",
            "Đúng: đuôi phải của $t_{24}$: $p=P(T_{24}&gt;T)$."
          ]
        }
      ]
    },
    {
      id: "mau-11.2",
      title: "Mẫu 11.2 · Dạng 2 — Kiểm định z một tỷ lệ",
      source: { file: "gioihan", page: 29, text: "Giới hạn ôn thi · tr. 29" },
      flags: ["Sẽ điều chỉnh số liệu khi thi"],
      stem: "<p>Nhóm thiết kế muốn biết tỷ lệ hoàn tất có vượt $60\\%$ không. Trong $200$ người lấy ngẫu nhiên, độc lập, $130$ người hoàn tất. Dùng kiểm định $z$ một phía cho tỷ lệ với giả thuyết không tại biên $p=0{,}60$.</p>",
      parts: [
        {
          label: "a", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Tính tỷ lệ mẫu. Kiểm tra điều kiện xấp xỉ và tính sai số chuẩn theo giả thuyết không.</p>",
          hint: [
            "$\\hat p=130/200=0{,}65$.",
            "Điều kiện: $n\\hat p=130\\ge10$ và $n(1-\\hat p)=70\\ge10$; theo $p_0$: $np_0=120$, $n(1-p_0)=80$ đều $\\ge10$.",
            "$SE_0=\\sqrt{p_0(1-p_0)/n}=\\sqrt{0{,}6\\cdot0{,}4/200}=\\sqrt{0{,}0012}\\approx0{,}03464$."
          ],
          solution: "<p><b>Tỷ lệ mẫu:</b> $$\\hat p=\\frac{130}{200}=\\boxed{0{,}65}.$$</p><p><b>Điều kiện xấp xỉ chuẩn:</b> $n\\hat p=130\\ge10$ và $n(1-\\hat p)=70\\ge10$ ✓ (theo $p_0$: $np_0=120$ và $n(1-p_0)=80$ cũng $\\ge10$) → dùng được xấp xỉ chuẩn.</p><p><b>Sai số chuẩn theo $H_0$:</b> vì kiểm định đặt $p=p_0=0{,}60$:</p><p>$$SE_0=\\sqrt{\\frac{p_0(1-p_0)}{n}}=\\sqrt{\\frac{0{,}60\\cdot0{,}40}{200}}=\\sqrt{0{,}0012}\\approx\\boxed{0{,}03464}.$$</p>"
        },
        {
          label: "b", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Tính thống kê $z$ cho kiểm định một phía tỷ lệ hoàn tất vượt $60\\%$. Quyết định bác bỏ hay không bác bỏ giả thuyết không và kết luận theo ngữ cảnh ở mức ý nghĩa $5\\%$, dùng ngưỡng $1{,}645$.</p>",
          hint: [
            "$H_0: p=0{,}60$ vs $H_A: p&gt;0{,}60$.",
            "$z=\\frac{\\hat p-p_0}{SE_0}=\\frac{0{,}65-0{,}60}{0{,}03464}\\approx1{,}443$.",
            "$1{,}443&lt;1{,}645$ → không bác bỏ; chưa đủ bằng chứng tỷ lệ vượt 60%."
          ],
          solution: "<p>$H_0: p=0{,}60$ vs $H_A: p&gt;0{,}60$ (một phía phải).</p><p>$$z=\\frac{\\hat p-p_0}{\\sqrt{p_0(1-p_0)/n}}=\\frac{0{,}65-0{,}60}{0{,}03464}=\\frac{0{,}05}{0{,}03464}\\approx\\boxed{1{,}443}.$$</p><p>So với ngưỡng $z_{0{,}05}=1{,}645$: $1{,}443&lt;1{,}645$ → <b>không bác bỏ $H_0$</b> ở mức $5\\%$ ($p$-giá trị $\\approx0{,}074&gt;0{,}05$).</p><p><b>Kết luận:</b> chưa đủ bằng chứng ở mức $5\\%$ để kết luận tỷ lệ hoàn tất vượt $60\\%$ (tỷ lệ mẫu $65\\%$ cao hơn $60\\%$ nhưng có thể do dao động lấy mẫu).</p>"
        },
        {
          label: "c", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Vẫn với $200$ người, tìm số hoàn tất nhỏ nhất để bác bỏ theo cùng quy tắc. Có thể dùng căn bậc hai của $48$ xấp xỉ $6{,}93$.</p>",
          hint: [
            "Bác bỏ khi $\\frac{k/200-0{,}6}{\\sqrt{0{,}0012}}\\ge1{,}645$.",
            "$k\\ge200\\left(0{,}6+1{,}645\\sqrt{0{,}0012}\\right)=120+1{,}645\\cdot200\\sqrt{0{,}0012}$.",
            "$200\\sqrt{0{,}0012}=\\sqrt{48}\\approx6{,}93$ → $120+1{,}645(6{,}93)\\approx131{,}4$ → $k=132$."
          ],
          solution: "<p>Bác bỏ $H_0$ khi</p><p>$$\\frac{k/200-0{,}60}{\\sqrt{0{,}0012}}\\ge1{,}645.$$</p><p>$$\\frac{k}{200}\\ge0{,}60+1{,}645\\sqrt{0{,}0012}\\;\\Longrightarrow\\;k\\ge200\\cdot0{,}60+1{,}645\\cdot200\\sqrt{0{,}0012}.$$</p><p>Nhận xét $200\\sqrt{0{,}0012}=\\sqrt{200^2\\cdot0{,}0012}=\\sqrt{48}\\approx6{,}93$:</p><p>$$k\\ge120+1{,}645\\times6{,}93\\approx120+11{,}40=131{,}40.$$</p><p>Số nguyên nhỏ nhất thỏa là $\\boxed{k=132}$.</p><p>Kiểm tra: $k=131$: $\\hat p=0{,}655$, $z=\\frac{0{,}055}{0{,}03464}\\approx1{,}588&lt;1{,}645$ (không bác bỏ); $k=132$: $\\hat p=0{,}66$, $z=\\frac{0{,}06}{0{,}03464}\\approx1{,}732\\ge1{,}645$ (bác bỏ).</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Nếu chưa bác bỏ, kết luận nào phù hợp?</p>",
          options: [
            "Tỷ lệ thật chắc chắn nhỏ hơn $60\\%$.",
            "Tỷ lệ thật chắc chắn bằng $60\\%$.",
            "Bằng chứng chưa đủ để kết luận tỷ lệ vượt $60\\%$."
          ],
          answer: 2,
          why: "Không bác bỏ $H_0$ chỉ có nghĩa dữ liệu không đủ mạnh để kết luận $H_A$ ($p&gt;0{,}60$); không chứng minh $H_0$ đúng và không loại trừ cả $p&lt;0{,}60$ lẫn $p=0{,}60$.",
          notes: [
            "Sai: không bác bỏ không cho biết chắc $p&lt;0{,}60$; dữ liệu còn tương thích với nhiều giá trị $\\le0{,}60$.",
            "Sai: không bác bỏ không 'chứng minh' $p=0{,}60$.",
            "Đúng: 'chưa đủ bằng chứng' — cách diễn giải đúng của việc không bác bỏ."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> <code>p_hat</code> là tỷ lệ mẫu và <code>p0</code> là tỷ lệ tại biên của giả thuyết không. Biểu thức nào tính đúng thống kê $z$ cho kiểm định ở ý b?</p><pre><code>p_hat = 130/200\np0 = 0.60</code></pre>",
          options: [
            "<code>(p_hat-p0)/np.sqrt(p0*(1-p0)/200)</code>",
            "<code>(p_hat-p0)/(p0*(1-p0))</code>",
            "<code>(p0-p_hat)/np.sqrt(p0*(1-p0)/200)</code>",
            "<code>(p_hat-p0)/np.sqrt(p_hat*(1-p_hat)/200)</code>"
          ],
          answer: 0,
          why: "Thống kê $z$ một tỷ lệ dùng sai số chuẩn theo $H_0$: $z=\\frac{\\hat p-p_0}{\\sqrt{p_0(1-p_0)/n}}$, tức <code>(p_hat-p0)/np.sqrt(p0*(1-p0)/200)</code> $\\approx1{,}443$.",
          notes: [
            "Đúng: đúng tử số $\\hat p-p_0$ và $SE_0$ theo $p_0$.",
            "Sai: thiếu căn bậc hai và thiếu chia $n$ — không phải sai số chuẩn.",
            "Sai: đảo dấu tử số ($p_0-\\hat p$) → $z$ âm, sai hướng kiểm định.",
            "Sai: dùng $SE$ theo $\\hat p$ (dùng cho khoảng tin cậy); kiểm định giả thuyết dùng $SE_0$ theo $p_0$."
          ]
        }
      ]
    },
    {
      id: "mau-11.3",
      title: "Mẫu 11.3 · Dạng 3 — Sai lầm loại I, loại II, lực & chi phí",
      source: { file: "gioihan", page: 29, text: "Giới hạn ôn thi · tr. 29–30" },
      stem: "<p>Hai ngưỡng báo động có đặc tính dưới đây. Giả thuyết không là dây chuyền bình thường.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Ngưỡng</th><th>Báo động khi bình thường</th><th>Báo động khi lỗi mức vừa</th></tr></thead><tbody><tr><td>A</td><td>5%</td><td>80%</td></tr><tr><td>B</td><td>10%</td><td>92%</td></tr></tbody></table></div>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Mô tả sai lầm loại I, loại II và xác định lực kiểm định của từng ngưỡng đối với lỗi mức vừa.</p>",
          hint: [
            "Loại I = báo động khi H0 đúng (bình thường) = cột 2: A 5%, B 10%.",
            "Loại II = không báo động khi lỗi mức vừa = $1-$ lực; lực = cột 3: A 80%, B 92%.",
            "Loại II: A 20%, B 8%."
          ],
          solution: "<p><b>Sai lầm loại I</b> ($\\alpha$): báo động khi dây chuyền <b>bình thường</b> ($H_0$ đúng) — báo động giả. Từ bảng: ngưỡng A $\\alpha=5\\%$; ngưỡng B $\\alpha=10\\%$.</p><p><b>Sai lầm loại II</b> ($\\beta$): <b>không</b> báo động khi dây chuyền <b>lỗi mức vừa</b> ($H_A$ đúng) — bỏ sót. Vì 'báo động khi lỗi' chính là lực kiểm định:</p><ul><li>Ngưỡng A: lực $=80\\%$ → $\\beta=1-0{,}80=\\boxed{20\\%}$.</li><li>Ngưỡng B: lực $=92\\%$ → $\\beta=1-0{,}92=\\boxed{8\\%}$.</li></ul><p><b>Lực kiểm định</b> đối với lỗi mức vừa: A $=80\\%$, B $=92\\%$ (xác suất phát hiện khi lỗi thật). Ngưỡng B nhạy hơn (lực cao hơn) nhưng cũng báo động giả nhiều hơn (10% so với 5%).</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Trong $1\\,000$ ca gồm $900$ ca bình thường, $100$ ca lỗi mức vừa, tính số báo động giả và số bỏ sót kỳ vọng ở mỗi ngưỡng.</p>",
          hint: [
            "Báo động giả $=900\\times P(\\text{báo động}\\mid\\text{bình thường})$.",
            "Bỏ sót $=100\\times(1-\\text{lực}) = 100\\times P(\\text{không báo động}\\mid\\text{lỗi})$.",
            "A: $900(0{,}05)=45$; $100(0{,}20)=20$. B: $900(0{,}10)=90$; $100(0{,}08)=8$."
          ],
          solution: "<p><b>Ngưỡng A:</b></p><ul><li>Báo động giả: $900\\times0{,}05=\\boxed{45}$ ca.</li><li>Bỏ sót: $100\\times(1-0{,}80)=100\\times0{,}20=\\boxed{20}$ ca.</li></ul><p><b>Ngưỡng B:</b></p><ul><li>Báo động giả: $900\\times0{,}10=\\boxed{90}$ ca.</li><li>Bỏ sót: $100\\times(1-0{,}92)=100\\times0{,}08=\\boxed{8}$ ca.</li></ul><p>(Đây là số kỳ vọng: $900\\cdot P(\\text{báo động}\\mid H_0)$ và $100\\cdot \\beta$.)</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Mỗi báo động giả tốn $1$ đơn vị, mỗi ca lỗi bị bỏ sót tốn $10$ đơn vị, các kết quả còn lại không phát sinh chi phí. Tính tổn thất kỳ vọng cho mỗi ngưỡng trên $1\\,000$ ca ở ý b và chọn ngưỡng có tổn thất nhỏ hơn. Tính lại và chọn ngưỡng nếu chi phí bỏ sót giảm còn $2$ đơn vị.</p>",
          hint: [
            "Tổn thất $=1\\cdot FP+10\\cdot FN$.",
            "A: $45+10(20)=245$; B: $90+10(8)=170$ → chọn B.",
            "Nếu chi phí bỏ sót $=2$: A $=45+2(20)=85$; B $=90+2(8)=106$ → chọn A."
          ],
          solution: "<p><b>Chi phí bỏ sót $=10$:</b></p><ul><li>A: $1\\times45+10\\times20=45+200=\\boxed{245}$ đơn vị.</li><li>B: $1\\times90+10\\times8=90+80=\\boxed{170}$ đơn vị.</li></ul><p>$170&lt;245$ → chọn <b>ngưỡng B</b> (lực cao hơn, chấp nhận báo động giả nhiều hơn để tránh bỏ sót ca lỗi đắt).</p><p><b>Chi phí bỏ sót $=2$:</b></p><ul><li>A: $45+2\\times20=45+40=\\boxed{85}$ đơn vị.</li><li>B: $90+2\\times8=90+16=\\boxed{106}$ đơn vị.</li></ul><p>$85&lt;106$ → chọn <b>ngưỡng A</b>. Khi bỏ sót rẻ hơn, ngưỡng ít nhạy (báo động giả thấp) trở nên tối ưu.</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Lực $92\\%$ có nghĩa nào?</p>",
          options: [
            "$92\\%$ mọi báo động là lỗi thật.",
            "Trong các ca lỗi mức vừa, xác suất phát hiện là $92\\%$.",
            "$92\\%$ mọi ca đều được phân loại đúng."
          ],
          answer: 1,
          why: "Lực $=P(\\text{báo động}\\mid \\text{lỗi mức vừa})$, tức trong các ca thực sự có lỗi mức vừa, xác suất ngưỡng B báo động là $92\\%$.",
          notes: [
            "Sai: '$92\\%$ báo động là lỗi thật' là PPV $=P(\\text{lỗi}\\mid\\text{báo động})$, phụ thuộc tỷ lệ lỗi nền — không phải lực.",
            "Đúng: xác suất phát hiện khi lỗi mức vừa là 92%.",
            "Sai: tỷ lệ phân loại đúng phụ thuộc cả ca bình thường và ca lỗi, không bằng lực."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Mỗi phần tử ứng với một ngưỡng theo thứ tự A, B. Đoạn mã tính gì?</p><pre><code>fp = 900*np.array([.05,.10])\nfn = 100*(1-np.array([.80,.92]))\nprint(fp+10*fn)</code></pre>",
          options: [
            "Tổn thất kỳ vọng cho từng ngưỡng khi bỏ sót tốn $10$.",
            "Lực kiểm định theo hai ngưỡng.",
            "Tổng số ca thật có lỗi.",
            "Tỷ lệ báo động sai của từng ngưỡng."
          ],
          answer: 0,
          why: "<code>fp</code> $=[45, 90]$ là số báo động giả kỳ vọng; <code>fn</code> $=[20, 8]$ là số bỏ sót kỳ vọng; <code>fp+10*fn</code> $=[245, 170]$ là tổn thất kỳ vọng mỗi ngưỡng khi mỗi ca bỏ sót tốn $10$ và mỗi báo động giả tốn $1$.",
          notes: [
            "Đúng: $[245, 170]$ — tổn thất kỳ vọng của A và B.",
            "Sai: lực là $[0{,}80, 0{,}92]$ (cột 'báo động khi lỗi'), không phải $[245,170]$.",
            "Sai: tổng số ca có lỗi là $100$, một số duy nhất.",
            "Sai: tỷ lệ báo động sai là $[5\\%, 10\\%]$ (hoặc $[45,90]$ là số đếm), không phải tổn thất."
          ]
        }
      ]
    }
  ],
  extras: [
    {
      id: "extra-11.1",
      title: "Luyện thêm 11.1 · Lực kiểm định z-test khi đổi n (Đề 901 · Bài 2; Đề 905 · Câu 18)",
      source: { file: "gk2", page: 3, text: "Đề mẫu 901 · Bài 2 · tr. 3" },
      stem: "<p>Độ bền của một loại dây có phân phối chuẩn với $\\sigma=8$ đã biết. Kiểm định $H_0:\\mu=40$ với $H_A:\\mu&gt;40$ ở mức $5\\%$ trên mẫu $16$ sợi dây, dùng $z_{0{,}95}=1{,}64$. Cho $\\Phi(1{,}36)=0{,}91$.</p>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Trung bình mẫu phải vượt giá trị nào thì bác bỏ $H_0$?</p>",
          hint: [
            "Bác bỏ khi $z=\\frac{\\bar x-\\mu_0}{\\sigma/\\sqrt n}&gt;1{,}64$.",
            "$SE=\\frac{8}{\\sqrt{16}}=2$.",
            "$\\bar x&gt;40+1{,}64\\times2=43{,}28$."
          ],
          solution: "<p>Sai số chuẩn $SE=\\frac{\\sigma}{\\sqrt n}=\\frac{8}{4}=2$. Bác bỏ $H_0$ khi</p><p>$$\\frac{\\bar x-40}{2}&gt;1{,}64\\;\\Longrightarrow\\;\\bar x&gt;40+1{,}64\\times2=\\boxed{43{,}28}.$$</p><p>Vùng bác bỏ: $\\bar x&gt;43{,}28$ (giây — đơn vị của dữ liệu).</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Giả sử thực tế $\\mu=46$. Tính lực kiểm định, đơn vị $\\%$.</p>",
          hint: [
            "Lực $=P(\\bar X&gt;43{,}28\\mid\\mu=46)$.",
            "$z=\\frac{43{,}28-46}{2}=\\frac{-2{,}72}{2}=-1{,}36$.",
            "$P(Z&gt;-1{,}36)=\\Phi(1{,}36)=0{,}91=91\\%$."
          ],
          solution: "<p>$$\\text{Lực}=P(\\bar X&gt;43{,}28\\mid\\mu=46)=P\\left(Z&gt;\\frac{43{,}28-46}{2}\\right)=P(Z&gt;-1{,}36)=\\Phi(1{,}36)=0{,}91.$$</p><p>$$\\boxed{91\\%}.$$</p><p>Diễn giải: nếu độ bền trung bình thật là $46$, quy trình kiểm định phát hiện đúng $91\\%$ số mẫu (bác bỏ $H_0$); $9\\%$ còn lại là sai lầm loại II (bỏ sót).</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Nhận định sau đúng hay sai? Giải thích: “Nếu tăng cỡ mẫu lên $64$ và giữ mức $5\\%$, lực tại $\\mu=46$ tăng mà xác suất sai lầm loại I vẫn là $5\\%$.”</p>",
          hint: [
            "Mức $5\\%$ → ngưỡng $z_{0{,}95}=1{,}64$ không đổi → sai lầm loại I vẫn 5%.",
            "$n=64$: $SE=8/8=1$; ngưỡng $\\bar x=40+1{,}64(1)=41{,}64$; $z=\\frac{41{,}64-46}{1}=-4{,}36$.",
            "Lực $=\\Phi(4{,}36)\\approx1$ (tăng từ 0,91) → nhận định Đúng."
          ],
          solution: "<p>Với $n=64$: $SE=\\frac{8}{\\sqrt{64}}=1$; ngưỡng bác bỏ $\\bar x&gt;40+1{,}64\\times1=41{,}64$.</p><p>Tại $\\mu=46$: </p><p>$$\\text{Lực}=P\\left(Z&gt;\\frac{41{,}64-46}{1}\\right)=P(Z&gt;-4{,}36)=\\Phi(4{,}36)\\approx0{,}99999\\approx1.$$</p><p>Lực tăng từ $0{,}91$ lên gần $1$ (cỡ mẫu lớn làm $SE$ nhỏ, ngưỡng sát $\\mu_0$ hơn). Trong khi đó ngưỡng $z_{0{,}95}=1{,}64$ và quy tắc bác bỏ theo mức $5\\%$ giữ nguyên, nên xác suất sai lầm loại I vẫn $5\\%$.</p><p>Nhận định <b>Đúng</b>. $\\boxed{\\text{Đúng}}$</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p><b>Trắc nghiệm (Đề 905 · Câu 18).</b> Kiểm định một phía phải $H_0:\\mu=\\mu_0$ ở mức $5\\%$, tổng thể chuẩn đã biết $\\sigma$. Với $n=16$, lực kiểm định tại $\\mu_0+5$ bằng $0{,}5$. Cho $\\Phi(0{,}41)=0{,}66$, $\\Phi(1{,}64)=0{,}95$. Đổi cỡ mẫu thành $n=25$, lực kiểm định tại $\\mu_0+5$ bằng bao nhiêu?</p>",
          options: ["$0{,}5$", "$0{,}68$", "$0{,}66$", "$0{,}34$"],
          answer: 2,
          why: "Lực $=0{,}5$ tại $n=16$ nghĩa là ngưỡng bác bỏ trùng $\\mu_0+5$: $1{,}64=\\frac{5}{\\sigma/4}\\Rightarrow\\sigma=\\frac{20}{1{,}64}\\approx12{,}2$. Với $n=25$: $\\frac{5}{\\sigma/5}=\\frac{25}{12{,}2}\\approx2{,}05$; lực $=\\Phi(2{,}05-1{,}64)=\\Phi(0{,}41)=0{,}66$.",
          notes: [
            "Sai: lực thay đổi khi cỡ mẫu tăng (SE nhỏ hơn → lực tăng); $0{,}5$ là lực ở $n=16$.",
            "Sai: $0{,}68$ không ứng với $\\Phi$ nào trong đề (có thể nhầm với giá trị khác).",
            "Đúng: lực $=\\Phi(0{,}41)=0{,}66$.",
            "Sai: $0{,}34=1-0{,}66$ là xác suất sai lầm loại II, không phải lực."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Dùng <code>from scipy.stats import norm</code>. Biểu thức nào tính lực kiểm định tại $\\mu=46$ cho kiểm định một phía phải $H_0:\\mu=40$, $\\sigma=8$, $n=16$, mức $5\\%$ ($z_{0{,}95}=1{,}64$)?</p>",
          options: [
            "<code>norm.sf(1.64 - (46-40)/(8/np.sqrt(16)))</code>",
            "<code>norm.sf(1.64)</code>",
            "<code>norm.cdf(1.64 - (46-40)/(8/np.sqrt(16)))</code>",
            "<code>norm.sf(1.64 + (46-40)/(8/np.sqrt(16)))</code>"
          ],
          answer: 0,
          why: "Lực $=P(Z&gt;z_\\alpha-\\delta)=1-\\Phi(z_\\alpha-\\delta)$ với $\\delta=\\frac{\\mu_1-\\mu_0}{\\sigma/\\sqrt n}=3$. <code>norm.sf(1.64-3)</code> $=P(Z&gt;-1.36)=\\Phi(1.36)=0.91$ ✓.",
          notes: [
            "Đúng: <code>norm.sf(z_alpha - delta)</code> $=0.91$.",
            "Sai: <code>norm.sf(1.64)</code> $=0.05$ — chỉ là mức ý nghĩa $\\alpha$, không phải lực.",
            "Sai: <code>cdf</code> cho $\\Phi(-1.36)=0.09$ — là sai lầm loại II $\\beta$, không phải lực.",
            "Sai: <code>sf(1.64+3)=sf(4.64)</code> $\\approx0$ — gần bằng 0, sai chiều dấu."
          ]
        }
      ]
    },
    {
      id: "extra-11.2",
      title: "Luyện thêm 11.2 · Kiểm định χ² độc lập & liên hệ z² cho bảng 2×2 (tự soạn theo PS11)",
      source: { file: "ps11", page: 1, text: "Tự soạn theo dạng kiểm định χ² / hai tỷ lệ · PS11" },
      stem: "<p>Một thử nghiệm ngẫu nhiên so sánh tỷ lệ hoàn tất của hai giao diện. Nhóm A (giao diện mới) có $100$ người, $60$ người hoàn tất; nhóm B (giao diện cũ) có $100$ người, $45$ người hoàn tất. Mỗi người chỉ tham gia một lần, kết quả độc lập.</p>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Lập bảng $2\\times2$ (hàng: giao diện; cột: hoàn tất / chưa), tính tỷ lệ hoàn tất mỗi nhóm và tần số kỳ vọng theo $H_0$ (không khác nhau).</p>",
          hint: [
            "$\\hat p_A=60/100=0{,}60$; $\\hat p_B=45/100=0{,}45$.",
            "$H_0$: chung một tỷ lệ → gộp $\\hat p=\\frac{60+45}{200}=\\frac{105}{200}=0{,}525$.",
            "Tần số kỳ vọng mỗi ô $=$ (tổng hàng × tổng cột)/tổng: hàng 100, cột hoàn tất 105 → $52{,}5$; cột chưa $95$ → $47{,}5$ (giống nhau cho hai hàng)."
          ],
          solution: "<p><b>Bảng:</b></p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Giao diện</th><th>Hoàn tất</th><th>Chưa</th><th>Tổng</th></tr></thead><tbody><tr><td>A (mới)</td><td>60</td><td>40</td><td>100</td></tr><tr><td>B (cũ)</td><td>45</td><td>55</td><td>100</td></tr><tr><td>Tổng</td><td>105</td><td>95</td><td>200</td></tr></tbody></table></div><p><b>Tỷ lệ hoàn tất:</b> $\\hat p_A=\\frac{60}{100}=0{,}60$ ($60\\%$); $\\hat p_B=\\frac{45}{100}=0{,}45$ ($45\\%$).</p><p><b>Tần số kỳ vọng</b> dưới $H_0$ (cùng tỷ lệ chung $\\hat p=\\frac{105}{200}=0{,}525$):</p><p>$$E=\\frac{\\text{tổng hàng}\\times\\text{tổng cột}}{\\text{tổng chung}}.$$</p><p>Các ô kỳ vọng: $100\\times105/200=52{,}5$; $100\\times95/200=47{,}5$ cho mỗi hàng:</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th></th><th>Hoàn tất</th><th>Chưa</th></tr></thead><tbody><tr><td>A</td><td>52,5</td><td>47,5</td></tr><tr><td>B</td><td>52,5</td><td>47,5</td></tr></tbody></table></div>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Tính thống kê $\\chi^2$ (không hiệu chỉnh liên tục), bậc tự do và kết luận ở mức $5\\%$. Cho $\\chi^2_{0{,}05;1}=3{,}841$.</p>",
          hint: [
            "$\\chi^2=\\sum\\frac{(O-E)^2}{E}$ trên 4 ô.",
            "Mỗi ô lệch $7{,}5$: $2\\left(\\frac{7{,}5^2}{52{,}5}+\\frac{7{,}5^2}{47{,}5}\\right)$.",
            "$7{,}5^2=56{,}25$ → $2(1{,}0714+1{,}1842)\\approx4{,}511$; $df=(2-1)(2-1)=1$; $4{,}511&gt;3{,}841$ → bác bỏ."
          ],
          solution: "<p>$$\\chi^2=\\sum_{4\\text{ ô}}\\frac{(O-E)^2}{E}=2\\left[\\frac{(60-52{,}5)^2}{52{,}5}+\\frac{(40-47{,}5)^2}{47{,}5}\\right]=2\\left[\\frac{56{,}25}{52{,}5}+\\frac{56{,}25}{47{,}5}\\right]$$</p><p>$$=2\\,(1{,}0714+1{,}1842)=2\\,(2{,}2556)\\approx\\boxed{4{,}511}.$$</p><p><b>Bậc tự do:</b> $(2-1)(2-1)=\\boxed{1}$.</p><p>So với tới hạn $\\chi^2_{0{,}05;1}=3{,}841$: $4{,}511&gt;3{,}841$ → <b>bác bỏ $H_0$</b> ở mức $5\\%$: có bằng chứng tỷ lệ hoàn tất khác nhau giữa hai giao diện (cụ thể A cao hơn B: $60\\%$ so với $45\\%$).</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Tính thống kê $z$ cho kiểm định hai tỷ lệ (không hiệu chỉnh) và kiểm tra $z^2=\\chi^2$. Từ đó nêu giá trị $p$ hai phía xấp xỉ và kiểm tra lại kết luận ở ý b.</p>",
          hint: [
            "$SE_{\\text{gộp}}=\\sqrt{\\hat p(1-\\hat p)\\left(\\frac1{n_A}+\\frac1{n_B}\\right)}$ với $\\hat p=0{,}525$.",
            "$SE=\\sqrt{0{,}525\\cdot0{,}475\\cdot0{,}02}=\\sqrt{0{,}0049875}\\approx0{,}07062$; $z=\\frac{0{,}60-0{,}45}{0{,}07062}\\approx2{,}124$.",
            "$z^2\\approx4{,}511=\\chi^2$; $p\\approx2(1-\\Phi(2{,}124))\\approx0{,}034&lt;0{,}05$."
          ],
          solution: "<p>Tỷ lệ gộp: $\\hat p=\\frac{60+45}{200}=0{,}525$; chênh lệch $\\hat p_A-\\hat p_B=0{,}60-0{,}45=0{,}15$.</p><p>$$SE_{\\text{gộp}}=\\sqrt{\\hat p(1-\\hat p)\\left(\\frac1{100}+\\frac1{100}\\right)}=\\sqrt{0{,}525\\cdot0{,}475\\cdot0{,}02}=\\sqrt{0{,}0049875}\\approx0{,}07062.$$</p><p>$$z=\\frac{0{,}15}{0{,}07062}\\approx\\boxed{2{,}124}.$$</p><p>Kiểm tra: $z^2=(2{,}124)^2\\approx\\boxed{4{,}511}=\\chi^2$ ✓ — với bảng $2\\times2$ không hiệu chỉnh, $\\chi^2=z^2$ (kiểm định $\\chi^2$ độc lập tương đương kiểm định $z$ hai phía).</p><p>Giá trị $p$ hai phía $\\approx2(1-\\Phi(2{,}124))\\approx0{,}034&lt;0{,}05$ → cùng kết luận: <b>bác bỏ $H_0$</b> ở mức $5\\%$.</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Với bảng $2\\times2$ khác có các hàng $[10, 20]$ và $[30, 40]$ (tổng chung $100$), tần số kỳ vọng của ô đầu tiên (hàng 1, cột 1) là bao nhiêu?</p>",
          options: ["$12$", "$10$", "$15$", "$20$"],
          answer: 0,
          why: "$E_{11}=\\frac{\\text{tổng hàng 1}\\times\\text{tổng cột 1}}{\\text{tổng chung}}=\\frac{30\\times40}{100}=12$.",
          notes: [
            "Đúng: $30\\times40/100=12$.",
            "Sai: $10$ là tần số quan sát $O_{11}$, không phải kỳ vọng.",
            "Sai: $15$ không ứng với công thức nào (có thể lấy trung bình $10$ và $20$).",
            "Sai: $20$ là tổng cột 2 hoặc tần số quan sát $O_{12}$."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Với <code>obs = np.array([[60,40],[45,55]])</code> và <code>from scipy.stats import chi2_contingency</code>, lệnh nào trả về cặp (thống kê $\\chi^2$, giá trị $p$) cho kiểm định độc lập không hiệu chỉnh liên tục?</p>",
          options: [
            "<code>chi2_contingency(obs, correction=False)[:2]</code>",
            "<code>chi2_contingency(obs, correction=False)[0]</code>",
            "<code>chi2_contingency(obs)[2]</code>",
            "<code>chi2_contingency(obs, correction=False)[3]</code>"
          ],
          answer: 0,
          why: "<code>chi2_contingency</code> trả về <code>(statistic, pvalue, dof, expected)</code>; cắt <code>[:2]</code> lấy đúng cặp (thống kê $\\chi^2$, $p$) $=(4{,}511;\\ 0{,}034)$ khi <code>correction=False</code> (khớp tính tay; mặc định <code>correction=True</code> áp dụng hiệu chỉnh liên tục cho bảng 2×2 nên thống kê hơi nhỏ hơn).",
          notes: [
            "Đúng: <code>[:2]</code> cho (statistic, pvalue).",
            "Sai: chỉ lấy phần tử [0] — chỉ thống kê $\\chi^2$, thiếu $p$.",
            "Sai: [2] là bậc tự do ($\\approx1$), không phải cặp (thống kê, $p$).",
            "Sai: [3] là mảng tần số kỳ vọng, không phải (thống kê, $p$)."
          ]
        }
      ]
    }
  ]
};
