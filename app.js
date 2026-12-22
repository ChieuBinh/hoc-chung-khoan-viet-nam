"use strict";
/* Học Chứng Khoán Việt Nam — app học tập & mô phỏng.
   Giá cổ phiếu trong app là GIÁ MÔ PHỎNG để luyện tập, không phải giá thật,
   không đặt lệnh thật và không phải tư vấn đầu tư. */

const STAGES = [
  { id: 1, icon: "🌱", name: "Chặng 1 — Nền tảng", desc: "Hiểu thị trường, cổ phiếu và cách đặt lệnh an toàn." },
  { id: 2, icon: "🔎", name: "Chặng 2 — Phân tích cơ bản", desc: "Đọc báo cáo tài chính, định giá và chọn doanh nghiệp tốt." },
  { id: 3, icon: "📊", name: "Chặng 3 — Phân tích kỹ thuật", desc: "Biểu đồ, xu hướng, hỗ trợ/kháng cự và điểm mua-bán." },
  { id: 4, icon: "🛡️", name: "Chặng 4 — Quản trị rủi ro & danh mục", desc: "Giữ tiền trước, kiếm tiền sau: vị thế, cắt lỗ, đa dạng hóa." }
];

const LESSONS = [
  { id:"l1", stage:1, title:"Chứng khoán là gì? Cổ phiếu, trái phiếu, quỹ", mins:8, xp:20,
    summary:"Cổ phiếu là một phần sở hữu của doanh nghiệp. Mua cổ phiếu nghĩa là bạn góp vốn và cùng hưởng lợi nhuận (cổ tức, tăng giá) lẫn rủi ro thua lỗ của công ty đó.",
    points:["Cổ phiếu: sở hữu một phần doanh nghiệp, lợi nhuận không cố định.","Trái phiếu: cho doanh nghiệp/Chính phủ vay, nhận lãi theo cam kết.","Chứng chỉ quỹ (ETF, quỹ mở): một rổ nhiều cổ phiếu, hợp cho người mới.","VN-Index là chỉ số đại diện các cổ phiếu lớn trên sàn HOSE; HNX-Index cho sàn HNX, UPCoM cho cổ phiếu chưa niêm yết chính thức."],
    example:"Bạn mua 100 cổ phiếu của một công ty sữa. Nếu công ty làm ăn tốt, giá cổ phiếu có thể tăng và bạn còn được chia cổ tức tiền mặt. Nếu công ty lỗ, giá giảm và bạn chịu lỗ theo." },
  { id:"l2", stage:1, title:"Mở tài khoản, đặt lệnh và các loại lệnh", mins:8, xp:20,
    summary:"Bạn giao dịch qua công ty chứng khoán (SSI, VPS, TCBS, DNSE…). Lô chuẩn trên HOSE/HNX là 100 cổ phiếu. Giờ giao dịch Việt Nam: 9:00–11:30 và 13:00–15:00 (giờ Việt Nam), thứ Hai–thứ Sáu.",
    points:["Lệnh LO (giới hạn): mua/bán đúng giá bạn đặt hoặc tốt hơn — người mới nên dùng lệnh này.","Lệnh thị trường (MP/MTL): khớp ngay ở giá tốt nhất hiện có, nhưng giá khớp có thể lệch khi thị trường biến động mạnh.","Biên độ giá HOSE ±7%, HNX ±10%, UPCoM ±15% so với giá tham chiếu trong ngày.","Tiền bán cổ phiếu về tài khoản sau 2 ngày làm việc (T+2); cổ phiếu mua cũng về sau T+2 mới bán được."],
    example:"Muốn mua 100 cổ phiếu giá không quá 50.000 đ: đặt lệnh LO mua 100 tại 50.000. Nếu thị trường chỉ có người bán 50.500, lệnh chưa khớp và chờ tới khi có người bán ≤50.000." },
  { id:"l3", stage:1, title:"Phí, thuế và chi phí giao dịch", mins:6, xp:15,
    summary:"Mỗi lần mua/bán bạn trả phí cho công ty chứng khoán (thường khoảng 0,1–0,35% giá trị giao dịch tùy công ty) và khi bán còn nộp thuế thu nhập cá nhân 0,1% trên giá trị bán.",
    points:["Phí mua + phí bán + thuế bán 0,1% = chi phí vòng quay. Giao dịch càng nhiều, chi phí càng ăn mòn lợi nhuận.","Cổ tức tiền mặt bị khấu trừ thuế 5%.","Trong app này, mô phỏng tính phí 0,15% mỗi chiều và thuế bán 0,1% để bạn quen với chi phí thật."],
    example:"Mua 100 cổ phiếu giá 50.000 đ = 5.000.000 đ, phí mua 0,15% = 7.500 đ. Bán lại đúng giá 50.000 đ: phí bán 7.500 đ + thuế 5.000 đ. Giá không đổi mà bạn vẫn lỗ 20.000 đ vì chi phí." },
  { id:"l4", stage:2, title:"Đọc báo cáo tài chính: 3 bảng quan trọng", mins:12, xp:30,
    summary:"Bảng cân đối kế toán cho biết công ty có gì và nợ bao nhiêu. Báo cáo kết quả kinh doanh cho biết lãi/lỗ. Báo cáo lưu chuyển tiền tệ cho biết tiền thật vào-ra — lãi trên giấy chưa chắc có tiền.",
    points:["Doanh thu tăng nhưng lợi nhuận giảm: kiểm tra chi phí và biên lợi nhuận gộp.","Nợ vay/Vốn chủ sở hữu cao: công ty dùng đòn bẩy lớn, rủi ro khi lãi suất tăng.","Dòng tiền từ hoạt động kinh doanh dương đều đặn là dấu hiệu khỏe.","So sánh cùng ngành và so với chính công ty qua 3–5 năm, đừng nhìn một quý đơn lẻ."],
    example:"Công ty A lãi 100 tỷ nhưng dòng tiền kinh doanh âm 50 tỷ vì khách hàng chưa trả tiền (khoản phải thu phình to). Đây là cờ đỏ cần tìm hiểu thêm trước khi mua." },
  { id:"l5", stage:2, title:"Chỉ số định giá: P/E, P/B, ROE, cổ tức", mins:10, xp:30,
    summary:"P/E = Giá / Lợi nhuận trên mỗi cổ phiếu (EPS): bạn trả bao nhiêu đồng cho 1 đồng lợi nhuận. P/B so giá với giá trị sổ sách. ROE đo hiệu quả dùng vốn của cổ đông.",
    points:["P/E thấp chưa chắc rẻ: có thể vì lợi nhuận sắp giảm hoặc ngành đang khó khăn.","So P/E với trung bình ngành và lịch sử của chính cổ phiếu.","ROE trên 15% duy trì nhiều năm thường là doanh nghiệp chất lượng (cần kiểm tra nợ vay).","Tỷ suất cổ tức = Cổ tức tiền mặt / Giá. Cổ tức đều đặn hợp với người thích dòng tiền."],
    example:"Cổ phiếu giá 60.000 đ, EPS 4.000 đ → P/E = 15. Nghĩa là nếu lợi nhuận giữ nguyên, khoảng 15 năm lợi nhuận mới bằng giá bạn trả. Ngành trung bình P/E 12 thì cổ phiếu này đang đắt hơn mặt bằng ngành." },
  { id:"l6", stage:2, title:"Chọn doanh nghiệp tốt: lợi thế cạnh tranh", mins:10, xp:30,
    summary:"Doanh nghiệp tốt có 'hào kinh tế': thương hiệu mạnh, thị phần dẫn đầu, chi phí thấp nhất ngành hoặc mạng lưới khó sao chép. Hãy hiểu công ty kiếm tiền bằng cách nào trước khi mua.",
    points:["Trả lời được 3 câu: Công ty bán gì? Khách hàng là ai? Vì sao khách chọn họ thay vì đối thủ?","Ban lãnh đạo minh bạch, ít giao dịch cổ phiếu bất thường, cổ đông lớn gắn bó.","Tránh cổ phiếu 'đội lái', thanh khoản thấp, thông tin mập mờ dù giá tăng nóng.","Viết ra lý do mua và điều kiện bán trước khi xuống tiền (nhật ký đầu tư)."],
    example:"Một chuỗi bán lẻ có hàng nghìn cửa hàng và hệ thống logistics riêng sẽ khó bị đối thủ mới sao chép trong 1–2 năm — đó là lợi thế cạnh tranh bền vững hơn một sản phẩm hot theo mùa." },
  { id:"l7", stage:3, title:"Biểu đồ nến và xu hướng", mins:10, xp:30,
    summary:"Mỗi cây nến cho biết giá mở cửa, cao nhất, thấp nhất, đóng cửa trong một phiên. Xu hướng tăng là chuỗi đỉnh sau cao hơn đỉnh trước, đáy sau cao hơn đáy trước.",
    points:["Nến xanh: đóng cửa cao hơn mở cửa. Nến đỏ: đóng cửa thấp hơn mở cửa.","Đường trung bình động MA20/MA50 giúp nhìn xu hướng ngắn/trung hạn.","Ưu tiên mua khi xu hướng chính đang tăng, tránh 'bắt dao rơi' khi giá lao dốc.","Khối lượng giao dịch tăng cùng chiều giá xác nhận xu hướng đáng tin hơn."],
    example:"Cổ phiếu tạo đáy 40.000 → lên 48.000 → chỉnh về 44.000 → lên 55.000. Đáy sau (44.000) cao hơn đáy trước (40.000) và đỉnh sau cao hơn đỉnh trước: xu hướng tăng." },
  { id:"l8", stage:3, title:"Hỗ trợ, kháng cự và điểm mua", mins:10, xp:30,
    summary:"Hỗ trợ là vùng giá từng nhiều lần ngừng giảm; kháng cự là vùng giá từng nhiều lần ngừng tăng. Mua gần hỗ trợ giúp điểm cắt lỗ gần, rủi ro thấp hơn.",
    points:["Vẽ hỗ trợ/kháng cự theo vùng giá, không phải một con số duy nhất.","Phá vỡ kháng cự kèm khối lượng lớn có thể mở ra nhịp tăng mới.","Tỷ lệ lợi nhuận/rủi ro tối thiểu 2:1 — kỳ vọng lãi gấp đôi mức lỗ chấp nhận.","Đừng mua đuổi khi giá đã tăng nóng xa khỏi nền tích lũy."],
    example:"Cổ phiếu nhiều lần bật lên từ vùng 45.000–46.000. Mua tại 46.500, cắt lỗ nếu thủng 44.500 (rủi ro 2.000/cổ phiếu), mục tiêu kháng cự cũ 52.000 (lợi nhuận kỳ vọng 5.500) → tỷ lệ khoảng 2,75:1." },
  { id:"l9", stage:3, title:"Chỉ báo RSI, MACD — dùng đúng cách", mins:9, xp:25,
    summary:"RSI đo sức mạnh tương đối của giá (0–100); trên 70 thường gọi là quá mua, dưới 30 là quá bán. MACD theo dõi động lượng xu hướng. Chỉ báo là trợ lý, không phải quả cầu pha lê.",
    points:["RSI quá mua trong xu hướng tăng mạnh có thể kéo dài nhiều tuần — đừng bán chỉ vì RSI cao.","Phân kỳ: giá tạo đỉnh mới nhưng RSI không tạo đỉnh mới → động lượng yếu dần.","Kết hợp tối đa 2–3 chỉ báo; nhiều chỉ báo chồng chéo chỉ gây nhiễu.","Luôn kiểm chứng tín hiệu bằng xu hướng và hỗ trợ/kháng cự."],
    example:"Giá giảm về hỗ trợ cũ, RSI xuống 28 rồi quay đầu lên, nến xanh xuất hiện: đây là tổ hợp tín hiệu đáng theo dõi hơn là chỉ nhìn một mình RSI." },
  { id:"l10", stage:4, title:"Quản trị vị thế: mua bao nhiêu là đủ?", mins:9, xp:30,
    summary:"Nguyên tắc vàng: mỗi giao dịch chỉ rủi ro tối đa 1–2% tổng vốn. Từ mức cắt lỗ, bạn tính ngược ra số cổ phiếu được mua — thay vì mua theo cảm hứng.",
    points:["Số cổ phiếu = (Vốn × % rủi ro) / (Giá mua − Giá cắt lỗ).","Vốn 100 triệu, rủi ro 1% = 1 triệu. Mua 50.000, cắt lỗ 47.000 (lệch 3.000) → mua tối đa khoảng 333 cổ phiếu, làm tròn lô 300.","Không dồn toàn bộ vốn vào một cổ phiếu, dù 'chắc chắn' đến đâu.","Dùng máy tính vị thế trong tab Luyện tập để tính nhanh."],
    example:"Hai nhà đầu tư cùng vốn 100 triệu. Người A mua 1 mã 90 triệu, mã giảm 20% → lỗ 18 triệu. Người B chia 5 mã, mỗi mã rủi ro có kiểm soát, một mã giảm 20% chỉ lỗ khoảng 4 triệu và vẫn còn vốn cho cơ hội khác." },
  { id:"l11", stage:4, title:"Cắt lỗ, chốt lời và tâm lý giao dịch", mins:9, xp:30,
    summary:"Cắt lỗ là bảo hiểm của nhà đầu tư. Sai lầm phổ biến nhất: gồng lỗ vì hy vọng, chốt lãi quá sớm vì sợ. Hãy đặt kế hoạch trước khi mua và tuân thủ như một cái máy.",
    points:["Đặt điểm cắt lỗ ngay khi mua, dựa trên hỗ trợ kỹ thuật hoặc mức lỗ tối đa cho phép.","Không bình quân giá xuống với cổ phiếu đang có vấn đề cơ bản.","Ghi nhật ký: lý do mua, cảm xúc, kết quả — sau 20 giao dịch bạn sẽ thấy mẫu sai lầm của mình.","Tránh vay margin khi chưa có kinh nghiệm; đòn bẩy khuếch đại cả lãi lẫn lỗ."],
    example:"Mua 50.000, kế hoạch cắt lỗ 47.000. Giá về 47.000 bạn bán, lỗ 6% có kiểm soát. Nếu gồng và giá về 35.000, lỗ 30% — cần tăng lại 43% mới hòa vốn." },
  { id:"l12", stage:4, title:"Xây danh mục dài hạn và kế hoạch của bạn", mins:10, xp:35,
    summary:"Danh mục bền vững gồm nhiều nhóm ngành, có phần tiền mặt dự phòng và được rà soát định kỳ. Đầu tư là cuộc đua đường dài: kỷ luật và lãi kép thắng cảm xúc nhất thời.",
    points:["Đa dạng hóa 5–10 cổ phiếu thuộc các ngành khác nhau (ngân hàng, bán lẻ, công nghệ, sản xuất…).","Giữ quỹ dự phòng sinh hoạt 3–6 tháng ngoài thị trường chứng khoán.","Đầu tư định kỳ (DCA) một khoản cố định mỗi tháng giúp giảm rủi ro chọn sai thời điểm.","Rà soát danh mục mỗi quý: doanh nghiệp còn tốt không, lý do mua còn đúng không?"],
    example:"Mỗi tháng dành 3 triệu mua đều một quỹ ETF mô phỏng VN30 trong 10 năm: bạn mua được nhiều khi giá thấp, ít khi giá cao, và để lãi kép làm việc thay vì đoán đỉnh đáy." }
];

