import type { Bird } from '../constants';

export type BirdFormProps = {
	addBird: (
		event: SubmitEvent & {
			currentTarget: EventTarget & HTMLFormElement;
		}
	) => void;
	newBird: Bird;
};
