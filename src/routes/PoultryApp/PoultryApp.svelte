<script lang="ts">
	import BirdForm from './BirdForm';
	import BirdTable from './BirdTable/BirdTable.svelte';
	import { timePeriods } from './constants';
	import Finances from './Finances';
	import { Flock, PositiveNumber } from './logic.svelte';

	let flock = new Flock();
	let costPerDozen = new PositiveNumber(3);
	let feedCostPerPound = new PositiveNumber(0.5);

	let reportWindow = $state(timePeriods[1]);
</script>

<div class="container">
	<section>
		<BirdForm addBird={flock.addBird} newBird={flock.newBird} />
	</section>
	<section>
		<BirdTable birds={flock.birds} removeBird={flock.removeBird} />
	</section>
	<section>
		<Finances birds={flock.birds} {costPerDozen} {feedCostPerPound} {reportWindow} />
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
