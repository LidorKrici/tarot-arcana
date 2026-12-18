import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ENTITLEMENT_ID, revenueCatKeys, supabase } from './backend';
import { useAuth } from './auth';
import { isNative, platform } from './platform';
import { useSettings } from './settings';

export interface Plan {
  id: string;
  /** 'monthly' | 'annual' and so on, as RevenueCat names the package. */
  period: string;
  priceText: string;
  /** Opaque handle passed back to purchase(). */
  ref: unknown;
}

interface Ctx {
  premium: boolean;
  /** True when no store is connected and the subscription state comes from the preview switch. */
  preview: boolean;
  /** Whether a real purchase can be made on this build. */
  canPurchase: boolean;
  plans: Plan[];
  loadPlans: () => Promise<void>;
  purchase: (plan: Plan) => Promise<boolean>;
  restore: () => Promise<void>;
}

const EntitlementContext = createContext<Ctx | null>(null);

const apiKey = platform === 'ios' ? revenueCatKeys.ios : platform === 'android' ? revenueCatKeys.android : revenueCatKeys.web;
const billingConfigured = Boolean(apiKey);

export function EntitlementProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const { settings } = useSettings();
  const [storePremium, setStorePremium] = useState(false);
  const [serverPremium, setServerPremium] = useState(false);
  const [plans, setPlans] = useState<Plan[]>([]);

  // The server's view (set by the RevenueCat webhook) covers a purchase made on another platform.
  useEffect(() => {
    if (!supabase || !user) {
      setServerPremium(false);
      return;
    }
    let cancelled = false;
    supabase
      .from('profiles')
      .select('is_premium, premium_until')
      .eq('id', user.id)
      .maybeSingle()
      .then(({ data }) => {
        if (cancelled || !data) return;
        const active = data.is_premium && (!data.premium_until || new Date(data.premium_until).getTime() > Date.now());
        setServerPremium(Boolean(active));
      });
    return () => {
      cancelled = true;
    };
  }, [user]);

  // The store's view, tied to the signed-in user so a subscription follows the account.
  useEffect(() => {
    if (!billingConfigured || !user) {
      setStorePremium(false);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        if (isNative) {
          const { Purchases } = await import('@revenuecat/purchases-capacitor');
          await Purchases.configure({ apiKey: apiKey!, appUserID: user.id });
          const { customerInfo } = await Purchases.getCustomerInfo();
          if (!cancelled) setStorePremium(Boolean(customerInfo.entitlements.active[ENTITLEMENT_ID]));
        } else {
          const { Purchases } = await import('@revenuecat/purchases-js');
          const rc = Purchases.isConfigured() ? Purchases.getSharedInstance() : Purchases.configure({ apiKey: apiKey!, appUserId: user.id });
          if (rc.getAppUserId() !== user.id) await rc.changeUser(user.id);
          const info = await rc.getCustomerInfo();
          if (!cancelled) setStorePremium(Boolean(info.entitlements.active[ENTITLEMENT_ID]));
        }
      } catch (e) {
        console.error('could not read the subscription', e);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [user]);

  const loadPlans = useCallback(async () => {
    if (!billingConfigured || !user) return;
    if (isNative) {
      const { Purchases } = await import('@revenuecat/purchases-capacitor');
      const offerings = await Purchases.getOfferings();
      setPlans(
        (offerings.current?.availablePackages ?? []).map((p) => ({
          id: p.identifier,
          period: p.packageType.toLowerCase(),
          priceText: p.product.priceString,
          ref: p,
        })),
      );
    } else {
      const { Purchases } = await import('@revenuecat/purchases-js');
      const offerings = await Purchases.getSharedInstance().getOfferings();
      setPlans(
        (offerings.current?.availablePackages ?? []).map((p) => ({
          id: p.identifier,
          period: String(p.packageType).replace('$rc_', ''),
          priceText: p.webBillingProduct.currentPrice.formattedPrice,
          ref: p,
        })),
      );
    }
  }, [user]);

  const purchase = useCallback(async (plan: Plan): Promise<boolean> => {
    try {
      if (isNative) {
        const { Purchases } = await import('@revenuecat/purchases-capacitor');
        const { customerInfo } = await Purchases.purchasePackage({ aPackage: plan.ref as never });
        const ok = Boolean(customerInfo.entitlements.active[ENTITLEMENT_ID]);
        setStorePremium(ok);
        return ok;
      }
      const { Purchases } = await import('@revenuecat/purchases-js');
      const { customerInfo } = await Purchases.getSharedInstance().purchase({ rcPackage: plan.ref as never });
      const ok = Boolean(customerInfo.entitlements.active[ENTITLEMENT_ID]);
      setStorePremium(ok);
      return ok;
    } catch (e) {
      // A cancelled purchase is not an error worth showing.
      console.warn('purchase not completed', e);
      return false;
    }
  }, []);

  const restore = useCallback(async () => {
    if (!billingConfigured) return;
    if (isNative) {
      const { Purchases } = await import('@revenuecat/purchases-capacitor');
      const { customerInfo } = await Purchases.restorePurchases();
      setStorePremium(Boolean(customerInfo.entitlements.active[ENTITLEMENT_ID]));
    } else {
      const { Purchases } = await import('@revenuecat/purchases-js');
      const info = await Purchases.getSharedInstance().getCustomerInfo();
      setStorePremium(Boolean(info.entitlements.active[ENTITLEMENT_ID]));
    }
  }, []);

  const value = useMemo<Ctx>(() => {
    const preview = !billingConfigured;
    return {
      premium: preview ? settings.previewUnlock : storePremium || serverPremium,
      preview,
      canPurchase: billingConfigured && Boolean(user),
      plans,
      loadPlans,
      purchase,
      restore,
    };
  }, [settings.previewUnlock, storePremium, serverPremium, user, plans, loadPlans, purchase, restore]);

  return <EntitlementContext.Provider value={value}>{children}</EntitlementContext.Provider>;
}

export function useEntitlement(): Ctx {
  const ctx = useContext(EntitlementContext);
  if (!ctx) throw new Error('useEntitlement must be used inside EntitlementProvider');
  return ctx;
}
