<script lang="ts">
	import BirdForm from './BirdForm';
	import BirdTable from './BirdTable/BirdTable.svelte';
	import { defaultNewBird, timePeriods } from './constants';
	import Finances from './Finances';
	import { PositiveNumber } from './logic.svelte';

	let newBird = $state(defaultNewBird);
	let birds = $state([
		{ name: 'Frank', species: 'duck', isLaying: false },
		{ name: 'Sally', species: 'chicken', isLaying: true },
		{ name: 'Martha', species: 'turkey', isLaying: true }
	]);

	let costPerDozen = new PositiveNumber(3);
	let feedCostPerPound = new PositiveNumber(0.5);

	let reportWindow = $state(timePeriods[1]);

	const addBird = (
		event: SubmitEvent & {
			currentTarget: EventTarget & HTMLFormElement;
		}
	) => {
		event.preventDefault();
		birds.push(newBird);
		newBird = defaultNewBird;
	};

	const removeBird = (birdIndex: number) => {
		birds.splice(birdIndex, 1);
	};
</script>

<div class="container">
	<section>
		<BirdForm {addBird} {newBird} />
	</section>
	<section>
		<BirdTable {birds} {removeBird} />
	</section>
	<section>
		<Finances {birds} {costPerDozen} {feedCostPerPound} {reportWindow} />
	</section>
</div>

<style>
	.container {
		max-width: 1100px;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	section {
		background-color: rgb(32, 32, 32);
		border: 1px solid rgb(60, 60, 60);
		border-radius: 14px;
		padding: 1rem;
	}

	section :global(.space-between) {
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		gap: 1rem;
	}
</style>
