// ==========================================
// 1. DỮ LIỆU TỔNG HỢP CÁC TRUYỆN (Sử dụng ảnh trong máy)
// ==========================================
const storiesData = {
    "khan-do": {
        title: "Cô Bé Quàng Khăn Đỏ",
        pages: [
            { image: "images/khan-do-1.jpg", text: "Ngày xửa ngày xưa, có một cô bé vô cùng đáng yêu. Vì cô luôn đội chiếc khăn quàng màu đỏ nên mọi người gọi cô là Cô Bé Quàng Khăn Đỏ." },
            { image: "images/khan-do-2.jpg", text: "Một hôm, mẹ đưa cho cô một giỏ bánh và dặn: 'Con mang bánh này sang biếu bà ngoại nhé. Bà đang ốm. Con đi cẩn thận, đừng la cà trong rừng!'" },
            { image: "images/khan-do-3.jpg", text: "Trên đường đi, cô mải mê ngắm hoa bắt bướm mà quên lời mẹ dặn. Bất chợt, một con Sói già gian ác xuất hiện từ sau gốc cây to..." },
            { image: "images/khan-do-4.jpg", text: "Sói lân la hỏi chuyện để lừa cô bé. Sau đó, nó chạy một mạch bằng đường tắt đến nhà bà ngoại, nuốt chửng người bà đáng thương rồi đóng giả làm bà nằm trên giường." },
            { image: "images/khan-do-5.jpg", text: "Khi Khăn Đỏ đến, Sói hung ác liền nhảy ra nuốt chửng luôn cả cô bé. May thay, một bác thợ săn đi ngang qua nghe thấy tiếng động lạ..." },
            { image: "images/khan-do-6.jpg", text: "Bác thợ săn đã cứu được hai bà cháu ra ngoài an toàn. Từ đó, Cô Bé Quàng Khăn Đỏ ngoan ngoãn, luôn vâng lời mẹ và không bao giờ la cà trong rừng nữa." }
        ]
    },
    "rua-tho": {
        title: "Rùa và Thỏ",
        pages: [
            { image: "images/rua-tho-1.jpg", text: "Một buổi sáng mùa thu trời trong xanh, Rùa đang chậm chạp nhích từng bước tập chạy." },
            { image: "images/rua-tho-2.jpg", text: "Thỏ trông thấy liền cười nhạo: 'Chậm như rùa mà cũng đòi tập chạy à? Có giỏi thì thi với ta xem ai đến đích trước!'." },
            { image: "images/rua-tho-3.jpg", text: "Cuộc thi bắt đầu. Thỏ với sải chân dài thoăn thoắt chạy vút đi, bỏ xa Rùa ở tít phía sau." },
            { image: "images/rua-tho-4.jpg", text: "Nghĩ rằng Rùa còn lâu mới đuổi kịp, Thỏ nhởn nhơ gặm cỏ, bắt bướm rồi nằm ngủ quên luôn dưới gốc cây." },
            { image: "images/rua-tho-5.jpg", text: "Trong khi đó, Rùa vẫn kiên trì, miệt mài từng bước một. Cuối cùng, Rùa đã vượt qua Thỏ và cán đích." },
            { image: "images/rua-tho-6.jpg", text: "Thỏ tỉnh giấc ngơ ngác nhìn Rùa đã cầm cúp chiến thắng. Thỏ xấu hổ cúi đầu, nhận ra bài học: Chậm mà chắc chắn vẫn hơn nhanh nhảu mà đoảng." }
        ]
    },
    "bach-tuyet": {
        title: "Bạch Tuyết và Bảy Chú Lùn",
        pages: [
            { image: "images/bach-tuyet-1.jpg", text: "Ngày xửa ngày xưa, có một nàng công chúa da trắng như tuyết, môi đỏ như máu, tóc đen như gỗ lim. Nàng tên là Bạch Tuyết." },
            { image: "images/bach-tuyet-2.jpg", text: "Hoàng hậu kế mẫu của nàng rất xinh đẹp nhưng vô cùng độc ác. Bà ta có một chiếc gương thần và luôn tức giận khi biết Bạch Tuyết đẹp hơn mình." },
            { image: "images/bach-tuyet-3.jpg", text: "Hoàng hậu sai thợ săn giết Bạch Tuyết, nhưng bác thợ săn tốt bụng đã tha mạng cho nàng. Bạch Tuyết lạc vào rừng sâu và tìm thấy một ngôi nhà nhỏ." },
            { image: "images/bach-tuyet-4.jpg", text: "Đó là nhà của bảy chú lùn làm nghề đào mỏ. Bảy chú lùn rất yêu thương Bạch Tuyết và cho nàng ở lại." },
            { image: "images/bach-tuyet-5.jpg", text: "Nhưng hoàng hậu đã phát hiện ra. Mụ đóng giả thành một bà lão, dụ Bạch Tuyết ăn một quả táo tẩm độc. Bạch Tuyết cắn một miếng rồi ngã xuống ngất lịm." },
            { image: "images/bach-tuyet-6.jpg", text: "Một chàng hoàng tử đi ngang qua, đem lòng yêu mến nàng. Nụ hôn của hoàng tử đã hóa giải phép thuật, Bạch Tuyết tỉnh lại và họ sống hạnh phúc mãi mãi." }
        ]
    },
    "meo-di-hia": {
        title: "Chú Mèo Đi Hia",
        pages: [
            { image: "images/meo-di-hia-1.jpg", text: "Một bác thợ xay qua đời, để lại cho ba người con một cối xay, một con lừa và một con mèo. Người em út buồn bã vì chỉ nhận được con mèo." },
            { image: "images/meo-di-hia-2.jpg", text: "Nhưng con mèo không hề tầm thường. Nó xin cậu chủ một đôi hia và một cái bao bố, hứa sẽ giúp cậu đổi đời." },
            { image: "images/meo-di-hia-3.jpg", text: "Mèo mang bao bố vào rừng bắt được rất nhiều thỏ và chim sẻ. Nó đem số thú rừng này dâng lên nhà Vua và bảo rằng đây là quà của 'Hầu tước xứ Carabas'." },
            { image: "images/meo-di-hia-4.jpg", text: "Một hôm, biết Vua và Công chúa dạo chơi qua bờ sông, Mèo bảo cậu chủ nhảy xuống tắm rồi giả vờ la lớn bị trộm mất quần áo." },
            { image: "images/meo-di-hia-5.jpg", text: "Nhà Vua liền ban cho 'Hầu tước' những bộ quần áo lộng lẫy. Mèo lại chạy trước đến lâu đài của một gã chằn tinh, lừa gã biến thành chuột rồi ăn thịt luôn." },
            { image: "images/meo-di-hia-6.jpg", text: "Nhờ sự thông minh của chú Mèo đi hia, chàng út nghèo khó bỗng có lâu đài nguy nga, cưới được công chúa và sống cuộc đời sung sướng." }
        ]
    }
};

