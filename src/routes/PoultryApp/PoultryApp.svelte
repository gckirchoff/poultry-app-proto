<script lang="ts">
	type BirdSpecies = 'chicken' | 'duck' | 'quail' | 'turkey';

	const birdStats = {
		chicken: {
			ouncesFeedPerWeek: 35,
			eggsPerWeek: 5.5,
			eggWeightOz: 2
		},
		duck: {
			ouncesFeedPerWeek: 38.5,
			eggsPerWeek: 4.5,
			eggWeightOz: 3
		},
		quail: {
			ouncesFeedPerWeek: 5.25,
			eggsPerWeek: 6.5,
			eggWeightOz: 1.75
		},
		turkey: {
			ouncesFeedPerWeek: 70,
			eggsPerWeek: 3,
			eggWeightOz: 3
		}
	};

	let newBird = $state({ name: '', species: '', isLaying: false });
	let birds = $state([
		// { name: 'Frank', species: 'duck', isLaying: false },
		{ name: 'Sally', species: 'chicken', isLaying: true }
		// { name: 'Martha', species: 'turkey', isLaying: true },
	]);

	class PositiveNumber {
		#value = $state(0);
		errorMessage = $state('');

		constructor(initialValue: number) {
			if (initialValue !== undefined) {
				this.#value = initialValue;
			}
		}

		get value() {
			return this.#value;
		}

		set value(newValue) {
			this.#value = newValue;
		}

		validate = () => {
			const isInvalid = this.#value < 0;
			this.errorMessage = isInvalid ? 'Number must be positive' : '';
		};
	}

	let costPerDozen = new PositiveNumber(3);
	let feedCostPerPound = new PositiveNumber(0.5);

	const timePeriods = [
		{
			label: 'Daily',
			converter: (val: number) => val / 7
		},
		{
			label: 'Weekly',
			converter: (val: number) => val
		},
		{
			label: 'Monthly',
			converter: (val: number) => (val * 52) / 12
		},
		{
			label: 'Yearly',
			converter: (val: number) => val * 52
		}
	];

	let reportWindow = $state(timePeriods[1]);

	const handleSubmit = (
		event: SubmitEvent & {
			currentTarget: EventTarget & HTMLFormElement;
		}
	) => {
		event.preventDefault();
		birds.push(newBird);
		newBird = { name: '', species: '', isLaying: false };
	};

	let buttonDisabled = $derived(newBird.name === '' || newBird.species === '');

	const removeBird = (birdIndex: number) => {
		birds.splice(birdIndex, 1);
	};

	let eggsProduced = $derived.by(() => {
		const eggs = birds.reduce(
			(acc, bird) => {
				if (!bird.isLaying) {
					return acc;
				}
				const stats = birdStats[bird.species as BirdSpecies];
				const chickenEggEquivalence = stats.eggWeightOz / birdStats.chicken.eggWeightOz;

				acc.total += reportWindow.converter(stats.eggsPerWeek);
				acc.chickenEggsWorth += reportWindow.converter(stats.eggsPerWeek * chickenEggEquivalence);
				return acc;
			},
			{ total: 0, chickenEggsWorth: 0 }
		);

		return eggs;
	});

	let finances = $derived.by(() => {
		const dozen = 12;
		const ouncesPerPound = 16;
		const dozensOfChickenEggsProduced = eggsProduced.chickenEggsWorth / dozen;
		const valueOfEggsProduced = dozensOfChickenEggsProduced * costPerDozen.value;

		const totalCosts = birds.reduce((acc, bird) => {
			const stats = birdStats[bird.species as BirdSpecies];
			const costPerOunceFeed = feedCostPerPound.value / ouncesPerPound;
			const birdCosts = reportWindow.converter(costPerOunceFeed * stats.ouncesFeedPerWeek);
			acc += birdCosts;

			return acc;
		}, 0);

		const profit = valueOfEggsProduced - totalCosts;

		return {
			revenue: valueOfEggsProduced,
			costs: totalCosts,
			profit
		};
	});
</script>

<div class="container">
	<section>
		<h2>Add Bird</h2>
		<form onsubmit={handleSubmit} class="bird-form">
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
	</section>
	<section>
		<div class="space-between">
			<h2>Flock</h2>
			<span>{birds.length} birds</span>
		</div>

		<!-- {#each birds as bird}
			<p>{bird.name} - {bird.species}</p>
		{/each} -->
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
				{#each birds as bird, i (i)}
					<tr>
						<td>{bird.name}</td>
						<td>{bird.species}</td>
						<!-- { laying: bird.isLaying, "not-laying": !bird.isLaying, 'laying-status': true }  -->
						<td>
							<span
								class={['laying-status', { laying: bird.isLaying, 'not-laying': !bird.isLaying }]}
							>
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
	</section>

	<section>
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
				<input
					bind:value={feedCostPerPound.value}
					onblur={feedCostPerPound.validate}
					type="number"
				/>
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
				style:--highlight-color={finances.profit < 0 ? '#DC3030AA' : '#5AB45AAA'}
			>
				<h3>Profit</h3>
				<span class="output">${finances.profit.toFixed(2)}</span>
			</article>
		</div>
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

	.space-between {
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		gap: 1rem;
	}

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
