// Lấy các phần tử DOM (View)
const modal = document.getElementById('member-modal');
const modalTitle = document.getElementById('modal-title');
const form = document.getElementById('member-form');

// Lấy các input ẩn
const inputFormMode = document.getElementById('form-mode');
const inputFormMemberName = document.getElementById('form-member-name');

// Lấy các input dữ liệu
const inputHoTen = document.getElementById('ho-ten');
const inputTenHuy = document.getElementById('ten-huy');
const inputGioiTinh = document.getElementById('gioi-tinh');
const inputThuTu = document.getElementById('thu-tu');
const inputNgaySinh = document.getElementById('ngay-sinh');
const inputNgayMat = document.getElementById('ngay-mat');
const inputDiaChi = document.getElementById('dia-chi');
const inputTieuSu = document.getElementById('tieu-su');

/**
 * Bật/tắt menu "..." (Logic của View)
 */
function toggleMenu(event) {
    event.stopPropagation(); // Ngăn sự kiện click lan ra ngoài
    const dropdown = event.currentTarget.nextElementSibling;

    // Đóng tất cả các menu khác
    closeAllDropdowns(dropdown);

    // Bật/tắt menu hiện tại
    dropdown.classList.toggle('show-menu');
}

/**
 * Đóng tất cả menu (Logic của View)
 */
function closeAllDropdowns(excludeMenu = null) {
    const allDropdowns = document.querySelectorAll('.member-menu-dropdown');
    allDropdowns.forEach(menu => {
        if (menu !== excludeMenu) {
            menu.classList.remove('show-menu');
        }
    });
}

/**
 * Mở Modal Form (Logic của View)
 * @param {string} mode - Chế độ: 'edit', 'addChild', 'addSpouse', 'addParent'
 * @param {string} memberName - Tên của người liên quan
 * @param {object} [data] - (Tùy chọn) Dữ liệu có sẵn của thành viên (cho chế độ 'edit')
 */
function openModal(mode, memberName, data = {}) {
    closeAllDropdowns(); // Đóng menu trước khi mở modal
    form.reset(); // Xóa dữ liệu form cũ

    // Lưu chế độ và tên vào các input ẩn
    inputFormMode.value = mode;
    inputFormMemberName.value = memberName;

    // Dữ liệu mẫu (sẽ được thay bằng dữ liệu thật từ Controller)
    const mockData = {
        tenHuy: "",
        gioiTinh: "Nam",
        thuTu: 1,
        ngaySinh: "",
        ngayMat: "",
        diaChi: "",
        tieuSu: "",
        ...data // Ghi đè bằng data thật nếu có
    };

    // Cập nhật tiêu đề và dữ liệu dựa trên chế độ
    switch (mode) {
        case 'edit':
            modalTitle.innerText = `Cập nhật: ${memberName}`;
            // Điền thông tin có sẵn vào form
            inputHoTen.value = memberName;
            inputTenHuy.value = mockData.tenHuy;
            inputGioiTinh.value = mockData.gioiTinh;
            inputThuTu.value = mockData.thuTu;
            inputNgaySinh.value = mockData.ngaySinh;
            inputNgayMat.value = mockData.ngayMat;
            inputDiaChi.value = mockData.diaChi;
            inputTieuSu.value = mockData.tieuSu;
            break;
        case 'addChild':
            modalTitle.innerText = `Thêm con cho: ${memberName}`;
            // Để form trống cho con mới
            break;
        case 'addSpouse':
            modalTitle.innerText = `Thêm vợ/chồng cho: ${memberName}`;
            // Để form trống cho vợ/chồng mới
            break;
        case 'addParent':
            modalTitle.innerText = `Thêm cha mẹ cho: ${memberName}`;
            // Để form trống cho cha/mẹ mới
            break;
    }

    // Hiển thị modal
    modal.style.display = 'flex';
}

/**
 * Đóng Modal (Logic của View)
 */
function closeModal() {
    modal.style.display = 'none';
}

/**
 * Xử lý Form Submit (View gọi Controller)
 */
function handleFormSubmit(event) {
    event.preventDefault(); // Ngăn form tự gửi

    // 1. View thu thập dữ liệu
    const mode = inputFormMode.value; // Lấy chế độ
    const memberName = inputFormMemberName.value; // Lấy tên người liên quan

    const data = {
        hoTen: inputHoTen.value,
        tenHuy: inputTenHuy.value,
        gioiTinh: inputGioiTinh.value,
        thuTu: inputThuTu.value,
        ngaySinh: inputNgaySinh.value,
        ngayMat: inputNgayMat.value,
        diaChi: inputDiaChi.value,
        tieuSu: inputTieuSu.value
    };

    console.log(`Chế độ Submit: ${mode} (cho: ${memberName})`);
    console.log('Dữ liệu View gửi lên Controller (mô phỏng):', data);

    // 2. View gửi dữ liệu đến Controller (mô phỏng)
    // fetch('/member/save', { 
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ mode, memberName, data })
    // }).then(response => {
    //     if (response.ok) {
    //         window.location.reload(); // Tải lại trang để thấy thay đổi
    //     }
    // });

    alert('Đã ghi lại! (Mô phỏng)');
    closeModal();
}

/**
 * Xác nhận xóa (Logic của View)
 */
function confirmDelete(name) {
    if (confirm(`Bạn có chắc chắn muốn xóa thành viên "${name}"?\nThao tác này CÓ THỂ xóa cả các thế hệ con cháu của họ!`)) {
        console.log(`Đang gửi yêu cầu XÓA cho: ${name}`);
        // fetch('/member/delete', { ... });
    }
}

// Đóng modal/menu nếu bấm ra ngoài (Logic của View)
window.onclick = function (event) {
    // Đóng Modal
    if (event.target == modal) {
        closeModal();
    }

    // Đóng Menu "..."
    if (!event.target.matches('.member-menu-toggle')) {
        closeAllDropdowns();
    }
}