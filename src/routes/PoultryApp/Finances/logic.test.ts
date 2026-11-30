import { describe, expect, test } from 'vitest';

import { birdStats, timePeriods, type Bird, type EggsProduced } from '../constants';
import { calculateTotalEggs } from './logic';

describe('calculateTotalEggs', () => {
	test('It returns 0 eggs when there are no birds', () => {
		const birds: Bird[] = [];
		const weekly = timePeriods[1];

		const whatWeWantToSee: EggsProduced = { total: 0, chickenEggsWorth: 0 };

		const whatWeGot = calculateTotalEggs(birds, weekly);

		expect(whatWeGot).toStrictEqual(whatWeWantToSee);
	});

	test('It properly calculates 1 week for 1 chicken', () => {
		const birds: Bird[] = [
			{ species: 'chicken', name: 'TesteeMcGee', isLaying: true, id: 'test-id' }
		];
		const weekly = timePeriods[1];

		const want: EggsProduced = { total: 5.5, chickenEggsWorth: 5.5 };

		const got = calculateTotalEggs(birds, weekly);

		expect(got).toStrictEqual(want);
	});

	const timePeriodSweepTests = [
		{
			timespan: 'daily',
			index: 0,
			want: birdStats.chicken.eggsPerWeek / 7
		},
		{
			timespan: 'weekly',
			index: 1,
			want: birdStats.chicken.eggsPerWeek
		},
		{
			timespan: 'monthly',
			index: 2,
			want: (birdStats.chicken.eggsPerWeek * 52) / 12
		},
		{
			timespan: 'yearly',
			index: 3,
			want: birdStats.chicken.eggsPerWeek * 52
		}
	];

	test.each(timePeriodSweepTests)('1 chicken $timespan should lay $want', ({ index, want }) => {
		const got = calculateTotalEggs(
			[{ species: 'chicken', isLaying: true, name: 'chicky', id: 'testtest' }],
			timePeriods[index]
		);

		expect(got.total).toBe(want);
	});
});
