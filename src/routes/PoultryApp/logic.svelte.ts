import { type Bird, type NewBird } from './constants';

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

export class Flock {
	birds = $state<Bird[]>([
		{ name: 'Frank', species: 'duck', isLaying: false, id: crypto.randomUUID() },
		{ name: 'Sally', species: 'chicken', isLaying: true, id: crypto.randomUUID() },
		{ name: 'Martha', species: 'turkey', isLaying: true, id: crypto.randomUUID() }
	]);

	constructor() {}

	addBird = (newBird: NewBird) => {
		const id = crypto.randomUUID();
		this.birds.push({ ...newBird, id });
	};

	removeBird = (birdIndex: number) => {
		this.birds.splice(birdIndex, 1);
	};
}
