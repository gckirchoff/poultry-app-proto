import type { NewBird } from '../constants';

export type BirdFormProps = {
	addBird: (newBird: NewBird) => void;
};
