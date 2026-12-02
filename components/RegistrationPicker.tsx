"use client";

import { Field } from "@/components/ui/field";
import { Radio, RadioGroup } from "@/components/ui/radio";
import {
  ADDON_CATEGORIES,
  addonEligible,
  type Catalog,
  type Selection,
  selectedTierId,
  selectionLines,
} from "@/lib/catalog";
import { formatMoney } from "@/lib/money";
import { Badge, Box, Button, Flex, Input, Stack, Text } from "@chakra-ui/react";
import { useId, useState } from "react";

type Props = {
  catalog: Catalog;
  selection: Selection;
  onChange: (next: Selection) => void;
  /** Add-ons only (someone already registered): no tier choice */
  addonsOnly?: boolean;
  /** Ask the suite for the hidden tiers a code unlocks; resolves to whether it unlocked anything */
  onApplyCode?: (code: string) => Promise<boolean>;
};

const money = (minor: number, currency: string) => formatMoney(minor, currency, "en-US") ?? "";

/**
 * What to register for: tiers (one), add-ons (quantities), an access code for hidden tiers and the total.
 * Everything comes from the suite's catalog; sold-out and ineligible choices are marked, not hidden, and the
 * suite checks every choice again at checkout.
 */
export function RegistrationPicker({ catalog, selection, onChange, addonsOnly = false, onApplyCode }: Props) {
  const uid = useId();
  const tierId = selectedTierId(catalog, selection);
  const { lines, total, currency } = selectionLines(catalog, selection);
  const [codeOpen, setCodeOpen] = useState(false);
  const [codeInput, setCodeInput] = useState("");
  const [codeNote, setCodeNote] = useState<{ ok: boolean; text: string } | null>(null);
  const [applying, setApplying] = useState(false);
  const [dropped, setDropped] = useState<string | null>(null);

  const pickTier = (offerId: string) => {
    const tier = catalog.tiers.find((t) => t.offers.some((o) => o.id === offerId));
    // Add-ons the new tier can't take are dropped, and the person is told
    const keep: Record<string, number> = {};
    const removed: string[] = [];
    for (const addon of catalog.addons) {
      for (const offer of addon.offers) {
        const qty = selection.addons[offer.id] ?? 0;
        if (qty <= 0) continue;
        if (addonEligible(addon, tier?.id ?? null)) keep[offer.id] = qty;
        else removed.push(addon.name);
      }
    }
    setDropped(
      removed.length
        ? `${removed.join(", ")} ${removed.length === 1 ? "isn't" : "aren't"} available with that registration and ${removed.length === 1 ? "was" : "were"} removed.`
        : null,
    );
    onChange({ ...selection, tierOfferId: offerId, addons: keep });
  };

  async function apply() {
    if (!onApplyCode || !codeInput.trim()) return;
    setApplying(true);
    setCodeNote(null);
    try {
      const ok = await onApplyCode(codeInput.trim());
      onChange({ ...selection, code: ok ? codeInput.trim() : "" });
      setCodeNote(ok ? { ok: true, text: "Code accepted. The options it unlocks are shown." } : { ok: false, text: "That code didn't match. Check it and try again." });
    } catch {
      setCodeNote({ ok: false, text: "We couldn't check that code. Try again." });
    } finally {
      setApplying(false);
    }
  }

  const addonsByCategory = ADDON_CATEGORIES.map((c) => ({ ...c, items: catalog.addons.filter((a) => a.category === c.value) })).filter((c) => c.items.length > 0);

  return (
    <Stack gap={5}>
      {!addonsOnly && (
        <RadioGroup
          value={selection.tierOfferId ?? ""}
          onValueChange={(e) => e.value && pickTier(e.value)}
          aria-label="Choose your registration"
        >
          <Stack gap={2}>
            {catalog.tiers.flatMap((t) =>
              t.offers.map((o) => {
                const gone = (t.remaining !== null && t.remaining <= 0) || (o.remaining !== null && o.remaining <= 0);
                return (
                  <Box key={o.id} borderWidth="1px" rounded="md" p={3} opacity={gone ? 0.7 : 1}>
                    <Radio value={o.id} disabled={gone} width="100%">
                      <Flex justify="space-between" gap={4} wrap="wrap" w="100%">
                        <Text fontWeight="medium">{o.label ? `${t.name} · ${o.label}` : t.name}</Text>
                        <Text fontWeight="semibold">{o.amount === 0 ? "Free" : money(o.amount, o.currency)}</Text>
                      </Flex>
                    </Radio>
                    {t.description && (
                      <Text fontSize="sm" color={{ base: "gray.700", _dark: "gray.300" }} ml={7}>
                        {t.description}
                      </Text>
                    )}
                    {gone && (
                      <Badge ml={7} mt={1} colorPalette="gray">
                        Sold out
                      </Badge>
                    )}
                    {!gone && t.remaining !== null && t.remaining <= 10 && (
                      <Text fontSize="sm" ml={7}>
                        {t.remaining} left
                      </Text>
                    )}
                  </Box>
                );
              }),
            )}
          </Stack>
        </RadioGroup>
      )}

      {!addonsOnly && onApplyCode && (
        <Box>
          {!codeOpen ? (
            <Button variant="plain" size="sm" colorPalette="blue" onClick={() => setCodeOpen(true)} px={0}>
              Have an access code?
            </Button>
          ) : (
            <Stack gap={2}>
              <Field label="Access code">
                <Flex gap={2} wrap="wrap">
                  <Input
                    maxW="xs"
                    value={codeInput}
                    autoComplete="off"
                    onChange={(e) => setCodeInput(e.currentTarget.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        void apply();
                      }
                    }}
                  />
                  <Button variant="outline" loading={applying} disabled={!codeInput.trim()} onClick={() => void apply()}>
                    Apply
                  </Button>
                </Flex>
              </Field>
              <Text role="status" aria-live="polite" fontSize="sm" color={codeNote && !codeNote.ok ? { base: "red.700", _dark: "red.300" } : undefined}>
                {codeNote?.text}
              </Text>
            </Stack>
          )}
        </Box>
      )}

      {addonsByCategory.map((c) => (
        <Box key={c.value} as="fieldset" borderWidth="1px" rounded="md" p={4}>
          <Text as="legend" fontSize="sm" fontWeight="medium" px={1}>
            {c.label}
          </Text>
          <Stack gap={3}>
            {c.items.flatMap((a) => {
              const eligible = addonEligible(a, tierId);
              const needsTier = !addonsOnly && a.requiresRegistration && !tierId;
              return a.offers.map((o) => {
                const cap = Math.min(a.maxPerPerson, a.remaining ?? Infinity, o.remaining ?? Infinity);
                const gone = cap <= 0;
                const disabled = gone || !eligible || needsTier;
                const id = `${uid}-${o.id}`;
                const max = Number.isFinite(cap) ? cap : 99;
                return (
                  <Flex key={o.id} justify="space-between" align="center" gap={3} wrap="wrap">
                    <Box flex="1" minW={0}>
                      <label htmlFor={id} style={{ fontWeight: 500 }}>
                        {o.label ? `${a.name} · ${o.label}` : a.name}
                      </label>
                      <Text fontSize="sm" color={{ base: "gray.700", _dark: "gray.300" }}>
                        {money(o.amount, o.currency)} each
                        {a.maxPerPerson > 1 ? ` · up to ${a.maxPerPerson} per person` : ""}
                        {gone ? " · Sold out" : !eligible ? " · Not available with this registration" : needsTier ? " · Choose a registration first" : ""}
                      </Text>
                    </Box>
                    <Input
                      id={id}
                      type="number"
                      inputMode="numeric"
                      min={0}
                      max={max}
                      w="24"
                      aria-label={`Quantity for ${a.name}`}
                      disabled={disabled}
                      value={selection.addons[o.id] ?? 0}
                      onChange={(e) => {
                        const n = Number(e.currentTarget.value);
                        const qty = Number.isFinite(n) ? Math.max(0, Math.min(Math.floor(n), max)) : 0;
                        onChange({ ...selection, addons: { ...selection.addons, [o.id]: qty } });
                      }}
                    />
                  </Flex>
                );
              });
            })}
          </Stack>
        </Box>
      ))}

      <Text role="status" aria-live="polite" fontSize="sm">
        {dropped}
      </Text>

      <Box borderWidth="1px" rounded="md" p={4} bg={{ base: "gray.50", _dark: "gray.800" }} aria-live="polite">
        {lines.length === 0 ? (
          <Text fontSize="sm">{addonsOnly ? "Choose an add-on to continue." : "Choose a registration option to continue."}</Text>
        ) : (
          <>
            <Stack as="ul" gap={1} listStyleType="none" m={0} p={0}>
              {lines.map((l) => (
                <Flex as="li" key={l.key} justify="space-between" gap={4}>
                  <Text>
                    {l.name}
                    {l.quantity > 1 ? ` × ${l.quantity}` : ""}
                  </Text>
                  <Text>{l.amount === 0 ? "Free" : money(l.amount, l.currency)}</Text>
                </Flex>
              ))}
            </Stack>
            <Flex justify="space-between" mt={2} pt={2} borderTopWidth="1px" fontWeight="semibold">
              <Text>Total</Text>
              <Text>{total === 0 ? "Free" : money(total, currency)}</Text>
            </Flex>
          </>
        )}
      </Box>
    </Stack>
  );
}