const EXERCISES = [
  { id:"e1", title:"Tính phí và thuế", scenario:"Bạn mua 200 cổ phiếu giá 50.000 đ, phí mua 0,15%. Sau đó bán toàn bộ cũng tại 50.000 đ, phí bán 0,15% và thuế bán 0,1%.",
    question:"Tổng chi phí vòng quay (mua + bán) là bao nhiêu?",
    options:["20.000 đ","40.000 đ","50.000 đ","10.000 đ"], answer:1,
    solution:["Giá trị giao dịch mỗi chiều: 200 × 50.000 = 10.000.000 đ.","Phí mua: 10.000.000 × 0,15% = 15.000 đ.","Phí bán: 15.000 đ. Thuế bán: 10.000.000 × 0,1% = 10.000 đ.","Tổng chi phí = 15.000 + 15.000 + 10.000 = 40.000 đ. Giá không đổi vẫn lỗ 40.000 đ — giao dịch quá nhiều sẽ bị chi phí ăn mòn."] },
  { id:"e2", title:"Tính P/E", scenario:"Cổ phiếu X giá 72.000 đ, lợi nhuận trên mỗi cổ phiếu (EPS) 4.000 đ. Trung bình ngành P/E = 14.",
    question:"P/E của X và nhận định đúng là?",
    options:["P/E = 18, đắt hơn mặt bằng ngành","P/E = 14, bằng ngành","P/E = 12, rẻ hơn ngành","P/E = 18, rẻ hơn ngành"], answer:0,
    solution:["P/E = Giá / EPS = 72.000 / 4.000 = 18.","So với ngành 14: nhà đầu tư đang trả đắt hơn cho mỗi đồng lợi nhuận của X.","Đắt hơn chưa chắc xấu — có thể vì X tăng trưởng nhanh hơn — nhưng bạn cần lý do rõ ràng, không mua chỉ vì 'giá đang tăng'."] },
  { id:"e3", title:"Lãi/lỗ thật sau chi phí", scenario:"Mua 100 cổ phiếu giá 40.000 đ (phí mua 0,15%). Bán tại 44.000 đ (phí bán 0,15%, thuế 0,1%).",
    question:"Lợi nhuận ròng của bạn khoảng bao nhiêu?",
    options:["400.000 đ","385.000 đ","370.000 đ","340.000 đ"], answer:1,
    solution:["Tiền mua: 100 × 40.000 = 4.000.000 đ; phí mua 6.000 đ → tổng chi 4.006.000 đ.","Tiền bán: 100 × 44.000 = 4.400.000 đ; phí bán 6.600 đ; thuế 4.400 đ → thu về 4.389.000 đ.","Lãi ròng = 4.389.000 − 4.006.000 = 383.000 đ ≈ 385.000 đ (làm tròn theo đáp án). Giá tăng 10% nhưng lãi ròng khoảng 9,6% vì chi phí."] },
  { id:"e4", title:"Quy mô vị thế", scenario:"Vốn 100 triệu đ. Bạn chấp nhận rủi ro 1% vốn cho một giao dịch. Giá mua 50.000 đ, điểm cắt lỗ 47.500 đ.",
    question:"Bạn nên mua tối đa khoảng bao nhiêu cổ phiếu (lô 100)?",
    options:["1.000 cổ phiếu","400 cổ phiếu","200 cổ phiếu","100 cổ phiếu"], answer:1,
    solution:["Mức lỗ tối đa cho phép: 100.000.000 × 1% = 1.000.000 đ.","Rủi ro mỗi cổ phiếu: 50.000 − 47.500 = 2.500 đ.","Số cổ phiếu = 1.000.000 / 2.500 = 400 cổ phiếu.","Kiểm tra: 400 × 50.000 = 20 triệu, tức 20% vốn cho một vị thế — hợp lý. Nếu cắt lỗ, bạn chỉ mất 1% vốn và còn nhiều cơ hội khác."] },
  { id:"e5", title:"Đọc xu hướng", scenario:"Cổ phiếu Y lần lượt: đáy 30.000 → đỉnh 38.000 → đáy 34.000 → đỉnh 45.000 → đáy 40.000.",
    question:"Xu hướng chính của Y là gì?",
    options:["Xu hướng giảm","Đi ngang không xu hướng","Xu hướng tăng (đỉnh sau, đáy sau đều cao hơn)","Không đủ dữ liệu"], answer:2,
    solution:["Đỉnh: 38.000 → 45.000 (cao hơn).","Đáy: 30.000 → 34.000 → 40.000 (cao dần).","Đỉnh sau cao hơn đỉnh trước + đáy sau cao hơn đáy trước = định nghĩa xu hướng tăng.","Chiến lược phù hợp: ưu tiên mua khi giá điều chỉnh về hỗ trợ, thay vì bán khống hay đứng ngoài chờ 'giá rẻ như cũ'."] },
  { id:"e6", title:"Tỷ lệ lợi nhuận/rủi ro", scenario:"Mua tại 46.500 đ, cắt lỗ 44.500 đ, mục tiêu chốt lời 50.500 đ.",
    question:"Tỷ lệ lợi nhuận kỳ vọng / rủi ro là bao nhiêu, có nên giao dịch?",
    options:["1:1 — tạm được","2:1 — đạt chuẩn tối thiểu","0,5:1 — rất tốt","4:1 — quá tốt"], answer:1,
    solution:["Rủi ro mỗi cổ phiếu: 46.500 − 44.500 = 2.000 đ.","Lợi nhuận kỳ vọng: 50.500 − 46.500 = 4.000 đ.","Tỷ lệ = 4.000 / 2.000 = 2:1, đạt chuẩn tối thiểu thường dùng.","Với tỷ lệ 2:1, bạn chỉ cần đúng khoảng 40% số giao dịch vẫn có thể hòa/lãi sau chi phí."] },
  { id:"e7", title:"Cờ đỏ báo cáo tài chính", scenario:"Công ty Z báo lãi 200 tỷ trong năm, nhưng dòng tiền từ hoạt động kinh doanh âm 150 tỷ, khoản phải thu tăng gấp 3 lần.",
    question:"Nhận định thận trọng nhất là?",
    options:["Lãi cao là tốt, mua ngay","Cần tìm hiểu vì sao lãi mà không có tiền — rủi ro chất lượng lợi nhuận","Dòng tiền không quan trọng","Phải thu tăng nghĩa là bán hàng tốt"], answer:1,
    solution:["Lãi kế toán 200 tỷ nhưng tiền kinh doanh âm 150 tỷ: lợi nhuận chưa chuyển thành tiền.","Khoản phải thu tăng gấp 3: công ty ghi nhận doanh thu nhưng khách chưa trả tiền, có thể phải trích lập dự phòng sau này.","Đây là cờ đỏ kinh điển về chất lượng lợi nhuận. Hãy đọc thuyết minh báo cáo tài chính trước khi quyết định."] },
  { id:"e8", title:"Cổ tức và giá điều chỉnh", scenario:"Cổ phiếu giá 30.000 đ, công ty chia cổ tức tiền mặt 2.000 đ/cổ phiếu. Ngày giao dịch không hưởng quyền, giá tham chiếu được điều chỉnh giảm tương ứng.",
    question:"Nếu bạn giữ cổ phiếu qua ngày chốt quyền, điều gì xảy ra?",
    options:["Bạn lãi ngay 2.000 đ/cổ phiếu","Giá giảm khoảng 2.000 đ và bạn nhận 2.000 đ cổ tức (trước thuế 5%) — không tự nhiên giàu lên","Cổ phiếu bị hủy niêm yết","Bạn phải nộp thêm tiền"], answer:1,
    solution:["Ngày không hưởng quyền, giá tham chiếu giảm tương ứng cổ tức: 30.000 → khoảng 28.000 đ.","Bạn nhận 2.000 đ cổ tức tiền mặt, bị khấu trừ thuế 5% còn 1.900 đ.","Tổng tài sản gần như không đổi ngay lập tức. Cổ tức tốt khi doanh nghiệp tạo ra tiền thật và duy trì được lâu dài, không phải 'tiền miễn phí'."] },
  { id:"e9", title:"RSI quá mua", scenario:"Cổ phiếu đang trong xu hướng tăng mạnh, giá tạo đỉnh mới liên tục, RSI ở mức 78 suốt 3 tuần.",
    question:"Hành động hợp lý nhất cho người đang giữ cổ phiếu?",
    options:["Bán hết ngay vì RSI trên 70","Giữ theo xu hướng, nâng điểm cắt lỗ/chốt lời dần; RSI cao trong xu hướng mạnh là bình thường","Mua thêm thật nhiều vì đang nóng","Vay margin mua thêm"], answer:1,
    solution:["RSI trên 70 chỉ nói động lượng tăng rất mạnh, không đảm bảo giá sẽ giảm ngay.","Trong xu hướng tăng mạnh, RSI có thể ở vùng quá mua nhiều tuần.","Cách xử lý chuyên nghiệp: giữ vị thế, dời điểm dừng lỗ lên theo hỗ trợ mới, chốt lời từng phần nếu giá quá xa nền."] },
  { id:"e10", title:"Bình quân giá xuống", scenario:"Bạn mua cổ phiếu tại 60.000 đ. Công ty công bố lỗ lớn, ban lãnh đạo bị điều tra, giá rơi về 40.000 đ. Một người bạn khuyên 'mua thêm để bình quân giá'.",
    question:"Lựa chọn đúng đắn nhất?",
    options:["Mua gấp đôi để giá vốn xuống 50.000 đ","Đánh giá lại luận điểm đầu tư; vấn đề cơ bản nghiêm trọng thì cắt lỗ, không bình quân giá xuống","Vay tiền mua thêm","Chờ giá về 60.000 mới bán bằng mọi giá"], answer:1,
    solution:["Giá giảm vì lý do cơ bản xấu đi (lỗ lớn, lãnh đạo bị điều tra) khác hẳn giảm do thị trường chung.","Bình quân giá xuống trong trường hợp này là ném thêm tiền vào doanh nghiệp đang có vấn đề.","Nguyên tắc: chỉ mua thêm khi luận điểm đầu tư còn nguyên vẹn và giá giảm do tâm lý thị trường."] },
  { id:"e11", title:"Đa dạng hóa danh mục", scenario:"Vốn 100 triệu. Phương án A: 100% vào một cổ phiếu ngân hàng. Phương án B: chia cho ngân hàng, bán lẻ, công nghệ, sản xuất và 10% tiền mặt.",
    question:"Vì sao phương án B thường an toàn hơn?",
    options:["Vì nhiều mã thì chắc chắn lãi hơn","Vì một ngành gặp khó không kéo sập toàn bộ danh mục; tiền mặt giúp nắm cơ hội khi giá giảm","Vì phí giao dịch rẻ hơn","Vì được công ty chứng khoán thưởng"], answer:1,
    solution:["Các ngành phản ứng khác nhau trước cùng một tin tức (lãi suất, tỷ giá, tiêu dùng).","Một mã giảm 30% trong danh mục B chỉ ảnh hưởng một phần nhỏ tổng vốn.","10% tiền mặt là 'đạn dự phòng' để mua khi thị trường hoảng loạn bán tháo."] },
  { id:"e12", title:"Lãi kép và đầu tư định kỳ", scenario:"Bạn đầu tư 3 triệu đ/tháng vào quỹ ETF, giả định lợi nhuận trung bình 10%/năm trong 10 năm (không đảm bảo).",
    question:"Tổng tiền bạn bỏ ra và giá trị ước tính cuối kỳ khoảng bao nhiêu?",
    options:["Bỏ 360 triệu, cuối kỳ khoảng 615 triệu","Bỏ 360 triệu, cuối kỳ đúng 360 triệu","Bỏ 36 triệu, cuối kỳ 615 triệu","Bỏ 360 triệu, cuối kỳ khoảng 400 triệu"], answer:0,
    solution:["Tổng tiền bỏ ra: 3 triệu × 12 tháng × 10 năm = 360 triệu đ.","Với lãi kép 10%/năm, khoản đầu tư định kỳ tăng trưởng thành khoảng 615 triệu đ (công thức giá trị tương lai của chuỗi tiền gửi).","Phần chênh khoảng 255 triệu đến từ lãi kép — thời gian là đồng minh lớn nhất của nhà đầu tư kỷ luật. Lưu ý: 10%/năm chỉ là giả định minh họa, thị trường không đảm bảo lợi nhuận."] }
];

