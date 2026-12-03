-- Merge and rename menu_items categories
update menu_items set category = 'Silog'             where category in ('Silog Combos', 'Silog Meals');
update menu_items set category = 'Breakfast Combos'  where category = 'Combos';
update menu_items set category = 'Rice Meals'        where category = 'Rice Bowls';
