/* Tuần 10 — Bootstrap và mở đầu kiểm định giả thuyết */
(window.XSTK_WEEKS = window.XSTK_WEEKS || {})[10] = {
  week: 10,
  title: "Bootstrap & mở đầu kiểm định giả thuyết",
  shortTitle: "Bootstrap & kiểm định",
  subtitle: "Phân phối bootstrap, khoảng tin cậy phân vị, và xây dựng kiểm định từ câu hỏi thực tế với phân phối dưới giả thuyết không.",
  docs: [
    { kind: "slide", file: "week10", page: 4, label: "week10.pdf · tr. 4–65, 97–109", note: "Bootstrap: vị trí, mẫu bootstrap, phân phối bootstrap, khoảng phân vị." },
    { kind: "gioihan", file: "gioihan", page: 25, label: "Giới hạn ôn thi · Tuần 10 (tr. 25–28)", note: "Mẫu 10.1, 10.2, 10.3 (10.3b,c sẽ điều chỉnh số liệu)." },
    { kind: "ps", file: "ps10", page: 1, label: "problem_set_10.pdf · B1–11, 17–18", note: "Bài ưu tiên làm tay." }
  ],
  summary: [
    { h: "Ba lớp đối tượng trong bootstrap", body: "<p><b>Tổng thể</b> (population) → <b>mẫu thực nghiệm</b> $x_1,\\dots,x_n$ → <b>mẫu bootstrap</b> $x_1^*,\\dots,x_n^*$ rút độc lập, <b>có hoàn lại</b> từ $n$ vị trí của mẫu thực nghiệm. Mỗi vị trí có xác suất $1/n$ ở mỗi lượt; hai vị trí cùng giá trị vẫn là hai vị trí khác nhau.</p><p>Số dãy có thứ tự $n^n$ (cùng xác suất). Với thống kê $T$, mỗi mẫu bootstrap cho $T^*$; lặp $B$ lần (thường $B\\ge2000$, càng lớn càng giảm dao động mô phỏng) ta xấp xỉ <b>phân phối bootstrap</b> của $T$.</p>" },
    { h: "Phân phối bootstrap — hai kết quả chính", body: "<p>Với trung bình $\\bar x^*$: $E(\\bar x^*)=\\bar x$ (trung bình mẫu gốc) và $SD(\\bar x^*)\\approx s/\\sqrt n$ (khi rút $n$ lượt độc lập). Với vị trí cho trước: xác suất <b>không</b> được rút lần nào trong $n$ lượt là $\\left(1-\\frac1n\\right)^n\\approx e^{-1}\\approx0{,}368$; xác suất xuất hiện đúng $k$ lần là $\\binom{n}{k}\\left(\\frac1n\\right)^k\\left(1-\\frac1n\\right)^{n-k}$.</p><p>Bootstrap <b>không</b> tạo thêm thông tin về tổng thể và <b>không</b> sửa được thiên lệch chọn mẫu; nó chỉ mô phỏng dao động lấy mẫu quanh mẫu gốc.</p>" },
    { h: "Khoảng tin cậy bootstrap phân vị 95%", body: "<p>Lấy phân vị $2{,}5\\%$ và $97{,}5\\%$ của $B$ giá trị $T^*$: $[q_{0{,}025};\\ q_{0{,}975}]$. Sai số chuẩn bootstrap $=SD(T^*)$ (có thể lệch chuẩn hiệu chỉnh bằng $\\sqrt{B/(B-1)}$ nếu mẫu nhỏ).</p><p>Khoảng không nhất thiết đối xứng quanh thống kê gốc: so sánh khoảng cách từ mỗi đầu mút đến $T$ gốc. Khoảng hẹp hơn của thống kê này không có nghĩa thống kê kia 'luôn tốt hơn'.</p>" },
    { h: "Bootstrap cho dữ liệu phụ thuộc (theo đơn vị)", body: "<p>Khi dữ liệu có nhóm (vd. 2 lượt đo trên mỗi máy, 4 máy), quan sát trong cùng máy có thể phụ thuộc. Muốn suy rộng qua các <b>máy</b> (đơn vị lấy mẫu) thì mỗi lần bootstrap phải rút <b>máy</b> có hoàn lại và giữ nguyên cả cụm quan sát của máy (block bootstrap). Rút từng quan sát như độc lập sẽ phá vỡ cấu trúc phụ thuộc và cho SE sai (thường quá nhỏ).</p>" },
    { h: "Khung kiểm định giả thuyết", body: "<p>Bước 1: phát biểu $H_0$ (giá trị 'không có hiệu ứng') và $H_A$ theo <b>câu hỏi đặt trước</b> (một phía hay hai phía). Bước 2: chọn thống kê kiểm định (vd. số mặt ngửa $X$, hay $\\hat p$) và <b>phân phối của nó dưới $H_0$</b>. Bước 3: tính $p$-giá trị $=P(\\text{dữ liệu ít nhất cực đoan như quan sát}\\mid H_0)$. Bước 4: so với $\\alpha$: $p\\le\\alpha$ → bác bỏ $H_0$.</p><p>Ví dụ 10.3: $X\\sim\\mathrm{Bin}(20;0{,}5)$; một phía $P(X\\ge16)=6196/2^{20}\\approx0{,}0059$; hai phía $2\\cdot6196/2^{20}\\approx0{,}0118$.</p>" },
    { h: "$p$-giá trị & kiểm định hoán vị chính xác", body: "<p>$p$-giá trị <b>không</b> phải 'xác suất $H_0$ đúng' và không phải xác suất lặp lại đúng quan sát; nó là xác suất thấy dữ liệu cực đoan bằng hoặc hơn <b>nếu $H_0$ đúng</b>.</p><p>Kiểm định hoán vị: dưới $H_0$ 'không có tác động', nhãn nhóm được gán ngẫu nhiên; liệt kê mọi cách gán $\\binom{n}{n_A}$ cách, tính thống kê (vd. $\\bar x_A-\\bar x_B$) cho từng cách → $p$-giá trị chính xác $=\\#\\{\\text{giá trị cực đoan}\\}/\\binom{n}{n_A}$. Phân phối hoán vị luôn có trung bình $0$ với hiệu trung bình.</p>" }
  ],
  traps: [
    "Bootstrap rút <b>có hoàn lại</b> từ $n$ vị trí (không phải không hoàn lại, không phải lấy từ tổng thể). 'Không hoàn lại' chỉ cho hoán vị, mỗi vị trí tối đa một lần.",
    "Hai vị trí cùng mang giá trị giống nhau (vd. hai giá trị $1$) vẫn là <b>hai vị trí</b> trong $n^n$ dãy; khi đếm giá trị của thống kê mới gộp lại theo tổ hợp.",
    "Bootstrap không sửa được sai lệch chọn mẫu (selection bias); tăng $B$ chỉ giảm dao động mô phỏng (Monte Carlo), không tăng cỡ mẫu gốc.",
    "Khi dữ liệu có cụm (nhiều quan sát trên cùng đơn vị), bootstrap phải rút theo <b>cụm/đơn vị</b> có hoàn lại, giữ nguyên cả cụm.",
    "Khoảng phân vị không nhất thiết đối xứng quanh thống kê gốc; kiểm tra bằng cách so khoảng cách hai đầu mút đến thống kê gốc.",
    "Quên '≥' trong $p$-giá trị một phía phải: $P(X\\ge x_{obs})$, tương ứng <code>X.sf(x_obs - 1)</code> với biến rời rạc (vì <code>sf(k)=P(X>k)</code>).",
    "$p$-giá trị không phải xác suất $H_0$ đúng, cũng không phải xác suất lặp lại kết quả; câu hỏi 'có khác' → kiểm định <b>hai phía</b>, 'có lớn hơn' → một phía phải, đặt trước khi xem dữ liệu.",
    "Giá trị $p$ hai phía cho phân phối đối xứng bằng $2\\times$ giá trị $p$ một phía khi điểm quan sát nằm cùng phía; làm tròn nhỏ có thể khác (ở 10.3: $0{,}0059$ vs $0{,}0118$)."
  ],
  samples: [
    {
      id: "mau-10.1",
      title: "Mẫu 10.1 · Dạng 1 — Mẫu thực nghiệm, mẫu bootstrap và phân phối bootstrap",
      source: { file: "gioihan", page: 25, text: "Giới hạn ôn thi · tr. 25–26" },
      stem: "<p>Mẫu thời gian tự học của ba sinh viên độc lập là $(1, 1, 4)$ giờ. Mỗi mẫu bootstrap gồm ba lượt chọn ngẫu nhiên độc lập, <b>có hoàn lại</b> từ ba vị trí của mẫu gốc (mỗi vị trí có xác suất $1/3$ ở mỗi lượt).</p>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Có bao nhiêu dãy gồm ba vị trí được rút có thứ tự từ mẫu gốc? Vì sao hai vị trí cùng mang giá trị $1$ vẫn phải đếm riêng khi xác định xác suất?</p>",
          hint: [
            "Mỗi lượt chọn 1 trong 3 vị trí, ba lượt độc lập → $3^3$.",
            "Các dãy vị trí đều có cùng xác suất $\\frac13\\cdot\\frac13\\cdot\\frac13=\\frac{1}{27}$.",
            "Hai vị trí mang giá trị $1$ là hai vị trí vật lý riêng biệt; gộp chúng lại sẽ cho các 'giá trị' không đồng xác suất."
          ],
          solution: "<p><b>Số dãy có thứ tự:</b> mỗi lượt chọn 1 trong 3 vị trí (có hoàn lại), ba lượt độc lập →</p><p>$$3^3=\\boxed{27}\\text{ dãy vị trí}.$$</p><p><b>Vì sao đếm riêng hai vị trí mang giá trị 1:</b> mẫu gốc gồm ba vị trí (vị trí 1 = 1 giờ, vị trí 2 = 1 giờ, vị trí 3 = 4 giờ). Mỗi vị trí có xác suất $1/3$ ở mỗi lượt, nên cả 27 dãy vị trí đều đồng xác suất $1/27$. Nếu gộp hai vị trí '1' thành một kết quả '1' thì kết quả '1' có xác suất $2/3$ còn '4' có $1/3$ — không còn đồng xác suất, phải dùng $\\binom{}{}$ để đếm. Cách đúng: đếm trên $27$ dãy vị trí đồng xác suất, rồi gộp theo giá trị trung bình.</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Gọi $K$ là số lần rút trúng vị trí mang giá trị $4$. Lập bảng gồm mỗi giá trị có thể của $K$, trung bình của mẫu bootstrap tương ứng và xác suất của giá trị $K$ đó.</p>",
          hint: [
            "Mỗi lượt rút trúng vị trí '4' với xác suất $1/3$ → $K\\sim\\mathrm{Bin}(3;1/3)$.",
            "$P(K=k)=\\binom3k(1/3)^k(2/3)^{3-k}$.",
            "Với $K=k$: mẫu bootstrap có $k$ giá trị $4$ và $3-k$ giá trị $1$ → $\\bar x^*=\\frac{4k+1(3-k)}{3}=1+k$."
          ],
          solution: "<p>$K$ = số lần rút trúng vị trí '4' trong 3 lượt độc lập, mỗi lượt xác suất $1/3$ → $K\\sim\\mathrm{Bin}(3;1/3)$:</p><p>$$P(K=k)=\\binom3k\\left(\\frac13\\right)^k\\left(\\frac23\\right)^{3-k}.$$</p><p>Khi $K=k$, mẫu bootstrap có $k$ giá trị $4$ và $3-k$ giá trị $1$, nên trung bình $\\bar x^*=\\frac{4k+(3-k)}{3}=\\frac{3+3k}{3}=1+k$.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>K</th><th>Trung bình bootstrap x̄* = 1 + K</th><th>Xác suất P(K = k)</th></tr></thead><tbody><tr><td>0</td><td>1</td><td>$\\binom30(1/3)^0(2/3)^3=8/27\\approx0{,}2963$</td></tr><tr><td>1</td><td>2</td><td>$\\binom31(1/3)(2/3)^2=12/27=4/9\\approx0{,}4444$</td></tr><tr><td>2</td><td>3</td><td>$\\binom32(1/3)^2(2/3)=6/27=2/9\\approx0{,}2222$</td></tr><tr><td>3</td><td>4</td><td>$\\binom33(1/3)^3=1/27\\approx0{,}0370$</td></tr></tbody></table></div><p>Tổng kiểm tra: $(8+12+6+1)/27=27/27=1$ ✓.</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Tính kỳ vọng của trung bình bootstrap, rồi so sánh với trung bình mẫu gốc.</p>",
          hint: [
            "$E(\\bar x^*)=\\sum(1+k)P(K=k)$ hoặc dùng $E(1+K)=1+E(K)=1+3\\cdot\\frac13$.",
            "Trung bình mẫu gốc: $(1+1+4)/3=2$.",
            "Hai giá trị bằng nhau — kết quả tổng quát: $E(\\bar x^*)=\\bar x$."
          ],
          solution: "<p>$$E(\\bar x^*)=\\sum_{k=0}^{3}(1+k)P(K=k)=1\\cdot\\frac{8}{27}+2\\cdot\\frac{12}{27}+3\\cdot\\frac{6}{27}+4\\cdot\\frac{1}{27}=\\frac{8+24+18+4}{27}=\\frac{54}{27}=\\boxed{2}.$$</p><p>Trung bình mẫu gốc: $\\bar x=\\frac{1+1+4}{3}=\\boxed{2}$ giờ.</p><p>Vậy $E(\\bar x^*)=\\bar x$ — đúng bằng nhau. Giải thích tổng quát: mỗi lượt rút có kỳ vọng bằng $\\bar x$, ba lượt độc lập nên kỳ vọng trung bình bootstrap cũng là $\\bar x$. (Phân phối bootstrap của $\\bar x^*$ dao động quanh $\\bar x$ với $SD\\approx s/\\sqrt3$.)</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Tăng số lần mô phỏng từ một nghìn lên một triệu cải thiện điều gì?</p>",
          options: [
            "Giảm dao động mô phỏng khi xấp xỉ phân phối bootstrap.",
            "Loại bỏ sai lệch tuyển sinh viên.",
            "Tăng số sinh viên độc lập trong mẫu gốc."
          ],
          answer: 0,
          why: "Tăng $B$ chỉ làm xấp xỉ mô phỏng (Monte Carlo) phân phối bootstrap chính xác hơn: giảm dao động ngẫu nhiên của các đại lượng ước lượng từ $B$ mẫu bootstrap. Nó không thay đổi mẫu gốc và không sửa được thiên lệch chọn mẫu.",
          notes: [
            "Đúng: giảm dao động mô phỏng (sai số Monte Carlo).",
            "Sai: bootstrap không thể sửa thiên lệch do chọn mẫu; mẫu gốc vẫn là mẫu đã có.",
            "Sai: số sinh viên trong mẫu gốc cố định là 3; $B$ chỉ là số lần lặp lại trên máy tính."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Mỗi hàng của mảng dưới là một mẫu bootstrap. Muốn thu 500 trung bình cần dùng lệnh nào?</p><pre><code>r = rng.choice([1,1,4], size=(500,3), replace=True)</code></pre>",
          options: [
            "<code>r.sum(axis=0)</code>",
            "<code>r.mean()</code>",
            "<code>r.mean(axis=0)</code>",
            "<code>r.mean(axis=1)</code>"
          ],
          answer: 3,
          why: "Mảng <code>r</code> có 500 hàng, 3 cột; mỗi hàng là một mẫu bootstrap. Muốn 500 trung bình (mỗi hàng một giá trị) thì lấy trung bình theo <b>cột</b> (gộp 3 phần tử trong mỗi hàng) → <code>axis=1</code>: <code>r.mean(axis=1)</code> trả về mảng 500 phần tử.",
          notes: [
            "Sai: <code>sum(axis=0)</code> gộp theo hàng → 3 tổng (mỗi cột một tổng), không phải 500 trung bình.",
            "Sai: <code>r.mean()</code> gộp toàn bộ 1500 số → một số duy nhất.",
            "Sai: <code>mean(axis=0)</code> cho 3 trung bình theo cột (trung bình của từng lượt rút), không phải 500 trung bình của từng mẫu.",
            "Đúng: <code>axis=1</code> gộp theo hàng → 500 trung bình bootstrap."
          ]
        }
      ]
    },
    {
      id: "mau-10.2",
      title: "Mẫu 10.2 · Dạng 2 — Sai số chuẩn & khoảng tin cậy bootstrap phân vị",
      source: { file: "gioihan", page: 26, text: "Giới hạn ôn thi · tr. 26–27" },
      stem: "<p>Tám lượt đo độc lập cho trung bình $5{,}8$ giây và trung vị $5{,}1$ giây. Từ cùng các mẫu bootstrap thu được bảng sau.</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>Thống kê</th><th>Độ lệch chuẩn bootstrap</th><th>Phân vị 2,5%</th><th>Phân vị 97,5%</th></tr></thead><tbody><tr><td>Trung bình</td><td>0,8</td><td>4,5</td><td>7,7</td></tr><tr><td>Trung vị</td><td>0,6</td><td>4,1</td><td>6,4</td></tr></tbody></table></div>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Từ bảng, xác định sai số chuẩn bootstrap ước lượng và khoảng tin cậy bootstrap theo phương pháp phân vị $95\\%$ cho từng tham số: trung bình tổng thể và trung vị tổng thể.</p>",
          hint: [
            "$SE_{\\text{boot}}=SD(T^*)$ — cột 'Độ lệch chuẩn bootstrap'.",
            "Khoảng phân vị $95\\%$ = $[q_{2{,}5\\%};\\ q_{97{,}5\\%}]$ — hai cột phân vị.",
            "Đơn vị là giây; nêu rõ cho từng tham số."
          ],
          solution: "<p><b>Trung bình tổng thể $\\mu$:</b></p><ul><li>$SE_{\\text{boot}}(\\bar x)=SD(\\bar x^*)=\\boxed{0{,}8}$ giây.</li><li>Khoảng tin cậy bootstrap phân vị $95\\%$: $[q_{2{,}5\\%};\\ q_{97{,}5\\%}]=\\boxed{[4{,}5;\\ 7{,}7]}$ giây.</li></ul><p><b>Trung vị tổng thể:</b></p><ul><li>$SE_{\\text{boot}}(\\text{med})=SD(\\text{med}^*)=\\boxed{0{,}6}$ giây.</li><li>Khoảng tin cậy bootstrap phân vị $95\\%$: $\\boxed{[4{,}1;\\ 6{,}4]}$ giây.</li></ul><p>Ghi chú: khoảng dùng chính bảng phân phối bootstrap của thống kê; không dùng công thức $\\bar x\\pm t\\cdot s/\\sqrt n$ vì trung vị không có công thức đơn giản và dữ liệu có thể không chuẩn.</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Với mỗi khoảng ở ý a, tính độ rộng toàn khoảng và khoảng cách từ từng đầu mút đến thống kê của mẫu gốc tương ứng. Xác định khoảng nào đối xứng quanh thống kê gốc.</p>",
          hint: [
            "Độ rộng $=U-L$; khoảng cách trái $=T-L$, phải $=U-T$.",
            "Trung bình: $T=5{,}8$, $[4{,}5;7{,}7]$ → $3{,}2$; trái $1{,}3$, phải $1{,}9$.",
            "Trung vị: $T=5{,}1$, $[4{,}1;6{,}4]$ → $2{,}3$; trái $1{,}0$, phải $1{,}3$."
          ],
          solution: "<p><b>Trung bình</b> ($T=\\bar x=5{,}8$, khoảng $[4{,}5;\\ 7{,}7]$):</p><ul><li>Độ rộng: $7{,}7-4{,}5=\\boxed{3{,}2}$ giây.</li><li>Khoảng cách trái: $5{,}8-4{,}5=\\boxed{1{,}3}$ giây; phải: $7{,}7-5{,}8=\\boxed{1{,}9}$ giây.</li></ul><p><b>Trung vị</b> ($T=\\text{med}=5{,}1$, khoảng $[4{,}1;\\ 6{,}4]$):</p><ul><li>Độ rộng: $6{,}4-4{,}1=\\boxed{2{,}3}$ giây.</li><li>Khoảng cách trái: $5{,}1-4{,}1=\\boxed{1{,}0}$ giây; phải: $6{,}4-5{,}1=\\boxed{1{,}3}$ giây.</li></ul><p><b>Đối xứng?</b> Không khoảng nào đối xứng quanh thống kê gốc: với trung bình $1{,}3\\ne1{,}9$; với trung vị $1{,}0\\ne1{,}3$. Cả hai đều lệch về bên phải (đuôi phải dài hơn). Đây là lý do dùng khoảng phân vị thay vì $\\pm 1{,}96\\,SE$ (giả định đối xứng).</p>"
        },
        {
          label: "c", kind: "mc",
          prompt: "<p><b>Trắc nghiệm.</b> Xét tình huống khác: tám lượt đo gồm hai lượt lặp trên mỗi máy trong bốn máy độc lập, đại diện cho tổng thể máy cần nghiên cứu. Hai lượt trên cùng máy có thể phụ thuộc. Nếu mục tiêu là suy rộng qua các máy, khi sinh một mẫu bootstrap nên rút theo đơn vị nào?</p>",
          options: [
            "Rút 8 lượt đo có hoàn lại như 8 quan sát độc lập.",
            "Rút 4 máy có hoàn lại; mỗi lần chọn một máy, giữ nguyên cả hai lượt đo của máy đó.",
            "Rút 4 máy không hoàn lại; giữ nguyên cả hai lượt đo của mỗi máy.",
            "Rút 4 lượt đo có hoàn lại; bỏ lượt còn lại ở mỗi máy."
          ],
          answer: 1,
          why: "Đơn vị lấy mẫu độc lập là <b>máy</b> (4 máy); muốn suy rộng qua máy thì phải tôn trọng cấu trúc cụm: rút 4 máy <b>có hoàn lại</b> và giữ nguyên cả 2 lượt đo trong mỗi máy (block bootstrap). Rút từng quan sát sẽ phá vỡ phụ thuộc trong máy và làm SE quá nhỏ.",
          notes: [
            "Sai: coi 8 lượt là độc lập dù hai lượt cùng máy phụ thuộc → ước lượng SE sai.",
            "Đúng: rút theo cụm (máy) có hoàn lại, giữ nguyên cả hai lượt đo trong máy.",
            "Sai: bootstrap luôn rút <b>có hoàn lại</b>; không hoàn lại (4 máy khác nhau) không tạo phân phối bootstrap.",
            "Sai: bỏ một lượt sẽ mất thông tin trong máy và thay đổi cấu trúc dữ liệu."
          ]
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Một khoảng hẹp hơn cho trung vị cho phép kết luận gì từ bảng?</p>",
          options: [
            "Ở mẫu và quy trình này, khoảng cho trung vị hẹp hơn, hai tham số có ý nghĩa riêng.",
            "Độ lệch chuẩn của tám quan sát bằng $0{,}6$.",
            "Trung vị luôn tốt hơn trung bình."
          ],
          answer: 0,
          why: "Bảng cho thấy ở mẫu này và quy trình bootstrap này, khoảng phân vị của trung vị ($[4{,}1;6{,}4]$, rộng $2{,}3$) hẹp hơn của trung bình ($[4{,}5;7{,}7]$, rộng $3{,}2$). Đó là nhận xét cụ thể cho mẫu/quy trình này; không suy rộng thành 'trung vị luôn tốt hơn'.",
          notes: [
            "Đúng: kết luận có phạm vi, gắn với mẫu và quy trình này.",
            "Sai: $0{,}6$ là độ lệch chuẩn bootstrap của trung vị, không phải độ lệch chuẩn của 8 quan sát gốc.",
            "Sai: không có kết luận 'luôn luôn'; tùy phân phối và tham số quan tâm."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Xét riêng một ví dụ nhỏ, độc lập với bảng trên: năm lần rút mẫu bootstrap cho các trung vị (giây) được lưu trong mảng <code>med</code> dưới đây. Lệnh cuối trả về cặp đại lượng nào?</p><pre><code>med = np.array([4.0, 5.0, 5.1, 5.5, 7.0])\nnp.quantile(med, [0.025, 0.975])</code></pre>",
          options: [
            "Hai phân vị $2{,}5\\%$ và $97{,}5\\%$ của các trung vị bootstrap, dùng làm hai đầu mút khoảng phân vị cho trung vị tổng thể khi số lần lặp đủ lớn.",
            "Khoảng phân vị cho trung bình tổng thể.",
            "Hai phân vị của các quan sát ban đầu.",
            "Sai số chuẩn của hai trung vị."
          ],
          answer: 0,
          why: "<code>med</code> chứa các trung vị của 5 mẫu bootstrap; <code>np.quantile(..., [0.025, 0.975])</code> trả về phân vị $2{,}5\\%$ và $97{,}5\\%$ của phân phối bootstrap đó → hai đầu mút khoảng tin cậy phân vị $95\\%$ cho trung vị tổng thể (khi $B$ đủ lớn; 5 lần chỉ minh họa thao tác).",
          notes: [
            "Đúng: phân vị 2,5% và 97,5% của các trung vị bootstrap.",
            "Sai: mảng chứa trung vị, không phải trung bình; khoảng là cho trung vị tổng thể.",
            "Sai: các quan sát ban đầu không nằm trong <code>med</code>; đây là mảng trung vị bootstrap.",
            "Sai: sai số chuẩn là độ lệch chuẩn (<code>std</code>), không phải cặp phân vị."
          ]
        }
      ]
    },
    {
      id: "mau-10.3",
      title: "Mẫu 10.3 · Dạng 3 — Xây dựng kiểm định & giá trị p",
      source: { file: "gioihan", page: 27, text: "Giới hạn ôn thi · tr. 27–28" },
      flags: ["Sẽ điều chỉnh số liệu khi thi"],
      stem: "<p>Trước khi tung xu, nhóm nghiên cứu đặt câu hỏi liệu xác suất ngửa có lớn hơn $1/2$ hay không. Sau $20$ lượt độc lập có $16$ mặt ngửa.</p>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Gọi $p$ là xác suất ngửa của đồng xu. Viết giả thuyết không và đối thuyết theo câu hỏi đã đặt trước, chọn thống kê kiểm định và nêu phân phối của thống kê đó dưới giả thuyết không.</p>",
          hint: [
            "Câu hỏi 'có lớn hơn 1/2' → đối thuyết một phía phải $H_A: p>1/2$; giả thuyết không $H_0: p=1/2$.",
            "Thống kê tự nhiên: $X$ = số mặt ngửa trong 20 lượt (hoặc $\\hat p=X/20$).",
            "Dưới $H_0$, mỗi lượt ngửa xác suất $1/2$ độc lập → $X\\sim\\mathrm{Bin}(20;1/2)$."
          ],
          solution: "<p><b>Giả thuyết:</b> câu hỏi đặt trước là 'xác suất ngửa có lớn hơn $1/2$ hay không' →</p><p>$$H_0: p=\\tfrac12\\qquad\\text{vs}\\qquad H_A: p>\\tfrac12 \\quad(\\text{một phía phải}).$$</p><p><b>Thống kê kiểm định:</b> $X$ = số mặt ngửa trong $20$ lượt tung độc lập (tương đương dùng $\\hat p=X/20$; giá trị quan sát $X=16$).</p><p><b>Phân phối dưới $H_0$:</b> mỗi lượt độc lập, xác suất ngửa $1/2$ →</p><p>$$X\\mid H_0\\sim\\mathrm{Bin}\\left(20;\\tfrac12\\right),\\qquad P(X=k)=\\binom{20}{k}\\left(\\tfrac12\\right)^{20}.$$</p><p>Giá trị càng lớn của $X$ càng ủng hộ $H_A$; vùng bác bỏ nằm ở đuôi phải.</p>"
        },
        {
          label: "b", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Viết giá trị $p$ một phía dưới dạng tổng tổ hợp. Dùng số dãy cho $16, 17, 18, 19, 20$ mặt ngửa lần lượt là $4845, 1140, 190, 20, 1$ trên tổng $2^{20}=1\\,048\\,576$ dãy.</p>",
          hint: [
            "$p$-giá trị một phía phải $=P(X\\ge16\\mid H_0)$.",
            "$P(X\\ge16)=\\frac{\\binom{20}{16}+\\binom{20}{17}+\\binom{20}{18}+\\binom{20}{19}+\\binom{20}{20}}{2^{20}}$.",
            "Tử $=4845+1140+190+20+1=6196$."
          ],
          solution: "<p>Giá trị $p$ một phía (phải) là xác suất thu được ít nhất $16$ mặt ngửa nếu đồng xu cân đối:</p><p>$$p=P(X\\ge16\\mid p=\\tfrac12)=\\frac{\\binom{20}{16}+\\binom{20}{17}+\\binom{20}{18}+\\binom{20}{19}+\\binom{20}{20}}{2^{20}}.$$</p><p>Thay số:</p><p>$$p=\\frac{4845+1140+190+20+1}{1\\,048\\,576}=\\frac{6196}{1\\,048\\,576}\\approx0{,}005909.$$</p><p>Vậy $\\boxed{p\\approx0{,}0059}$ (khoảng $0{,}59\\%$).</p>"
        },
        {
          label: "c", kind: "essay",
          flags: ["Sẽ điều chỉnh số liệu khi thi"],
          prompt: "<p>Giả sử ngay từ đầu câu hỏi là xác suất ngửa có <b>khác</b> $1/2$ hay không. Dùng khoảng cách từ số mặt ngửa đến $10$ để xác định các kết quả ít nhất cũng cực đoan như $16$, tính giá trị $p$ hai phía. So sánh cả giá trị $p$ một phía ở ý b và giá trị $p$ hai phía với mức ý nghĩa $0{,}01$; nêu quyết định của từng kiểm định.</p>",
          hint: [
            "Hai phía: 'cực đoan bằng hoặc hơn' $16$ là $|X-10|\\ge6$ → $X\\le4$ hoặc $X\\ge16$.",
            "Đối xứng: $P(X\\le4)=P(X\\ge16)=6196/2^{20}$ → $p_{2}=2\\times6196/2^{20}$.",
            "$p_1=6196/2^{20}\\approx0{,}0059<0{,}01$ → bác bỏ; $p_2\\approx0{,}0118>0{,}01$ → không bác bỏ."
          ],
          solution: "<p><b>Kiểm định hai phía</b> $H_0:p=1/2$ vs $H_A:p\\ne1/2$. Kết quả 'ít nhất cũng cực đoan như $16$' là có khoảng cách đến tâm $10$ ít nhất $6$: $|X-10|\\ge6\\iff X\\le4$ hoặc $X\\ge16$.</p><p>Vì phân phối $\\mathrm{Bin}(20;1/2)$ đối xứng quanh $10$: $P(X\\le4)=P(X\\ge16)=6196/2^{20}$, nên</p><p>$$p_{\\text{hai phía}}=P(X\\le4)+P(X\\ge16)=\\frac{2\\cdot6196}{2^{20}}=\\frac{12\\,392}{1\\,048\\,576}\\approx0{,}011818.$$</p><p><b>So sánh với $\\alpha=0{,}01$:</b></p><ul><li>Một phía: $p_1\\approx0{,}0059\\le0{,}01$ → <b>bác bỏ $H_0$</b> ở mức $1\\%$ (đủ bằng chứng $p>1/2$).</li><li>Hai phía: $p_2\\approx0{,}0118>0{,}01$ → <b>không bác bỏ $H_0$</b> ở mức $1\\%$.</li></ul><p>Lý do khác nhau: kiểm định hai phía chia $\\alpha$ cho cả hai đuôi (mỗi đuôi $0{,}005$), nên cùng dữ liệu nhưng kết luận khác tùy câu hỏi đặt trước. Điều này nhấn mạnh phải chọn một phía hay hai phía <b>trước khi</b> xem dữ liệu.</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Giá trị $p$ một phía mô tả gì?</p>",
          options: [
            "Xác suất thu ít nhất $16$ mặt ngửa nếu đồng xu cân đối.",
            "Xác suất đồng xu cân đối sau thí nghiệm.",
            "Xác suất có đúng $16$ mặt ngửa ở lần lặp sau."
          ],
          answer: 0,
          why: "$p$-giá trị một phía là xác suất (dưới $H_0$: đồng xu cân đối $p=1/2$) thu được kết quả cực đoan bằng hoặc hơn quan sát theo hướng $H_A$: $P(X\\ge16\\mid p=1/2)$.",
          notes: [
            "Đúng: xác suất thu ít nhất 16 mặt ngửa nếu đồng xu cân đối.",
            "Sai: $p$-giá trị không phải xác suất $H_0$ đúng (đó là cách hiểu sai phổ biến).",
            "Sai: không phải xác suất đúng 16 ở lần lặp sau; đó là $\\mathrm{pmf}(16)$ và không phải 'ít nhất cũng cực đoan như'."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Ký hiệu <code>sf(k)</code> (survival function, hàm xác suất đuôi phải) là $P(X>k)$. Lệnh nào cho giá trị $p$ một phía đúng với $16$ mặt ngửa?</p><pre><code>X = binom(20, 0.5)</code></pre>",
          options: [
            "<code>X.sf(16)</code>",
            "<code>X.pmf(16)</code>",
            "<code>X.sf(15)</code>",
            "<code>X.cdf(15)</code>"
          ],
          answer: 2,
          why: "Cần $P(X\\ge16)=P(X>15)=$ <code>X.sf(15)</code>. Chú ý <code>sf(k)=P(X>k)</code> nên <code>sf(16)</code> cho $P(X\\ge17)$ — thiếu $P(X=16)$.",
          notes: [
            "Sai: <code>sf(16)</code> $=P(X\\ge17)$, bỏ mất $P(X=16)=4845/2^{20}$.",
            "Sai: <code>pmf(16)</code> $=P(X=16)$ — xác suất đúng 16, không phải 'ít nhất 16'.",
            "Đúng: <code>sf(15)</code> $=P(X>15)=P(X\\ge16)$.",
            "Sai: <code>cdf(15)</code> $=P(X\\le15)$ — phần bù của giá trị $p$, xác suất đuôi trái."
          ]
        }
      ]
    }
  ],
  extras: [
    {
      id: "extra-10.1",
      title: "Luyện thêm 10.1 · Bootstrap mẫu nhỏ (17, 17, 37, 37) (Đề 905 · Bài 2)",
      source: { file: "gk2", page: 19, text: "Đề mẫu 905 · Bài 2 · tr. 19" },
      stem: "<p>Thời gian chờ (phút) của bốn khách trong mẫu gốc là $17;\\ 17;\\ 37;\\ 37$. Mỗi mẫu bootstrap gồm bốn lượt rút độc lập, <b>có hoàn lại</b> từ bốn vị trí của mẫu gốc; $\\bar x^*$ là trung bình của mẫu bootstrap.</p>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Tính xác suất $\\bar x^*$ lớn hơn $17$ phút, đơn vị $\\%$.</p>",
          hint: [
            "Mẫu gốc có 2 vị trí $17$ và 2 vị trí $37$; mỗi lượt rút trúng nhóm $37$ với xác suất $2/4=1/2$.",
            "$\\bar x^*>17\\iff$ có ít nhất một lượt rút trúng vị trí $37$ (vì mọi lượt đều $\\ge17$).",
            "$P(\\text{toàn }17)=(1/2)^4=1/16$ → $P(\\bar x^*>17)=1-1/16=15/16$."
          ],
          solution: "<p>Bốn vị trí gồm hai vị trí $17$ và hai vị trí $37$; mỗi lượt rút độc lập nên xác suất rút trúng nhóm $37$ là $2/4=1/2$.</p><p>Vì mọi giá trị đều $\\ge17$, $\\bar x^*>17$ khi và chỉ khi có <b>ít nhất một</b> lượt rút trúng vị trí $37$ (toàn bộ 4 lượt đều là $17$ thì $\\bar x^*=17$).</p><p>$$P(\\bar x^*=17)=\\left(\\frac12\\right)^4=\\frac{1}{16}\\;\\Longrightarrow\\;P(\\bar x^*>17)=1-\\frac{1}{16}=\\boxed{\\frac{15}{16}=93{,}75\\%}.$$</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Tính độ lệch chuẩn của $\\bar x^*$ theo cách rút bootstrap (phút).</p>",
          hint: [
            "Mỗi lượt rút $X_i^*\\in\\{17,37\\}$ với xác suất $1/2$ mỗi giá trị → $SD(X_i^*)=10$.",
            "$\\bar x^*=\\frac14\\sum X_i^*$ với 4 lượt độc lập → $Var(\\bar x^*)=\\frac{Var(X_i^*)}{4}$.",
            "$SD(\\bar x^*)=\\frac{10}{\\sqrt4}=5$."
          ],
          solution: "<p>Mỗi lượt rút $X_i^*$ nhận $17$ hoặc $37$, mỗi giá trị xác suất $1/2$:</p><p>$$E(X_i^*)=27,\\qquad Var(X_i^*)=\\frac{(37-17)^2}{4}=\\frac{400}{4}=100\\;\\Rightarrow\\;SD(X_i^*)=10.$$</p><p>$\\bar x^*=\\frac{X_1^*+X_2^*+X_3^*+X_4^*}{4}$; bốn lượt độc lập nên</p><p>$$Var(\\bar x^*)=\\frac{4\\cdot100}{4^2}=\\frac{100}{4}=25\\;\\Longrightarrow\\;SD(\\bar x^*)=\\boxed{5\\text{ phút}}.$$</p><p>(Trùng với ước lượng $s/\\sqrt n$ của mẫu gốc: $s=\\sqrt{\\frac{(10)^2+(10)^2+(10)^2+(10)^2}{3}}=\\frac{20}{\\sqrt3}\\approx11{,}55$; $s/\\sqrt4\\approx5{,}77$ — gần $5$ nhưng không bằng vì mẫu nhỏ; giá trị đúng của phân phối bootstrap là $5$.)</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Nhận định sau đúng hay sai? Giải thích: “Xác suất một vị trí cho trước của mẫu gốc không được rút lần nào trong một mẫu bootstrap lớn hơn $25\\%$.”</p>",
          hint: [
            "Một vị trí cho trước không được rút ở một lượt với xác suất $1-1/4=3/4$.",
            "Bốn lượt độc lập → $(3/4)^4$.",
            "$(3/4)^4=81/256\\approx0{,}3164=31{,}64\\%>25\\%$."
          ],
          solution: "<p>Mỗi lượt rút, xác suất không trúng vị trí cho trước là $1-\\frac14=\\frac34$. Bốn lượt độc lập:</p><p>$$P(\\text{vị trí đó không xuất hiện})=\\left(\\frac34\\right)^4=\\frac{81}{256}\\approx0{,}3164=31{,}64\\%.$$</p><p>Vì $31{,}64\\%>25\\%$, nhận định là <b>Đúng</b>. $\\boxed{\\text{Đúng}}$</p><p>(Kiểm tra trực tiếp: tổng 256 dãy vị trí, trong đó $3^4=81$ dãy không chứa vị trí đó.)</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Kỳ vọng của $\\bar x^*$ theo phân phối bootstrap bằng đại lượng nào?</p>",
          options: [
            "Trung bình mẫu gốc: $(17+17+37+37)/4=27$ phút.",
            "Trung bình tổng thể thật (không biết và không tính được).",
            "$0$.",
            "$17$ phút."
          ],
          answer: 0,
          why: "Mỗi lượt rút có kỳ vọng bằng trung bình mẫu gốc $27$; trung bình $4$ lượt độc lập có kỳ vọng $27$. Tổng quát $E(\\bar x^*)=\\bar x$ — bootstrap lấy mẫu gốc làm 'tổng thể giả định'.",
          notes: [
            "Đúng: $E(\\bar x^*)=\\bar x=27$ phút.",
            "Sai: trung bình tổng thể thật không biết; bootstrap không cho kỳ vọng đó mà chỉ xấp xỉ quanh $\\bar x$.",
            "Sai: $\\bar x^*$ có thể $\\ge17$, kỳ vọng không thể bằng $0$.",
            "Sai: $17$ là giá trị nhỏ nhất có thể của $\\bar x^*$, không phải kỳ vọng."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Mô phỏng một mẫu bootstrap cỡ $4$ từ mẫu gốc trên bằng NumPy. Lệnh nào đúng?</p>",
          options: [
            "<code>rng.choice([17,17,37,37], size=4, replace=True)</code>",
            "<code>rng.choice([17,17,37,37], size=4, replace=False)</code>",
            "<code>rng.choice([17,37], size=4, replace=False)</code>",
            "<code>rng.choice(4, size=4, replace=False)</code>"
          ],
          answer: 0,
          why: "Bootstrap rút $4$ lượt <b>có hoàn lại</b> từ $4$ vị trí của mẫu gốc: <code>rng.choice([17,17,37,37], size=4, replace=True)</code> — mỗi phần tử có xác suất $1/4$ mỗi lượt, đúng cả cấu trúc vị trí lẫn giá trị.",
          notes: [
            "Đúng: có hoàn lại, đúng 4 vị trí (2 giá trị 17, 2 giá trị 37).",
            "Sai: <code>replace=False</code> chỉ hoán vị 4 vị trí, không bao giờ lặp giá trị → không phải bootstrap.",
            "Sai: không hoàn lại và mảng chỉ có 2 phần tử → không rút được 4 phần tử (lỗi) và xác suất không còn $2/4$ mỗi giá trị theo vị trí.",
            "Sai: rút chỉ số $0..3$ không hoàn lại, không giữ đúng cơ chế có hoàn lại."
          ]
        }
      ]
    },
    {
      id: "extra-10.2",
      title: "Luyện thêm 10.2 · Kiểm định hoán vị chính xác cho hai nhóm (tự soạn theo dạng PS10)",
      source: { file: "ps10", page: 1, text: "Tự soạn theo dạng bài kiểm định hoán vị · PS10" },
      stem: "<p>Một thí nghiệm nhỏ so sánh hai phương pháp ghi nhớ. Nhóm A (phương pháp mới, $3$ sinh viên) đạt $9, 11, 13$ điểm; nhóm B (phương pháp cũ, $3$ sinh viên) đạt $3, 5, 7$ điểm. Giả sử $6$ sinh viên được gán ngẫu nhiên vào hai nhóm và không có ảnh hưởng lẫn nhau. Xét kiểm định hoán vị chính xác cho câu hỏi: phương pháp mới có điểm trung bình cao hơn không, dùng thống kê là chênh lệch trung bình $\\bar x_A-\\bar x_B$.</p>",
      parts: [
        {
          label: "a", kind: "essay",
          prompt: "<p>Tính chênh lệch trung bình quan sát được.</p>",
          hint: [
            "$\\bar x_A=(9+11+13)/3=11$.",
            "$\\bar x_B=(3+5+7)/3=5$.",
            "Chênh lệch $=11-5$."
          ],
          solution: "<p>$$\\bar x_A=\\frac{9+11+13}{3}=\\frac{33}{3}=11,\\qquad \\bar x_B=\\frac{3+5+7}{3}=\\frac{15}{3}=5.$$</p><p>$$\\boxed{\\bar x_A-\\bar x_B=11-5=6\\text{ điểm}}.$$</p>"
        },
        {
          label: "b", kind: "essay",
          prompt: "<p>Nêu các giá trị có thể của chênh lệch trung bình dưới giả thuyết không và tính giá trị $p$ một phía chính xác.</p>",
          hint: [
            "Dưới $H_0$, mọi cách chọn 3 trong 6 điểm cho nhóm A đều đồng khả năng: $\\binom63=20$ cách.",
            "Tổng 6 điểm $=48$; $\\bar x_A-\\bar x_B=\\frac{S_A}{3}-\\frac{48-S_A}{3}=\\frac{2S_A-48}{3}$ với $S_A$ là tổng 3 điểm của A.",
            "Chênh lệch quan sát $6$ là giá trị lớn nhất, chỉ đạt được khi A nhận $9,11,13$ → $p=1/20$."
          ],
          solution: "<p><b>Dưới $H_0$</b> (không có tác động của phương pháp), nhãn nhóm được gán ngẫu nhiên: chọn $3$ trong $6$ điểm cho nhóm A, có $\\binom63=20$ cách đồng khả năng.</p><p>Tổng $6$ điểm $=9+11+13+3+5+7=48$; nếu nhóm A có tổng $S_A$ thì $\\bar x_A=S_A/3$, $\\bar x_B=(48-S_A)/3$, nên</p><p>$$\\bar x_A-\\bar x_B=\\frac{S_A-(48-S_A)}{3}=\\frac{2S_A-48}{3}.$$</p><p>Các tổng $S_A$ có thể (chọn 3 trong $\\{3,5,7,9,11,13\\}$): $15,17,19,21,23,25,27,29,31,33$, cho các chênh lệch tương ứng:</p><div class=\"table-wrap\"><table class=\"tbl compact\"><thead><tr><th>S_A</th><td>15</td><td>17</td><td>19</td><td>21</td><td>23</td><td>25</td><td>27</td><td>29</td><td>31</td><td>33</td></tr></thead><tbody><tr><th>Chênh lệch</th><td>−6</td><td>−14/3</td><td>−10/3</td><td>−2</td><td>−2/3</td><td>2/3</td><td>2</td><td>10/3</td><td>14/3</td><td>6</td></tr><tr><th>Số cách</th><td>1</td><td>1</td><td>2</td><td>3</td><td>3</td><td>3</td><td>3</td><td>2</td><td>1</td><td>1</td></tr></tbody></table></div><p>Tổng số cách: $1+1+2+3+3+3+3+2+1+1=20$ ✓; phân phối đối xứng quanh $0$.</p><p>Chênh lệch quan sát $=6$ là giá trị <b>lớn nhất</b> có thể, chỉ xảy ra với cách gán A $=\\{9,11,13\\}$ (1 trong 20 cách). Giá trị $p$ một phía:</p><p>$$p=P(\\text{chênh lệch}\\ge6\\mid H_0)=\\boxed{\\frac{1}{20}=0{,}05}.$$</p>"
        },
        {
          label: "c", kind: "essay",
          prompt: "<p>Tính giá trị $p$ hai phía chính xác và so sánh với mức ý nghĩa $0{,}05$. Kết luận.</p>",
          hint: [
            "Hai phía: 'cực đoan bằng hoặc hơn' $6$ → chênh lệch $\\ge6$ hoặc $\\le-6$.",
            "Có 2 cách: A nhận $\\{9,11,13\\}$ (chênh lệch $6$) hoặc A nhận $\\{3,5,7\\}$ (chênh lệch $−6$).",
            "$p=2/20=0{,}10>0{,}05$ → không bác bỏ $H_0$ ở mức 5%."
          ],
          solution: "<p>Kiểm định hai phía: 'cực đoan bằng hoặc hơn' quan sát $6$ nghĩa là $|\\bar x_A-\\bar x_B|\\ge6$, tức chênh lệch $6$ hoặc $−6$.</p><p>Có đúng $2$ cách trong $20$: nhóm A nhận $\\{9,11,13\\}$ (chênh lệch $+6$) hoặc nhóm A nhận $\\{3,5,7\\}$ (chênh lệch $−6$). Do đó</p><p>$$p_{\\text{hai phía}}=\\frac{2}{20}=\\boxed{0{,}10}.$$</p><p><b>Kết luận:</b> $p=0{,}10>0{,}05$ → <b>không bác bỏ $H_0$</b> ở mức $5\\%$ (hai phía): chưa đủ bằng chứng khác biệt. (Với kiểm định một phía phải, $p=0{,}05\\le0{,}05$ nằm đúng ngưỡng — đủ để bác bỏ ở mức $5\\%$; nhắc lại rằng chọn một phía hay hai phía phải theo câu hỏi nghiên cứu đặt trước.)</p>"
        },
        {
          label: "d", kind: "mc",
          prompt: "<p>Vì sao phân phối hoán vị của chênh lệch trung bình $\\bar x_A-\\bar x_B$ có kỳ vọng bằng $0$?</p>",
          options: [
            "Vì mỗi cách gán nhóm có một cách 'bù' với chênh lệch ngược dấu (hoán vị đối xứng), nên phân phối đối xứng quanh $0$.",
            "Vì tổng các quan sát bằng $0$.",
            "Vì hai nhóm có cùng phương sai.",
            "Vì phân phối hoán vị luôn là phân phối chuẩn."
          ],
          answer: 0,
          why: "Dưới $H_0$, tập cách gán nhóm đóng kín dưới phép 'đổi nhóm A↔B': mỗi cách cho chênh lệch $d$ có cách đổi cho $-d$. Vì vậy phân phối hoán vị đối xứng quanh $0$ và kỳ vọng bằng $0$ (không cần tổng quan sát bằng 0 hay chuẩn).",
          notes: [
            "Đúng: đối xứng qua phép đổi nhãn nhóm → kỳ vọng 0.",
            "Sai: tổng quan sát ở đây $=48\\ne0$; lý do không phải tổng bằng 0.",
            "Sai: dưới $H_0$ không có giả định phương sai bằng nhau; tính đối xứng là do hoán vị.",
            "Sai: phân phối hoán vị là phân phối rời rạc trên các cách gán, không tự động là chuẩn."
          ]
        },
        {
          label: "e", kind: "mc",
          prompt: "<p><b>Trắc nghiệm Python.</b> Cho <code>x = np.array([9,11,13,3,5,7])</code>. Mỗi lần lặp hoán vị <code>p = rng.permutation(x)</code> rồi lấy 3 phần tử đầu làm nhóm A, 3 phần tử sau làm nhóm B. Lệnh nào tính đúng thống kê chênh lệch trung bình (A trừ B) cho một lần hoán vị?</p>",
          options: [
            "<code>p[:3].mean() - p[3:].mean()</code>",
            "<code>p[:3].mean() - p[3:].sum()</code>",
            "<code>p[:3].sum() - p[3:].sum()</code>",
            "<code>p[:3].mean() - x.mean()</code>"
          ],
          answer: 0,
          why: "Chênh lệch trung bình A trừ B $=\\bar p_{:3}-\\bar p_{3:}$ → <code>p[:3].mean() - p[3:].mean()</code>. (Lưu ý <code>p[:3].sum() - p[3:].sum()</code> bằng $3$ lần chênh lệch trung bình: dùng cho kiểm định cũng tương đương vì chỉ là thang tỷ lệ, nhưng không phải giá trị chênh lệch trung bình.)",
          notes: [
            "Đúng: hiệu hai trung bình nhóm.",
            "Sai: trừ tổng nhóm B (không cùng đơn vị với trung bình nhóm A).",
            "Sai: là hiệu hai <b>tổng</b> $=3(\\bar x_A-\\bar x_B)$ — gấp 3 lần thống kê cần tính (tuy vẫn cho kiểm định hoán vị tương đương nếu dùng nhất quán).",
            "Sai: trừ trung bình toàn mẫu (không phải trừ trung bình nhóm B)."
          ]
        }
      ]
    }
  ]
};
