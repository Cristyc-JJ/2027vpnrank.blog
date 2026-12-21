import { brands, type BrandPlan, type VerificationStatus } from './brands';

export interface UnifiedPlan extends BrandPlan {
  brandId: string;
  brandName: string;
  brandEn: string;
  brandLogo: string;
  brandUrl: string;
  registerUrl: string;
  isPrimarySponsor: boolean;
  tier: 'S' | 'A' | 'B';
  costPerGbDisplay: string;
  costPerGbNumeric: number | null;
}

export const allPlans: UnifiedPlan[] = brands.flatMap((brand) =>
  brand.plans.map((plan) => {
    let costPerGbNumeric: number | null = null;
    let costPerGbDisplay = '待核验';

    if (plan.cycle === '月付' && plan.priceCny && plan.trafficGbPerMonth) {
      costPerGbNumeric = Number((plan.priceCny / plan.trafficGbPerMonth).toFixed(3));
      costPerGbDisplay = `¥${costPerGbNumeric.toFixed(2)} / GB`;
    } else if (plan.cycle === '一次性流量包' && plan.priceCny && plan.trafficGbPerMonth) {
      costPerGbNumeric = Number((plan.priceCny / plan.trafficGbPerMonth).toFixed(3));
      costPerGbDisplay = `¥${costPerGbNumeric.toFixed(2)} / GB（一次性）`;
    } else if (plan.cycle === '年付' && plan.priceCny && plan.trafficGbPerMonth) {
      costPerGbNumeric = Number((plan.priceCny / 12 / plan.trafficGbPerMonth).toFixed(3));
      costPerGbDisplay = `折算 ¥${costPerGbNumeric.toFixed(2)} / GB`;
    } else if (plan.id === 'edgenova-annual-45g') {
      costPerGbNumeric = Number((5.9 / 45).toFixed(3));
      costPerGbDisplay = '折算约 ¥0.13 / GB（待实付核验）';
    }

    return {
      ...plan,
      brandId: brand.id,
      brandName: brand.nameZh,
      brandEn: brand.nameEn,
      brandLogo: brand.logo,
      brandUrl: brand.url,
      registerUrl: brand.registerUrl,
      isPrimarySponsor: brand.isPrimarySponsor,
      tier: brand.tier,
      costPerGbDisplay,
      costPerGbNumeric,
    };
  })
);

export const monthlyPlans = allPlans.filter((p) => p.cycle === '月付');
export const annualPlans = allPlans.filter((p) => p.cycle === '年付');
export const onetimePlans = allPlans.filter((p) => p.cycle === '一次性流量包');
export const verifiedCostPlans = allPlans
  .filter((p) => p.costPerGbNumeric !== null)
  .sort((a, b) => (a.costPerGbNumeric ?? 99) - (b.costPerGbNumeric ?? 99));

export type { VerificationStatus };
