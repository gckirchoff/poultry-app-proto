<script lang="ts">
	import BirdForm from './BirdForm';
	import BirdTable from './BirdTable/BirdTable.svelte';
	import Finances from './Finances';
	import { Flock } from './logic.svelte';

	let flock = new Flock();
</script>

<div class="container">
	<section>
		<BirdForm addBird={flock.addBird} newBird={flock.newBird} />
	</section>
	<section>
		<BirdTable birds={flock.birds} removeBird={flock.removeBird} />
	</section>
	<section>
		<Finances birds={flock.birds} />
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