const TERMS = [
  ["VN-Index","Chỉ số đại diện biến động giá của các cổ phiếu niêm yết trên sàn HOSE."],
  ["EPS","Lợi nhuận trên mỗi cổ phiếu = Lợi nhuận sau thuế / Số cổ phiếu lưu hành."],
  ["P/E","Giá chia EPS: bạn trả bao nhiêu đồng cho 1 đồng lợi nhuận."],
  ["P/B","Giá chia giá trị sổ sách mỗi cổ phiếu."],
  ["ROE","Tỷ suất lợi nhuận trên vốn chủ sở hữu: hiệu quả dùng vốn cổ đông."],
  ["Cổ tức","Phần lợi nhuận doanh nghiệp chia cho cổ đông, bằng tiền hoặc cổ phiếu."],
  ["T+2","Cổ phiếu/tiền về tài khoản sau 2 ngày làm việc kể từ ngày giao dịch."],
  ["Lệnh LO","Lệnh giới hạn: mua/bán tại mức giá bạn đặt hoặc tốt hơn."],
  ["Margin","Vay tiền của công ty chứng khoán để mua cổ phiếu — khuếch đại lãi và lỗ."],
  ["Cắt lỗ","Bán khi giá chạm mức lỗ định trước để bảo vệ vốn."],
  ["Hỗ trợ","Vùng giá mà lực mua thường xuất hiện, giá khó giảm sâu hơn."],
  ["Kháng cự","Vùng giá mà lực bán thường xuất hiện, giá khó tăng qua."],
  ["RSI","Chỉ báo động lượng 0–100; trên 70 quá mua, dưới 30 quá bán (tham khảo)."],
  ["MA20 / MA50","Đường trung bình giá 20/50 phiên, dùng nhìn xu hướng."],
  ["Thanh khoản","Mức độ dễ mua/bán; khối lượng giao dịch càng cao càng thanh khoản."],
  ["Vốn hóa","Giá cổ phiếu × số cổ phiếu lưu hành: quy mô thị trường của doanh nghiệp."],
  ["ETF","Quỹ hoán đổi danh mục mô phỏng một chỉ số, giao dịch như cổ phiếu."],
  ["DCA","Đầu tư định kỳ một khoản cố định bất kể giá lên hay xuống."],
  ["Biên độ giá","Giới hạn tăng/giảm tối đa trong ngày: HOSE ±7%, HNX ±10%, UPCoM ±15%."],
  ["Room ngoại","Tỷ lệ sở hữu tối đa của nhà đầu tư nước ngoài tại một doanh nghiệp."]
];

