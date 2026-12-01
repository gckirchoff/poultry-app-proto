export type BirdSpecies = 'chicken' | 'duck' | 'quail' | 'turkey';
export type Bird = { name: string; species: string; isLaying: boolean; id: string };
export type ReportWindow = {
	label: string;
	converter: (val: number) => number;
};
export type EggsProduced = {
	total: number;
	chickenEggsWorth: number;
};

export type NewBird = Omit<Bird, 'id'>; // * { name: string; species: string; isLaying: boolean }; ! Just no 'id' property
export const defaultNewBird: NewBird = { name: '', species: '', isLaying: false };

export const birdStats = {
	chicken: {
		ouncesFeedPerWeek: 35,
		eggsPerWeek: 5.5,
		eggWeightOz: 2
	},
	duck: {
		ouncesFeedPerWeek: 38.5,
		eggsPerWeek: 4.5,
		eggWeightOz: 3
	},
	quail: {
		ouncesFeedPerWeek: 5.25,
		eggsPerWeek: 6.5,
		eggWeightOz: 1.75
	},
	turkey: {
		ouncesFeedPerWeek: 70,
		eggsPerWeek: 3,
		eggWeightOz: 3
	}
};

export const timePeriods: ReportWindow[] = [
	{
		label: 'Daily',
		converter: (val: number) => val / 7
	},
	{
		label: 'Weekly',
		converter: (val: number) => val
	},
	{
		label: 'Monthly',
		converter: (val: number) => (val * 52) / 12
	},
	{
		label: 'Yearly',
		converter: (val: number) => val * 52
	}
];
