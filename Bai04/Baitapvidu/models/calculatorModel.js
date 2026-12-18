// Model xử lý các phép tính
const calculatorModel = {

    calculate: (num1, num2, operation) => {

        // Chuyển dữ liệu sang kiểu số
        num1 = parseFloat(num1);
        num2 = parseFloat(num2);

        // Kiểm tra dữ liệu đầu vào
        if (!Number.isFinite(num1) || !Number.isFinite(num2)) {
            return NaN;
        }

        // Thực hiện phép tính
        switch (operation) {

            case 'add':
                return num1 + num2;

            case 'subtract':
                return num1 - num2;

            case 'multiply':
                return num1 * num2;

            case 'divide':
                if (num2 === 0) {
                    return NaN;
                }
                return num1 / num2;

            default:
                return NaN;
        }
    }
};

// Xuất Model
module.exports = calculatorModel;