const SOURCES = [
  { name:"CafeF", cat:"Tin tức", url:"https://cafef.vn/", desc:"Tin tài chính, chứng khoán, doanh nghiệp cập nhật liên tục." },
  { name:"Vietstock", cat:"Dữ liệu", url:"https://vietstock.vn/", desc:"Dữ liệu cổ phiếu, báo cáo tài chính, lịch sự kiện doanh nghiệp." },
  { name:"VnEconomy", cat:"Tin tức", url:"https://vneconomy.vn/", desc:"Kinh tế vĩ mô, chính sách, thị trường chứng khoán." },
  { name:"VnExpress Kinh doanh", cat:"Tin tức", url:"https://vnexpress.net/kinh-doanh", desc:"Tin kinh doanh dễ đọc cho người mới." },
  { name:"FireAnt", cat:"Dữ liệu", url:"https://fireant.vn/", desc:"Bảng giá, biểu đồ, phân tích và cộng đồng nhà đầu tư." },
  { name:"TradingView", cat:"Biểu đồ", url:"https://www.tradingview.com/", desc:"Biểu đồ kỹ thuật chuyên nghiệp, vẽ hỗ trợ/kháng cự, chỉ báo." },
  { name:"HOSE (HSX)", cat:"Chính thức", url:"https://www.hsx.vn/", desc:"Sở Giao dịch Chứng khoán TP.HCM: niêm yết, công bố thông tin." },
  { name:"HNX", cat:"Chính thức", url:"https://hnx.vn/", desc:"Sở Giao dịch Chứng khoán Hà Nội, gồm UPCoM và trái phiếu." },
  { name:"Ủy ban Chứng khoán Nhà nước", cat:"Chính thức", url:"https://www.ssc.gov.vn/", desc:"Cơ quan quản lý thị trường: quy định, cảnh báo, xử phạt." },
  { name:"SSI", cat:"Công ty chứng khoán", url:"https://www.ssi.com.vn/", desc:"Công ty chứng khoán lớn, có báo cáo phân tích và học viện đầu tư." },
  { name:"VPS", cat:"Công ty chứng khoán", url:"https://www.vps.com.vn/", desc:"Thị phần môi giới lớn, nền tảng giao dịch phổ biến." },
  { name:"TCBS", cat:"Công ty chứng khoán", url:"https://tcbs.com.vn/", desc:"Nền tảng số, quỹ mở và trái phiếu doanh nghiệp." },
  { name:"DNSE", cat:"Công ty chứng khoán", url:"https://www.dnse.com.vn/", desc:"Giao dịch số, phái sinh và nội dung học đầu tư." },
  { name:"VNDIRECT", cat:"Công ty chứng khoán", url:"https://www.vndirect.com.vn/", desc:"Báo cáo phân tích vĩ mô, ngành và doanh nghiệp." },
  { name:"Vietcap", cat:"Công ty chứng khoán", url:"https://www.vietcap.com.vn/", desc:"Phân tích doanh nghiệp niêm yết chất lượng cao." },
  { name:"MBS", cat:"Công ty chứng khoán", url:"https://mbs.com.vn/", desc:"Công ty chứng khoán thuộc ngân hàng MB, báo cáo thị trường." }
];

const SIM_STOCKS = [
  { sym:"FPT", name:"Công nghệ FPT (mô phỏng)", price:135000, seed:7 },
  { sym:"VCB", name:"Vietcombank (mô phỏng)", price:92000, seed:3 },
  { sym:"HPG", name:"Hòa Phát (mô phỏng)", price:28500, seed:5 },
  { sym:"VNM", name:"Vinamilk (mô phỏng)", price:68000, seed:2 },
  { sym:"MWG", name:"Thế Giới Di Động (mô phỏng)", price:62000, seed:9 },
  { sym:"SSI", name:"Chứng khoán SSI (mô phỏng)", price:36000, seed:4 }
];

/* ---------- Trạng thái & lưu trữ ---------- */
const KEY = "hoc-chung-khoan-vn-v1";
const todayStr = () => new Date().toISOString().slice(0, 10);
let state = loadState();
function defaultState() {
  return {
    xp: 0, doneLessons: [], doneExercises: [], savedLessons: [], favSources: [],
    studyDays: [], goalMins: 20, reminder: "20:30",
    sim: { cash: 100000000, positions: {}, trades: [], session: 1,
           prices: Object.fromEntries(SIM_STOCKS.map(s => [s.sym, s.price])) }
  };
}
function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultState();
    const s = Object.assign(defaultState(), JSON.parse(raw));
    s.sim = Object.assign(defaultState().sim, s.sim || {});
    return s;
  } catch (e) { return defaultState(); }
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
function markStudied() {
  const t = todayStr();
  if (!state.studyDays.includes(t)) state.studyDays.push(t);
}
function streak() {
  const days = new Set(state.studyDays);
  let n = 0; const d = new Date();
  if (!days.has(todayStr())) d.setDate(d.getDate() - 1);
  while (days.has(d.toISOString().slice(0, 10))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function level() { return Math.floor(state.xp / 100) + 1; }
function addXP(n, why) {
  const before = state.xp; state.xp += n; markStudied(); save();
  toast("+" + n + " XP" + (why ? " — " + why : ""));
  animateXP(before, state.xp);
}

/* ---------- Tiện ích ---------- */
const $ = s => document.querySelector(s);
const fmt = n => Math.round(n).toLocaleString("vi-VN") + " đ";
const norm = s => (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2600);
}
function animateXP(from, to) {
  document.querySelectorAll("[data-xp]").forEach(el => {
    const start = performance.now();
    const step = now => {
      const p = Math.min(1, (now - start) / 700);
      el.textContent = Math.round(from + (to - from) * p);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}
function confetti() {
  const c = $("#confetti"), ctx = c.getContext("2d");
  c.width = innerWidth; c.height = innerHeight;
  const colors = ["#22c55e", "#0ea5e9", "#f59e0b", "#ec4899", "#a78bfa"];
  const parts = Array.from({ length: 110 }, () => ({
    x: Math.random() * c.width, y: -20 - Math.random() * c.height * 0.3,
    w: 6 + Math.random() * 7, h: 8 + Math.random() * 8,
    vy: 2.4 + Math.random() * 3.4, vx: -1.6 + Math.random() * 3.2,
    rot: Math.random() * Math.PI, vr: -0.12 + Math.random() * 0.24,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));
  const t0 = performance.now();
  (function frame(now) {
    ctx.clearRect(0, 0, c.width, c.height);
    parts.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.color; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
    });
    if (now - t0 < 2100) requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, c.width, c.height);
  })(t0);
  if (navigator.vibrate) navigator.vibrate(60);
}

/* ---------- Chia sẻ ---------- */
async function shareApp(text) {
  const url = location.href.split("#")[0];
  const data = { title: "Học Chứng Khoán Việt Nam", text: text || "📈 Cài app Học Chứng Khoán Việt Nam miễn phí: mở link này rồi bấm nút 📲 Cài app (iPhone: Chia sẻ → Thêm vào màn hình chính). Có lộ trình học, bài tập kèm lời giải, giao dịch mô phỏng 100 triệu tiền ảo.", url };
  if (navigator.share) {
    try { await navigator.share(data); return; } catch (e) { if (e && e.name === "AbortError") return; }
  }
  try {
    await navigator.clipboard.writeText(data.text + " " + url);
    toast("✅ Đã sao chép link — dán gửi cho bạn bè nhé!");
  } catch (e) {
    prompt("Sao chép link này để chia sẻ:", url);
  }
}


/* ---------- Cài app lên điện thoại (PWA) ---------- */
let deferredInstallPrompt = null;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredInstallPrompt = e; });
window.addEventListener("appinstalled", () => { deferredInstallPrompt = null; toast("🎉 Đã cài app! Mở từ màn hình chính để học mỗi ngày nhé."); });
function isInstalledApp() {
  return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
}
async function installApp() {
  if (isInstalledApp()) { toast("✅ App đã được cài trên máy này rồi."); return; }
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    if (choice && choice.outcome === "accepted") toast("🎉 Đang cài app lên điện thoại…");
    return;
  }
  const ua = navigator.userAgent || "";
  if (/iPhone|iPad|iPod/i.test(ua)) {
    alert("📲 Cài app trên iPhone:\n\n1) Mở link này bằng Safari\n2) Bấm nút Chia sẻ (hình vuông có mũi tên lên) ở thanh dưới\n3) Chọn \"Thêm vào màn hình chính\"\n4) Bấm \"Thêm\"\n\nXong! App sẽ có biểu tượng riêng trên màn hình chính như app thật.");
  } else if (/Android/i.test(ua)) {
    alert("📲 Cài app trên Android:\n\n1) Mở link này bằng Chrome\n2) Bấm menu ⋮ ở góc trên bên phải\n3) Chọn \"Cài đặt ứng dụng\" hoặc \"Thêm vào màn hình chính\"\n\nXong! App sẽ có biểu tượng riêng trên màn hình chính như app thật.");
  } else {
    alert("📲 Cài app:\n\nTrên điện thoại, mở link này rồi chọn \"Thêm vào màn hình chính\" (iPhone Safari: Chia sẻ → Thêm vào màn hình chính; Android Chrome: menu ⋮ → Cài đặt ứng dụng).\n\nTrên máy tính Chrome/Edge: bấm biểu tượng cài đặt ở cuối thanh địa chỉ.");
  }
}
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}

