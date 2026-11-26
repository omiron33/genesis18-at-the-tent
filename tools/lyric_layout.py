o('s00', words=False, sy=0.50, frac=0.8, shade=0.6, extra="extra: (ctx, t, H) => { titleCard(ctx, H, ease.inOut3((t - P.from - 2.2) / 1.6), ease.inOut3((t - P.from - 1.0) / 1.8), 1 - ease.inOut3((t - P.to + 1.0) / 0.9)); }")
o('s70', words=False, sy=0.40, frac=0.8, shade=0.25, extra="extra: (ctx, t, H) => { titleCard(ctx, H, ease.inOut3((t - P.from - 0.6) / 1.0), ease.inOut3((t - P.from - 0.1) / 1.2), 1 - ease.inOut3((t - 326.6) / 0.9)); }")
for k in ['s54','s55','s56','s57','s58','s59','s60','s61','s62','s63','s64','s65','s66','s67']: o(k, sy=0.55, shade=0.55)
for k in ['s03','s04','s19','s21','s10']: o(k, shade=0.8)
