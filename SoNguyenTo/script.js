
function isPrime(number) {
    // Số nguyên tố phải là số tự nhiên lớn hơn 1
    if (number <= 1) {
        return false;
    }


    for (let i = 2; i <= Math.sqrt(number); i++) {
        if (number % i === 0) {
            return false; // Có ước số khác ngoài 1 và chính nó
        }
    }

    return true; // Không có ước số nào khác, là số nguyên tố
}

/**
 * Sử dụng phương thức isPrime() để tìm tất cả các số nguyên tố nhỏ hơn 10.000.
 */
function findPrimesUpTo(limit) {
    const primes = [];
    for (let i = 2; i < limit; i++) {
        if (isPrime(i)) {
            primes.push(i);
        }
    }
    return primes;
}

// Giới hạn tìm kiếm là 10.000
const limit = 10000;
const primeNumbers = findPrimesUpTo(limit);

// Hiển thị kết quả lên trang web
document.addEventListener('DOMContentLoaded', () => {
    const resultDiv = document.getElementById('result');

    let outputHTML = `<h2>✅ Kết quả</h2>`;
    outputHTML += `<p>Tìm thấy **${primeNumbers.length}** số nguyên tố nhỏ hơn ${limit}.</p>`;
    outputHTML += `<h3>Danh sách các số nguyên tố:</h3>`;
    outputHTML += `<textarea rows="15" cols="80" readonly>${primeNumbers.join(', ')}</textarea>`;

    resultDiv.innerHTML = outputHTML;
});