/* ---------- Điều hướng tab ---------- */
let currentTab = "home";
function goTab(tab) {
  currentTab = tab;
  document.querySelectorAll(".tab-page").forEach(p => p.classList.toggle("active", p.id === "page-" + tab));
  document.querySelectorAll(".bottom-nav button").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
  window.scrollTo({ top: 0, behavior: "smooth" });
  renderAll();
}
document.querySelectorAll(".bottom-nav button").forEach(b => b.addEventListener("click", () => goTab(b.dataset.tab)));

/* ---------- Bảng giá chạy (mô phỏng) ---------- */
function renderTicker() {
  const items = SIM_STOCKS.map(s => {
    const p = state.sim.prices[s.sym];
    const chg = ((p - s.price) / s.price * 100);
    const cls = chg > 0.05 ? "up" : chg < -0.05 ? "down" : "flat";
    const arrow = chg > 0.05 ? "▲" : chg < -0.05 ? "▼" : "■";
    return `<span>${s.sym} <b>${p.toLocaleString("vi-VN")}</b> <span class="${cls}">${arrow} ${chg >= 0 ? "+" : ""}${chg.toFixed(2)}%</span></span>`;
  }).join("");
  $("#tickerTrack").innerHTML = items + items;
}

/* ---------- Trang chủ ---------- */
function nextLesson() { return LESSONS.find(l => !state.doneLessons.includes(l.id)); }
function reminderBanner() {
  const now = new Date();
  const [h, m] = (state.reminder || "20:30").split(":").map(Number);
  const due = now.getHours() > h || (now.getHours() === h && now.getMinutes() >= m);
  if (due && !state.studyDays.includes(todayStr()))
    return `<div class="banner">⏰ <b>Đến giờ học rồi!</b> Bạn hẹn nhắc lúc ${state.reminder}. Học 1 bài ngắn ${state.goalMins} phút để giữ chuỗi ngày học nhé.</div>`;
  return "";
}
function renderHome() {
  const nl = nextLesson();
  const pct = Math.round(state.doneLessons.length / LESSONS.length * 100);
  $("#page-home").innerHTML = `
    ${reminderBanner()}
    <div class="hero">
      <h2>Trở thành nhà đầu tư giỏi,<br>từng bài học mỗi ngày 📈</h2>
      <p>Lộ trình 4 chặng • 12 bài học • 12 bài tập mô phỏng kèm lời giải • Giao dịch tiền ảo 100 triệu đồng. Học và luyện tập an toàn trước khi dùng tiền thật.</p>
      <div class="hero-btns">
        <button class="btn btn-white" onclick="goTab('roadmap')">${nl ? "▶ Học tiếp: " + nl.title.split(":")[0] : "🎓 Đã học hết lộ trình"}</button>
        <button class="btn btn-ghost" onclick="openSearch()">🔍 Tìm kiếm nhanh</button>
        <button class="btn btn-ghost" onclick="installApp()">📲 Cài app lên điện thoại</button>
        <button class="btn btn-ghost" onclick="shareApp()">🔗 Chia sẻ link cài app</button>
      </div>
    </div>
    <div class="grid">
      <div class="stat"><div class="num">⭐ <span data-xp>${state.xp}</span></div><div class="lbl">XP — Cấp độ ${level()}</div></div>
      <div class="stat"><div class="num">🔥 ${streak()}</div><div class="lbl">Chuỗi ngày học liên tục</div></div>
      <div class="stat"><div class="num">🎯 ${state.doneLessons.length}/${LESSONS.length}</div><div class="lbl">Bài học đã hoàn thành</div></div>
      <div class="stat"><div class="num">✏️ ${state.doneExercises.length}/${EXERCISES.length}</div><div class="lbl">Bài tập làm đúng</div></div>
    </div>
    <div class="card">
      <h3>Tiến độ lộ trình: ${pct}%</h3>
      <div class="progressbar"><i style="width:${pct}%"></i></div>
      <p>${nl ? "Bài tiếp theo dành cho bạn: <b>" + nl.title + "</b> (" + nl.mins + " phút, +" + nl.xp + " XP)." : "Bạn đã hoàn thành toàn bộ lộ trình. Hãy luyện mô phỏng và ôn lại bài tập!"}</p>
      ${nl ? `<button class="btn btn-primary" onclick="openLesson('${nl.id}')">Mở bài học ngay</button>` : ""}
    </div>
    <div class="card">
      <h3>💡 Nguyên tắc của nhà đầu tư giỏi</h3>
      <p>1) Hiểu doanh nghiệp trước khi mua. 2) Mỗi giao dịch chỉ rủi ro 1–2% vốn. 3) Cắt lỗ theo kế hoạch, không gồng lỗ. 4) Đa dạng hóa và kiên nhẫn với lãi kép.</p>
      <button class="btn btn-share" onclick="shareApp('Mình đang học đầu tư chứng khoán Việt Nam với lộ trình + bài tập mô phỏng này, bạn học cùng nhé!')">↗ Rủ bạn bè học cùng</button>
    </div>
    <p class="note">App phục vụ học tập và mô phỏng. Giá cổ phiếu trong app là giá mô phỏng, không phải giá thị trường thật. Nội dung không phải tư vấn đầu tư; hãy kiểm chứng từ nguồn chính thức và tự chịu trách nhiệm với quyết định của mình.</p>`;
}

/* ---------- Lộ trình & bài học ---------- */
function renderRoadmap() {
  $("#page-roadmap").innerHTML = `<h2 class="section-title">🗺️ Lộ trình 4 chặng — 12 bài học</h2>` +
    STAGES.map(st => `
      <div class="stage">
        <div class="stage-head"><div class="stage-badge">${st.icon}</div>
          <div><b>${st.name}</b><div class="note">${st.desc}</div></div></div>
        ${LESSONS.filter(l => l.stage === st.id).map(l => `
          <button class="lesson ${state.doneLessons.includes(l.id) ? "done" : ""}" onclick="openLesson('${l.id}')">
            <span class="dot">${state.doneLessons.includes(l.id) ? "✓" : LESSONS.indexOf(l) + 1}</span>
            <span><b>${l.title}</b><br><span class="meta">⏱ ${l.mins} phút • ⭐ +${l.xp} XP ${state.savedLessons.includes(l.id) ? "• 🔖 Đã lưu" : ""}</span></span>
          </button>`).join("")}
      </div>`).join("");
}
function openLesson(id) {
  const l = LESSONS.find(x => x.id === id); if (!l) return;
  $("#lessonTitle").textContent = l.title;
  const done = state.doneLessons.includes(id);
  const saved = state.savedLessons.includes(id);
  $("#lessonBody").innerHTML = `
    <div class="lesson-body">
      <span class="tag">${STAGES[l.stage - 1].name}</span><span class="tag amber">⏱ ${l.mins} phút</span><span class="tag green">⭐ +${l.xp} XP</span>
      <p><b>${l.summary}</b></p>
      <ul>${l.points.map(p => `<li>${p}</li>`).join("")}</ul>
      <div class="example"><b>📌 Ví dụ thực tế:</b><br>${l.example}</div>
      <div class="chip-row">
        <button class="btn btn-primary" id="btnDoneLesson" ${done ? "disabled" : ""}>${done ? "✅ Đã hoàn thành" : "Hoàn thành bài học (+" + l.xp + " XP)"}</button>
        <button class="btn" id="btnSaveLesson">${saved ? "🔖 Bỏ lưu" : "🔖 Lưu bài này"}</button>
        <button class="btn btn-share" id="btnShareLesson">↗ Chia sẻ bài học</button>
        <button class="btn" id="btnAskLesson">🤖 Hỏi ChatGPT về bài này</button>
      </div>
    </div>`;
  $("#lessonOverlay").hidden = false;
  $("#btnDoneLesson").onclick = () => {
    if (!state.doneLessons.includes(id)) {
      state.doneLessons.push(id); addXP(l.xp, "hoàn thành bài học"); confetti(); save();
    }
    $("#lessonOverlay").hidden = true; renderAll();
  };
  $("#btnSaveLesson").onclick = () => {
    const i = state.savedLessons.indexOf(id);
    if (i >= 0) state.savedLessons.splice(i, 1); else state.savedLessons.push(id);
    save(); openLesson(id); renderAll();
  };
  $("#btnShareLesson").onclick = () => shareApp("Bài học chứng khoán hay: \"" + l.title + "\" — " + l.summary);
  $("#btnAskLesson").onclick = () => askChatGPT("Giải thích dễ hiểu cho người mới về chủ đề chứng khoán Việt Nam: " + l.title + ". Cho ví dụ bằng số cụ thể và lưu ý rủi ro.");
}

