import type { Bird } from '../constants';

export type BirdTableProps = {
	birds: Bird[];
	removeBird: (birdIndex: number) => void;
};