// ==========================================
// 2. LẤY ID TRUYỆN TỪ URL VÀ CẬP NHẬT GIAO DIỆN
// ==========================================
const urlParams = new URLSearchParams(window.location.search);
const storyId = urlParams.get('id') || "khan-do"; 

const currentStory = storiesData[storyId];
const storyPages = currentStory.pages;

document.getElementById("story-title").textContent = currentStory.title;
document.title = "Đọc Truyện: " + currentStory.title;

// ==========================================
// 3. KHỞI TẠO BIẾN VÀ LẤY PHẦN TỬ DOM LẬT TRANG
// ==========================================
let currentPageIndex = 0;

const pageImage = document.getElementById("page-image");
const pageText = document.getElementById("page-text");
const pageIndicator = document.getElementById("page-indicator");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const pageContentDiv = document.getElementById("page-content");

// ==========================================
// 4. CÁC HÀM XỬ LÝ LÔ-GIC LẬT TRANG
// ==========================================
function loadPage(index) {
    pageContentDiv.style.opacity = 0;
    setTimeout(() => {
        pageImage.src = storyPages[index].image;
        pageText.textContent = storyPages[index].text;
        pageIndicator.textContent = `Trang ${index + 1} / ${storyPages.length}`;

        prevBtn.disabled = index === 0;
        nextBtn.disabled = index === storyPages.length - 1;

        pageContentDiv.style.opacity = 1;
    }, 200);
}

function nextPage() {
    if (currentPageIndex < storyPages.length - 1) {
        currentPageIndex++;
        loadPage(currentPageIndex);
    }
}

function prevPage() {
    if (currentPageIndex > 0) {
        currentPageIndex--;
        loadPage(currentPageIndex);
    }
}

// ==========================================
// 5. CHẠY CHƯƠNG TRÌNH KHI TẢI TRANG
// ==========================================
window.onload = () => {
    loadPage(currentPageIndex);
};