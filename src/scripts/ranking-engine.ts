/**
 * 客观价格与线路条件筛选引擎（绝不因商业合作篡改客观排序结果）
 */
export function initCockpitFilters() {
  const maxPriceEl = document.getElementById('home-max-price') as HTMLSelectElement | null;
  const lineTypeEl = document.getElementById('home-line-type') as HTMLSelectElement | null;
  const unlimitedEl = document.getElementById('home-unlimited-dev') as HTMLInputElement | null;
  const cards = document.querySelectorAll<HTMLElement>('#home-filter-results .cockpit-filter-card');

  function applyFilter() {
    const maxP = maxPriceEl?.value ?? 'all';
    const line = lineTypeEl?.value ?? 'all';
    const onlyUnlimited = unlimitedEl?.checked ?? false;

    cards.forEach((card) => {
      const price = Number(card.dataset.price || 999);
      const cardLine = card.dataset.line || '';
      const isUnlimited = card.dataset.unlimited === 'true';

      const passPrice = maxP === 'all' || price <= Number(maxP);
      const passLine = line === 'all' || cardLine === line;
      const passUnlimited = !onlyUnlimited || isUnlimited;

      card.style.display = passPrice && passLine && passUnlimited ? '' : 'none';
    });
  }

  maxPriceEl?.addEventListener('change', applyFilter);
  lineTypeEl?.addEventListener('change', applyFilter);
  unlimitedEl?.addEventListener('change', applyFilter);
}
