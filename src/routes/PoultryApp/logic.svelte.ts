import { defaultNewBird } from './constants';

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
	newBird = $state(defaultNewBird);
	birds = $state([
		{ name: 'Frank', species: 'duck', isLaying: false },
		{ name: 'Sally', species: 'chicken', isLaying: true },
		{ name: 'Martha', species: 'turkey', isLaying: true }
	]);

	constructor() {}

	addBird = (
		event: SubmitEvent & {
			currentTarget: EventTarget & HTMLFormElement;
		}
	) => {
		event.preventDefault();
		this.birds.push(this.newBird);
		this.newBird = defaultNewBird;
	};

	removeBird = (birdIndex: number) => {
		this.birds.splice(birdIndex, 1);
	};
}
