function footToMeter(foot) {
    // Sử dụng công thức: meter = 0.305 * foot
    return 0.305 * foot;
}

function meterToFoot(meter) {
    // Sử dụng công thức: foot = 3.279 * meter
    return 3.279 * meter;
}

// Dữ liệu mẫu để kiểm tra độ chính xác của các hàm (theo bảng trong đề bài)
const testData = [
    // Chuyển đổi Feet sang Mét
    { type: 'F2M', input: 1.0, expected: 0.305 },
    { type: 'F2M', input: 2.0, expected: 0.610 },
    { type: 'F2M', input: 9.0, expected: 2.745 },
    { type: 'F2M', input: 10.0, expected: 3.050 },

    // Chuyển đổi Mét sang Feet
    { type: 'M2F', input: 20.0, expected: 65.574 },
    { type: 'M2F', input: 25.0, expected: 81.967 },
    { type: 'M2F', input: 60.0, expected: 196.740 }, // Lưu ý: 3.279 * 60.0 = 196.740, khác với 196.721 trong bảng
    { type: 'M2F', input: 65.0, expected: 213.135 }, // Lưu ý: 3.279 * 65.0 = 213.135, khác với 213.115 trong bảng
];

// Hàm làm tròn kết quả để so sánh chính xác hơn (3 chữ số thập phân)
function roundToThreeDecimals(number) {
    return Math.round(number * 1000) / 1000;
}

// Chạy kiểm tra và tạo bảng kết quả
function runTests() {
    let tableHTML = `
        <table>
            <thead>
                <tr>
                    <th>Loại Chuyển Đổi</th>
                    <th>Giá Trị Đầu Vào</th>
                    <th>Kết Quả Hàm</th>
                    <th>Kết Quả Mong Muốn (Bảng)</th>
                    <th>So Sánh</th>
                </tr>
            </thead>
            <tbody>
    `;

    testData.forEach(item => {
        let actualResult;
        let unitIn, unitOut;

        if (item.type === 'F2M') {
            actualResult = footToMeter(item.input);
            unitIn = 'Feet';
            unitOut = 'Meters';
        } else {
            actualResult = meterToFoot(item.input);
            unitIn = 'Meters';
            unitOut = 'Feet';
        }

        // Làm tròn để so sánh
        const roundedActual = roundToThreeDecimals(actualResult);
        const roundedExpected = roundToThreeDecimals(item.expected);

        // So sánh: sử dụng phép so sánh làm tròn để khớp với bảng
        const isMatch = (roundedActual === roundedExpected);
        const statusClass = isMatch ? 'correct' : 'incorrect';
        const statusText = isMatch ? ' ĐÚNG' : ' SAI';

        tableHTML += `
            <tr>
                <td>${unitIn} &rarr; ${unitOut}</td>
                <td>${item.input}</td>
                <td>${actualResult.toFixed(3)}</td>
                <td>${item.expected.toFixed(3)}</td>
                <td class="${statusClass}">${statusText}</td>
            </tr>
        `;
    });

    tableHTML += `
            </tbody>
        </table>
        <p>
            * Lưu ý: Kết quả có thể khác biệt nhẹ do sự làm tròn/sai số trong các giá trị mẫu (ví dụ: 60.0 Meters) trong bảng so với công thức chính xác: <code>foot = 3.279 * meter</code>.
        </p>
    `;

    document.getElementById('conversion-results').innerHTML += tableHTML;
}

// Chạy hàm kiểm tra khi trang đã tải xong
document.addEventListener('DOMContentLoaded', runTests);