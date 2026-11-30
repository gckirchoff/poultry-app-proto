import {
	birdStats,
	type Bird,
	type BirdSpecies,
	type EggsProduced,
	type ReportWindow
} from './constants';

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

export const calculateTotalEggs = (birds: Bird[], reportWindow: ReportWindow) => {
	const eggs = birds.reduce(
		(acc, bird) => {
			if (!bird.isLaying) {
				return acc;
			}
			const stats = birdStats[bird.species as BirdSpecies];
			const chickenEggEquivalence = stats.eggWeightOz / birdStats.chicken.eggWeightOz;

			acc.total += reportWindow.converter(stats.eggsPerWeek);
			acc.chickenEggsWorth += reportWindow.converter(stats.eggsPerWeek * chickenEggEquivalence);
			return acc;
		},
		{ total: 0, chickenEggsWorth: 0 }
	);

	return eggs;
};

export const calculateFinances = (
	eggsProduced: EggsProduced,
	costPerDozen: PositiveNumber,
	feedCostPerPound: PositiveNumber,
	reportWindow: ReportWindow,
	birds: Bird[]
) => {
	const dozen = 12;
	const ouncesPerPound = 16;
	const dozensOfChickenEggsProduced = eggsProduced.chickenEggsWorth / dozen;
	const valueOfEggsProduced = dozensOfChickenEggsProduced * costPerDozen.value;

	const totalCosts = birds.reduce((acc, bird) => {
		const stats = birdStats[bird.species as BirdSpecies];
		const costPerOunceFeed = feedCostPerPound.value / ouncesPerPound;
		const birdCosts = reportWindow.converter(costPerOunceFeed * stats.ouncesFeedPerWeek);
		acc += birdCosts;

		return acc;
	}, 0);

	const profit = valueOfEggsProduced - totalCosts;

	return {
		revenue: valueOfEggsProduced,
		costs: totalCosts,
		profit
	};
};