/* ---------- Luyện tập ---------- */
function renderPractice() {
  $("#page-practice").innerHTML = `
    <h2 class="section-title">✏️ 12 bài tập mô phỏng — lời giải chi tiết</h2>
    <p class="note">Chọn đáp án để chấm ngay. Đúng được +15 XP và pháo giấy 🎉, sai sẽ rung và hiện lời giải từng bước để bạn hiểu tận gốc.</p>
    ${EXERCISES.map((e, i) => `
      <div class="card exercise" id="ex-${e.id}">
        <h3>${i + 1}. ${e.title} ${state.doneExercises.includes(e.id) ? '<span class="tag green">✅ Đã đúng</span>' : ""}</h3>
        <div class="scenario">${e.scenario}</div>
        <p><b>${e.question}</b></p>
        ${e.options.map((o, j) => `<button class="option" onclick="answerExercise('${e.id}',${j},this)">${"ABCD"[j]}. ${o}</button>`).join("")}
        <div class="solution" id="sol-${e.id}">
          <b>📝 Lời giải chi tiết:</b>
          <ol>${e.solution.map(s => `<li>${s}</li>`).join("")}</ol>
        </div>
      </div>`).join("")}
    <div class="card">
      <h3>🧮 Máy tính vị thế (quản trị rủi ro)</h3>
      <div class="calc-grid">
        <div><label>Tổng vốn (đ)</label><input id="calcCapital" type="number" value="100000000"></div>
        <div><label>Rủi ro mỗi giao dịch (%)</label><input id="calcRisk" type="number" value="1" step="0.5"></div>
        <div><label>Giá mua (đ)</label><input id="calcBuy" type="number" value="50000"></div>
        <div><label>Giá cắt lỗ (đ)</label><input id="calcStop" type="number" value="47500"></div>
      </div>
      <button class="btn btn-primary" style="margin-top:12px" onclick="calcPosition()">Tính số cổ phiếu nên mua</button>
      <div class="big-result" id="calcResult"></div>
    </div>
    <div class="card">
      <h3>🧮 Máy tính P/E</h3>
      <div class="calc-grid">
        <div><label>Giá cổ phiếu (đ)</label><input id="pePrice" type="number" value="60000"></div>
        <div><label>EPS (đ)</label><input id="peEps" type="number" value="4000"></div>
      </div>
      <button class="btn btn-primary" style="margin-top:12px" onclick="calcPE()">Tính P/E</button>
      <div class="big-result" id="peResult"></div>
    </div>`;
}
function answerExercise(id, choice, btn) {
  const e = EXERCISES.find(x => x.id === id);
  const card = $("#ex-" + id);
  card.querySelectorAll(".option").forEach((o, j) => {
    o.classList.remove("correct", "wrong");
    if (j === e.answer) o.classList.add("correct");
  });
  $("#sol-" + id).classList.add("show");
  if (choice === e.answer) {
    confetti();
    if (!state.doneExercises.includes(id)) {
      state.doneExercises.push(id); save(); addXP(15, "làm đúng bài tập");
      setTimeout(renderAll, 900);
    } else toast("✅ Đúng rồi! Bạn đã làm đúng bài này trước đó.");
  } else {
    btn.classList.add("wrong");
    if (navigator.vibrate) navigator.vibrate([70, 40, 70]);
    toast("❌ Chưa đúng — xem lời giải chi tiết bên dưới nhé.");
    markStudied(); save();
  }
}
function calcPosition() {
  const cap = +$("#calcCapital").value, risk = +$("#calcRisk").value;
  const buy = +$("#calcBuy").value, stop = +$("#calcStop").value;
  if (!(cap > 0 && risk > 0 && buy > stop && stop > 0)) { $("#calcResult").textContent = "⚠️ Kiểm tra lại số liệu: giá mua phải lớn hơn giá cắt lỗ."; return; }
  const maxLoss = cap * risk / 100;
  const shares = Math.floor(maxLoss / (buy - stop) / 100) * 100;
  $("#calcResult").innerHTML = `Mua tối đa <b>${shares.toLocaleString("vi-VN")} cổ phiếu</b> (${fmt(shares * buy)}), lỗ tối đa nếu cắt lỗ: ${fmt(shares * (buy - stop))}.`;
}
function calcPE() {
  const p = +$("#pePrice").value, eps = +$("#peEps").value;
  if (!(p > 0 && eps > 0)) { $("#peResult").textContent = "⚠️ EPS phải dương mới tính được P/E có ý nghĩa."; return; }
  $("#peResult").textContent = "P/E = " + (p / eps).toFixed(1) + " lần — bạn trả " + (p / eps).toFixed(1) + " đồng cho mỗi 1 đồng lợi nhuận. Hãy so với trung bình ngành!";
}

