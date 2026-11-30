export class PositiveNumber {
	#value = $state(0);
	errorMessage = $state('');

	constructor(initialValue: number) {
		if (initialValue !== undefined) {
			this.#value = initialValue;
		}
	}

	get value() {
		return this.#value;
	}

	set value(newValue) {
		this.#value = newValue;
	}

	validate = () => {
		const isInvalid = this.#value < 0;
		this.errorMessage = isInvalid ? 'Number must be positive' : '';
	};
}
