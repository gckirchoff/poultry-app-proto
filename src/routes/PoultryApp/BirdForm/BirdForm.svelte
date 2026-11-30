<script lang="ts">
	import type { BirdFormProps } from './constants';

	let { addBird, newBird }: BirdFormProps = $props();

	let buttonDisabled = $derived(newBird.name === '' || newBird.species === '');
</script>

<h2>Add Bird</h2>
<form onsubmit={addBird} class="bird-form">
	<label>
		Name
		<input placeholder="Name..." bind:value={newBird.name} />
	</label>

	<label>
		Species
		<div>
			<label>
				<input type="radio" bind:group={newBird.species} value="chicken" />
				Chicken
			</label>
			<label>
				<input type="radio" bind:group={newBird.species} value="duck" />
				Duck
			</label>
			<label>
				<input type="radio" bind:group={newBird.species} value="quail" />
				Quail
			</label>
			<label>
				<input type="radio" bind:group={newBird.species} value="turkey" />
				Turkey
			</label>
		</div>
	</label>

	<label>
		Laying
		<input type="checkbox" bind:checked={newBird.isLaying} />
	</label>

	<button disabled={buttonDisabled}>Add Bird</button>
</form>

<style>
    .bird-form {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		max-width: 24rem;

		& > label {
			display: flex;
			flex-direction: column;
			gap: 0.25rem;
			align-items: flex-start;
		}

		button {
			padding: 0.65rem 1rem;
			font-weight: 600;
			cursor: pointer;

			&:disabled {
				cursor: not-allowed;
			}
		}
	}
</style>