/* ---------- Giao dịch mô phỏng ---------- */
function simEquity() {
  let v = state.sim.cash;
  for (const [sym, pos] of Object.entries(state.sim.positions)) v += pos.qty * state.sim.prices[sym];
  return v;
}
function sparkline(sym) {
  const s = SIM_STOCKS.find(x => x.sym === sym);
  let v = s.price, pts = [];
  let seed = s.seed * 997 + state.sim.session * 131;
  for (let i = 0; i < 24; i++) {
    seed = (seed * 9301 + 49297) % 233280;
    v *= 1 + ((seed / 233280) - 0.485) * 0.03;
    pts.push(v);
  }
  pts.push(state.sim.prices[sym]);
  const min = Math.min(...pts), max = Math.max(...pts), range = (max - min) || 1;
  const coords = pts.map((p, i) => (i / (pts.length - 1) * 110).toFixed(1) + "," + (34 - (p - min) / range * 30).toFixed(1)).join(" ");
  const up = pts[pts.length - 1] >= pts[0];
  return `<svg width="110" height="36" viewBox="0 0 110 36"><polyline points="${coords}" fill="none" stroke="${up ? "#22c55e" : "#ef4444"}" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
}
function renderSim() {
  const eq = simEquity(), pnl = eq - 100000000;
  const posRows = Object.entries(state.sim.positions).filter(([, p]) => p.qty > 0).map(([sym, p]) => {
    const cur = state.sim.prices[sym], val = p.qty * cur, pl = (cur - p.avg) * p.qty;
    return `<tr><td><b>${sym}</b></td><td>${p.qty.toLocaleString("vi-VN")}</td><td>${p.avg.toLocaleString("vi-VN")}</td><td>${cur.toLocaleString("vi-VN")}</td><td>${fmt(val)}</td><td class="${pl >= 0 ? "up" : "down"}">${pl >= 0 ? "+" : ""}${fmt(pl)}</td></tr>`;
  }).join("");
  $("#page-sim").innerHTML = `
    <h2 class="section-title">💹 Giao dịch mô phỏng — 100 triệu tiền ảo</h2>
    <p class="note">⚠️ Giá dưới đây là <b>giá mô phỏng</b> để luyện tập (không phải giá thật). Phí mô phỏng 0,15% mỗi chiều, thuế bán 0,1%, lô 100 cổ phiếu — giống chi phí thật để bạn quen tay.</p>
    <div class="grid">
      <div class="stat"><div class="num">${fmt(state.sim.cash)}</div><div class="lbl">Tiền mặt còn lại</div></div>
      <div class="stat"><div class="num">${fmt(eq)}</div><div class="lbl">Tổng tài sản (phiên ${state.sim.session})</div></div>
      <div class="stat"><div class="num ${pnl >= 0 ? "up" : "down"}">${pnl >= 0 ? "+" : ""}${fmt(pnl)}</div><div class="lbl">Lãi/lỗ so với vốn đầu (${(pnl / 1000000).toFixed(2)}%)</div></div>
    </div>
    <div class="chip-row">
      <button class="btn btn-primary" onclick="nextSession()">▶ Phiên giao dịch mới (giá biến động)</button>
      <button class="btn" onclick="resetSim()">↺ Chơi lại từ 100 triệu</button>
      <button class="btn btn-share" onclick="shareAchievement()">↗ Chia sẻ thành tích</button>
    </div>
    ${SIM_STOCKS.map(s => {
      const p = state.sim.prices[s.sym];
      const chg = (p - s.price) / s.price * 100;
      const owned = (state.sim.positions[s.sym] || {}).qty || 0;
      return `<div class="stock">
        <div><div class="sym">${s.sym} ${owned ? `<span class="tag green">Đang giữ ${owned}</span>` : ""}</div><div class="name">${s.name}</div>${sparkline(s.sym)}</div>
        <div>
          <div class="price">${p.toLocaleString("vi-VN")} đ</div>
          <div class="${chg >= 0 ? "up" : "down"}" style="text-align:right;font-weight:700">${chg >= 0 ? "▲ +" : "▼ "}${chg.toFixed(2)}%</div>
          <div class="trade-row" style="margin-top:8px">
            <input class="qty" id="qty-${s.sym}" type="number" value="100" step="100" min="100" aria-label="Số lượng ${s.sym}">
            <button class="btn btn-small btn-primary" onclick="trade('${s.sym}','buy')">MUA</button>
            <button class="btn btn-small" style="background:#7f1d1d;color:#fff;border:none" onclick="trade('${s.sym}','sell')">BÁN</button>
          </div>
        </div>
      </div>`;
    }).join("")}
    <div class="card">
      <h3>📦 Danh mục của bạn</h3>
      ${posRows ? `<div style="overflow-x:auto"><table><tr><th>Mã</th><th>SL</th><th>Giá vốn</th><th>Giá mô phỏng</th><th>Giá trị</th><th>Lãi/lỗ</th></tr>${posRows}</table></div>` : "<p>Chưa có cổ phiếu nào. Hãy phân tích một mã, tính vị thế rồi mua thử lô đầu tiên!</p>"}
    </div>
    <div class="card">
      <h3>🧾 Lịch sử giao dịch mô phỏng</h3>
      ${state.sim.trades.length ? state.sim.trades.slice(-8).reverse().map(t => `<p style="margin:4px 0">Phiên ${t.session}: <b class="${t.side === "buy" ? "up" : "down"}">${t.side === "buy" ? "MUA" : "BÁN"}</b> ${t.qty} ${t.sym} @ ${t.price.toLocaleString("vi-VN")} đ — phí/thuế ${fmt(t.fee)}</p>`).join("") : "<p>Chưa có giao dịch nào.</p>"}
    </div>`;
}
function trade(sym, side) {
  const qty = Math.floor((+document.getElementById("qty-" + sym).value || 0) / 100) * 100;
  const price = state.sim.prices[sym];
  if (qty <= 0) { toast("⚠️ Số lượng phải là bội số của 100 (1 lô)."); return; }
  const value = qty * price;
  if (side === "buy") {
    const fee = value * 0.0015;
    if (value + fee > state.sim.cash) { toast("⚠️ Không đủ tiền mặt (cần " + fmt(value + fee) + " gồm phí)."); return; }
    state.sim.cash -= value + fee;
    const pos = state.sim.positions[sym] || { qty: 0, avg: 0 };
    pos.avg = (pos.avg * pos.qty + value) / (pos.qty + qty);
    pos.qty += qty; state.sim.positions[sym] = pos;
    state.sim.trades.push({ session: state.sim.session, side, sym, qty, price, fee });
    toast("✅ Đã mua mô phỏng " + qty + " " + sym + ". Phí: " + fmt(fee));
  } else {
    const pos = state.sim.positions[sym];
    if (!pos || pos.qty < qty) { toast("⚠️ Bạn không giữ đủ " + qty + " cổ phiếu " + sym + " để bán."); return; }
    const fee = value * 0.0015 + value * 0.001;
    state.sim.cash += value - fee;
    pos.qty -= qty;
    if (pos.qty === 0) delete state.sim.positions[sym];
    state.sim.trades.push({ session: state.sim.session, side, sym, qty, price, fee });
    toast("✅ Đã bán mô phỏng " + qty + " " + sym + ". Phí + thuế: " + fmt(fee));
    confetti();
  }
  markStudied(); save(); renderAll();
}
function nextSession() {
  state.sim.session++;
  SIM_STOCKS.forEach(s => {
    const move = (Math.random() - 0.485) * 0.07;
    state.sim.prices[s.sym] = Math.max(1000, Math.round(state.sim.prices[s.sym] * (1 + move) / 50) * 50);
  });
  markStudied(); save(); renderAll();
  toast("📅 Phiên " + state.sim.session + ": giá mô phỏng đã biến động. Kiểm tra danh mục của bạn!");
}
function resetSim() {
  if (!confirm("Chơi lại mô phỏng từ 100 triệu tiền ảo? Danh mục và lịch sử mô phỏng sẽ bị xóa.")) return;
  state.sim = defaultState().sim; save(); renderAll(); toast("↺ Đã đặt lại tài khoản mô phỏng 100 triệu.");
}
function shareAchievement() {
  const eq = simEquity(), pnl = eq - 100000000;
  shareApp("Thành tích học chứng khoán của mình: ⭐ " + state.xp + " XP (cấp " + level() + "), 🔥 chuỗi " + streak() + " ngày học, danh mục mô phỏng " + fmt(eq) + " (" + (pnl >= 0 ? "+" : "") + fmt(pnl) + "). Học cùng mình nhé!");
}

/* ---------- Nguồn học ---------- */
let sourceFilter = "Tất cả", sourceQuery = "";
function renderSources() {
  const cats = ["Tất cả", ...new Set(SOURCES.map(s => s.cat)), "⭐ Yêu thích"];
  const list = SOURCES.filter(s =>
    (sourceFilter === "Tất cả" || (sourceFilter === "⭐ Yêu thích" ? state.favSources.includes(s.name) : s.cat === sourceFilter)) &&
    (!sourceQuery || norm(s.name + " " + s.desc + " " + s.cat).includes(norm(sourceQuery))));
  $("#page-sources").innerHTML = `
    <h2 class="section-title">📚 Nguồn học & dữ liệu uy tín</h2>
    <p class="note">Bấm tên nguồn để mở trang thật ở tab mới. Gõ không dấu để lọc nhanh, bấm ☆ để lưu yêu thích.</p>
    <input id="sourceSearch" type="search" placeholder="Tìm nguồn: cafef, bieu do, chinh thuc…" value="${sourceQuery.replace(/"/g, "&quot;")}">
    <div class="chip-row">${cats.map(c => `<button class="chip ${c === sourceFilter ? "on" : ""}" onclick="setSourceFilter('${c}')">${c}</button>`).join("")}</div>
    ${list.length ? list.map(s => `
      <div class="source">
        <div>
          <a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.name} ↗</a>
          <span class="tag">${s.cat}</span>
          <p>${s.desc}</p>
          <p class="note">${s.url}</p>
        </div>
        <button class="fav ${state.favSources.includes(s.name) ? "on" : ""}" onclick="toggleFav('${s.name.replace(/'/g, "\\'")}')" aria-label="Lưu yêu thích ${s.name}">${state.favSources.includes(s.name) ? "★" : "☆"}</button>
      </div>`).join("") : "<div class='card'><p>Không tìm thấy nguồn phù hợp. Thử từ khóa khác nhé.</p></div>"}`;
  const inp = $("#sourceSearch");
  inp.addEventListener("input", () => { sourceQuery = inp.value; renderSources(); const n = $("#sourceSearch"); n.focus(); n.setSelectionRange(n.value.length, n.value.length); });
}
function setSourceFilter(c) { sourceFilter = c; renderSources(); }
function toggleFav(name) {
  const i = state.favSources.indexOf(name);
  if (i >= 0) state.favSources.splice(i, 1); else { state.favSources.push(name); toast("⭐ Đã lưu " + name + " vào yêu thích."); }
  save(); renderSources();
}

/* ---------- Tiến độ & cài đặt ---------- */
function renderProgress() {
  const pctL = Math.round(state.doneLessons.length / LESSONS.length * 100);
  const pctE = Math.round(state.doneExercises.length / EXERCISES.length * 100);
  const xpInLevel = state.xp % 100;
  $("#page-progress").innerHTML = `
    <h2 class="section-title">🏆 Tiến độ & nhắc học</h2>
    <div class="grid">
      <div class="stat"><div class="num">⭐ <span data-xp>${state.xp}</span></div><div class="lbl">XP — Cấp độ ${level()} (còn ${100 - xpInLevel} XP lên cấp)</div></div>
      <div class="stat"><div class="num">🔥 ${streak()} ngày</div><div class="lbl">Chuỗi học liên tục</div></div>
      <div class="stat"><div class="num">📅 ${state.studyDays.length}</div><div class="lbl">Tổng số ngày đã học</div></div>
      <div class="stat"><div class="num">🎯 ${state.goalMins} phút</div><div class="lbl">Mục tiêu học mỗi ngày</div></div>
    </div>
    <div class="card"><h3>Bài học ${state.doneLessons.length}/${LESSONS.length} (${pctL}%)</h3><div class="progressbar"><i style="width:${pctL}%"></i></div>
    <h3 style="margin-top:14px">Bài tập đúng ${state.doneExercises.length}/${EXERCISES.length} (${pctE}%)</h3><div class="progressbar"><i style="width:${pctE}%"></i></div></div>
    <div class="card">
      <h3>⏰ Nhắc học mỗi ngày</h3>
      <p>Chọn giờ nhắc và mục tiêu phút học. Khi tới giờ mà bạn chưa học, app sẽ hiện băng nhắc ở trang chủ. Bạn cũng có thể bật thông báo của trình duyệt.</p>
      <div class="calc-grid">
        <div><label>Giờ nhắc</label><input id="setReminder" type="time" value="${state.reminder}"></div>
        <div><label>Mục tiêu (phút/ngày)</label><input id="setGoal" type="number" min="5" max="240" value="${state.goalMins}"></div>
      </div>
      <div class="chip-row">
        <button class="btn btn-primary" onclick="saveSettings()">Lưu cài đặt nhắc học</button>
        <button class="btn" onclick="enableNotifications()">🔔 Bật thông báo trình duyệt</button>
      </div>
    </div>
    <div class="card">
      <h3>📲 Cài app & chia sẻ link</h3>
      <p>Cài app lên màn hình chính để mở nhanh mỗi ngày. Gửi link cho bạn bè, họ mở link rồi bấm "Cài app" là dùng được ngay.</p>
      <div class="chip-row">
        <button class="btn btn-primary" onclick="installApp()">📲 Cài app lên điện thoại</button>
        <button class="btn btn-share" onclick="shareApp()">🔗 Chia sẻ link cài app</button>
        <button class="btn" onclick="shareAchievement()">🏆 Chia sẻ thành tích</button>
      </div>
    </div>
    <div class="card">
      <h3>⚙️ Dữ liệu học tập</h3>
      <p>Tiến độ được lưu trên thiết bị này (localStorage), không gửi đi đâu.</p>
      <button class="btn" style="background:#7f1d1d;color:#fff;border:none" onclick="resetAll()">Xóa toàn bộ tiến độ</button>
    </div>`;
}
function saveSettings() {
  state.reminder = $("#setReminder").value || "20:30";
  state.goalMins = Math.max(5, Math.min(240, +$("#setGoal").value || 20));
  save(); toast("⏰ Đã lưu: nhắc học lúc " + state.reminder + ", mục tiêu " + state.goalMins + " phút/ngày."); renderAll();
}
async function enableNotifications() {
  if (!("Notification" in window)) { toast("Trình duyệt này không hỗ trợ thông báo."); return; }
  const p = await Notification.requestPermission();
  if (p === "granted") {
    new Notification("Học Chứng Khoán Việt Nam 📈", { body: "Đã bật nhắc học lúc " + state.reminder + " mỗi ngày. Hẹn gặp bạn trong bài học tiếp theo!" });
    toast("🔔 Đã bật thông báo nhắc học.");
  } else toast("Bạn chưa cấp quyền thông báo. App vẫn hiện băng nhắc trong trang chủ.");
}
function resetAll() {
  if (!confirm("Xóa toàn bộ tiến độ học, XP và danh mục mô phỏng trên thiết bị này?")) return;
  state = defaultState(); save(); renderAll(); toast("Đã xóa tiến độ. Bắt đầu lại từ bài 1 nhé!");
}

/* ---------- Menu quản lý thông minh ---------- */
function renderDrawer() {
  const nl = nextLesson();
  $("#drawerBody").innerHTML = `
    <button class="menu-item" onclick="closeDrawer();openSearch()"><span class="mi">🔍</span><span>Tìm kiếm nhanh<small>Bài học, bài tập, thuật ngữ, nguồn — gõ không dấu cũng được</small></span></button>
    <button class="menu-item" onclick="closeDrawer();${nl ? "openLesson('" + nl.id + "')" : "goTab('practice')"}"><span class="mi">▶️</span><span>Học tiếp gợi ý cho bạn<small>${nl ? nl.title + " • " + nl.mins + " phút" : "Đã học hết lộ trình — luyện bài tập nhé"}</small></span></button>
    <button class="menu-item" onclick="closeDrawer();goTab('roadmap')"><span class="mi">🗺️</span><span>Lộ trình 4 chặng<small>${state.doneLessons.length}/${LESSONS.length} bài đã hoàn thành</small></span></button>
    <button class="menu-item" onclick="closeDrawer();goTab('practice')"><span class="mi">✏️</span><span>Luyện tập & máy tính<small>${state.doneExercises.length}/${EXERCISES.length} bài làm đúng • tính vị thế, P/E</small></span></button>
    <button class="menu-item" onclick="closeDrawer();goTab('sim')"><span class="mi">💹</span><span>Giao dịch mô phỏng<small>Tài sản mô phỏng: ${fmt(simEquity())}</small></span></button>
    <button class="menu-item" onclick="closeDrawer();goTab('sources')"><span class="mi">📚</span><span>Nguồn học uy tín<small>${state.favSources.length} nguồn yêu thích đã lưu</small></span></button>
    <div class="card" style="margin-top:6px">
      <h3>🔖 Bài học đã lưu</h3>
      ${state.savedLessons.length ? state.savedLessons.map(id => { const l = LESSONS.find(x => x.id === id); return l ? `<button class="result-item" onclick="closeDrawer();openLesson('${l.id}')">${l.title}<small>${l.mins} phút • +${l.xp} XP</small></button>` : ""; }).join("") : "<p>Chưa lưu bài nào. Mở một bài học và bấm 🔖 Lưu bài này.</p>"}
    </div>
    <div class="card">
      <h3>⭐ Nguồn yêu thích</h3>
      ${state.favSources.length ? state.favSources.map(n => { const s = SOURCES.find(x => x.name === n); return s ? `<p style="margin:5px 0">★ <a href="${s.url}" target="_blank" rel="noopener noreferrer" style="color:var(--cyan);font-weight:700;text-decoration:none">${s.name} ↗</a></p>` : ""; }).join("") : "<p>Chưa có nguồn yêu thích. Vào tab Nguồn học và bấm ☆.</p>"}
    </div>
    <button class="menu-item" onclick="closeDrawer();goTab('progress')"><span class="mi">⏰</span><span>Cài đặt nhắc học & mục tiêu<small>Đang nhắc lúc ${state.reminder} • mục tiêu ${state.goalMins} phút/ngày • 🔥 ${streak()} ngày</small></span></button>
    <button class="menu-item" onclick="installApp()"><span class="mi">📲</span><span>Cài app lên điện thoại<small>Thêm biểu tượng app vào màn hình chính, mở như app thật</small></span></button>
    <button class="menu-item" onclick="shareApp()"><span class="mi">🔗</span><span>Chia sẻ link cài app cho bạn bè<small>Bạn bè mở link, bấm Cài app là sử dụng được ngay</small></span></button>
    <button class="menu-item" onclick="shareAchievement()"><span class="mi">🏆</span><span>Chia sẻ thành tích<small>⭐ ${state.xp} XP • Cấp ${level()} • 🔥 ${streak()} ngày học</small></span></button>`;
}
function openDrawer() { renderDrawer(); $("#drawerOverlay").hidden = false; }
function closeDrawer() { $("#drawerOverlay").hidden = true; }
$("#fabMenu").addEventListener("click", openDrawer);

/* ---------- Tìm kiếm nhanh + Hỏi ChatGPT ---------- */
function askChatGPT(prompt) {
  const q = prompt || ("Giải thích dễ hiểu cho người mới về chứng khoán Việt Nam: " + ($("#searchInput").value.trim() || "cách bắt đầu đầu tư an toàn") + ". Cho ví dụ bằng số cụ thể, lưu ý rủi ro và nguồn chính thức để kiểm chứng.");
  window.open("https://chatgpt.com/?q=" + encodeURIComponent(q), "_blank", "noopener");
}
function openSearch() {
  $("#searchOverlay").hidden = false;
  const chips = ["P/E", "cổ tức", "cắt lỗ", "RSI", "hỗ trợ kháng cự", "margin", "ETF", "FPT", "CafeF"];
  $("#searchChips").innerHTML = chips.map(c => `<button class="chip" onclick="setSearch('${c}')">${c}</button>`).join("");
  runSearch($("#searchInput").value);
  setTimeout(() => $("#searchInput").focus(), 80);
}
function setSearch(v) { $("#searchInput").value = v; runSearch(v); }
function runSearch(q) {
  const nq = norm(q.trim());
  const box = $("#searchResults");
  if (!nq) { box.innerHTML = "<p class='note'>Gợi ý: gõ tên bài học, thuật ngữ (pe, co tuc, cat lo), mã cổ phiếu mô phỏng (FPT, HPG) hoặc tên nguồn (cafef, tradingview).</p>"; return; }
  const hits = [];
  LESSONS.forEach(l => { if (norm(l.title + " " + l.summary + " " + l.points.join(" ")).includes(nq)) hits.push({ icon: "📖", title: l.title, sub: "Bài học • " + l.mins + " phút", act: `closeSearch();openLesson('${l.id}')` }); });
  EXERCISES.forEach((e, i) => { if (norm(e.title + " " + e.scenario).includes(nq)) hits.push({ icon: "✏️", title: "Bài tập " + (i + 1) + ": " + e.title, sub: e.question, act: `closeSearch();goTab('practice');setTimeout(()=>document.getElementById('ex-${e.id}').scrollIntoView({behavior:'smooth'}),150)` }); });
  TERMS.forEach(([t, d]) => { if (norm(t + " " + d).includes(nq)) hits.push({ icon: "📘", title: t, sub: d, act: `setSearch('${t.replace(/'/g, "")}')` }); });
  SOURCES.forEach(s => { if (norm(s.name + " " + s.desc).includes(nq)) hits.push({ icon: "📚", title: s.name + " ↗", sub: s.desc, act: `window.open('${s.url}','_blank','noopener')` }); });
  SIM_STOCKS.forEach(s => { if (norm(s.sym + " " + s.name).includes(nq)) hits.push({ icon: "💹", title: s.sym + " — " + state.sim.prices[s.sym].toLocaleString("vi-VN") + " đ (mô phỏng)", sub: s.name, act: `closeSearch();goTab('sim')` }); });
  box.innerHTML = hits.length
    ? hits.slice(0, 14).map(h => `<button class="result-item" onclick="${h.act}">${h.icon} <b>${h.title}</b><small>${h.sub}</small></button>`).join("")
    : "<p class='note'>Không tìm thấy trong app. Hãy bấm nút Hỏi ChatGPT bên dưới, rồi kiểm chứng lại từ nguồn chính thức.</p>";
}
function closeSearch() { $("#searchOverlay").hidden = true; }
$("#searchInput").addEventListener("input", e => runSearch(e.target.value));
$("#btnAskChatGPT").addEventListener("click", () => askChatGPT());
$("#btnSearchTop").addEventListener("click", openSearch);
$("#btnShareTop").addEventListener("click", () => shareApp());
document.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => { document.getElementById(b.dataset.close).hidden = true; }));
document.querySelectorAll(".overlay").forEach(o => o.addEventListener("click", e => { if (e.target === o) o.hidden = true; }));

/* ---------- Khởi tạo ---------- */
function renderAll() {
  renderTicker(); renderHome(); renderRoadmap(); renderPractice(); renderSim(); renderSources(); renderProgress();
}
renderAll();
