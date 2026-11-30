import type { Bird, ReportWindow } from '../constants';
import type { PositiveNumber } from '../logic.svelte';

export type FinancesProps = {
	reportWindow: ReportWindow;
	costPerDozen: PositiveNumber;
	feedCostPerPound: PositiveNumber;
	birds: Bird[];
};

export const negativeProfitsColor = '#DC3030AA';
export const positiveProfitsColor = '#5AB45AAA';
