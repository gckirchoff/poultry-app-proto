<script lang="ts">
	import { timePeriods } from '../constants';
	import { PositiveNumber } from '../logic.svelte';
	import { negativeProfitsColor, positiveProfitsColor, type FinancesProps } from './constants';
	import { calculateFinances, calculateTotalEggs } from './logic';

	let { birds }: FinancesProps = $props();

	let costPerDozen = new PositiveNumber(3);
	let feedCostPerPound = new PositiveNumber(0.5);

	let reportWindow = $state(timePeriods[1]);

	let eggsProduced = $derived(calculateTotalEggs(birds, reportWindow));

	let finances = $derived(
		calculateFinances(eggsProduced, costPerDozen, feedCostPerPound, reportWindow, birds)
	);
</script>

<div class="space-between">
	<h2>Financial Summary</h2>
	<select bind:value={reportWindow}>
		{#each timePeriods as timePeriod, i (i)}
			<option value={timePeriod}>{timePeriod.label}</option>
		{/each}
	</select>
</div>

<div class="rows">
	<label>
		Grocery Cost ($/dozen)
		<input bind:value={costPerDozen.value} onblur={costPerDozen.validate} type="number" />
		{#if costPerDozen.errorMessage}
			<span class="error-message">{costPerDozen.errorMessage}</span>
		{/if}
	</label>

	<label>
		Feed Cost ($/lb)
		<input bind:value={feedCostPerPound.value} onblur={feedCostPerPound.validate} type="number" />
		{#if feedCostPerPound.errorMessage}
			<span class="error-message">{feedCostPerPound.errorMessage}</span>
		{/if}
	</label>
</div>

<div class="finance-grid">
	<article class="finance-card">
		<h3>Eggs Produced</h3>
		<span class="output">{eggsProduced.total.toFixed(2)}</span>
		<span class="subtext">
			{eggsProduced.chickenEggsWorth.toFixed(2)} chicken-egg equivalent
		</span>
	</article>
	<article class="finance-card">
		<h3>Revenue</h3>
		<span class="output">${finances.revenue.toFixed(2)}</span>
	</article>
	<article class="finance-card">
		<h3>Costs</h3>
		<span class="output">${finances.costs.toFixed(2)}</span>
	</article>
	<article
		class="finance-card profit-card"
		style:--highlight-color={finances.profit < 0 ? negativeProfitsColor : positiveProfitsColor}
	>
		<h3>Profit</h3>
		<span class="output">${finances.profit.toFixed(2)}</span>
	</article>
</div>

<style>
	.rows {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 1rem;
	}

	.error-message {
		font-size: 12px;
		color: #f04135;
	}

	.finance-grid {
		margin-top: 1rem;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
		gap: 1rem;

		.finance-card {
			display: flex;
			flex-direction: column;
			gap: 0.35rem;
			background-color: rgb(40, 40, 40);
			border-radius: 12px;
			padding: 1rem;

			h3 {
				margin: 0;
				font-size: 0.9rem;
				font-weight: 400;
				opacity: 0.7;
			}

			.output {
				font-size: 1.7rem;
				font-weight: 700;
			}

			.subtext {
				opacity: 0.7;
			}
		}

		.profit-card {
			border-left: 4px solid var(--highlight-color);
			transition: border-color 0.5s;
		}
	}
</style>
