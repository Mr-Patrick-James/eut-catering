-- Simplify Bilao descriptions — just keep the serving size info
update menu_items set description = 'Good for ~3 pax. Mix and match your bilao fillings.'   where name = 'B8 Bilao';
update menu_items set description = 'Good for ~10 pax. Mix and match your bilao fillings.'  where name = 'B10 Bilao';
update menu_items set description = 'Good for ~12 pax. Mix and match your bilao fillings.'  where name = 'B12 Bilao';
update menu_items set description = 'Good for ~14 pax. Mix and match your bilao fillings.'  where name = 'B14 Bilao';
update menu_items set description = 'Good for ~16 pax. Mix and match your bilao fillings.'  where name = 'B16 Bilao';
update menu_items set description = 'Good for ~18 pax. Mix and match your bilao fillings.'  where name = 'B18 Bilao';

-- Also clean up other items that still have tier/pricing info in descriptions
update menu_items
set description = null
where description ~ 'Tier \d'
   or description ~ 'Single \(P'
   or description ~ 'Tower \(P'
   or description ~ 'Small \(S\)'
   or description ~ 'Large \(L\)'
   or description ~ 'Choose size';
