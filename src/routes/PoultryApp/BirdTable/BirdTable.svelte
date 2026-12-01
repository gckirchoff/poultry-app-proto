<script lang="ts">
	import { blur } from '#lib/transitions.ts';
	import type { BirdTableProps } from './constants';

	let { birds, removeBird }: BirdTableProps = $props();
</script>

<div class="space-between">
	<h2>Flock</h2>
	<span>{birds.length} birds</span>
</div>

<table>
	<thead>
		<tr>
			<th>Name</th>
			<th>Species</th>
			<th>Status</th>
			<th></th>
		</tr>
	</thead>
	<tbody>
		{#each birds as bird, i (bird.id)}
			<tr transition:blur={{ amount: 3, duration: 500 }}>
				<td>{bird.name}</td>
				<td>{bird.species}</td>
				<td>
					<span class={['laying-status', { laying: bird.isLaying, 'not-laying': !bird.isLaying }]}>
						{bird.isLaying ? 'Laying' : 'Not Laying'}
					</span>
				</td>
				<td>
					<button class="icon-button" onclick={() => removeBird(i)}> X </button>
				</td>
			</tr>
		{/each}
	</tbody>
</table>

<style>
	table {
		width: 100%;
		border-collapse: collapse;

		th {
			text-align: left;
			font-weight: 600;
		}

		th,
		td {
			padding: 0.9rem;
			border-bottom: 1px solid rgb(60, 60, 60);
		}

		tr:last-child td {
			border-bottom: none;
		}

		.laying-status {
			font-weight: 600;
		}

		.laying {
			color: rgb(120, 220, 120);
		}

		.not-laying {
			color: rgb(220, 180, 120);
		}

		.icon-button {
			background: transparent;
			border: none;
			padding: 0.3rem;
			font-size: 1rem;
			opacity: 0.7;

			&:hover {
				opacity: 1;
			}
		}
	}
</style>
