export const handleResult = ({
	operand2,
	operator,
	operand1,
	setOperand1,
	setOperand2,
	setOperator,
	setIsResult,
}) => {
	if (operand2 !== '') {
		switch (operator) {
			case '+': {
				setOperand1(Number(operand1) + Number(operand2));
				break;
			}
			case '-': {
				setOperand1(Number(operand1) - Number(operand2));
				break;
			}
			case '*': {
				setOperand1(Number(operand1) * Number(operand2));
				break;
			}
			case ':': {
				if (Number(operand2) === 0) {
					setOperand1('Ошибка');
				} else {
					setOperand1(Number(operand1) / Number(operand2));
				}
				break;
			}
			default:
		}

		setOperand2('');
	}
	setOperator('');
	setIsResult(true);
};
