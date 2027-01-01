/* Tuần 9 — Phân phối lấy mẫu và khoảng tin cậy */
(window.XSTK_WEEKS = window.XSTK_WEEKS || {})[9] = {
  week: 9,
  title: "Phân phối lấy mẫu & khoảng tin cậy",
  shortTitle: "Khoảng tin cậy",
  subtitle: "Khoảng tin cậy t cho trung bình (σ chưa biết), khoảng tin cậy xấp xỉ chuẩn cho tỷ lệ, cỡ mẫu tối thiểu và diễn giải đúng mức tin cậy.",
  docs: [
    { kind: "slide", file: "week09", page: 5, label: "week09.pdf · tr. 5–96", note: "Phân phối lấy mẫu, khoảng tin cậy cho trung bình và tỷ lệ." },
    { kind: "gioihan", file: "gioihan", page: 23, label: "Giới hạn ôn thi · Tuần 9 (tr. 23–25)", note: "Mẫu 9.1, 9.2, 9.3 (đều có nhãn sẽ điều chỉnh số liệu)." },
    { kind: "ps", file: "ps09", page: 1, label: "problem_set_09.pdf · B1–17", note: "Bài ưu tiên làm tay." }
  ],
  summary: [
    { h: "KTC cho trung bình — t khi σ chưa biết", body: "<p>Mẫu ngẫu nhiên $X_1,\\dots,X_n$ từ tổng thể <b>chuẩn</b>, $\\sigma$ chưa biết:</p><p>$$\\bar x\\pm t_{n-1,\\alpha/2}\\cdot\\frac{s}{\\sqrt n},\\qquad s=\\sqrt{\\frac{\\sum(x_i-\\bar x)^2}{n-1}}.$$</p><p>Sai số chuẩn $SE(\\bar x)=\\frac{s}{\\sqrt n}$; biên sai số $ME=t^*\\cdot SE$; độ rộng $=2\\,ME$. Khi $\\sigma$ đã biết (hoặc $n$ lớn), thay $t^*$ bằng $z^*$. $SE$ nhỏ khi $s$ nhỏ hoặc $n$ lớn; $ME$ còn tăng theo mức tin cậy ($t^*,z^*$).</p>" },
    { h: "KTC xấp xỉ chuẩn cho tỷ lệ", body: "<p>$\\hat p=\\frac{x}{n}$ (số 'thành công' / cỡ mẫu). Điều kiện xấp xỉ chuẩn: $n\\hat p\\ge10$ và $n(1-\\hat p)\\ge10$ (đề dùng ngưỡng 10).</p><p>$$SE=\\sqrt{\\frac{\\hat p(1-\\hat p)}{n}},\\qquad \\hat p\\pm z_{\\alpha/2}\\sqrt{\\frac{\\hat p(1-\\hat p)}{n}}.$$</p><p>Khoảng cho tỷ lệ 'không': $[1-U;\\ 1-L]$ — hoặc lập trực tiếp với $\\hat p'=1-\\hat p$ cho cùng kết quả (cùng $SE$). Ví dụ $z_{0{,}025}=1{,}96$ (95%), $z_{0{,}005}=2{,}576$ (99%).</p>" },
    { h: "Cỡ mẫu tối thiểu", body: "<p>Cho tỷ lệ: $ME=z^*\\sqrt{\\frac{p(1-p)}{n}}\\Rightarrow n=\\dfrac{(z^*)^2p(1-p)}{ME^2}$. Cho trung bình: $n=\\left(\\dfrac{z^*\\sigma}{ME}\\right)^2$. Chưa có $p$ dự kiến → lấy $p=0{,}5$ (cực đại $p(1-p)=0{,}25$, cỡ mẫu an toàn nhất). Tỷ lệ phản hồi dự kiến $r$: cần mời $\\lceil n/r\\rceil$ người. Luôn làm tròn <b>lên</b> (`np.ceil`).</p>" },
    { h: "Diễn giải mức tin cậy & sai số", body: "<p>Mức 95% nói về <b>quy trình</b>: lặp lại lấy mẫu nhiều lần, khoảng 95% các khoảng tạo ra chứa tham số $\\mu$ (hoặc $p$). Không nói '95% quan sát nằm trong khoảng' cũng không nói '95% khả năng tham số nằm trong khoảng này'. $SE$ phụ thuộc $n$ và $s$ (hoặc $\\hat p$); $ME$ phụ thuộc thêm mức tin cậy ($t^*$ hay $z^*$).</p>" },
    { h: "Đổi đơn vị & tính chất khoảng", body: "<p>Nhân dữ liệu với $k>0$: $\\bar x\\to k\\bar x$; $s\\to ks$; $s^2\\to k^2s^2$; $SE,ME\\to k$ lần; hai đầu mút $\\to k$ lần (với $k<0$ thì đảo thứ tự hai đầu mút). Ví dụ 1 g $=1000$ mg: phương sai $\\times10^6$, độ lệch chuẩn $\\times10^3$.</p>" }
  ],
  traps: [
    "Chọn t hay z: $\\sigma$ <b>chưa biết</b> + tổng thể chuẩn (mẫu nhỏ) → $t$ với $df=n-1$; $\\sigma$ <b>đã biết</b> → $z$. Đừng lấy $z=1{,}96$ khi đề cho $t$ tới hạn $2{,}262$.",
    "$s=\\sqrt{s^2}$ và $SE=s/\\sqrt n$: đừng quên căn bậc hai ở $n$, và phân biệt $s^2$ (phương sai) với $s$ (độ lệch chuẩn).",
    "Bảng tần số: khôi phục đủ $n=\\sum f_i$ quan sát (`np.repeat(w, f)`), dùng `ddof=1` khi ước lượng $s$ từ mẫu — mặc định `std()` của NumPy là `ddof=0`.",
    "Điều kiện xấp xỉ chuẩn cho tỷ lệ dùng số đếm $n\\hat p$ và $n(1-\\hat p)$ (không phải riêng $\\hat p$ hay $n$).",
    "Khoảng cho tỷ lệ 'không': đảo đầu mút $[1-U;\\,1-L]$ — không giữ nguyên thứ tự.",
    "Cỡ mẫu: làm tròn <b>lên</b> (ceil) để ME không vượt ngưỡng; có tỷ lệ phản hồi dự kiến $r$ thì số người cần mời $= n/r$ (không phải $n\\cdot r$).",
    "Mức tin cậy 95% không phải '95% quan sát nằm trong khoảng' hay '95% khả năng $\\mu$ nằm trong khoảng này'; nó là tỷ lệ dài hạn của các khoảng chứa tham số.",
    "Tăng mức tin cậy từ 95% lên 99% làm khoảng <b>rộng</b> hơn (cùng tâm, cùng $SE$); luôn chứa khoảng 95% cũ.",
    "Khi đổi đơn vị g → mg: $\\bar x$, $s$, $SE$, hai đầu mút nhân $1000$; phương sai nhân $10^6$ — không cộng thêm hằng số."
  ],
  samples: [
    {
      id: "mau-9.1",
      title: "Mẫu 9.1 · Dạng 1 — KTC cho trung bình khi σ chưa biết",
      source: { file: "gioihan", page: 23, text: "Giới hạn ôn thi · tr. 23" },
      flags: ["Sẽ điều chỉnh số liệu khi thi"],
      stem: "<p>Khối lượng mẫu chuột được ghi theo tần số (giả sử chọn ngẫu nhiên độc lập từ tổng thể chuẩn).</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Khối lượng (g)</th><td>20</td><td>22</td><td>24</td><td>26</td><td>28</td></tr></thead><tbody><tr><th>Số con</th><td>1</td><td>2</td><td>4</td><td>2</td><td>1</td></tr></tbody></table></div>",
      parts: [
        {
          label: "a", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Tính cỡ mẫu $n$, trung bình mẫu và phương sai mẫu (mẫu số $n-1$) từ bảng tần số khối lượng.</p>",
          hint: [
            "$n=\\sum f_i=1+2+4+2+1=10$.",
            "$\\bar x=\\dfrac{20(1)+22(2)+24(4)+26(2)+28(1)}{10}=\\dfrac{240}{10}=24$ g.",
            "$SS=\\sum f_i(x_i-\\bar x)^2=16+8+0+8+16=48$; $s^2=\\dfrac{48}{10-1}=\\dfrac{16}{3}\\approx5{,}33$ g²; $s=\\dfrac{4}{\\sqrt3}\\approx2{,}309$ g."
          ],
          solution: "<p><b>Cỡ mẫu:</b> $n=\\sum f_i=1+2+4+2+1=\\boxed{10}$ con.</p><p><b>Trung bình mẫu:</b></p><p>$$\\bar x=\\frac{\\sum x_i f_i}{n}=\\frac{20(1)+22(2)+24(4)+26(2)+28(1)}{10}=\\frac{20+44+96+52+28}{10}=\\frac{240}{10}=\\boxed{24}\\text{ g}.$$</p><p><b>Phương sai mẫu (n−1):</b></p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>x</th><td>20</td><td>22</td><td>24</td><td>26</td><td>28</td></tr></thead><tbody><tr><th>f</th><td>1</td><td>2</td><td>4</td><td>2</td><td>1</td></tr><tr><th>x − x̄</th><td>−4</td><td>−2</td><td>0</td><td>2</td><td>4</td></tr><tr><th>(x − x̄)²·f</th><td>16</td><td>8</td><td>0</td><td>8</td><td>16</td></tr></tbody></table></div><p>$$SS=16+8+0+8+16=48,\\qquad s^2=\\frac{SS}{n-1}=\\frac{48}{9}=\\boxed{\\frac{16}{3}}\\approx5{,}333\\ \\text{g}^2.$$</p><p>Độ lệch chuẩn mẫu $s=\\sqrt{\\frac{16}{3}}=\\frac{4}{\\sqrt3}\\approx2{,}309$ g.</p>"
        },
        {
          label: "b", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Chọn phân phối dùng để xác định giá trị tới hạn và lập khoảng tin cậy hai phía $95\\%$ cho trung bình khối lượng tổng thể. Cho $t$ tới hạn bằng $2{,}262$ với $9$ bậc tự do.</p>",
          hint: [
            "Tổng thể chuẩn, $\\sigma$ chưa biết, $n=10$ nhỏ → dùng phân phối $t$ với $df=n-1=9$: $t_{0{,}025;9}=2{,}262$.",
            "$SE=\\dfrac{s}{\\sqrt n}=\\dfrac{4/\\sqrt3}{\\sqrt{10}}=\\dfrac{4}{\\sqrt{30}}\\approx0{,}7303$ g.",
            "$ME=2{,}262\\times0{,}7303\\approx1{,}652$ → KTC $24\\pm1{,}652=[22{,}348;\\ 25{,}652]$ g."
          ],
          solution: "<p><b>Phân phối:</b> tổng thể chuẩn, $\\sigma$ <i>chưa biết</i> (phải ước lượng bằng $s$ từ mẫu $n=10$ nhỏ) → dùng phân phối <b>Student $t$ với $n-1=9$ bậc tự do</b>: $t_{0{,}025;9}=2{,}262$.</p><p><b>Sai số chuẩn:</b></p><p>$$SE=\\frac{s}{\\sqrt n}=\\frac{4/\\sqrt3}{\\sqrt{10}}=\\frac{4}{\\sqrt{30}}\\approx0{,}7303\\text{ g}.$$</p><p><b>Biên sai số:</b></p><p>$$ME=t^*\\cdot SE=2{,}262\\times\\frac{4}{\\sqrt{30}}\\approx2{,}262\\times0{,}7303\\approx1{,}652\\text{ g}.$$</p><p><b>Khoảng tin cậy 95%:</b></p><p>$$\\bar x\\pm ME=24\\pm1{,}652\\;\\Longrightarrow\\;\\boxed{[22{,}348;\\ 25{,}652]}\\text{ g}.$$</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Nếu chỉ đổi đơn vị sang mg, trung bình, phương sai và hai đầu mút thay đổi thế nào?</p>",
          hint: [
            "$1$ g $=1000$ mg → nhân dữ liệu với $k=1000$: $\\bar x\\to1000\\bar x$; $s^2\\to10^6s^2$; $s\\to1000s$.",
            "$\\bar x=24\\,000$ mg; $s^2=\\frac{16}{3}\\times10^6\\approx5{,}333\\times10^6$ mg²; $s\\approx2309{,}4$ mg.",
            "SE $\\approx730{,}3$ mg; ME $\\approx1651{,}9$ mg; KTC $[22\\,348;\\ 25\\,652]$ mg."
          ],
          solution: "<p>Đổi g → mg là nhân mọi quan sát với $k=1000$:</p><ul><li>Trung bình: $24\\cdot1000=\\boxed{24\\,000}$ mg.</li><li>Phương sai: $k^2=10^6$ lần → $\\frac{16}{3}\\cdot10^6\\approx\\boxed{5{,}333\\times10^6}$ mg² (=$s\\to1000s=\\frac{4000}{\\sqrt3}\\approx2309{,}4$ mg).</li><li>$SE\\to1000\\,SE\\approx730{,}3$ mg; $ME\\to1000\\,ME\\approx1651{,}9$ mg.</li><li>Hai đầu mút: $[22\\,348;\\ 25\\,652]$ mg (nhân $1000$ giữ nguyên thứ tự).</li></ul><p>Lưu ý: $t^*$ và mức tin cậy không đổi; phương sai đổi theo $k^2$, còn trung bình/độ lệch chuẩn/đầu mút đổi theo $k$.</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Khoảng vừa lập mô tả đại lượng nào?</p>",
          options: [
            "Khối lượng của con chuột tiếp theo với xác suất $95\\%$.",
            "Trung bình khối lượng tổng thể.",
            "Khoảng chứa đúng $95\\%$ số chuột."
          ],
          answer: 1,
          why: "Khoảng tin cậy $\\bar x\\pm t^*s/\\sqrt n$ ước lượng <b>trung bình tổng thể $\\mu$</b>, không phải một quan sát hay tỷ lệ cá thể. '95%' nói về tỷ lệ dài hạn các khoảng do quy trình tạo ra chứa $\\mu$, không nói 95% con chuột có khối lượng trong khoảng.",
          notes: [
            "Sai: khoảng cho một quan sát (khoảng dự đoán) rộng hơn nhiều và dùng $s$ không chia $\\sqrt n$.",
            "Đúng: khoảng tin cậy cho trung bình tổng thể $\\mu$.",
            "Sai: đây là khoảng cho tham số trung bình, không phải khoảng chứa 95% cá thể."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> <code>w</code> chứa khối lượng, <code>f</code> chứa tần số. Chọn công thức lấy sai số chuẩn ước lượng từ mẫu đã khôi phục.</p><pre><code>x = np.repeat(w, f)</code></pre>",
          options: [
            "<code>x.std(ddof=0)/x.size</code>",
            "<code>x.std(ddof=1)/np.sqrt(x.size)</code>",
            "<code>w.std(ddof=1)/np.sqrt(w.size)</code>",
            "<code>x.var(ddof=1)/x.size</code>"
          ],
          answer: 1,
          why: "Sai số chuẩn $SE=\\frac{s}{\\sqrt n}$ với $n=10$ quan sát đã khôi phục trong <code>x</code> và $s$ dùng mẫu số $n-1$: <code>x.std(ddof=1)/np.sqrt(x.size)</code> $=\\frac{4/\\sqrt3}{\\sqrt{10}}\\approx0{,}7303$.",
          notes: [
            "Sai: chia cho $n$ thay vì $\\sqrt n$ và <code>ddof=0</code> (mẫu số $n$) là độ lệch chuẩn tổng thể, không phải $s$.",
            "Đúng: $s/\\sqrt n$ với <code>ddof=1</code> trên mẫu đã khôi phục.",
            "Sai: <code>w</code> chỉ có 5 giá trị khối lượng khác nhau — bỏ mất tần số, cỡ mẫu sai ($\\sqrt5$ thay vì $\\sqrt{10}$).",
            "Sai: <code>var/n</code> là $s^2/n$, thiếu căn bậc hai — đó là phương sai của trung bình mẫu, không phải sai số chuẩn."
          ]
        }
      ]
    },
    {
      id: "mau-9.2",
      title: "Mẫu 9.2 · Dạng 2 — KTC cho tỷ lệ & cỡ mẫu",
      source: { file: "gioihan", page: 23, text: "Giới hạn ôn thi · tr. 23–24" },
      flags: ["Sẽ điều chỉnh số liệu khi thi"],
      stem: "<p>Một mẫu ngẫu nhiên đơn từ tổng thể rất lớn có bảng trả lời sau.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Kết quả</th><th>Có</th><th>Không</th><th>Tổng</th></tr></thead><tbody><tr><th>Đợt khảo sát</th><td>135</td><td>365</td><td>500</td></tr></tbody></table></div>",
      parts: [
        {
          label: "a", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Kiểm tra điều kiện xấp xỉ và lập khoảng tin cậy $95\\%$ cho tỷ lệ trả lời có, dùng $z=1{,}96$.</p>",
          hint: [
            "$\\hat p=\\frac{135}{500}=0{,}27$; $n\\hat p=135\\ge10$; $n(1-\\hat p)=365\\ge10$ → đủ điều kiện xấp xỉ chuẩn.",
            "$SE=\\sqrt{\\frac{0{,}27\\cdot0{,}73}{500}}=\\sqrt{0{,}0003942}\\approx0{,}01985$.",
            "$ME=1{,}96\\times0{,}01985\\approx0{,}0389$ → KTC $0{,}27\\pm0{,}0389=[0{,}2311;\\ 0{,}3089]$."
          ],
          solution: "<p><b>Tỷ lệ mẫu:</b> $\\hat p=\\frac{135}{500}=\\boxed{0{,}27}$.</p><p><b>Điều kiện xấp xỉ chuẩn:</b> $n\\hat p=135\\ge10$ và $n(1-\\hat p)=365\\ge10$ → thỏa, dùng được khoảng xấp xỉ chuẩn (Wald).</p><p><b>Sai số chuẩn:</b></p><p>$$SE=\\sqrt{\\frac{\\hat p(1-\\hat p)}{n}}=\\sqrt{\\frac{0{,}27\\cdot0{,}73}{500}}=\\sqrt{0{,}0003942}\\approx0{,}01985.$$</p><p><b>Biên sai số:</b> $ME=1{,}96\\times0{,}01985\\approx0{,}0389$.</p><p><b>Khoảng tin cậy 95%:</b></p><p>$$0{,}27\\pm0{,}0389\\;\\Longrightarrow\\;\\boxed{[0{,}2311;\\ 0{,}3089]}\\quad(\\text{khoảng }23{,}1\\%\\text{ đến }30{,}9\\%).$$</p>"
        },
        {
          label: "b", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Dùng khoảng tin cậy của tỷ lệ trả lời có ở ý a để suy ra khoảng tin cậy cho tỷ lệ trả lời không. Kiểm tra bằng cách lập khoảng trực tiếp từ số người trả lời không.</p>",
          hint: [
            "Nếu $p\\in[L;U]$ thì $1-p\\in[1-U;\\ 1-L]$ (đảo đầu mút).",
            "$[1-0{,}3089;\\ 1-0{,}2311]=[0{,}6911;\\ 0{,}7689]$.",
            "Trực tiếp: $\\hat p'=365/500=0{,}73$, cùng $SE\\approx0{,}01985$, $ME\\approx0{,}0389$ → $0{,}73\\pm0{,}0389=[0{,}6911;\\ 0{,}7689]$ ✓."
          ],
          solution: "<p><b>Suy ra:</b> $p_{\\text{không}}=1-p_{\\text{có}}$ nên nếu $p_{\\text{có}}\\in[0{,}2311;\\ 0{,}3089]$ thì</p><p>$$p_{\\text{không}}\\in[1-0{,}3089;\\ 1-0{,}2311]=\\boxed{[0{,}6911;\\ 0{,}7689]}.$$</p><p>(Đầu mút đảo nhau: cận dưới của 'không' là $1-$ cận <i>trên</i> của 'có'.)</p><p><b>Lập trực tiếp:</b> $\\hat p'=\\frac{365}{500}=0{,}73$, $\\hat p'(1-\\hat p')=0{,}73\\cdot0{,}27=0{,}1971$ — cùng tích như ý a nên $SE\\approx0{,}01985$, $ME=1{,}96\\times0{,}01985\\approx0{,}0389$:</p><p>$$0{,}73\\pm0{,}0389=[0{,}6911;\\ 0{,}7689]\\quad\\checkmark\\ \\text{khớp với khoảng suy ra.}$$</p>"
        },
        {
          label: "c", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Dùng tỷ lệ mẫu ở ý a làm tỷ lệ dự kiến, tính cỡ mẫu tối thiểu để biên sai số của khoảng tin cậy xấp xỉ chuẩn $95\\%$ không quá $0{,}03$. Có thể giữ biểu thức làm tròn lên.</p>",
          hint: [
            "$ME=z\\sqrt{\\frac{p(1-p)}{n}}\\Rightarrow n=\\frac{z^2p(1-p)}{ME^2}$.",
            "$n=\\frac{1{,}96^2\\cdot0{,}27\\cdot0{,}73}{0{,}03^2}=\\frac{3{,}8416\\cdot0{,}1971}{0{,}0009}\\approx841{,}3$.",
            "Làm tròn <b>lên</b>: $n=842$."
          ],
          solution: "<p>Với $p=0{,}27$ (tỷ lệ mẫu làm dự kiến), $z=1{,}96$, $ME\\le0{,}03$:</p><p>$$n=\\frac{z^2\\,p(1-p)}{ME^2}=\\frac{1{,}96^2\\cdot0{,}27\\cdot0{,}73}{0{,}03^2}=\\frac{3{,}8416\\times0{,}1971}{0{,}0009}=\\frac{0{,}75718}{0{,}0009}\\approx841{,}31.$$</p><p>Phải làm tròn <b>lên</b> để $ME$ không vượt $0{,}03$:</p><p>$$\\boxed{n=842\\text{ người}}.$$</p><p>(Với $n=841$, $ME\\approx0{,}03001>0{,}03$ — thiếu một chút; $n=842$ cho $ME\\approx0{,}02999\\le0{,}03$.)</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Nếu 500 người thực ra <b>tự nguyện</b> tham gia, vấn đề nào xuất hiện?</p>",
          options: [
            "Tỷ lệ mẫu không còn tính được.",
            "Công thức biên sai số không lượng hóa được sai lệch tự chọn.",
            "Chắc chắn tỷ lệ bị phóng đại."
          ],
          answer: 1,
          why: "Mẫu tự nguyện (voluntary response) có thể bị thiên lệch chọn mẫu: người quan tâm chủ đề dễ trả lời hơn. Công thức $z\\sqrt{\\hat p(1-\\hat p)/n}$ chỉ đo dao động lấy mẫu ngẫu nhiên, không đo được sai lệch hệ thống do tự chọn; chiều và độ lớn của thiên lệch không xác định trước.",
          notes: [
            "Sai: $\\hat p=135/500$ vẫn tính được như thường.",
            "Đúng: biên sai số không bao gồm sai lệch tự chọn; khoảng tin cậy không còn đáng tin.",
            "Sai: không thể khẳng định chiều — tự chọn có thể làm tăng hoặc giảm tỷ lệ tùy chủ đề."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Tại sao lệnh dưới dùng <code>ceil</code>?</p><pre><code>n = np.ceil(1.96**2*0.27*0.73/0.03**2)</code></pre>",
          options: [
            "Để cỡ mẫu nguyên đạt yêu cầu biên sai số tối đa theo tỷ lệ dự kiến.",
            "Để đạt đúng độ phủ $100\\%$.",
            "Để tỷ lệ tổng thể thành số nguyên.",
            "Để thay giá trị tới hạn bằng $2$."
          ],
          answer: 0,
          why: "Cỡ mẫu phải là số nguyên; giá trị tính ra $841{,}31$ — làm tròn <b>lên</b> ($842$) là số nguyên nhỏ nhất vẫn bảo đảm $ME\\le0{,}03$ với $p=0{,}27$, $z=1{,}96$. Làm tròn xuống ($841$) sẽ làm $ME>0{,}03$.",
          notes: [
            "Đúng: <code>ceil</code> đảm bảo $n$ nguyên và $ME$ không vượt ngưỡng.",
            "Sai: độ phủ do mức tin cậy $95\\%$ quyết định, không phải phép làm tròn.",
            "Sai: tỷ lệ tổng thể không cần là số nguyên; $p=0{,}27$ chỉ là dự kiến.",
            "Sai: $1{,}96$ không đổi; <code>ceil</code> chỉ làm tròn cỡ mẫu."
          ]
        }
      ]
    },
    {
      id: "mau-9.3",
      title: "Mẫu 9.3 · Dạng 3 — So sánh SE, ME, độ rộng & cỡ mẫu",
      source: { file: "gioihan", page: 24, text: "Giới hạn ôn thi · tr. 24–25" },
      flags: ["Sẽ điều chỉnh số liệu khi thi"],
      stem: "<p>Ba nhóm lấy mẫu ngẫu nhiên đơn từ cùng một tổng thể rất lớn (bỏ qua hiệu chỉnh tổng thể hữu hạn). Cả ba đều quan sát tỷ lệ mẫu bằng $0{,}25$ và lập khoảng tin cậy hai phía cho tỷ lệ tổng thể bằng phương pháp xấp xỉ chuẩn, dùng sai số chuẩn ước lượng từ tỷ lệ mẫu.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Nhóm</th><th>Cỡ mẫu</th><th>Mức tin cậy</th><th>Giá trị tới hạn</th></tr></thead><tbody><tr><td>A</td><td>400</td><td>95%</td><td>1,96</td></tr><tr><td>B</td><td>1600</td><td>95%</td><td>1,96</td></tr><tr><td>C</td><td>1600</td><td>99%</td><td>2,576</td></tr></tbody></table></div>",
      parts: [
        {
          label: "a", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Tính sai số chuẩn ước lượng của tỷ lệ mẫu và biên sai số của khoảng tin cậy cho từng nhóm A, B, C. Trong hai đại lượng đó, đại lượng nào phụ thuộc vào mức tin cậy khi cỡ mẫu và tỷ lệ mẫu giữ nguyên?</p>",
          hint: [
            "$SE=\\sqrt{\\frac{0{,}25\\cdot0{,}75}{n}}=\\sqrt{\\frac{0{,}1875}{n}}$ → A: $\\frac{\\sqrt{0{,}1875}}{20}\\approx0{,}02165$; B, C: $\\approx0{,}010825$.",
            "$ME=z\\cdot SE$: A $1{,}96(0{,}02165)\\approx0{,}04244$; B $1{,}96(0{,}010825)\\approx0{,}02122$; C $2{,}576(0{,}010825)\\approx0{,}02789$.",
            "$SE$ chỉ phụ thuộc $n,\\hat p$; $ME=z\\cdot SE$ phụ thuộc thêm mức tin cậy (qua $z$)."
          ],
          solution: "<p>Với mọi nhóm $\\hat p=0{,}25$ → $\\hat p(1-\\hat p)=0{,}25\\cdot0{,}75=0{,}1875$; $SE=\\sqrt{0{,}1875/n}$; $\\sqrt{0{,}1875}\\approx0{,}43301$:</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Nhóm</th><th>n</th><th>z</th><th>SE</th><th>ME = z·SE</th></tr></thead><tbody><tr><td>A</td><td>400</td><td>1,96</td><td>$\\frac{0{,}43301}{20}\\approx0{,}02165$</td><td>$1{,}96\\times0{,}02165\\approx0{,}04244$</td></tr><tr><td>B</td><td>1600</td><td>1,96</td><td>$\\frac{0{,}43301}{40}\\approx0{,}01083$</td><td>$1{,}96\\times0{,}01083\\approx0{,}02122$</td></tr><tr><td>C</td><td>1600</td><td>2,576</td><td>$\\approx0{,}01083$</td><td>$2{,}576\\times0{,}01083\\approx0{,}02789$</td></tr></tbody></table></div><p><b>Đại lượng phụ thuộc mức tin cậy:</b> khi $n$ và $\\hat p$ giữ nguyên, $SE=\\sqrt{\\hat p(1-\\hat p)/n}$ <b>không đổi</b>; còn $ME=z^*\\cdot SE$ phụ thuộc mức tin cậy qua $z^*$ (so sánh B và C: cùng $SE\\approx0{,}01083$ nhưng $ME$ C $=0{,}02789>$ $ME$ B $=0{,}02122$).</p>"
        },
        {
          label: "b", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Tính tỷ số độ rộng toàn khoảng của B so với A và của C so với B. Giải thích mỗi phép so sánh làm rõ ảnh hưởng của yếu tố nào (cỡ mẫu hay mức tin cậy).</p>",
          hint: [
            "Độ rộng $=2\\,ME$ nên tỷ số độ rộng $=$ tỷ số $ME$.",
            "B/A: $\\frac{ME_B}{ME_A}=\\frac{SE_B}{SE_A}=\\frac{1/\\sqrt{1600}}{1/\\sqrt{400}}=\\frac{20}{40}=\\frac12$ (cùng $z=1{,}96$).",
            "C/B: $\\frac{ME_C}{ME_B}=\\frac{2{,}576}{1{,}96}=\\frac{46}{35}\\approx1{,}314$ (cùng $n$, cùng $SE$)."
          ],
          solution: "<p>Độ rộng toàn khoảng $W=2\\,ME$ (hệ số 2 chung nên tỷ số $W$ bằng tỷ số $ME$).</p><p><b>B so với A (cùng mức 95%, cùng $\\hat p$, $n$ gấp 4):</b></p><p>$$\\frac{W_B}{W_A}=\\frac{ME_B}{ME_A}=\\frac{SE_B}{SE_A}=\\frac{\\sqrt{0{,}1875/1600}}{\\sqrt{0{,}1875/400}}=\\sqrt{\\frac{400}{1600}}=\\sqrt{\\frac14}=\\boxed{\\frac12}.$$</p><p>Khoảng của B hẹp đúng một nửa A: tăng cỡ mẫu gấp 4 làm độ rộng giảm còn $1/\\sqrt4=1/2$ — <b>ảnh hưởng của cỡ mẫu</b> (mức tin cậy không đổi).</p><p><b>C so với B (cùng $n=1600$, cùng $\\hat p$, mức 99% so với 95%):</b></p><p>$$\\frac{W_C}{W_B}=\\frac{ME_C}{ME_B}=\\frac{2{,}576\\cdot SE}{1{,}96\\cdot SE}=\\frac{2{,}576}{1{,}96}=\\frac{46}{35}\\approx\\boxed{1{,}314}.$$</p><p>Khoảng của C rộng hơn B khoảng $31{,}4\\%$: $SE$ như nhau nhưng $z$ lớn hơn để đạt độ tin cậy 99% — <b>ảnh hưởng của mức tin cậy</b>.</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Một nhóm khác dùng cùng phương pháp, mức tin cậy $95\\%$ và tỷ lệ mẫu $0{,}25$, nhưng biên sai số bằng một phần ba biên sai số của A. Suy ra cỡ mẫu của nhóm đó.</p>",
          hint: [
            "Cùng $\\hat p$, cùng $z=1{,}96$ → $ME\\propto\\frac{1}{\\sqrt n}$.",
            "$ME=\\frac13 ME_A\\iff\\frac{1}{\\sqrt n}=\\frac13\\cdot\\frac{1}{\\sqrt{400}}\\iff\\sqrt n=3\\cdot20=60$.",
            "$n=60^2=3600$."
          ],
          solution: "<p>$ME=z\\sqrt{\\hat p(1-\\hat p)/n}\\propto1/\\sqrt n$. Cùng $\\hat p$ và $z$:</p><p>$$ME_{\\text{mới}}=\\frac13 ME_A\\iff\\frac{1}{\\sqrt{n}}=\\frac13\\cdot\\frac{1}{\\sqrt{400}}=\\frac{1}{60}\\iff\\sqrt n=60.$$</p><p>$$\\boxed{n=3600}.$$</p><p>(Kiểm tra: $SE_{\\text{mới}}=\\sqrt{0{,}1875/3600}=\\frac{0{,}43301}{60}\\approx0{,}007217$; $ME=1{,}96\\times0{,}007217\\approx0{,}01414=ME_A/3$ ✓ — giảm biên sai số 3 lần cần tăng cỡ mẫu $3^2=9$ lần.)</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Qua nhiều mẫu ngẫu nhiên, mức $95\\%$ nói về điều gì?</p>",
          options: [
            "Tỷ lệ dài hạn các khoảng do quy trình tạo ra chứa tham số.",
            "$95\\%$ người có tỷ lệ riêng nằm trong khoảng.",
            "Mọi khoảng tạo được đều chứa tỷ lệ tổng thể."
          ],
          answer: 0,
          why: "Định nghĩa tần suất: nếu lặp lại quy trình lấy mẫu và lập khoảng nhiều lần, xấp xỉ 95% các khoảng tạo ra sẽ chứa tham số $p$ (tỷ lệ tổng thể). Một khoảng cụ thể thì hoặc chứa hoặc không — không phải 'chắc chắn chứa'.",
          notes: [
            "Đúng: tỷ lệ dài hạn của các khoảng chứa tham số (quy trình).",
            "Sai: khoảng tin cậy cho tham số tổng thể, không phải khoảng chứa 95% cá thể hay tỷ lệ riêng của từng người.",
            "Sai: mỗi khoảng riêng có thể không chứa tham số; định nghĩa là về tỷ lệ dài hạn."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Dòng sau trả về gì theo thứ tự A, B, C?</p><pre><code>n = np.array([400,1600,1600])\nz = np.array([1.96,1.96,2.576])\nprint(z*np.sqrt(0.25*0.75/n))</code></pre>",
          options: [
            "Ba biên sai số.",
            "Ba độ rộng toàn khoảng.",
            "Ba phương sai tổng thể.",
            "Ba tỷ lệ mẫu."
          ],
          answer: 0,
          why: "<code>np.sqrt(0.25*0.75/n)</code> là ba sai số chuẩn $SE_A,SE_B,SE_C$; nhân với <code>z</code> tương ứng cho $z^*\\cdot SE=ME$ — ba biên sai số $(\\approx0{,}0424;\\ 0{,}0212;\\ 0{,}0279)$.",
          notes: [
            "Đúng: <code>z*SE</code> là biên sai số (nửa độ rộng).",
            "Sai: độ rộng toàn khoảng phải nhân thêm 2.",
            "Sai: phương sai tổng thể ước lượng là $\\hat p(1-\\hat p)=0{,}1875$ (cùng cho cả ba), không phụ thuộc $n$ hay $z$.",
            "Sai: tỷ lệ mẫu cả ba đều $0{,}25$."
          ]
        }
      ]
    }
  ],
  extras: [
    {
      id: "extra-9.1",
      title: "Luyện thêm 9.1 · Đọc ngược khoảng tin cậy: tìm σ, x̄, z và KTC 99% (Đề 904 · Bài 2)",
      source: { file: "gk2", page: 15, text: "Đề mẫu 904 · Bài 2 · tr. 15" },
      stem: "<p>Một báo cáo chỉ ghi: “Từ mẫu ngẫu nhiên $64$ sinh viên, khoảng tin cậy $z$ $95\\%$ cho thời gian tự học trung bình $\\mu$ là $[24{,}02;\\ 25{,}98]$ (giờ mỗi tháng)”. Khoảng này dùng hệ số $1{,}96$ và $\\sigma$ đã biết.</p>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Tính $\\sigma$ đã dùng trong báo cáo (giờ).</p>",
          hint: [
            "Tâm khoảng: $\\bar x=\\frac{24{,}02+25{,}98}{2}=25$; biên sai số $ME=\\frac{25{,}98-24{,}02}{2}=0{,}98$.",
            "$ME=1{,}96\\cdot\\frac{\\sigma}{\\sqrt{64}}=1{,}96\\cdot\\frac{\\sigma}{8}$.",
            "$\\sigma=\\frac{0{,}98\\cdot8}{1{,}96}=4$."
          ],
          solution: "<p>Từ khoảng $[24{,}02;\\ 25{,}98]$:</p><p>$$\\bar x=\\frac{24{,}02+25{,}98}{2}=25{,}00,\\qquad ME=\\frac{25{,}98-24{,}02}{2}=0{,}98.$$</p><p>Với $n=64$: $\\sqrt{64}=8$ và $ME=z\\cdot\\frac{\\sigma}{\\sqrt n}$:</p><p>$$0{,}98=1{,}96\\cdot\\frac{\\sigma}{8}\\;\\Longrightarrow\\;\\sigma=\\frac{0{,}98\\times8}{1{,}96}=\\frac{7{,}84}{1{,}96}=\\boxed{4}\\text{ giờ}.$$</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Dùng cùng mẫu để kiểm định $H_0:\\mu=25{,}75$. Tính thống kê $z$.</p>",
          hint: [
            "$SE=\\frac{\\sigma}{\\sqrt n}=\\frac{4}{8}=0{,}5$.",
            "$z=\\frac{\\bar x-\\mu_0}{SE}=\\frac{25-25{,}75}{0{,}5}$.",
            "$z=-1{,}5$."
          ],
          solution: "<p>$\\bar x=25$ (tâm khoảng ở ý a), $\\sigma=4$, $n=64$ → $SE=\\frac{4}{8}=0{,}5$:</p><p>$$z=\\frac{\\bar x-\\mu_0}{\\sigma/\\sqrt n}=\\frac{25-25{,}75}{0{,}5}=\\frac{-0{,}75}{0{,}5}=\\boxed{-1{,}5}.$$</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Nhận định sau đúng hay sai? Giải thích: “Khoảng tin cậy $99\\%$ (hệ số $2{,}58$) tính từ cùng mẫu có thể không chứa $25{,}75$.”</p>",
          hint: [
            "Cùng tâm $\\bar x=25$, cùng $SE=0{,}5$; $ME_{99}=2{,}58\\times0{,}5=1{,}29$.",
            "KTC 99%: $25\\pm1{,}29=[23{,}71;\\ 26{,}29]$.",
            "$25{,}75\\in[23{,}71;\\ 26{,}29]$ → vẫn chứa $25{,}75$ → nhận định Sai."
          ],
          solution: "<p>Cùng mẫu nên cùng tâm $\\bar x=25$, cùng $SE=0{,}5$:</p><p>$$ME_{99}=2{,}58\\times0{,}5=1{,}29\\;\\Longrightarrow\\;\\text{KTC }99\\%=[25-1{,}29;\\ 25+1{,}29]=[23{,}71;\\ 26{,}29].$$</p><p>Vì $23{,}71<25{,}75<26{,}29$, khoảng $99\\%$ <b>vẫn chứa</b> $25{,}75$ (nó rộng hơn khoảng $95\\%$ $[24{,}02;\\,25{,}98]$ vốn đã chứa $25{,}75$). Do đó nhận định “có thể không chứa $25{,}75$” là <b>Sai</b>. $\\boxed{\\text{Sai}}$</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>So sánh khoảng tin cậy $99\\%$ $[23{,}71;\\ 26{,}29]$ với khoảng $95\\%$ $[24{,}02;\\ 25{,}98]$ (cùng mẫu). Phát biểu nào đúng?</p>",
          options: [
            "Khoảng $99\\%$ rộng hơn, cùng tâm $25$; nên chứa mọi giá trị mà khoảng $95\\%$ chứa.",
            "Khoảng $99\\%$ hẹp hơn vì hệ số $2{,}58$ lớn hơn $1{,}96$.",
            "Hai khoảng cùng độ rộng vì cùng mẫu.",
            "Khoảng $99\\%$ lệch tâm sang phải do hệ số $2{,}58>1{,}96$."
          ],
          answer: 0,
          why: "Cùng $\\bar x=25$ và $SE=0{,}5$; $ME_{99}=2{,}58(0{,}5)=1{,}29>ME_{95}=1{,}96(0{,}5)=0{,}98$ → khoảng $99\\%$ rộng hơn nhưng cùng tâm. Mở rộng hai phía quanh cùng tâm luôn bao trùm khoảng cũ.",
          notes: [
            "Đúng: rộng hơn, cùng tâm, bao trùm khoảng 95%.",
            "Sai: hệ số lớn hơn làm khoảng rộng hơn, không hẹp hơn.",
            "Sai: cùng mẫu nhưng mức tin cậy khác → độ rộng khác.",
            "Sai: tâm luôn là $\\bar x=25$; hệ số chỉ nới rộng đều hai phía."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Từ báo cáo có $ME=0{,}98$, $n=64$, hệ số $1{,}96$. Biểu thức nào trả về $\\sigma$ đã dùng?</p>",
          options: [
            "<code>0.98*8/1.96</code>",
            "<code>0.98*1.96/8</code>",
            "<code>0.98*64/1.96</code>",
            "<code>0.98/(1.96*8)</code>"
          ],
          answer: 0,
          why: "$ME=z\\cdot\\sigma/\\sqrt n\\Rightarrow\\sigma=ME\\cdot\\sqrt n/z=0{,}98\\times8/1{,}96=4$.",
          notes: [
            "Đúng: $0{,}98\\times8/1{,}96=4$.",
            "Sai: nhân $z$ thay vì chia.",
            "Sai: dùng $n=64$ thay vì $\\sqrt n=8$.",
            "Sai: chia thêm $z$ và $\\sqrt n$ thay vì nhân $\\sqrt n$/chia $z$."
          ]
        }
      ]
    },
    {
      id: "extra-9.2",
      title: "Luyện thêm 9.2 · Cỡ mẫu có tỷ lệ phản hồi dự kiến (Đề 901 · Câu 14)",
      source: { file: "gk2", page: 2, text: "Đề mẫu 901 · Câu 14 · tr. 2" },
      stem: "<p>Một nhóm nghiên cứu muốn ước lượng thời gian tự học trung bình $\\mu$ của sinh viên. Biết $\\sigma=10$ (giờ/tháng). Mục tiêu: khoảng tin cậy $z$ $95\\%$ (hệ số $1{,}96$) có biên sai số không quá $0{,}7$. Tỷ lệ trả lời dự kiến là $80\\%$.</p>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Tính số người cần có phản hồi hợp lệ (cỡ mẫu $n$) tối thiểu.</p>",
          hint: [
            "$ME=z\\cdot\\frac{\\sigma}{\\sqrt n}\\Rightarrow n=\\left(\\frac{z\\sigma}{ME}\\right)^2$.",
            "$n=\\left(\\frac{1{,}96\\times10}{0{,}7}\\right)^2=\\left(\\frac{19{,}6}{0{,}7}\\right)^2=28^2$.",
            "$n=784$."
          ],
          solution: "<p>Với khoảng tin cậy $z$ cho trung bình: $ME=z\\frac{\\sigma}{\\sqrt n}\\le0{,}7$, suy ra</p><p>$$n\\ge\\left(\\frac{z\\sigma}{ME}\\right)^2=\\left(\\frac{1{,}96\\times10}{0{,}7}\\right)^2=\\left(\\frac{19{,}6}{0{,}7}\\right)^2=28^2=\\boxed{784}.$$</p><p>Vậy cần tối thiểu $784$ người trả lời hợp lệ.</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Theo kỳ vọng, cần mời ít nhất bao nhiêu người để đạt cỡ mẫu ở ý a?</p>",
          hint: [
            "Tỷ lệ phản hồi dự kiến $r=0{,}8$: số trả lời $\\approx r\\cdot$ số mời.",
            "Số mời $=\\frac{n}{r}=\\frac{784}{0{,}8}$.",
            "$=980$."
          ],
          solution: "<p>Nếu mời $m$ người, theo kỳ vọng số phản hồi là $0{,}8\\,m$. Cần $0{,}8\\,m\\ge784$:</p><p>$$m=\\frac{784}{0{,}8}=980\\;\\Longrightarrow\\;\\boxed{980\\text{ người}}.$$</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Nếu muốn biên sai số không quá $0{,}35$ thay vì $0{,}7$ (giữ $\\sigma=10$, mức $95\\%$, tỷ lệ phản hồi $80\\%$) thì cần mời ít nhất bao nhiêu người?</p>",
          hint: [
            "Giảm $ME$ một nửa → $n$ tăng $2^2=4$ lần: $n=784\\times4=3136$.",
            "$n=\\left(\\frac{1{,}96\\times10}{0{,}35}\\right)^2=\\left(\\frac{19{,}6}{0{,}35}\\right)^2=56^2=3136$.",
            "Số mời $=3136/0{,}8=3920$."
          ],
          solution: "<p>$$n=\\left(\\frac{1{,}96\\times10}{0{,}35}\\right)^2=\\left(\\frac{19{,}6}{0{,}35}\\right)^2=56^2=3136.$$</p><p>(Nhận xét: $ME$ giảm một nửa → $n$ tăng gấp $4$ lần, $784\\times4=3136$.)</p><p>Số người cần mời:</p><p>$$m=\\frac{3136}{0{,}8}=\\boxed{3920}.$$</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Vì sao phải <b>chia</b> cho tỷ lệ phản hồi dự kiến khi tính số người cần mời?</p>",
          options: [
            "Vì chỉ người trả lời mới cho quan sát; muốn đủ $n$ phản hồi phải mời nhiều hơn $n$ theo hệ số $1/r$.",
            "Vì biên sai số nhân với tỷ lệ phản hồi $r$.",
            "Vì tỷ lệ phản hồi làm tăng phương sai của ước lượng.",
            "Vì hệ số $1{,}96$ phải chia cho $r$."
          ],
          answer: 0,
          why: "Cỡ mẫu $n$ trong công thức là số quan sát <b>thu được</b>. Nếu chỉ tỷ lệ $r$ người được mời trả lời, số mời $m$ phải thỏa $r\\cdot m\\ge n$, tức $m\\ge n/r$ (làm tròn lên). $SE$ và $z$ không bị nhân hay chia bởi $r$.",
          notes: [
            "Đúng: $m=\\lceil n/r\\rceil$.",
            "Sai: $r$ không xuất hiện trong công thức $ME$; nó chỉ ánh xạ số mời → số phản hồi.",
            "Sai: $\\hat p$ và $\\sigma$ quyết định phương sai, không phải tỷ lệ phản hồi.",
            "Sai: $1{,}96$ là hệ số mức 95%, không đổi theo $r$."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Đoạn mã sau in ra giá trị nào?</p><pre><code>n = np.ceil((1.96*10/0.7)**2)\nprint(np.ceil(n/0.8))</code></pre>",
          options: ["784", "980", "627,2", "941"],
          answer: 1,
          why: "$(1{,}96\\times10/0{,}7)^2=(19{,}6/0{,}7)^2=28^2=784$; <code>np.ceil</code> giữ $784$. Sau đó $784/0{,}8=980$ → in ra $980$.",
          notes: [
            "784 là cỡ mẫu phản hồi cần có, chưa tính tỷ lệ phản hồi.",
            "Đúng: $784/0{,}8=980$.",
            "627,2 $=784\\times0{,}8$ — nhân thay vì chia.",
            "941 không ứng với phép tính nào ở đây."
          ]
        }
      ]
    }
  ]
};
